'use client'

import { useState } from 'react'
import { FileText, Upload, CheckCircle } from 'lucide-react'

export function UploadCV({ currentFile, onUpload }: any) {
  const [isOver, setIsOver] = useState(false)

  return (
    <label 
      onDragOver={(e) => { e.preventDefault(); setIsOver(true); }}
      onDragLeave={() => setIsOver(false)}
      className={`
        relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all cursor-pointer
        ${isOver ? 'border-electric-blue bg-electric-blue/10' : 'border-dark-tertiary hover:border-electric-blue/50'}
      `}
    >
      <input type="file" className="hidden" accept=".pdf" onChange={(e) => onUpload(e.target.files?.[0])} />
      
      {currentFile ? (
        <CheckCircle size={40} className="text-green-500 mb-2" />
      ) : (
        <FileText size={40} className="text-gray-500 mb-2" />
      )}
      
      <p className="font-medium text-white dark:text-dark-bg">
        {currentFile ? 'CV déjà présent' : 'Cliquez ou glissez votre CV (PDF)'}
      </p>
      <span className="text-xs text-gray-500 mt-1">Format PDF uniquement (max 5MB)</span>
    </label>
  )
}