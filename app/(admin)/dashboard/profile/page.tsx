'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { motion } from 'framer-motion'
import { Upload, Save, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

export default function ProfilePage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  
  const [formData, setFormData] = useState({
    full_name: '',
    title: '',
    bio: '',
  })

  // 1. Charger les données au démarrage
  useEffect(() => {
    const fetchInitialData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle() // Évite l'erreur "Cannot coerce" si la ligne est absente

        if (data) {
          setProfile(data)
          setFormData({
            full_name: data.full_name || '',
            title: data.title || '',
            bio: data.bio || '',
          })
        }
      }
    }
    fetchInitialData()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // 2. Sauvegarde avec UPSERT (Gestion automatique Création / Modification)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId) return

    setLoading(true)
    setStatus(null)
    
    try {
      const { data, error } = await supabase
        .from('profiles')
        .upsert({
          id: userId, // Identifiant unique pour l'upsert
          full_name: formData.full_name,
          title: formData.title,
          bio: formData.bio,
          updated_at: new Date().toISOString()
        })
        .select()
        .single()

      if (error) throw error
      
      setProfile(data)
      setStatus({ type: 'success', text: 'Profil enregistré avec succès !' })
      setTimeout(() => setStatus(null), 3000)
    } catch (error: any) {
      console.error('Erreur SQL:', error)
      setStatus({ type: 'error', text: 'Erreur : Vérifiez vos politiques RLS (Insert/Update).' })
    } finally {
      setLoading(false)
    }
  }

  // 3. Upload de la photo de profil
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!userId || !e.target.files?.[0]) return

    const file = e.target.files[0]
    setUploadingAvatar(true)

    try {
      const fileName = `${userId}-${Date.now()}.png`
      
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName)

      const { error: dbError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', userId)

      if (dbError) throw dbError

      setProfile({ ...profile, avatar_url: publicUrl })
      setStatus({ type: 'success', text: 'Photo mise à jour !' })
    } catch (error) {
      setStatus({ type: 'error', text: "Erreur lors de l'envoi de la photo." })
    } finally {
      setUploadingAvatar(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <motion.form 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-dark-secondary rounded-2xl p-8 shadow-xl border border-black/5 dark:border-white/5 space-y-8"
        >
          <h2 className="text-3xl font-bold text-dark-bg dark:text-white">Mon Profil</h2>

          {/* Section Photo */}
          <div className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-dark-tertiary rounded-xl border border-black/5 dark:border-white/5">
            <div className="relative w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden border-2 border-electric-blue/20">
               {profile?.avatar_url ? (
                 <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold">LV</div>
               )}
            </div>
            <div className="flex flex-col gap-2">
              <label className="cursor-pointer bg-electric-blue text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 transition-all flex items-center gap-2">
                {uploadingAvatar ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload size={16} />}
                Changer la photo
                <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} disabled={uploadingAvatar} />
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400">JPG, PNG ou WebP (Max 2Mo)</p>
            </div>
          </div>

          {/* Formulaire */}
          <div className="grid gap-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Nom complet</label>
              <input 
                name="full_name" 
                value={formData.full_name} 
                onChange={handleInputChange} 
                placeholder="Ex: Doungmo Lagoung Valdes"
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-white/10 dark:bg-dark-bg dark:text-white outline-none focus:ring-2 focus:ring-electric-blue transition-all" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Titre professionnel</label>
              <input 
                name="title" 
                value={formData.title} 
                onChange={handleInputChange} 
                placeholder="Ex: Développeur Full-Stack"
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-white/10 dark:bg-dark-bg dark:text-white outline-none focus:ring-2 focus:ring-electric-blue transition-all" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Bio</label>
              <textarea 
                name="bio" 
                rows={4} 
                value={formData.bio} 
                onChange={handleInputChange} 
                placeholder="Décrivez votre parcours..."
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-white/10 dark:bg-dark-bg dark:text-white outline-none focus:ring-2 focus:ring-electric-blue transition-all resize-none" 
              />
            </div>
          </div>

          {/* Message de statut */}
          {status && (
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className={`p-4 rounded-xl flex items-center gap-3 text-sm font-bold border ${
                status.type === 'success' 
                ? 'bg-green-500/10 text-green-600 border-green-500/20' 
                : 'bg-red-500/10 text-red-600 border-red-500/20'
              }`}
            >
              {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              {status.text}
            </motion.div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-electric-blue text-white p-4 rounded-xl font-bold hover:shadow-lg hover:shadow-electric-blue/20 active:scale-[0.98] disabled:opacity-50 transition-all"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save size={20} /> Enregistrer le profil</>}
          </button>
        </motion.form>
      </div>
    </div>
  )
}
