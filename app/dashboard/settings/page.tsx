import CalendarIntegration from '@/components/CalendarIntegration'
import UserPreferences from '@/components/UserPreferences'
import NotificationSettings from '@/components/NotificationSettings'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 font-display">
          Settings
        </h1>
        <p className="mt-2 text-secondary-600">
          Customize your experience and manage integrations
        </p>
      </div>

      {/* Calendar integration */}
      <CalendarIntegration />

      {/* User preferences */}
      <UserPreferences />

      {/* Notification settings */}
      <NotificationSettings />
    </div>
  )
}
