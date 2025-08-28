'use client'

import { useState } from 'react'
import { Bell, User, Search, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-x-4 border-b border-secondary-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      {/* Search */}
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <form className="relative flex flex-1" action="#" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Search
          </label>
          <Search className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-secondary-400" />
          <input
            id="search-field"
            className="block h-full w-full border-0 py-0 pl-8 pr-0 text-secondary-900 placeholder:text-secondary-400 focus:ring-0 sm:text-sm"
            placeholder="Search tasks, habits, goals..."
            type="search"
            name="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-x-4 lg:gap-x-6">
        {/* Quick add button */}
        <button
          type="button"
          className="btn-primary flex items-center gap-x-2"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:block">Quick Add</span>
        </button>

        {/* Notifications */}
        <button
          type="button"
          className="relative p-2 text-secondary-400 hover:text-secondary-600"
        >
          <span className="sr-only">View notifications</span>
          <Bell className="h-6 w-6" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-accent-500"></span>
        </button>

        {/* User menu */}
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <button
            type="button"
            className="flex items-center gap-x-2 text-sm font-medium text-secondary-700 hover:text-secondary-900"
          >
            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
              <User className="h-4 w-4 text-primary-700" />
            </div>
            <span className="hidden lg:block">Student</span>
          </button>
        </div>
      </div>
    </header>
  )
}
