import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getPlatformIcon(url: string): string {
  const domain = new URL(url).hostname.toLowerCase()
  
  const platformMap: Record<string, string> = {
    'github.com': 'Github',
    'linkedin.com': 'Linkedin',
    'twitter.com': 'Twitter',
    'x.com': 'Twitter',
    'instagram.com': 'Instagram',
    'youtube.com': 'Youtube',
    'codepen.io': 'Code',
    'dribbble.com': 'Dribbble',
    'behance.net': 'Palette',
    'portfolio.com': 'Briefcase',
  }

  for (const [key, value] of Object.entries(platformMap)) {
    if (domain.includes(key.split('.')[0])) {
      return value
    }
  }

  return 'Link'
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function truncate(text: string, length: number): string {
  return text.length > length ? text.substring(0, length) + '...' : text
}