'use client'

import { useState } from 'react'
import { CheckCircle, Circle, Edit, Trash2, Calendar, Tag } from 'lucide-react'
import { cn, getSubjectColor } from '@/lib/utils'

interface Task {
  id: string
  title: string
  description: string
  subject: string
  priority: 'low' | 'medium' | 'high'
  dueDate: string
  completed: boolean
  tags: string[]
}

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Complete Math Assignment #5',
    description: 'Finish problems 1-20 in Chapter 3',
    subject: 'math',
    priority: 'high',
    dueDate: '2024-01-15',
    completed: false,
    tags: ['homework', 'algebra']
  },
  {
    id: '2',
    title: 'Read Science Chapter 5',
    description: 'Read pages 45-67 and take notes',
    subject: 'science',
    priority: 'medium',
    dueDate: '2024-01-16',
    completed: false,
    tags: ['reading', 'biology']
  },
  {
    id: '3',
    title: 'Write English Essay Draft',
    description: '500-word essay on Shakespeare',
    subject: 'english',
    priority: 'high',
    dueDate: '2024-01-14',
    completed: true,
    tags: ['writing', 'essay']
  },
  {
    id: '4',
    title: 'Study History Timeline',
    description: 'Memorize key dates for WWII',
    subject: 'history',
    priority: 'low',
    dueDate: '2024-01-18',
    completed: false,
    tags: ['memorization', 'timeline']
  }
]

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const toggleTaskComplete = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200'
      default:
        return 'text-secondary-600 bg-secondary-50 border-secondary-200'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={cn(
            "card transition-all hover:shadow-md",
            task.completed && "opacity-75"
          )}
        >
          <div className="flex items-start gap-x-3">
            {/* Checkbox */}
            <button
              onClick={() => toggleTaskComplete(task.id)}
              className="mt-1 flex-shrink-0"
            >
              {task.completed ? (
                <CheckCircle className="h-5 w-5 text-success-600" />
              ) : (
                <Circle className="h-5 w-5 text-secondary-400 hover:text-primary-600" />
              )}
            </button>

            {/* Task content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className={cn(
                    "text-sm font-medium text-secondary-900",
                    task.completed && "line-through"
                  )}>
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className="mt-1 text-sm text-secondary-600">
                      {task.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-x-2 ml-4">
                  <button
                    onClick={() => setSelectedTask(task)}
                    className="p-1 text-secondary-400 hover:text-secondary-600"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1 text-secondary-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Task metadata */}
              <div className="mt-3 flex items-center gap-x-4 text-xs">
                {/* Subject */}
                <span className={cn(
                  "inline-flex items-center px-2 py-1 rounded-full border",
                  getSubjectColor(task.subject)
                )}>
                  {task.subject}
                </span>

                {/* Priority */}
                <span className={cn(
                  "inline-flex items-center px-2 py-1 rounded-full border",
                  getPriorityColor(task.priority)
                )}>
                  {task.priority}
                </span>

                {/* Due date */}
                <div className="flex items-center gap-x-1 text-secondary-500">
                  <Calendar className="h-3 w-3" />
                  {formatDate(task.dueDate)}
                </div>

                {/* Tags */}
                {task.tags.length > 0 && (
                  <div className="flex items-center gap-x-1">
                    <Tag className="h-3 w-3 text-secondary-400" />
                    <span className="text-secondary-500">
                      {task.tags.slice(0, 2).join(', ')}
                      {task.tags.length > 2 && ` +${task.tags.length - 2}`}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {tasks.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-secondary-300">
            <CheckSquare className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-secondary-900">No tasks</h3>
          <p className="mt-1 text-sm text-secondary-500">
            Get started by creating a new task.
          </p>
        </div>
      )}
    </div>
  )
}
