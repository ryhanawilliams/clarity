'use client'

import { TrendingUp, Flame, Target, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  {
    name: 'Current Streak',
    value: '12',
    change: '+3',
    changeType: 'positive',
    icon: Flame,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50'
  },
  {
    name: 'Habits Completed',
    value: '8/10',
    change: '+2',
    changeType: 'positive',
    icon: Target,
    color: 'text-success-600',
    bgColor: 'bg-success-50'
  },
  {
    name: 'Weekly Progress',
    value: '85%',
    change: '+5%',
    changeType: 'positive',
    icon: TrendingUp,
    color: 'text-primary-600',
    bgColor: 'bg-primary-50'
  },
  {
    name: 'Longest Streak',
    value: '28',
    change: 'days',
    changeType: 'neutral',
    icon: Calendar,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  }
]

export default function HabitStats() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.name} className="card">
          <div className="flex items-center">
            <div className={`flex-shrink-0 ${stat.bgColor} p-3 rounded-lg`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm font-medium text-secondary-600">{stat.name}</p>
              <div className="flex items-baseline">
                <p className="text-2xl font-semibold text-secondary-900">{stat.value}</p>
                <span className={cn(
                  "ml-2 text-sm font-medium",
                  stat.changeType === 'positive' ? "text-success-600" : "text-secondary-600"
                )}>
                  {stat.change}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
