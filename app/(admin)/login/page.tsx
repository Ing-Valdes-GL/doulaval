'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn, signUp } from '@/lib/auth'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isSignUp) {
        const { error: err } = await signUp(email, password)
        if (err) throw err
        setError('Vérifiez votre email pour confirmer votre compte')
      } else {
        const { error: err } = await signIn(email, password)
        if (err) throw err
        router.push('/admin/dashboard')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-dark-bg dark:bg-light-bg">
      {/* Background effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-dark-secondary dark:bg-light-secondary rounded-lg p-8 border border-dark-tertiary dark:border-light-secondary/20 shadow-lg">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-electric flex items-center justify-center font-bold text-white mx-auto mb-4">
              D
            </div>
            <h1 className="text-3xl font-bold text-white dark:text-dark-bg">
              Doulaval Admin
            </h1>
            <p className="text-gray-400 dark:text-gray-600 text-sm mt-2">
              {isSignUp ? 'Créer un compte' : 'Accédez à votre dashboard'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white dark:text-dark-bg mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white dark:text-dark-bg mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-lg bg-dark-tertiary dark:bg-light-secondary/50 border border-dark-tertiary dark:border-light-secondary/20 text-white dark:text-dark-bg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              {isSignUp ? 'S\'inscrire' : 'Se connecter'}
            </Button>
          </form>

          {/* Toggle */}
          <p className="text-center text-gray-400 dark:text-gray-600 text-sm mt-6">
            {isSignUp ? 'Déjà un compte ?' : 'Pas encore de compte ?'}
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-electric-blue hover:text-electric-blue-dark ml-2 font-medium transition-colors"
            >
              {isSignUp ? 'Se connecter' : 'S\'inscrire'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  )
}