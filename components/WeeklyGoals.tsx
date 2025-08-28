'use client'

import { Target, Clock, BookOpen, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const weeklyGoals = [
  {
    id: '1',
    title: 'Study Hours',
    target: 20,
    current: 16.5,
    unit: 'hours',
    icon: Clock,
    color: 'text-primary-600',
    bgColor: 'bg-primary-50'
  },
  {
    id: '2',
    title: 'Tasks Completed',
    target: 15,
    current: 12,
    unit: 'tasks',
    icon: Target,
    color: 'text-success-600',
    bgColor: 'bg-success-50'
  },
  {
    id: '3',
    title: 'Reading Progress',
    target: 100,
    current: 75,
    unit: 'pages',
    icon: BookOpen,
    color: 'text-accent-600',
    bgColor: 'bg-accent-50'
  },
  {
    id: '4',
    title: 'Habit Streak',
    target: 7,
    current: 5,
    unit: 'days',
    icon: TrendingUp,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  }
]

export default function WeeklyGoals() {
  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-success-500'
    if (percentage >= 60) return 'bg-primary-500'
    if (percentage >= 40) return 'bg-accent-500'
    return 'bg-secondary-400'
  }

  return (
    <div className="card">
      <h3 className="text-lg font-medium text-secondary-900 mb-4">Weekly Goals Overview</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {weeklyGoals.map((goal) => {
          const progressPercentage = getProgressPercentage(goal.current, goal.target)
          
          return (
            <div key={goal.id} className="space-y-3">
              <div className="flex items-center gap-x-3">
                <div className={`flex-shrink-0 ${goal.bgColor} p-2 rounded-lg`}>
                  <goal.icon className={`h-5 w-5 ${goal.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-secondary-900">{goal.title}</p>
                  <p className="text-xs text-secondary-600">
                    {goal.current} / {goal.target} {goal.unit}
                  </p>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-secondary-600">
                  <span>Progress</span>
                  <span className="font-medium">{Math.round(progressPercentage)}%</span>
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
            </div>
          )
        })}
      </div>
    </div>
  )
}
