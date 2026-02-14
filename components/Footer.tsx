'use client'

import  SocialLinks  from './SocialLinks'
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa' // Importation de l'icône WhatsApp

function Footer() {
  const currentYear = new Date().getFullYear()
  
  // Encodage du message WhatsApp
  const whatsappNumber = "+237688297576"
  const message = "Bonjour monsieur Lagoung, je vous écris depuis votre portfolio. Il est beau et votre profil est intéressant, j'aimerais en savoir plus sur vous."
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(message)}`

  return (
    <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-dark-tertiary dark:border-light-secondary/20 bg-dark-secondary/50 dark:bg-light-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2">
              <div className=" h-8 rounded-lg bg-gradient-electric flex items-center justify-center font-bold text-white">
                Doungmo
              </div>
              <span className="font-bold text-lg text-white dark:text-dark-bg">
                Lagoung Valdes
              </span>
            </div>
          </motion.div>

          {/* Social Links & WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-6">
               <SocialLinks />
               
               {/* Séparateur vertical discret */}
               <div className="w-px h-6 bg-dark-tertiary dark:bg-gray-300" />
               
               {/* Bouton WhatsApp avec effet Glow */}
               <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 hover:bg-[#25D366] hover:text-white transition-all duration-300 group shadow-lg shadow-[#25D366]/5"
               >
                <FaWhatsapp size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm font-semibold">WhatsApp</span>
               </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent mb-8" />

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-gray-400 dark:text-gray-600 text-sm"
        >
          © {currentYear} Doungmo Lagoung Valdes. Tous droits réservés.
          <br />
          Construit avec Next.js, Tailwind CSS & Supabase
        </motion.p>
      </div>
    </footer>
  )
} 
export default Footer