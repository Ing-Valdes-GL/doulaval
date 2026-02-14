'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

// 1. Définition de l'interface pour accepter les données de page.tsx
interface HeroProps {
  name: string
  title: string
  bio: string
  avatar?: string
  cv_url?: string
}

// 2. Ajout des props dans la signature de la fonction
function Hero({ name, title, bio, avatar, cv_url }: HeroProps) {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeInOut' as const },
    },
  }

  return (
    <section className="min-h-[80vh] flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradient decorative */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-electric-blue/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-electric-blue/5 rounded-full blur-3xl opacity-30" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center"
      >
        {/* Avatar dynamique via Props */}
        {avatar && (
          <motion.div variants={itemVariants} className="mb-8 flex justify-center">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-electric-blue shadow-electric">
              <Image
                src={avatar}
                alt={name || 'Avatar'}
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        )}

        {/* Title dynamique via Props */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4"
        >
          <span className="text-white dark:text-dark-bg">
            {name}
          </span>
          <br />
          <span className="bg-gradient-electric bg-clip-text text-transparent">
            {title}
          </span>
        </motion.h1>

        {/* Bio dynamique via Props */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-gray-400 dark:text-gray-600 mb-8 max-w-2xl mx-auto"
        >
          {bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-electric-blue hover:bg-electric-blue-dark text-white rounded-lg font-medium transition-all shadow-electric hover:shadow-lg"
          >
            Voir mes projets
          </a>
          
          {cv_url && (
            <a
              href={cv_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white rounded-lg font-medium transition-all"
            >
              Télécharger mon CV
            </a>
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero