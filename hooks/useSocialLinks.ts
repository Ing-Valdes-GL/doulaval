'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { SocialLink } from '@/types'

export function useSocialLinks(userId?: string) {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) return

    const fetchSocialLinks = async () => {
      try {
        const { data, error: err } = await supabase
          .from('social_links')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: true })

        if (err) throw err
        setSocialLinks(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching social links')
      } finally {
        setLoading(false)
      }
    }

    fetchSocialLinks()
  }, [userId])

  const createSocialLink = async (link: Omit<SocialLink, 'id' | 'created_at'>) => {
    try {
      const { data, error: err } = await supabase
        .from('social_links')
        .insert([link])
        .select()
        .single()

      if (err) throw err
      setSocialLinks([...socialLinks, data])
      return data
    } catch (err) {
      throw err
    }
  }

  const updateSocialLink = async (id: string, updates: Partial<SocialLink>) => {
    try {
      const { data, error: err } = await supabase
        .from('social_links')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (err) throw err
      setSocialLinks(socialLinks.map(l => (l.id === id ? data : l)))
      return data
    } catch (err) {
      throw err
    }
  }

  const deleteSocialLink = async (id: string) => {
    try {
      const { error: err } = await supabase
        .from('social_links')
        .delete()
        .eq('id', id)

      if (err) throw err
      setSocialLinks(socialLinks.filter(l => l.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    socialLinks,
    loading,
    error,
    createSocialLink,
    updateSocialLink,
    deleteSocialLink,
  }
}