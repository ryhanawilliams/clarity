'use client'

import { useState } from 'react'
import { Target, TrendingUp, Calendar, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Goal {
  id: string
  title: string
  description: string
  target: number
  current: number
  unit: string
  deadline: string
  completed: boolean
  category: string
}

const mockGoals: Goal[] = [
  {
    id: '1',
    title: 'Complete Math Course',
    description: 'Finish all assignments and pass final exam',
    target: 100,
    current: 75,
    unit: '%',
    deadline: '2024-05-15',
    completed: false,
    category: 'academic'
  },
  {
    id: '2',
    title: 'Study 20 Hours This Week',
    description: 'Dedicate 20 hours to focused study time',
    target: 20,
    current: 16.5,
    unit: 'hours',
    deadline: '2024-01-21',
    completed: false,
    category: 'time'
  },
  {
    id: '3',
    title: 'Read 5 Books This Semester',
    description: 'Complete reading list for literature class',
    target: 5,
    current: 3,
    unit: 'books',
    deadline: '2024-05-01',
    completed: false,
    category: 'reading'
  },
  {
    id: '4',
    title: 'Maintain 3.5 GPA',
    description: 'Keep grade point average above 3.5',
    target: 3.5,
    current: 3.7,
    unit: 'GPA',
    deadline: '2024-05-15',
    completed: true,
    category: 'academic'
  }
]

const categories = [
  { name: 'academic', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { name: 'time', color: 'bg-green-100 text-green-800 border-green-200' },
  { name: 'reading', color: 'bg-purple-100 text-purple-800 border-purple-200' }
]

export default function GoalProgress() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals)

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-success-500'
    if (percentage >= 60) return 'bg-primary-500'
    if (percentage >= 40) return 'bg-accent-500'
    return 'bg-secondary-400'
  }

  const getCategoryColor = (category: string) => {
    const found = categories.find(cat => cat.name === category)
    return found ? found.color : 'bg-secondary-100 text-secondary-800 border-secondary-200'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="space-y-4">
      {goals.map((goal) => {
        const progressPercentage = getProgressPercentage(goal.current, goal.target)
        const daysUntilDeadline = getDaysUntilDeadline(goal.deadline)
        
        return (
          <div
            key={goal.id}
            className={cn(
              "card transition-all hover:shadow-md",
              goal.completed && "bg-success-50 border-success-200"
            )}
          >
            <div className="space-y-4">
              {/* Goal header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-x-2">
                    <h3 className={cn(
                      "text-lg font-medium text-secondary-900",
                      goal.completed && "line-through"
                    )}>
                      {goal.title}
                    </h3>
                    {goal.completed && (
                      <CheckCircle className="h-5 w-5 text-success-600" />
                    )}
                  </div>
                  {goal.description && (
                    <p className="mt-1 text-sm text-secondary-600">
                      {goal.description}
                    </p>
                  )}
                </div>

                {/* Category */}
                <span className={cn(
                  "inline-flex items-center px-2 py-1 rounded-full border text-xs capitalize",
                  getCategoryColor(goal.category)
                )}>
                  {goal.category}
                </span>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary-600">
                    Progress: {goal.current} / {goal.target} {goal.unit}
                  </span>
                  <span className="font-medium text-secondary-900">
                    {Math.round(progressPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-2">
                  <div
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      getProgressColor(progressPercentage)
                    )}
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Goal metadata */}
              <div className="flex items-center justify-between text-xs text-secondary-600">
                <div className="flex items-center gap-x-4">
                  <div className="flex items-center gap-x-1">
                    <Calendar className="h-3 w-3" />
                    Due: {formatDate(goal.deadline)}
                  </div>
                  <div className="flex items-center gap-x-1">
                    <Target className="h-3 w-3" />
                    {daysUntilDeadline > 0 ? `${daysUntilDeadline} days left` : 'Overdue'}
                  </div>
                </div>

                {/* Progress indicator */}
                <div className="flex items-center gap-x-1">
                  <TrendingUp className="h-3 w-3" />
                  <span className={cn(
                    "font-medium",
                    progressPercentage >= 80 ? "text-success-600" :
                    progressPercentage >= 60 ? "text-primary-600" :
                    progressPercentage >= 40 ? "text-accent-600" : "text-secondary-600"
                  )}>
                    {progressPercentage >= 80 ? 'On Track' :
                     progressPercentage >= 60 ? 'Good Progress' :
                     progressPercentage >= 40 ? 'Getting There' : 'Needs Attention'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {goals.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-secondary-300">
            <Target className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-secondary-900">No goals set</h3>
          <p className="mt-1 text-sm text-secondary-500">
            Set study goals to track your progress and stay motivated.
          </p>
        </div>
      )}
    </div>
  )
}
