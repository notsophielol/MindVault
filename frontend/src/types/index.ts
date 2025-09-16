export interface User {
  _id: string
  username: string
  email: string
  avatar?: string
  preferences: {
    theme: 'light' | 'dark'
    defaultCategory?: string
    aiSearchEnabled: boolean
  }
  createdAt: string
  updatedAt: string
}

export interface Category {
  _id: string
  name: string
  description?: string
  color: string
  icon?: string
  author: string
  noteCount: number
  createdAt: string
  updatedAt: string
}

export interface Note {
  _id: string
  title: string
  content: string
  summary?: string
  tags: string[]
  category: Category
  author: string
  isPublic: boolean
  isPinned: boolean
  wordCount: number
  readingTime: number
  lastModified: string
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  success: boolean
  message: string
  data: {
    user: User
    token: string
  }
}

export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data?: T
  errors?: Array<{
    field: string
    message: string
  }>
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  pages: number
}

export interface SearchResult {
  query: string
  type: 'text' | 'ai'
  notes: Note[]
  pagination: PaginationInfo
}

export interface SearchSuggestions {
  titles: string[]
  tags: string[]
}

export interface TagInfo {
  name: string
  count: number
}

export interface NoteFormData {
  title: string
  content: string
  category: string
  tags: string[]
  isPublic: boolean
  isPinned: boolean
}

export interface CategoryFormData {
  name: string
  description: string
  color: string
  icon: string
}

export interface UserPreferences {
  theme: 'light' | 'dark'
  defaultCategory?: string
  aiSearchEnabled: boolean
}
