'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import type { SocialLink } from '@/types'
import { getPlatformIcon } from '@/lib/utils'
import * as LucideIcons from 'lucide-react'

function SocialLinks() {
  const [links, setLinks] = useState<SocialLink[]>([])

  useEffect(() => {
    const fetchLinks = async () => {
      const { data } = await supabase
        .from('social_links')
        .select('*')
        .order('created_at', { ascending: true })

      setLinks(data || [])
    }

    fetchLinks()
  }, [])

  return (
    <div className="flex gap-4">
      {links.map((link, idx) => {
        const iconName = getPlatformIcon(link.url)
        const IconComponent = (
          LucideIcons[iconName as keyof typeof LucideIcons] || LucideIcons.Link
        ) as React.ComponentType<{ size: number }>

        return (
          <motion.a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ delay: idx * 0.05 }}
            className="p-3 rounded-lg bg-dark-secondary dark:bg-light-secondary border border-dark-tertiary dark:border-light-secondary/20 hover:border-electric-blue/50 text-gray-400 hover:text-electric-blue transition-all"
          >
            <IconComponent size={20} />
          </motion.a>
        )
      })}
    </div>
  )
} 
export default SocialLinks


