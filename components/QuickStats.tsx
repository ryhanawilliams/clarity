'use client'

import { CheckCircle, Clock, Target, TrendingUp } from 'lucide-react'

const stats = [
  {
    name: 'Tasks Completed',
    value: '8',
    change: '+2',
    changeType: 'positive',
    icon: CheckCircle,
    color: 'text-success-600',
    bgColor: 'bg-success-50'
  },
  {
    name: 'Study Hours',
    value: '6.5',
    change: '+1.2',
    changeType: 'positive',
    icon: Clock,
    color: 'text-primary-600',
    bgColor: 'bg-primary-50'
  },
  {
    name: 'Goals Progress',
    value: '75%',
    change: '+5%',
    changeType: 'positive',
    icon: Target,
    color: 'text-accent-600',
    bgColor: 'bg-accent-50'
  },
  {
    name: 'Habits Streak',
    value: '12',
    change: '+3',
    changeType: 'positive',
    icon: TrendingUp,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  }
]

export default function QuickStats() {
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
                <span className="ml-2 text-sm font-medium text-success-600">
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
