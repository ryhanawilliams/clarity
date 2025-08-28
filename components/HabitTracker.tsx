'use client'

import { useState } from 'react'
import { CheckCircle, Circle, Plus, Edit, Trash2, Flame } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Habit {
  id: string
  title: string
  description: string
  frequency: 'daily' | 'weekly'
  streak: number
  completed: boolean
  category: string
}

const mockHabits: Habit[] = [
  {
    id: '1',
    title: 'No phone during study',
    description: 'Keep phone away while studying',
    frequency: 'daily',
    streak: 5,
    completed: false,
    category: 'focus'
  },
  {
    id: '2',
    title: 'Review notes daily',
    description: 'Spend 15 minutes reviewing class notes',
    frequency: 'daily',
    streak: 12,
    completed: true,
    category: 'review'
  },
  {
    id: '3',
    title: 'Exercise before study',
    description: '30 minutes of physical activity',
    frequency: 'daily',
    streak: 8,
    completed: false,
    category: 'health'
  },
  {
    id: '4',
    title: 'Plan next day',
    description: 'Plan tomorrow\'s study schedule',
    frequency: 'daily',
    streak: 15,
    completed: true,
    category: 'planning'
  }
]

const categories = [
  { name: 'focus', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { name: 'review', color: 'bg-green-100 text-green-800 border-green-200' },
  { name: 'health', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  { name: 'planning', color: 'bg-orange-100 text-orange-800 border-orange-200' }
]

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>(mockHabits)
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null)

  const toggleHabitComplete = (habitId: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const newCompleted = !habit.completed
        return {
          ...habit,
          completed: newCompleted,
          streak: newCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1)
        }
      }
      return habit
    }))
  }

  const deleteHabit = (habitId: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId))
  }

  const getCategoryColor = (category: string) => {
    const found = categories.find(cat => cat.name === category)
    return found ? found.color : 'bg-secondary-100 text-secondary-800 border-secondary-200'
  }

  const getStreakIcon = (streak: number) => {
    if (streak >= 10) return <Flame className="h-4 w-4 text-red-500" />
    if (streak >= 5) return <Flame className="h-4 w-4 text-orange-500" />
    if (streak >= 3) return <Flame className="h-4 w-4 text-yellow-500" />
    return null
  }

  return (
    <div className="space-y-4">
      {habits.map((habit) => (
        <div
          key={habit.id}
          className={cn(
            "card transition-all hover:shadow-md",
            habit.completed && "bg-success-50 border-success-200"
          )}
        >
          <div className="flex items-start gap-x-3">
            {/* Checkbox */}
            <button
              onClick={() => toggleHabitComplete(habit.id)}
              className="mt-1 flex-shrink-0"
            >
              {habit.completed ? (
                <CheckCircle className="h-5 w-5 text-success-600" />
              ) : (
                <Circle className="h-5 w-5 text-secondary-400 hover:text-primary-600" />
              )}
            </button>

            {/* Habit content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className={cn(
                    "text-sm font-medium text-secondary-900",
                    habit.completed && "line-through"
                  )}>
                    {habit.title}
                  </h3>
                  {habit.description && (
                    <p className="mt-1 text-sm text-secondary-600">
                      {habit.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-x-2 ml-4">
                  <button
                    onClick={() => setSelectedHabit(habit)}
                    className="p-1 text-secondary-400 hover:text-secondary-600"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteHabit(habit.id)}
                    className="p-1 text-secondary-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Habit metadata */}
              <div className="mt-3 flex items-center gap-x-4 text-xs">
                {/* Category */}
                <span className={cn(
                  "inline-flex items-center px-2 py-1 rounded-full border capitalize",
                  getCategoryColor(habit.category)
                )}>
                  {habit.category}
                </span>

                {/* Frequency */}
                <span className="text-secondary-600 capitalize">
                  {habit.frequency}
                </span>

                {/* Streak */}
                <div className="flex items-center gap-x-1">
                  {getStreakIcon(habit.streak)}
                  <span className={cn(
                    "font-medium",
                    habit.streak >= 10 ? "text-red-600" :
                    habit.streak >= 5 ? "text-orange-600" :
                    habit.streak >= 3 ? "text-yellow-600" : "text-secondary-600"
                  )}>
                    {habit.streak} day{habit.streak !== 1 ? 's' : ''} streak
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {habits.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-secondary-300">
            <Circle className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-secondary-900">No habits yet</h3>
          <p className="mt-1 text-sm text-secondary-500">
            Start building healthy study habits to improve your productivity.
          </p>
        </div>
      )}
    </div>
  )
}
