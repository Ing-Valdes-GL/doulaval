'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { motion } from 'framer-motion'
import { Upload, FileText, Eye, Trash2, CheckCircle, Loader2 } from 'lucide-react'

// On utilise une interface pour typer l'utilisateur si ton hook useAuth ne le fait pas
export default function CVPage() {
  // Simule l'ID de l'utilisateur (remplace par ton vrai hook useAuth)
  const [userId, setUserId] = useState<string | null>(null)
  const [cvUrl, setCvUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  useEffect(() => {
    const getSession = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
        fetchCV(user.id)
      } else {
        setLoading(false)
      }
    }
    getSession()
  }, [])

  const fetchCV = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('cv_url')
        .eq('id', id)
        .maybeSingle()

      if (error) throw error
      if (data) setCvUrl(data.cv_url)
    } catch (error) {
      console.error('Erreur chargement CV:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!userId || !e.target.files?.[0]) return

    const file = e.target.files[0]
    if (file.type !== 'application/pdf') {
      setMessage({ type: 'error', text: 'Seuls les fichiers PDF sont acceptés.' })
      return
    }

    setUploading(true)
    setMessage(null)

    try {
      // 1. Générer un nom unique pour éviter le cache navigateur
      const fileExt = 'pdf'
      const fileName = `${userId}-cv-${Date.now()}.${fileExt}`
      
      // 2. Upload dans le bucket "documents" (celui de ton SQL)
      const { error: uploadError } = await supabase.storage
        .from('documents') 
        .upload(fileName, file)

      if (uploadError) throw uploadError

      // 3. Récupérer l'URL publique
      const { data: { publicUrl } } = supabase.storage
        .from('documents')
        .getPublicUrl(fileName)

      // 4. Mettre à jour la table profiles
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ cv_url: publicUrl })
        .eq('id', userId)

      if (updateError) throw updateError

      // 5. Nettoyer l'ancien fichier si possible (optionnel)
      if (cvUrl) {
        const oldPath = cvUrl.split('/').pop()
        if (oldPath) await supabase.storage.from('documents').remove([oldPath])
      }

      setCvUrl(publicUrl)
      setMessage({ type: 'success', text: 'CV mis à jour avec succès !' })
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Erreur lors de l\'envoi.' })
    } finally {
      setUploading(false)
    }
  }

  const handleDeleteCV = async () => {
    if (!cvUrl || !userId) return
    if (!confirm('Voulez-vous supprimer ce CV ?')) return

    setUploading(true)
    try {
      const fileName = cvUrl.split('/').pop()
      if (fileName) await supabase.storage.from('documents').remove([fileName])

      await supabase
        .from('profiles')
        .update({ cv_url: null })
        .eq('id', userId)

      setCvUrl(null)
      setMessage({ type: 'success', text: 'CV supprimé.' })
    } catch (error) {
      setMessage({ type: 'error', text: 'Erreur lors de la suppression.' })
    } finally {
      setUploading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-light-bg dark:bg-dark-bg">
        <Loader2 className="w-10 h-10 animate-spin text-electric-blue" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-300">
      {/* Header adaptable */}
      <div className="bg-white dark:bg-dark-secondary border-b border-black/5 dark:border-white/5 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-dark-bg dark:text-white">
            Gestion du CV
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-dark-secondary rounded-xl p-8 shadow-sm border border-black/5 dark:border-white/5 space-y-8"
        >
          {/* Status Section */}
          <div className="text-center space-y-4">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
              cvUrl ? 'bg-green-500/10 text-green-500' : 'bg-gray-100 dark:bg-dark-tertiary text-gray-400'
            }`}>
              <FileText size={32} />
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-dark-bg dark:text-white">
                {cvUrl ? 'Votre CV est opérationnel' : 'Aucun CV détecté'}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                {cvUrl ? 'Le fichier est accessible publiquement sur votre portfolio.' : 'Téléversez votre CV au format PDF.'}
              </p>
            </div>
            
            {cvUrl && (
              <div className="flex justify-center gap-6 pt-2">
                <a href={cvUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-electric-blue hover:underline text-sm font-medium">
                  <Eye size={16} /> Visualiser
                </a>
                <button onClick={handleDeleteCV} className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-medium">
                  <Trash2 size={16} /> Supprimer
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-black/5 dark:border-white/5"></div>

          {/* Zone d'Upload */}
          <div className="relative">
            <label className="block text-dark-bg dark:text-white font-semibold mb-4 text-center">
              Remplacer ou ajouter le fichier
            </label>
            
            <div className={`
              relative flex flex-col items-center justify-center px-6 py-10 border-2 border-dashed rounded-xl transition-all
              ${uploading ? 'opacity-50 cursor-not-allowed' : 'hover:border-electric-blue cursor-pointer border-gray-300 dark:border-white/10'}
            `}>
              <Upload className="h-10 w-10 text-gray-400 mb-4" />
              <div className="text-sm text-center">
                <label htmlFor="file-upload" className="cursor-pointer text-electric-blue font-bold hover:underline">
                  <span>Cliquez pour envoyer</span>
                  <input id="file-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileUpload} disabled={uploading} />
                </label>
                <p className="text-gray-500 mt-1">PDF uniquement (max 5 Mo)</p>
              </div>

              {uploading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 dark:bg-dark-secondary/80 rounded-xl">
                  <Loader2 className="w-8 h-8 animate-spin text-electric-blue mb-2" />
                  <span className="text-sm font-bold text-electric-blue">Synchronisation...</span>
                </div>
              )}
            </div>
          </div>

          {/* Messages de retour */}
          {message && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-4 rounded-lg flex items-center gap-3 border ${
                message.type === 'success' 
                ? 'bg-green-500/5 text-green-600 border-green-500/20' 
                : 'bg-red-500/5 text-red-600 border-red-500/20'
              }`}
            >
              {message.type === 'success' && <CheckCircle size={18} />}
              <p className="text-sm font-bold">{message.text}</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}