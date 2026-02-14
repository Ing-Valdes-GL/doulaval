'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useSkills } from '@/hooks/useSkills'
import type { SkillCategory } from '@/types'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2 } from 'lucide-react'
import * as LucideIcons from 'lucide-react'

const categoryLabels: Record<SkillCategory, string> = {
  language: 'Langages',
  framework: 'Frameworks',
  tool: 'Outils',
  database: 'Bases de données',
}

const categoryOptions: SkillCategory[] = ['language', 'framework', 'tool', 'database']

// Liste des icônes disponibles
const iconOptions = [
  'Code', 'Database', 'Zap', 'Package', 'GitBranch', 'Layers',
  'Palette', 'Cpu', 'BarChart3', 'Shield', 'BookOpen', 'Bell'
]

interface SkillFormData {
  name: string
  category: SkillCategory
  icon_name: string
  proficiency: number
}

const emptyForm: SkillFormData = {
  name: '',
  category: 'language',
  icon_name: 'Code',
  proficiency: 3,
}

export default function SkillsPage() {
  const { user } = useAuth()
  const { skills, loading, createSkill, updateSkill, deleteSkill } = useSkills(user?.id)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<SkillFormData>(emptyForm)
  const [submitting, setSubmitting] = useState(false)

  const handleOpenModal = (skill?: any) => {
    if (skill) {
      setEditingId(skill.id)
      setFormData({
        name: skill.name,
        category: skill.category,
        icon_name: skill.icon_name || 'Code',
        proficiency: skill.proficiency || 3,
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
      const skillData = {
        user_id: user.id,
        ...formData,
      }

      if (editingId) {
        await updateSkill(editingId, skillData)
      } else {
        await createSkill(skillData as any)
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
      await deleteSkill(id)
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  const groupedSkills: Record<SkillCategory, any[]> = {
    language: [],
    framework: [],
    tool: [],
    database: [],
  }

  skills.forEach(skill => {
    groupedSkills[skill.category].push(skill)
  })

  return (
    <div className="min-h-screen bg-dark-bg dark:bg-light-bg">
      {/* Header */}
      <div className="bg-dark-secondary dark:bg-light-secondary border-b border-dark-tertiary dark:border-light-secondary/20 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white dark:text-dark-bg">
            Compétences
          </h1>
          <Button
            variant="primary"
            onClick={() => handleOpenModal()}
          >
            <Plus size={16} className="mr-2" />
            Ajouter une compétence
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center text-gray-400">Chargement...</div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {categoryOptions.map(category => {
              const categorySkills = groupedSkills[category]
              return (
                <div key={category}>
                  <h2 className="text-xl font-bold text-electric-blue mb-4">
                    {categoryLabels[category]}
                  </h2>
                  {categorySkills.length === 0 ? (
                    <p className="text-gray-400 text-sm">
                      Aucune compétence dans cette catégorie
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categorySkills.map(skill => {
                        const IconComponent =
                          LucideIcons[skill.icon_name as keyof typeof LucideIcons] as React.ComponentType<any>
                        return (
                          <Card key={skill.id}>
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                {IconComponent && (
                                  <IconComponent size={24} className="text-electric-blue" />
                                )}
                                <h3 className="font-bold text-white dark:text-dark-bg">
                                  {skill.name}
                                </h3>
                              </div>
                            </div>
                            <div className="flex gap-1 mb-4">
                              {[...Array(5)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`h-2 w-2 rounded-full ${
                                    i < skill.proficiency
                                      ? 'bg-electric-blue'
                                      : 'bg-dark-tertiary'
                                  }`}
                                />
                              ))}
                            </div>
                            <div className="flex gap-2 pt-3 border-t border-dark-tertiary dark:border-light-secondary/20">
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => handleOpenModal(skill)}
                              >
                                <Edit size={14} />
                              </Button>
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => handleDelete(skill.id)}
                              >
                                <Trash2 size={14} />
                              </Button>
                            </div>
                          </Card>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingId ? 'Modifier la compétence' : 'Nouvelle compétence'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Nom *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={e =>
                setFormData(prev => ({ ...prev, name: e.target.value }))
              }
              placeholder="ex: React"
              required
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Catégorie
            </label>
            <select
              value={formData.category}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  category: e.target.value as SkillCategory,
                }))
              }
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            >
              {categoryOptions.map(cat => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat]}
                </option>
              ))}
            </select>
          </div>

          {/* Icon */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Icône
            </label>
            <select
              value={formData.icon_name}
              onChange={e =>
                setFormData(prev => ({ ...prev, icon_name: e.target.value }))
              }
              className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg"
            >
              {iconOptions.map(icon => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </div>

          {/* Proficiency */}
          <div>
            <label className="block text-white dark:text-dark-bg font-semibold mb-2">
              Niveau de maîtrise (1-5)
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={formData.proficiency}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  proficiency: parseInt(e.target.value),
                }))
              }
              className="w-full"
            />
            <div className="flex gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`h-2 w-4 rounded-full ${
                    i < formData.proficiency
                      ? 'bg-electric-blue'
                      : 'bg-dark-tertiary'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-2 pt-4 border-t border-dark-tertiary dark:border-light-secondary/20">
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
            >
              {editingId ? 'Mettre à jour' : 'Créer la compétence'}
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