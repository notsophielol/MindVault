import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter, Grid, List } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'

export function NotesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Mock data - in a real app, this would come from API
  const notes = [
    {
      id: '1',
      title: 'React Best Practices',
      content: 'A comprehensive guide to writing clean and maintainable React code...',
      category: { name: 'Development', color: '#3b82f6' },
      tags: ['react', 'javascript', 'frontend'],
      updatedAt: '2 hours ago',
      isPinned: true,
      wordCount: 1250,
      readingTime: 6
    },
    {
      id: '2',
      title: 'Meeting Notes - Q4 Planning',
      content: 'Key points from today\'s quarterly planning meeting...',
      category: { name: 'Work', color: '#10b981' },
      tags: ['meeting', 'planning', 'q4'],
      updatedAt: '1 day ago',
      isPinned: false,
      wordCount: 850,
      readingTime: 4
    },
    {
      id: '3',
      title: 'Recipe: Chocolate Cake',
      content: 'My grandmother\'s famous chocolate cake recipe...',
      category: { name: 'Personal', color: '#f59e0b' },
      tags: ['recipe', 'cooking', 'dessert'],
      updatedAt: '3 days ago',
      isPinned: false,
      wordCount: 450,
      readingTime: 2
    },
  ]

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Notes
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Manage and organize your knowledge
          </p>
        </div>
        <Button asChild>
          <Link to="/notes/new">
            <Plus className="h-4 w-4 mr-2" />
            New Note
          </Link>
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search notes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <div className="flex border border-gray-300 dark:border-gray-600 rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note) => (
            <Card key={note.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg line-clamp-2">
                      {note.isPinned && (
                        <span className="inline-block w-2 h-2 bg-primary-600 rounded-full mr-2" />
                      )}
                      {note.title}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {note.content.substring(0, 100)}...
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: note.category.color + '20', color: note.category.color }}>
                      {note.category.name}
                    </span>
                    <span>{note.updatedAt}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>{note.wordCount} words</span>
                    <span>{note.readingTime} min read</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotes.map((note) => (
            <Card key={note.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center">
                      {note.isPinned && (
                        <span className="inline-block w-2 h-2 bg-primary-600 rounded-full mr-2" />
                      )}
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {note.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {note.content.substring(0, 200)}...
                    </p>
                    <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                            style={{ backgroundColor: note.category.color + '20', color: note.category.color }}>
                        {note.category.name}
                      </span>
                      <span>{note.wordCount} words</span>
                      <span>{note.readingTime} min read</span>
                      <span>{note.updatedAt}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to={`/notes/${note.id}`}>
                      View
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredNotes.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-gray-500 dark:text-gray-400">
              <FileText className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No notes found</h3>
              <p className="mb-4">
                {searchQuery ? 'Try adjusting your search terms' : 'Get started by creating your first note'}
              </p>
              <Button asChild>
                <Link to="/notes/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Note
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
