import GoalProgress from '@/components/GoalProgress'
import GoalForm from '@/components/GoalForm'
import WeeklyGoals from '@/components/WeeklyGoals'

export default function GoalsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 font-display">
          Goals
        </h1>
        <p className="mt-2 text-secondary-600">
          Set study goals and track your progress towards academic success
        </p>
      </div>

      {/* Weekly goals overview */}
      <WeeklyGoals />

      {/* Goal progress tracking */}
      <GoalProgress />

      {/* Add new goal form */}
      <GoalForm />
    </div>
  )
}
