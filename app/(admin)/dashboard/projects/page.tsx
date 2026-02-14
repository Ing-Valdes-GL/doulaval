'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useProjects } from '@/hooks/useProjects'
import { supabase } from '@/lib/supabase'
import type { Project, ProjectStatus } from '@/types'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Upload, Image as ImageIcon } from 'lucide-react'

const statusOptions: { value: ProjectStatus; label: string }[] = [
  { value: 'completed', label: 'Terminé' },
  { value: 'in-progress', label: 'En cours' },
  { value: 'planned', label: 'Planifié' },
]

interface ProjectFormData {
  title: string
  description: string
  long_description: string
  demo_link: string
  repo_link: string
  tags: string
  status: ProjectStatus
  image_url?: string
}

const emptyForm: ProjectFormData = {
  title: '',
  description: '',
  long_description: '',
  demo_link: '',
  repo_link: '',
  tags: '',
  status: 'completed',
}

export default function ProjectsPage() {
  const { user } = useAuth()
  const { projects, loading, createProject, updateProject, deleteProject } =
    useProjects(user?.id)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<ProjectFormData>(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)

  const handleOpenModal = (project?: Project) => {
    if (project) {
      setEditingId(project.id)
      setFormData({
        title: project.title,
        description: project.description || '',
        long_description: project.long_description || '',
        demo_link: project.demo_link || '',
        repo_link: project.repo_link || '',
        tags: project.tags?.join(', ') || '',
        status: project.status,
        image_url: project.image_url || '',
      })
    } else {
      setEditingId(null)
      setFormData(emptyForm)
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingId(null)
    setFormData(emptyForm)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user?.id || !e.target.files?.[0]) return

    const file = e.target.files[0]
    setUploadingImage(true)

    try {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user?.id) return

    setSubmitting(true)
    try {
      const projectData = {
        user_id: user.id,
        title: formData.title,
        description: formData.description,
        long_description: formData.long_description,
        demo_link: formData.demo_link || null,
        repo_link: formData.repo_link || null,
        tags: formData.tags
          .split(',')
          .map(t => t.trim())
          .filter(Boolean),
        status: formData.status,
        image_url: formData.image_url || null,
      }

      if (editingId) {
        await updateProject(editingId, projectData)
      } else {
        await createProject(projectData as any)
      }

      handleCloseModal()
    } catch (error) {
      console.error('Submit error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr ?')) return
    try {
      await deleteProject(id)
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg dark:bg-light-bg">
      {/* Header */}
      <div className="bg-dark-secondary dark:bg-light-secondary border-b border-dark-tertiary dark:border-light-secondary/20 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white dark:text-dark-bg">
            Mes Projets
          </h1>
          <Button
            variant="primary"
            onClick={() => handleOpenModal()}
          >
            <Plus size={16} className="mr-2" />
            Ajouter un projet
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center text-gray-400">Chargement...</div>
        ) : projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 mb-4">Aucun projet pour l'instant</p>
            <Button
              variant="outline"
              onClick={() => handleOpenModal()}
            >
              <Plus size={16} className="mr-2" />
              Créer votre premier projet
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map(project => (
              <Card key={project.id} className="flex flex-col">
                {project.image_url && (
                  <div className="relative h-40 -m-6 mb-4 rounded-t-lg overflow-hidden">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <h3 className="font-bold text-white dark:text-dark-bg mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 dark:text-gray-600 mb-2 flex-grow">
                  {project.description}
                </p>
                <span className="inline-block text-xs px-2 py-1 bg-electric-blue/10 text-electric-blue rounded mb-4">
                  {statusOptions.find(s => s.value === project.status)?.label}
                </span>
                <div className="flex gap-2 pt-4 border-t border-dark-tertiary dark:border-light-secondary/20">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleOpenModal(project)}
                  >
                    <Edit size={14} />
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleDelete(project.id)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </Card>
            ))}
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingId ? 'Modifier le projet' : 'Nouveau projet'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Image du projet
            </label>
            <div className="flex items-end gap-4">
              {formData.image_url && (
                <img
                  src={formData.image_url}
                  alt="Preview"
                  className="w-20 h-20 rounded-lg object-cover"
                />
              )}
              <label className="flex items-center gap-2 px-4 py-2 bg-electric-blue/10 border border-electric-blue/50 rounded-lg cursor-pointer hover:bg-electric-blue/20">
                <ImageIcon size={16} />
                <span className="text-sm font-medium text-electric-blue">
                  {uploadingImage ? 'Upload...' : 'Télécharger'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Titre *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={e =>
                setFormData(prev => ({ ...prev, title: e.target.value }))
              }
              placeholder="Titre du projet"
              required
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Description courte *
            </label>
            <textarea
              value={formData.description}
              onChange={e =>
                setFormData(prev => ({ ...prev, description: e.target.value }))
              }
              placeholder="Description brève (visible sur la grille)"
              required
              rows={2}
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg resize-none"
            />
          </div>

          {/* Long Description */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Description longue
            </label>
            <textarea
              value={formData.long_description}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  long_description: e.target.value,
                }))
              }
              placeholder="Description détaillée (visible sur la page du projet)"
              rows={4}
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg resize-none"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Statut
            </label>
            <select
              value={formData.status}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  status: e.target.value as ProjectStatus,
                }))
              }
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Technologies (séparées par des virgules)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={e =>
                setFormData(prev => ({ ...prev, tags: e.target.value }))
              }
              placeholder="React, Next.js, Tailwind, etc."
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            />
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white dark:text-dark-bg font-semibold mb-2">
                Lien démo
              </label>
              <input
                type="url"
                value={formData.demo_link}
                onChange={e =>
                  setFormData(prev => ({ ...prev, demo_link: e.target.value }))
                }
                placeholder="https://..."
                className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
              />
            </div>
            <div>
              <label className="block text-white dark:text-dark-bg font-semibold mb-2">
                Lien repo
              </label>
              <input
                type="url"
                value={formData.repo_link}
                onChange={e =>
                  setFormData(prev => ({ ...prev, repo_link: e.target.value }))
                }
                placeholder="https://github.com/..."
                className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-2 pt-4 border-t border-dark-tertiary dark:border-light-secondary/20">
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
            >
              {editingId ? 'Mettre à jour' : 'Créer le projet'}
            </Button>
            <Button type="button" variant="ghost" onClick={handleCloseModal}>
              Annuler
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}