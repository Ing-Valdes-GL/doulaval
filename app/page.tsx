'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

// Importations corrigées
import Hero from '@/components/Hero'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import SocialLinks from '@/components/SocialLinks'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/Button'

// Icones
import { FileText, ArrowRight } from 'lucide-react'

export default function Home() {
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPublicProfile = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .maybeSingle() // Changé .single() en .maybeSingle() pour éviter le crash si vide

        if (error) throw error
        if (data) setProfile(data)
      } catch (err) {
        console.error("Erreur lors de la récupération du profil:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchPublicProfile()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-electric-blue border-t-transparent rounded-full animate-spin"></div>
          <p className="text-electric-blue font-mono animate-pulse">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="relative min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-300">
      {/* Background Électrique (Vivant) */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-electric-blue/15 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section id="home">
        <Hero 
          name={profile?.full_name || "Doungmo Lagoung Valdes"} 
          title={profile?.title || "Développeur Full-Stack"}
          bio={profile?.bio || "Bienvenue sur mon portfolio. Découvrez mes projets, mes compétences et mon univers technique."}
          avatar={profile?.avatar_url}
          cv_url={profile?.cv_url}
        />
      </section>

      {/* Social Links Bar */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="glass px-6 py-3 rounded-full border border-black/5 dark:border-white/5 bg-white/5 backdrop-blur-md">
            <SocialLinks />
          </div>
        </motion.div>
      </div>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-4 text-dark-bg dark:text-white uppercase tracking-tighter">
              Expertise
            </h2>
            <div className="h-1.5 w-24 bg-electric-blue rounded-full shadow-electric" />
          </div>
          <Skills />
        </div>
      </section>

      {/* Projects Section - Affiche maintenant TOUS les statuts via le composant interne */}
      <section id="projects" className="py-24 bg-gray-50 dark:bg-black/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black mb-4 text-dark-bg dark:text-white uppercase tracking-tighter">
                Projets <span className="text-electric-blue">Récents</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg border-l-2 border-electric-blue pl-4">
                Découvrez l'ensemble de mes travaux : des projets 
                <span className="text-green-500 font-bold mx-1">terminés</span>, 
                <span className="text-orange-500 font-bold mx-1">en cours</span> et 
                <span className="text-red-500 font-bold mx-1">planifiés</span>.
              </p>
            </div>
          </div>
          
          {/* Ce composant doit avoir la requête .select('*') sans filtre status */}
          <Projects />
        </div>
      </section>

      {/* CV & Contact CTA Section */}
      <section id="cv" className="py-24">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left p-12 rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-dark-secondary shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-electric-blue/10 blur-3xl rounded-full" />
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-dark-bg dark:text-white">
                Prêt à collaborer ?
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg max-w-md">
                Besoin d'un développeur pour un projet concret ou une idée en cours de planification ? Discutons-en.
              </p>
            </div>
            
            <div className="relative z-10 flex flex-col sm:flex-row gap-5 w-full md:w-auto">
              {profile?.cv_url ? (
                <a href={profile.cv_url} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full group bg-electric-blue text-white hover:bg-blue-600 transition-all">
                    <FileText className="mr-2 group-hover:rotate-12 transition-transform" size={22} />
                    Télécharger mon CV
                  </Button>
                </a>
              ) : (
                <Button disabled size="lg" className="w-full sm:w-auto">CV en cours...</Button>
              )}
              
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto border-electric-blue text-electric-blue hover:bg-electric-blue/10 font-bold"
                onClick={() => window.location.href = 'mailto:doungmolagoungvaldes@email.com'}
              >
                Me contacter <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}