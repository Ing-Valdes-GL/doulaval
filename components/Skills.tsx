'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import type { Skill, SkillCategory } from '@/types'
import * as LucideIcons from 'lucide-react'

const categoryLabels: Record<SkillCategory, string> = {
  language: 'Langages',
  framework: 'Frameworks',
  tool: 'Outils',
  database: 'Bases de données',
}

const categoryOrder: SkillCategory[] = ['language', 'framework', 'tool', 'database']

 function Skills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSkills = async () => {
      const { data } = await supabase
        .from('skills')
        .select('*')
        .order('category', { ascending: true })

      setSkills(data || [])
      setLoading(false)
    }

    fetchSkills()
  }, [])

  const groupedSkills: Record<SkillCategory, Skill[]> = {
    language: [],
    framework: [],
    tool: [],
    database: [],
  }

  skills.forEach(skill => {
    groupedSkills[skill.category].push(skill)
  })

  if (loading) {
    return <div className="h-96 flex items-center justify-center text-gray-400">Chargement...</div>
  }

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-bold mb-16 text-center"
      >
        <span className="text-white dark:text-dark-bg">Mes </span>
        <span className="bg-gradient-electric bg-clip-text text-transparent">Compétences</span>
      </motion.h2>

      <div className="space-y-12">
        {categoryOrder.map(category => {
          const categorySkills = groupedSkills[category]
          if (categorySkills.length === 0) return null

          return (
            <div key={category}>
              <h3 className="text-lg font-semibold text-electric-blue mb-4">
                {categoryLabels[category]}
              </h3>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
              >
                {categorySkills.map((skill, idx) => {
                  let Icon: React.ComponentType<any> | null = null
                  if (skill.icon_name) {
                    const IconComponent =
                      LucideIcons[skill.icon_name as keyof typeof LucideIcons]
                    if (typeof IconComponent === 'object' && IconComponent !== null && 'render' in IconComponent) {
                      Icon = IconComponent as unknown as React.ComponentType<any>
                    }
                  }

                  return (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                      whileHover={{ scale: 1.05, y: -4 }}
                      className="bg-dark-secondary dark:bg-light-secondary rounded-lg p-4 border border-dark-tertiary dark:border-light-secondary/20 hover:border-electric-blue/50 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-2">
                        {Icon && (
                          <Icon size={20} className="text-electric-blue flex-shrink-0" />
                        )}
                        <span className="text-sm font-medium text-white dark:text-dark-bg group-hover:text-electric-blue transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      {skill.proficiency && (
                        <div className="mt-2 flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`h-1 w-1 rounded-full ${
                                i < skill.proficiency
                                  ? 'bg-electric-blue'
                                  : 'bg-dark-tertiary'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          )
        })}
      </div>
    </section>
  )
} 
export default Skills