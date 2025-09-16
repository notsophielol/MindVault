import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Save, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Textarea } from '../components/ui/Textarea'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'

export function NoteEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isPreview, setIsPreview] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    tags: '',
    isPublic: false,
    isPinned: false
  })

  const handleSave = async () => {
    setIsSaving(true)
    // TODO: Implement save logic
    setTimeout(() => {
      setIsSaving(false)
      navigate('/notes')
    }, 1000)
  }

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/notes')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {id ? 'Edit Note' : 'New Note'}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {id ? 'Update your note' : 'Create a new note to capture your thoughts'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPreview(!isPreview)}
          >
            {isPreview ? (
              <>
                <EyeOff className="h-4 w-4 mr-2" />
                Edit
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </>
            )}
          </Button>
          <Button
            onClick={handleSave}
            loading={isSaving}
            disabled={!formData.title || !formData.content}
          >
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-6">
              {isPreview ? (
                <div className="prose max-w-none">
                  <h1>{formData.title || 'Untitled'}</h1>
                  <div dangerouslySetInnerHTML={{ __html: formData.content }} />
                </div>
              ) : (
                <div className="space-y-4">
                  <Input
                    placeholder="Note title..."
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className="text-xl font-semibold"
                  />
                  <Textarea
                    placeholder="Start writing your note..."
                    value={formData.content}
                    onChange={(e) => handleChange('content', e.target.value)}
                    className="min-h-[500px] font-mono text-sm"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Note Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Note Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Category
                </label>
                <select
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                >
                  <option value="">Select category</option>
                  <option value="work">Work</option>
                  <option value="personal">Personal</option>
                  <option value="development">Development</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Tags
                </label>
                <Input
                  placeholder="react, javascript, notes"
                  value={formData.tags}
                  onChange={(e) => handleChange('tags', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Separate tags with commas
                </p>
              </div>

              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isPinned}
                    onChange={(e) => handleChange('isPinned', e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Pin to top
                  </span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isPublic}
                    onChange={(e) => handleChange('isPublic', e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Make public
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Note Info */}
          <Card>
            <CardHeader>
              <CardTitle>Note Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Words:</span>
                <span>{formData.content.split(/\s+/).filter(word => word.length > 0).length}</span>
              </div>
              <div className="flex justify-between">
                <span>Characters:</span>
                <span>{formData.content.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Reading time:</span>
                <span>{Math.ceil(formData.content.split(/\s+/).filter(word => word.length > 0).length / 200)} min</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
