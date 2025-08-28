import DailyPlanner from '@/components/DailyPlanner'
import QuickStats from '@/components/QuickStats'
import FocusMode from '@/components/FocusMode'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 font-display">
          Today
        </h1>
        <p className="mt-2 text-secondary-600">
          Plan your day and focus on what matters most
        </p>
      </div>

      {/* Quick stats */}
      <QuickStats />

      {/* Focus mode toggle */}
      <FocusMode />

      {/* Daily planner */}
      <DailyPlanner />
    </div>
  )
}
