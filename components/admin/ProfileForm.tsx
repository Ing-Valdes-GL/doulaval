'use client'

import { useState } from 'react'
import { Save } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface ProfileFormProps {
  initialData: { full_name: string; title: string; bio: string }
  onSave: (data: any) => Promise<void>
}

export function ProfileForm({ initialData, onSave }: ProfileFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState(initialData)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await onSave(formData)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label>Nom complet</label>
        <input
          type="text"
          value={formData.full_name}
          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          placeholder="Ex: Valdes Lagoung"
        />
      </div>
      <div>
        <label>Titre professionnel</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Ex: Développeur Full-Stack"
        />
      </div>
      <div>
        <label>Biographie</label>
        <textarea
          rows={4}
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          placeholder="Parlez de vous..."
          className="resize-none"
        />
      </div>
      <Button type="submit" variant="primary" loading={loading} className="w-full">
        <Save size={18} className="mr-2" /> Enregistrer le profil
      </Button>
    </form>
  )
}