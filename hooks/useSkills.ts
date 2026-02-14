'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Skill, SkillCategory } from '@/types'

export function useSkills(userId?: string, category?: SkillCategory) {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) return

    const fetchSkills = async () => {
      try {
        let query = supabase
          .from('skills')
          .select('*')
          .eq('user_id', userId)
          .order('category', { ascending: true })

        if (category) {
          query = query.eq('category', category)
        }

        const { data, error: err } = await query

        if (err) throw err
        setSkills(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching skills')
      } finally {
        setLoading(false)
      }
    }

    fetchSkills()
  }, [userId, category])

  const createSkill = async (skill: Omit<Skill, 'id' | 'created_at'>) => {
    try {
      const { data, error: err } = await supabase
        .from('skills')
        .insert([skill])
        .select()
        .single()

      if (err) throw err
      setSkills([...skills, data])
      return data
    } catch (err) {
      throw err
    }
  }

  const updateSkill = async (id: string, updates: Partial<Skill>) => {
    try {
      const { data, error: err } = await supabase
        .from('skills')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (err) throw err
      setSkills(skills.map(s => (s.id === id ? data : s)))
      return data
    } catch (err) {
      throw err
    }
  }

  const deleteSkill = async (id: string) => {
    try {
      const { error: err } = await supabase
        .from('skills')
        .delete()
        .eq('id', id)

      if (err) throw err
      setSkills(skills.filter(s => s.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    skills,
    loading,
    error,
    createSkill,
    updateSkill,
    deleteSkill,
  }
}