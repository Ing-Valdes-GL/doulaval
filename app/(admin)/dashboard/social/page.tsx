'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useSocialLinks } from '@/hooks/useSocialLinks'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react'
import { getPlatformIcon } from '@/lib/utils'
import * as LucideIcons from 'lucide-react'

interface SocialFormData {
  platform_name: string
  url: string
}

const emptyForm: SocialFormData = {
  platform_name: '',
  url: '',
}

export default function SocialPage() {
  const { user } = useAuth()
  const { socialLinks, loading, createSocialLink, updateSocialLink, deleteSocialLink } =
    useSocialLinks(user?.id)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<SocialFormData>(emptyForm)
  const [submitting, setSubmitting] = useState(false)

  const handleOpenModal = (link?: any) => {
    if (link) {
      setEditingId(link.id)
      setFormData({
        platform_name: link.platform_name,
        url: link.url,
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user?.id) return

    setSubmitting(true)
    try {
      const socialData = {
        user_id: user.id,
        ...formData,
      }

      if (editingId) {
        await updateSocialLink(editingId, socialData)
      } else {
        await createSocialLink(socialData as any)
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
      await deleteSocialLink(id)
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
            Réseaux Sociaux
          </h1>
          <Button
            variant="primary"
            onClick={() => handleOpenModal()}
          >
            <Plus size={16} className="mr-2" />
            Ajouter un réseau
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center text-gray-400">Chargement...</div>
        ) : socialLinks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 mb-4">Aucun réseau social pour l'instant</p>
            <Button
              variant="outline"
              onClick={() => handleOpenModal()}
            >
              <Plus size={16} className="mr-2" />
              Ajouter votre premier réseau
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {socialLinks.map((link, idx) => {
              const iconName = getPlatformIcon(link.url)
              const IconComponent =
                (LucideIcons[iconName as keyof typeof LucideIcons] || LucideIcons.Link) as any

              return (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="flex flex-col h-full">
                    <div className="flex items-start gap-3 mb-4">
                      <IconComponent size={24} className="text-electric-blue flex-shrink-0" />
                      <div className="flex-grow">
                        <h3 className="font-bold text-white dark:text-dark-bg">
                          {link.platform_name}
                        </h3>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-gray-400 dark:text-gray-600 hover:text-electric-blue break-all"
                        >
                          {link.url}
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-3 border-t border-dark-tertiary dark:border-light-secondary/20 mt-auto">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-electric-blue/10 hover:bg-electric-blue/20 text-electric-blue rounded text-sm transition-all"
                      >
                        <ExternalLink size={14} />
                        Visiter
                      </a>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleOpenModal(link)}
                      >
                        <Edit size={14} />
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleDelete(link.id)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingId ? 'Modifier le réseau' : 'Nouveau réseau social'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Platform Name */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Nom du réseau *
            </label>
            <input
              type="text"
              value={formData.platform_name}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  platform_name: e.target.value,
                }))
              }
              placeholder="ex: GitHub"
              required
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            />
          </div>

          {/* URL */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              URL *
            </label>
            <input
              type="url"
              value={formData.url}
              onChange={e =>
                setFormData(prev => ({ ...prev, url: e.target.value }))
              }
              placeholder="https://..."
              required
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            />
          </div>

          {/* Submit */}
          <div className="flex gap-2 pt-4 border-t border-dark-tertiary dark:border-light-secondary/20">
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
            >
              {editingId ? 'Mettre à jour' : 'Ajouter le réseau'}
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