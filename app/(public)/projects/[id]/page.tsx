'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Project } from '@/types'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ExternalLink, Github, ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function ProjectDetail() {
  const params = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('id', params.id as string)
          .single()

        if (error) throw error
        setProject(data)
      } catch (error) {
        console.error('Erreur lors de la récupération du projet:', error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) fetchProject()
  }, [params.id])

  if (loading) {
    return (
      <main className="min-h-screen bg-light-bg dark:bg-dark-bg transition-colors">
        <Navbar />
        <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-electric-blue" />
          <div className="text-gray-500 dark:text-gray-400 font-medium">Chargement du projet...</div>
        </div>
        <Footer />
      </main>
    )
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-light-bg dark:bg-dark-bg transition-colors">
        <Navbar />
        <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
          <div className="text-2xl font-bold text-gray-400">Projet introuvable</div>
          <Link href="/#projects" className="text-electric-blue hover:underline">
            Retourner à l'accueil
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="bg-light-bg dark:bg-dark-bg transition-colors duration-300">
      <Navbar />
      
      <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          
          {/* Back Button */}
          <Link href="/#projects">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: -4 }}
              className="flex items-center gap-2 text-electric-blue hover:text-blue-600 transition-colors mb-8 group font-medium"
            >
              <ArrowLeft size={20} />
              <span>Retour aux projets</span>
            </motion.button>
          </Link>

          {/* Hero Image */}
          {project.image_url && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative h-64 md:h-[450px] rounded-2xl overflow-hidden mb-12 shadow-2xl border border-black/5 dark:border-white/5"
            >
              <Image
                src={project.image_url}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          )}

          {/* Header Info */}
          <div className="space-y-6 mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold text-dark-bg dark:text-white"
            >
              {project.title}
            </motion.h1>

            {/* Status Badge avec couleurs dynamiques */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${
                  project.status === 'completed'
                    ? 'bg-green-500/10 text-green-600 border-green-500/20'
                    : project.status === 'in-progress'
                      ? 'bg-orange-500/10 text-orange-600 border-orange-500/20'
                      : 'bg-red-500/10 text-red-600 border-red-500/20'
                }`}
              >
                {/* Petit point animé */}
                <span className={`w-2 h-2 rounded-full animate-pulse ${
                  project.status === 'completed' ? 'bg-green-500' :
                  project.status === 'in-progress' ? 'bg-orange-500' :
                  'bg-red-500'
                }`} />
                
                {project.status === 'completed' ? 'Projet Terminé' : 
                 project.status === 'in-progress' ? 'Développement en cours' : 
                 'Phase de planification'}
              </span>
            </motion.div>
          </div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-xl font-bold text-dark-bg dark:text-white mb-4">À propos du projet</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 whitespace-pre-wrap leading-relaxed">
              {project.long_description || project.description}
            </p>
          </motion.div>

          {/* Technologies */}
          {project.tags && project.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-12 p-6 bg-white dark:bg-dark-secondary rounded-2xl border border-black/5 dark:border-white/5"
            >
              <h2 className="text-xl font-bold mb-4 text-dark-bg dark:text-white">
                Technologies & Outils
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gray-100 dark:bg-dark-tertiary text-gray-700 dark:text-gray-300 rounded-xl text-sm font-semibold border border-transparent hover:border-electric-blue transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-black/5 dark:border-white/5"
          >
            {project.demo_link && (
              <a
                href={project.demo_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 bg-electric-blue text-white rounded-xl font-bold transition-all shadow-lg shadow-electric-blue/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                <ExternalLink size={20} />
                Voir la démo en direct
              </a>
            )}
            {project.repo_link && (
              <a
                href={project.repo_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-electric-blue text-electric-blue dark:text-electric-blue rounded-xl font-bold hover:bg-electric-blue/5 transition-all active:scale-[0.98]"
              >
                <Github size={20} />
                Explorer le code
              </a>
            )}
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}