'use client'

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  loading?: boolean
}

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
  loading = false,
}: ButtonProps) {
  const variants = {
    primary:
      'bg-electric-blue hover:bg-electric-blue-dark text-white shadow-electric hover:shadow-lg transition-all duration-200',
    secondary:
      'bg-dark-secondary hover:bg-dark-tertiary text-white dark:bg-light-secondary dark:text-dark-bg',
    outline:
      'border border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all',
    ghost:
      'text-electric-blue hover:bg-electric-blue hover:bg-opacity-10 transition-all',
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        'font-medium rounded-lg transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {loading ? 'Chargement...' : children}
    </button>
  )
}