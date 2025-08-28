import TaskList from '@/components/TaskList'
import TaskFilters from '@/components/TaskFilters'
import AddTaskButton from '@/components/AddTaskButton'

export default function TasksPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900 font-display">
            Tasks
          </h1>
          <p className="mt-2 text-secondary-600">
            Organize and track all your study tasks and projects
          </p>
        </div>
        <AddTaskButton />
      </div>

      {/* Task filters */}
      <TaskFilters />

      {/* Task list */}
      <TaskList />
    </div>
  )
}
