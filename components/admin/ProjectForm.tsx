'use client'

import { useState } from 'react'
import { ProjectStatus } from '@/types'
import { Button } from '@/components/ui/Button'
import { Upload } from 'lucide-react'

export function ProjectForm({ initialData, onSave, uploading }: any) {
  const [formData, setFormData] = useState(initialData)

  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSave(formData); }}>
      <div>
        <label>Titre du projet</label>
        <input 
          type="text" 
          value={formData.title} 
          onChange={(e) => setFormData({...formData, title: e.target.value})} 
          required 
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>Statut</label>
          <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as ProjectStatus})}>
            <option value="completed">Terminé</option>
            <option value="in-progress">En cours</option>
            <option value="planned">Planifié</option>
          </select>
        </div>
        <div>
          <label>Tags (séparés par virgules)</label>
          <input 
            type="text" 
            value={formData.tags} 
            onChange={(e) => setFormData({...formData, tags: e.target.value})} 
          />
        </div>
      </div>
      <div>
        <label>Description courte</label>
        <textarea 
          value={formData.description} 
          onChange={(e) => setFormData({...formData, description: e.target.value})} 
        />
      </div>
      <Button type="submit" variant="primary" loading={uploading}>Valider le projet</Button>
    </form>
  )
}