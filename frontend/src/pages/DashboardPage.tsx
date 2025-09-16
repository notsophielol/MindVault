import React from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Folder, 
  Search, 
  Plus, 
  TrendingUp, 
  Clock,
  Tag,
  BookOpen
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuth } from '../contexts/AuthContext'

export function DashboardPage() {
  const { user } = useAuth()

  // Mock data - in a real app, this would come from API
  const stats = [
    { name: 'Total Notes', value: '24', icon: FileText, change: '+2 this week' },
    { name: 'Categories', value: '8', icon: Folder, change: '+1 this week' },
    { name: 'Words Written', value: '12,847', icon: BookOpen, change: '+1,234 this week' },
    { name: 'Reading Time', value: '64 min', icon: Clock, change: '+8 min this week' },
  ]

  const recentNotes = [
    { id: '1', title: 'React Best Practices', category: 'Development', updatedAt: '2 hours ago', tags: ['react', 'javascript'] },
    { id: '2', title: 'Meeting Notes - Q4 Planning', category: 'Work', updatedAt: '1 day ago', tags: ['meeting', 'planning'] },
    { id: '3', title: 'Recipe: Chocolate Cake', category: 'Personal', updatedAt: '3 days ago', tags: ['recipe', 'cooking'] },
  ]

  const quickActions = [
    { name: 'New Note', href: '/notes/new', icon: Plus, description: 'Create a new note' },
    { name: 'Search Notes', href: '/search', icon: Search, description: 'Find existing notes' },
    { name: 'Manage Categories', href: '/categories', icon: Folder, description: 'Organize your notes' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Welcome back, {user?.username}!
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Here's what's happening with your knowledge base today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                        {stat.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                          {stat.value}
                        </div>
                        <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                          {stat.change}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Notes</CardTitle>
            <CardDescription>
              Your latest notes and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentNotes.map((note) => (
                <div key={note.id} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/notes/${note.id}`}
                      className="text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400 truncate"
                    >
                      {note.title}
                    </Link>
                    <div className="flex items-center mt-1 text-xs text-gray-500 dark:text-gray-400">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 mr-2">
                        {note.category}
                      </span>
                      <span>{note.updatedAt}</span>
                    </div>
                    <div className="flex items-center mt-1">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 mr-1"
                        >
                          <Tag className="h-3 w-3 mr-0.5" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/notes">
                  View all notes
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to get you started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.name}
                    to={action.href}
                    className="flex items-center p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Icon className="h-5 w-5 text-primary-600 mr-3" />
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {action.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {action.description}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started */}
      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>
            Tips to make the most of MindVault
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-200">
                  <span className="text-sm font-medium">1</span>
                </div>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Create your first note
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Start by creating a new note to capture your thoughts and ideas.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-200">
                  <span className="text-sm font-medium">2</span>
                </div>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Organize with categories
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Create categories to organize your notes by topic or project.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-200">
                  <span className="text-sm font-medium">3</span>
                </div>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Use tags for discovery
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Add tags to your notes to make them easier to find later.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
