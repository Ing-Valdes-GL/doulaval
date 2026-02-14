'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import type { Project } from '@/types'
import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'

function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from('projects')
        .select('*')
        .eq('status', 'completed')
        .order('created_at', { ascending: false })

      setProjects(data || [])
      setLoading(false)
    }

    fetchProjects()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  if (loading) {
    return <div className="h-96 flex items-center justify-center text-gray-400">Chargement...</div>
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-bold mb-16 text-center"
      >
        <span className="text-white dark:text-dark-bg">Mes </span>
        <span className="bg-gradient-electric bg-clip-text text-transparent">Projets</span>
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="group"
          >
            <Link href={`/projects/${project.id}`}>
              <div className="bg-dark-secondary dark:bg-light-secondary rounded-lg overflow-hidden border border-dark-tertiary dark:border-light-secondary/20 hover:border-electric-blue/50 transition-all h-full flex flex-col cursor-pointer">
                {/* Image */}
                {project.image_url && (
                  <div className="relative h-48 overflow-hidden bg-dark-tertiary dark:bg-light-secondary/50">
                    <Image
                      src={project.image_url}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white dark:text-dark-bg mb-2 group-hover:text-electric-blue transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 dark:text-gray-600 text-sm flex-grow mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 bg-electric-blue/10 text-electric-blue rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Links */}
                  <div className="flex gap-3 pt-4 border-t border-dark-tertiary dark:border-light-secondary/20">
                    {project.demo_link && (
                      <a
                        href={project.demo_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-electric-blue hover:text-electric-blue-dark transition-colors text-sm"
                        onClick={e => e.stopPropagation()}
                      >
                        <ExternalLink size={16} />
                        Démo
                      </a>
                    )}
                    {project.repo_link && (
                      <a
                        href={project.repo_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-electric-blue hover:text-electric-blue-dark transition-colors text-sm"
                        onClick={e => e.stopPropagation()}
                      >
                        <Github size={16} />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
} 
export default Projects