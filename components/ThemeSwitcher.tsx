'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  // On attend que le composant soit monté pour éviter les erreurs d'hydratation
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-10 h-10" /> // Espace réservé pendant le chargement
  }

  // resolvedTheme est plus fiable que 'theme' car il gère le mode "system"
  const isDark = resolvedTheme === 'dark'

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg transition-all duration-300 border 
                 bg-gray-100 border-gray-300 text-slate-700
                 dark:bg-dark-secondary dark:border-white/10 dark:text-yellow-400
                 hover:ring-2 hover:ring-electric-blue"
      aria-label="Changer de thème"
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}

export default ThemeSwitcher