'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import type { ProjectStatus } from '@/types'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { Save, ArrowLeft, Image as ImageIcon, Trash2, ExternalLink, Github } from 'lucide-react'

// Options de statut (identiques à la liste)
const statusOptions: { value: ProjectStatus; label: string }[] = [
  { value: 'completed', label: 'Terminé' },
  { value: 'in-progress', label: 'En cours' },
  { value: 'planned', label: 'Planifié' },
]

export default function ProjectEditPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)

  // State du formulaire
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    long_description: '',
    demo_link: '',
    repo_link: '',
    tags: '',
    status: 'completed' as ProjectStatus,
    image_url: '',
  })

  // Récupération des données du projet
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('id', params.id)
          .single()

        if (error) throw error

        if (data) {
          setFormData({
            title: data.title || '',
            description: data.description || '',
            long_description: data.long_description || '',
            demo_link: data.demo_link || '',
            repo_link: data.repo_link || '',
            tags: data.tags ? data.tags.join(', ') : '',
            status: data.status || 'completed',
            image_url: data.image_url || '',
          })
        }
      } catch (error) {
        console.error('Erreur chargement projet:', error)
        router.push('/dashboard/projects') // Redirection si erreur
      } finally {
        setLoading(false)
      }
    }

    if (user?.id) fetchProject()
  }, [params.id, user?.id, router])

  // Gestion de l'upload d'image
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user?.id || !e.target.files?.[0]) return

    const file = e.target.files[0]
    setUploadingImage(true)

    try {
      // Supprimer l'ancienne image si elle existe
      if (formData.image_url) {
        const oldPath = formData.image_url.split('/').pop()
        if (oldPath) await supabase.storage.from('projects').remove([oldPath])
      }

      const fileName = `${user.id}-${Date.now()}-${Math.random()}`
      const { error: uploadError } = await supabase.storage
        .from('projects')
        .upload(fileName, file)

      if (uploadError) throw uploadError

      const publicUrl = supabase.storage
        .from('projects')
        .getPublicUrl(fileName).data.publicUrl

      setFormData(prev => ({ ...prev, image_url: publicUrl }))
    } catch (error) {
      console.error('Image upload error:', error)
    } finally {
      setUploadingImage(false)
    }
  }

  // Soumission du formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const projectData = {
        title: formData.title,
        description: formData.description,
        long_description: formData.long_description,
        demo_link: formData.demo_link || null,
        repo_link: formData.repo_link || null,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        status: formData.status,
        image_url: formData.image_url || null,
      }

      const { error } = await supabase
        .from('projects')
        .update(projectData)
        .eq('id', params.id)

      if (error) throw error

      router.push('/dashboard/projects') // Retour à la liste après succès
    } catch (error) {
      console.error('Update error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  // Suppression du projet
  const handleDelete = async () => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet définitivement ?')) return
    
    try {
        await supabase.from('projects').delete().eq('id', params.id)
        router.push('/dashboard/projects')
    } catch (error) {
        console.error('Delete error', error)
    }
  }

  if (loading) return <div className="p-12 text-center text-gray-400">Chargement du projet...</div>

  return (
    <div className="min-h-screen bg-dark-bg dark:bg-light-bg pb-20">
      
      {/* Header Sticky */}
      <div className="bg-dark-secondary dark:bg-light-secondary border-b border-dark-tertiary dark:border-light-secondary/20 sticky top-0 z-40 backdrop-blur-md bg-opacity-90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ArrowLeft size={18} className="mr-2" /> Retour
            </Button>
            <h1 className="text-xl font-bold text-white dark:text-dark-bg truncate max-w-[200px] sm:max-w-md">
              Éditer : {formData.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={handleDelete} className="text-red-500 hover:text-red-400">
                <Trash2 size={18} />
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              <Save size={18} className="mr-2" /> Enregistrer
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <form onSubmit={handleSubmit}>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
            
            {/* Colonne Gauche : Image & Status */}
            <div className="lg:col-span-1 space-y-6">
                
                {/* Image Card */}
                <div className="bg-dark-secondary dark:bg-light-secondary rounded-lg p-4 border border-dark-tertiary dark:border-light-secondary/20">
                    <label className="block text-white dark:text-dark-bg font-semibold mb-4">Aperçu visuel</label>
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-dark-tertiary/50 group">
                        {formData.image_url ? (
                            <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                <ImageIcon size={32} />
                            </div>
                        )}
                        
                        {/* Overlay Upload */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <label className="cursor-pointer bg-electric-blue text-white px-4 py-2 rounded-full font-medium hover:bg-blue-600 transition-colors flex items-center gap-2">
                                <ImageIcon size={16} />
                                {uploadingImage ? '...' : 'Changer'}
                                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} />
                            </label>
                        </div>
                    </div>
                </div>

                {/* Status Card */}
                <div className="bg-dark-secondary dark:bg-light-secondary rounded-lg p-4 border border-dark-tertiary dark:border-light-secondary/20">
                     <label className="block text-white dark:text-dark-bg font-semibold mb-2">Statut du projet</label>
                     <select
                        value={formData.status}
                        onChange={e => setFormData(prev => ({ ...prev, status: e.target.value as ProjectStatus }))}
                        className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg focus:ring-2 focus:ring-electric-blue outline-none"
                     >
                        {statusOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                     </select>
                </div>

                 {/* Links Card */}
                 <div className="bg-dark-secondary dark:bg-light-secondary rounded-lg p-4 border border-dark-tertiary dark:border-light-secondary/20 space-y-4">
                     <label className="block text-white dark:text-dark-bg font-semibold">Liens</label>
                     
                     <div className="relative">
                        <ExternalLink size={16} className="absolute left-3 top-3 text-gray-500" />
                        <input 
                            type="url" 
                            placeholder="Lien Démo"
                            value={formData.demo_link}
                            onChange={e => setFormData(prev => ({ ...prev, demo_link: e.target.value }))}
                            className="w-full pl-10 pr-4 py-2 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg text-sm focus:ring-1 focus:ring-electric-blue outline-none"
                        />
                     </div>

                     <div className="relative">
                        <Github size={16} className="absolute left-3 top-3 text-gray-500" />
                        <input 
                            type="url" 
                            placeholder="Lien GitHub"
                            value={formData.repo_link}
                            onChange={e => setFormData(prev => ({ ...prev, repo_link: e.target.value }))}
                            className="w-full pl-10 pr-4 py-2 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg text-sm focus:ring-1 focus:ring-electric-blue outline-none"
                        />
                     </div>
                </div>

            </div>

            {/* Colonne Droite : Détails Textuels */}
            <div className="lg:col-span-2 space-y-6">
                
                <div className="bg-dark-secondary dark:bg-light-secondary rounded-lg p-6 border border-dark-tertiary dark:border-light-secondary/20 space-y-6">
                    
                    {/* Title */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Nom du projet</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full px-4 py-3 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg text-lg font-bold focus:ring-2 focus:ring-electric-blue outline-none"
                            placeholder="Mon super projet..."
                        />
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Technologies</label>
                        <input
                            type="text"
                            value={formData.tags}
                            onChange={e => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                            className="w-full px-4 py-2 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg focus:ring-1 focus:ring-electric-blue outline-none"
                            placeholder="React, Next.js, TypeScript..."
                        />
                    </div>

                    {/* Short Description */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Description courte (Grille)</label>
                        <textarea
                            rows={3}
                            value={formData.description}
                            onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            className="w-full px-4 py-2 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg focus:ring-1 focus:ring-electric-blue outline-none resize-none"
                        />
                    </div>

                    {/* Long Description */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Description détaillée (Page Projet)</label>
                        <textarea
                            rows={10}
                            value={formData.long_description}
                            onChange={e => setFormData(prev => ({ ...prev, long_description: e.target.value }))}
                            className="w-full px-4 py-2 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg focus:ring-1 focus:ring-electric-blue outline-none resize-none font-mono text-sm"
                            placeholder="Utilisez du Markdown si vous le souhaitez..."
                        />
                    </div>

                </div>
            </div>

        </motion.div>
        </form>
      </div>
    </div>
  )
}