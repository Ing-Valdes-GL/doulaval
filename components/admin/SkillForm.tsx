'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function SkillForm({ onAdd }: { onAdd: (skill: any) => void }) {
  const [skill, setSkill] = useState({ name: '', category: 'Frontend', level: 80 })

  return (
    <div className="card-glass space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input 
          placeholder="Nom (ex: Next.js)" 
          value={skill.name}
          onChange={(e) => setSkill({...skill, name: e.target.value})}
        />
        <select value={skill.category} onChange={(e) => setSkill({...skill, category: e.target.value})}>
          <option>Frontend</option>
          <option>Backend</option>
          <option>Tools</option>
          <option>Design</option>
        </select>
        <input 
          type="number" 
          placeholder="Niveau %" 
          value={skill.level}
          onChange={(e) => setSkill({...skill, level: parseInt(e.target.value)})}
        />
      </div>
      <Button onClick={() => onAdd(skill)} variant="outline" className="w-full">
        <Plus size={18} className="mr-2" /> Ajouter la compétence
      </Button>
    </div>
  )
}