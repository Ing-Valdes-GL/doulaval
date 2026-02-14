'use client'

import { Github, Linkedin, Twitter } from 'lucide-react'

export function SocialForm({ links, onChange }: any) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Github className="text-gray-400" />
        <input 
          placeholder="URL GitHub" 
          value={links.github} 
          onChange={(e) => onChange('github', e.target.value)}
        />
      </div>
      <div className="flex items-center gap-4">
        <Linkedin className="text-blue-500" />
        <input 
          placeholder="URL LinkedIn" 
          value={links.linkedin} 
          onChange={(e) => onChange('linkedin', e.target.value)}
        />
      </div>
      <div className="flex items-center gap-4">
        <Twitter className="text-blue-400" />
        <input 
          placeholder="URL Twitter" 
          value={links.twitter} 
          onChange={(e) => onChange('twitter', e.target.value)}
        />
      </div>
    </div>
  )
}