export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Profile {
  id: string
  full_name: string | null
  bio: string | null
  avatar_url: string | null
  cv_url: string | null
  title: string | null
  updated_at: string | null
}

export type ProjectStatus = 'completed' | 'in-progress' | 'planned'

export interface Project {
  id: string
  user_id: string
  title: string
  description: string | null
  long_description: string | null
  image_url: string | null
  demo_link: string | null
  repo_link: string | null
  status: ProjectStatus
  tags: string[]
  created_at: string
  updated_at: string
}

export type SkillCategory = 'language' | 'framework' | 'tool' | 'database'

export interface Skill {
  id: string
  user_id: string
  name: string
  category: SkillCategory
  icon_name: string | null
  proficiency: number
  created_at: string
}

export interface SocialLink {
  id: string
  user_id: string
  platform_name: string
  url: string
  created_at: string
}

export interface AuthUser {
  id: string
  email: string | undefined
  user_metadata?: Record<string, any>
}