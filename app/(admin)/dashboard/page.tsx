'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { LayoutDashboard, Settings, LogOut, FileText, Code, Users, Link as LinkIcon } from 'lucide-react'

const menuItems = [
  {
    label: 'Mon Profil',
    href: '/admin/dashboard/profile',
    icon: Settings,
    color: 'text-blue-400',
  },
  {
    label: 'Projets',
    href: '/admin/dashboard/projects',
    icon: Code,
    color: 'text-purple-400',
  },
  {
    label: 'Compétences',
    href: '/admin/dashboard/skills',
    icon: LayoutDashboard,
    color: 'text-green-400',
  },
  {
    label: 'Réseaux Sociaux',
    href: '/admin/dashboard/social',
    icon: LinkIcon,
    color: 'text-pink-400',
  },
  {
    label: 'CV',
    href: '/admin/dashboard/cv',
    icon: FileText,
    color: 'text-orange-400',
  },
]

export default function DashboardPage() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogOut = async () => {
    setIsLoggingOut(true)
    try {
      await signOut()
      router.push('/admin/login')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg dark:bg-light-bg">
      {/* Header */}
      <div className="bg-dark-secondary dark:bg-light-secondary border-b border-dark-tertiary dark:border-light-secondary/20 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white dark:text-dark-bg">
              Dashboard
            </h1>
            <p className="text-gray-400 dark:text-gray-600 text-sm">
              Bienvenue {user?.email}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogOut}
            loading={isLoggingOut}
          >
            <LogOut size={16} className="mr-2" />
            Déconnexion
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white dark:text-dark-bg mb-8">
            Gestion du contenu
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {menuItems.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  onClick={() => router.push(item.href)}
                >
                  <Card className="hover:scale-105 transform transition-transform cursor-pointer h-full">
                    <Icon className={`${item.color} mb-4`} size={28} />
                    <h3 className="font-semibold text-white dark:text-dark-bg mb-1">
                      {item.label}
                    </h3>
                    <p className="text-xs text-gray-400 dark:text-gray-600">
                      Gérer ce contenu
                    </p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <Card>
            <div className="text-electric-blue text-4xl font-bold mb-2">•••</div>
            <h3 className="text-white dark:text-dark-bg font-semibold mb-1">
              Projets
            </h3>
            <p className="text-gray-400 dark:text-gray-600 text-sm">
              Cliquez sur "Projets" pour gérer
            </p>
          </Card>
          <Card>
            <div className="text-purple-400 text-4xl font-bold mb-2">•••</div>
            <h3 className="text-white dark:text-dark-bg font-semibold mb-1">
              Compétences
            </h3>
            <p className="text-gray-400 dark:text-gray-600 text-sm">
              Cliquez sur "Compétences" pour gérer
            </p>
          </Card>
          <Card>
            <div className="text-pink-400 text-4xl font-bold mb-2">•••</div>
            <h3 className="text-white dark:text-dark-bg font-semibold mb-1">
              Réseaux
            </h3>
            <p className="text-gray-400 dark:text-gray-600 text-sm">
              Cliquez sur "Réseaux Sociaux" pour gérer
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}