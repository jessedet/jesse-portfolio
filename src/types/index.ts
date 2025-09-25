export interface Project {
  id: number
  title: string
  description: string
  techStack: string
  imageUrl: string
  githubUrl: string
  demoUrl: string
  createdAt: Date
}

export interface ContactFormData {
  name: string
  email: string
  message: string
}

export interface Skill {
  name: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  category: 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Tools'
}

export interface Experience {
  title: string
  company: string
  duration: string
  description: string
  current?: boolean
}
