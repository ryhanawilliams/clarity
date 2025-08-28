'use client'

import { useState } from 'react'
import { Filter, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const subjects = ['All', 'Math', 'Science', 'English', 'History']
const priorities = ['All', 'High', 'Medium', 'Low']
const statuses = ['All', 'Completed', 'Pending']

export default function TaskFilters() {
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedPriority, setSelectedPriority] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [showFilters, setShowFilters] = useState(false)

  const clearFilters = () => {
    setSelectedSubject('All')
    setSelectedPriority('All')
    setSelectedStatus('All')
  }

  const hasActiveFilters = selectedSubject !== 'All' || selectedPriority !== 'All' || selectedStatus !== 'All'

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <Filter className="h-5 w-5 text-secondary-400" />
          <h3 className="text-sm font-medium text-secondary-900">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs text-secondary-500 hover:text-secondary-700"
            >
              Clear all
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="text-sm text-secondary-600 hover:text-secondary-900"
        >
          {showFilters ? 'Hide' : 'Show'} filters
        </button>
      </div>

      {showFilters && (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Subject filter */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Subject
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="input text-sm"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority filter */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Priority
              </label>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="input text-sm"
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            {/* Status filter */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input text-sm"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active filters display */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-secondary-200">
              {selectedSubject !== 'All' && (
                <span className="inline-flex items-center gap-x-1 px-2 py-1 text-xs bg-primary-100 text-primary-800 rounded-full">
                  Subject: {selectedSubject}
                  <button
                    onClick={() => setSelectedSubject('All')}
                    className="hover:text-primary-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {selectedPriority !== 'All' && (
                <span className="inline-flex items-center gap-x-1 px-2 py-1 text-xs bg-accent-100 text-accent-800 rounded-full">
                  Priority: {selectedPriority}
                  <button
                    onClick={() => setSelectedPriority('All')}
                    className="hover:text-accent-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {selectedStatus !== 'All' && (
                <span className="inline-flex items-center gap-x-1 px-2 py-1 text-xs bg-secondary-100 text-secondary-800 rounded-full">
                  Status: {selectedStatus}
                  <button
                    onClick={() => setSelectedStatus('All')}
                    className="hover:text-secondary-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
