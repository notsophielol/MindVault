import React, { useState } from 'react'
import { Search, Filter, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'

export function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchType, setSearchType] = useState<'text' | 'ai'>('text')
  const [isSearching, setIsSearching] = useState(false)

  // Mock data - in a real app, this would come from API
  const searchResults = [
    {
      id: '1',
      title: 'React Best Practices',
      content: 'A comprehensive guide to writing clean and maintainable React code...',
      category: { name: 'Development', color: '#3b82f6' },
      tags: ['react', 'javascript', 'frontend'],
      updatedAt: '2 hours ago',
      relevanceScore: 0.95
    },
    {
      id: '2',
      title: 'JavaScript Fundamentals',
      content: 'Core concepts of JavaScript programming language...',
      category: { name: 'Learning', color: '#8b5cf6' },
      tags: ['javascript', 'programming', 'basics'],
      updatedAt: '1 day ago',
      relevanceScore: 0.87
    },
  ]

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    
    setIsSearching(true)
    // TODO: Implement actual search
    setTimeout(() => {
      setIsSearching(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Search
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Find notes using text search or AI-powered semantic search
        </p>
      </div>

      {/* Search Interface */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search your notes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button onClick={handleSearch} loading={isSearching}>
                Search
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Search type:
                </span>
                <div className="flex border border-gray-300 dark:border-gray-600 rounded-md">
                  <Button
                    variant={searchType === 'text' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setSearchType('text')}
                    className="rounded-r-none"
                  >
                    Text
                  </Button>
                  <Button
                    variant={searchType === 'ai' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setSearchType('ai')}
                    className="rounded-l-none"
                  >
                    <Sparkles className="h-4 w-4 mr-1" />
                    AI
                  </Button>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchQuery && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Search Results
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {searchResults.length} results found
            </span>
          </div>

          <div className="space-y-4">
            {searchResults.map((note) => (
              <Card key={note.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {note.title}
                        </h3>
                        {searchType === 'ai' && (
                          <span className="ml-2 text-xs text-primary-600 dark:text-primary-400">
                            {Math.round(note.relevanceScore * 100)}% match
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {note.content}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                              style={{ backgroundColor: note.category.color + '20', color: note.category.color }}>
                          {note.category.name}
                        </span>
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
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!searchQuery && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-gray-500 dark:text-gray-400">
              <Search className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Search your notes</h3>
              <p className="mb-4">
                Use the search bar above to find notes by title, content, or tags
              </p>
              <div className="text-sm">
                <p className="mb-2">Try searching for:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['react', 'meeting', 'recipe', 'javascript'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
