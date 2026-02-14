'use client'

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

export function Card({ children, className, onClick, hover = true }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-dark-secondary dark:bg-light-secondary rounded-lg p-6',
        'border border-dark-tertiary dark:border-light-secondary/20',
        'backdrop-blur-glass backdrop-filter',
        hover && 'hover:border-electric-blue/50 transition-all duration-300 cursor-pointer',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}