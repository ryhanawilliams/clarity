import HabitTracker from '@/components/HabitTracker'
import HabitStats from '@/components/HabitStats'
import AddHabitButton from '@/components/AddHabitButton'

export default function HabitsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900 font-display">
            Habits
          </h1>
          <p className="mt-2 text-secondary-600">
            Build and track healthy study habits for long-term success
          </p>
        </div>
        <AddHabitButton />
      </div>

      {/* Habit statistics */}
      <HabitStats />

      {/* Habit tracker */}
      <HabitTracker />
    </div>
  )
}
