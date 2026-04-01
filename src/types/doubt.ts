export interface Doubt {
  id: string
  question: string
  subject: string
  resolved: boolean
  createdAt: string
  userId: string
  priority: 'urgent' | 'normal' | 'low'
  dueDate: string
  answer: string
}

export interface CreateDoubtData {
  question: string
  subject: string
  resolved: boolean
  userId: string
  priority: 'urgent' | 'normal' | 'low'
  dueDate: string
  answer: string
}

export interface User {
  id: string
  email: string
  password: string
}