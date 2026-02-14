'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Project, ProjectStatus } from '@/types'

export function useProjects(userId?: string, status?: ProjectStatus) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) return

    const fetchProjects = async () => {
      try {
        let query = supabase
          .from('projects')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })

        if (status) {
          query = query.eq('status', status)
        }

        const { data, error: err } = await query

        if (err) throw err
        setProjects(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching projects')
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [userId, status])

  const createProject = async (project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error: err } = await supabase
        .from('projects')
        .insert([project])
        .select()
        .single()

      if (err) throw err
      setProjects([data, ...projects])
      return data
    } catch (err) {
      throw err
    }
  }

  const updateProject = async (id: string, updates: Partial<Project>) => {
    try {
      const { data, error: err } = await supabase
        .from('projects')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (err) throw err
      setProjects(projects.map(p => (p.id === id ? data : p)))
      return data
    } catch (err) {
      throw err
    }
  }

  const deleteProject = async (id: string) => {
    try {
      const { error: err } = await supabase
        .from('projects')
        .delete()
        .eq('id', id)

      if (err) throw err
      setProjects(projects.filter(p => p.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    projects,
    loading,
    error,
    createProject,
    updateProject,
    deleteProject,
  }
}