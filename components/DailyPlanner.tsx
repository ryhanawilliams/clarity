'use client'

import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { Plus, Clock, BookOpen } from 'lucide-react'
import { cn, generateTimeBlocks, getSubjectColor } from '@/lib/utils'

interface Task {
  id: string
  title: string
  subject: string
  duration: number // in hours
  completed: boolean
  timeSlot?: number
}

interface TimeBlock {
  hour: number
  time: string
  tasks: Task[]
}

export default function DailyPlanner() {
  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>(() => {
    const blocks = generateTimeBlocks()
    return blocks.map(block => ({
      ...block,
      tasks: []
    }))
  })

  const [availableTasks, setAvailableTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Complete Math Assignment',
      subject: 'math',
      duration: 2,
      completed: false
    },
    {
      id: '2',
      title: 'Read Science Chapter 5',
      subject: 'science',
      duration: 1,
      completed: false
    },
    {
      id: '3',
      title: 'Write English Essay Draft',
      subject: 'english',
      duration: 1.5,
      completed: false
    },
    {
      id: '4',
      title: 'Study History Timeline',
      subject: 'history',
      duration: 1,
      completed: false
    }
  ])

  const handleDragEnd = (result: any) => {
    if (!result.destination) return

    const { source, destination, draggableId } = result

    if (source.droppableId === 'available-tasks' && destination.droppableId.startsWith('time-')) {
      // Moving from available tasks to a time block
      const task = availableTasks.find(t => t.id === draggableId)
      if (!task) return

      const targetHour = parseInt(destination.droppableId.split('-')[1])
      
      // Check if the time slot can accommodate the task
      const targetBlock = timeBlocks.find(block => block.hour === targetHour)
      if (!targetBlock) return

      // Remove task from available tasks
      setAvailableTasks(prev => prev.filter(t => t.id !== draggableId))
      
      // Add task to time block
      setTimeBlocks(prev => prev.map(block => 
        block.hour === targetHour 
          ? { ...block, tasks: [...block.tasks, { ...task, timeSlot: targetHour }] }
          : block
      ))
    } else if (source.droppableId.startsWith('time-') && destination.droppableId === 'available-tasks') {
      // Moving from time block back to available tasks
      const sourceHour = parseInt(source.droppableId.split('-')[1])
      const task = timeBlocks.find(block => block.hour === sourceHour)?.tasks.find(t => t.id === draggableId)
      if (!task) return

      // Remove task from time block
      setTimeBlocks(prev => prev.map(block => 
        block.hour === sourceHour 
          ? { ...block, tasks: block.tasks.filter(t => t.id !== draggableId) }
          : block
      ))
      
      // Add task back to available tasks
      setAvailableTasks(prev => [...prev, { ...task, timeSlot: undefined }])
    } else if (source.droppableId.startsWith('time-') && destination.droppableId.startsWith('time-')) {
      // Moving between time blocks
      const sourceHour = parseInt(source.droppableId.split('-')[1])
      const destHour = parseInt(destination.droppableId.split('-')[1])
      
      setTimeBlocks(prev => prev.map(block => {
        if (block.hour === sourceHour) {
          return { ...block, tasks: block.tasks.filter(t => t.id !== draggableId) }
        }
        if (block.hour === destHour) {
          const task = prev.find(b => b.hour === sourceHour)?.tasks.find(t => t.id === draggableId)
          return task ? { ...block, tasks: [...block.tasks, { ...task, timeSlot: destHour }] } : block
        }
        return block
      }))
    }
  }

  const toggleTaskComplete = (taskId: string, hour: number) => {
    setTimeBlocks(prev => prev.map(block => 
      block.hour === hour 
        ? { 
            ...block, 
            tasks: block.tasks.map(task => 
              task.id === taskId 
                ? { ...task, completed: !task.completed }
                : task
            )
          }
        : block
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-secondary-900">Daily Schedule</h2>
        <button className="btn-secondary flex items-center gap-x-2">
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Available Tasks */}
          <div className="lg:col-span-1">
            <div className="card">
              <h3 className="text-lg font-medium text-secondary-900 mb-4 flex items-center gap-x-2">
                <BookOpen className="h-5 w-5 text-primary-600" />
                Available Tasks
              </h3>
              <Droppable droppableId="available-tasks">
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={cn(
                      "space-y-2 min-h-[400px]",
                      snapshot.isDraggingOver && "bg-primary-50 rounded-lg"
                    )}
                  >
                    {availableTasks.map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={cn(
                              "p-3 rounded-lg border cursor-move transition-all",
                              getSubjectColor(task.subject),
                              snapshot.isDragging && "opacity-50 scale-95"
                            )}
                          >
                            <div className="font-medium text-sm">{task.title}</div>
                            <div className="text-xs opacity-75">{task.duration}h</div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </div>

          {/* Time Blocks */}
          <div className="lg:col-span-3">
            <div className="card">
              <h3 className="text-lg font-medium text-secondary-900 mb-4 flex items-center gap-x-2">
                <Clock className="h-5 w-5 text-primary-600" />
                Today's Schedule
              </h3>
              <div className="space-y-2">
                {timeBlocks.map((block) => (
                  <Droppable key={block.hour} droppableId={`time-${block.hour}`}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={cn(
                          "min-h-[64px] border rounded-lg p-2 transition-all",
                          snapshot.isDraggingOver && "border-primary-500 bg-primary-50"
                        )}
                      >
                        <div className="flex items-center gap-x-4">
                          <div className="w-16 text-sm font-medium text-secondary-600">
                            {block.time}
                          </div>
                          <div className="flex-1 min-h-[48px] flex items-center gap-x-2">
                            {block.tasks.map((task, index) => (
                              <Draggable key={task.id} draggableId={task.id} index={index}>
                                {(provided, snapshot) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    className={cn(
                                      "px-3 py-2 rounded-lg border cursor-move transition-all",
                                      getSubjectColor(task.subject),
                                      task.completed && "opacity-60 line-through",
                                      snapshot.isDragging && "opacity-50 scale-95"
                                    )}
                                    onClick={() => toggleTaskComplete(task.id, block.hour)}
                                  >
                                    <div className="font-medium text-sm">{task.title}</div>
                                    <div className="text-xs opacity-75">{task.duration}h</div>
                                  </div>
                                )}
                              </Draggable>
                            ))}
                            {provided.placeholder}
                          </div>
                        </div>
                      </div>
                    )}
                  </Droppable>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DragDropContext>
    </div>
  )
}
