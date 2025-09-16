import React, { useState } from 'react'
import { Plus, Edit, Trash2, Folder } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'

export function CategoriesPage() {
  const [isCreating, setIsCreating] = useState(false)

  // Mock data - in a real app, this would come from API
  const categories = [
    { id: '1', name: 'Development', description: 'Programming and development notes', color: '#3b82f6', icon: 'code', noteCount: 12 },
    { id: '2', name: 'Work', description: 'Work-related documents and notes', color: '#10b981', icon: 'briefcase', noteCount: 8 },
    { id: '3', name: 'Personal', description: 'Personal thoughts and ideas', color: '#f59e0b', icon: 'user', noteCount: 5 },
    { id: '4', name: 'Learning', description: 'Educational content and tutorials', color: '#8b5cf6', icon: 'book', noteCount: 15 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Categories
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Organize your notes with categories
          </p>
        </div>
        <Button onClick={() => setIsCreating(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Category
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Card key={category.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg text-white text-lg font-semibold mr-3"
                    style={{ backgroundColor: category.color }}
                  >
                    <Folder className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {category.noteCount} notes
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {category.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {categories.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-gray-500 dark:text-gray-400">
              <Folder className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No categories yet</h3>
              <p className="mb-4">
                Create your first category to organize your notes
              </p>
              <Button onClick={() => setIsCreating(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Category
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
