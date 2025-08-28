'use client'

import { useState } from 'react'
import { Bell, Clock, CheckCircle, AlertTriangle } from 'lucide-react'

export default function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    taskReminders: true,
    habitReminders: true,
    goalDeadlines: true,
    studyBreaks: true,
    dailyDigest: false,
    weeklyReport: true
  })

  const [reminderTimes, setReminderTimes] = useState({
    taskReminder: '15',
    habitReminder: '30',
    goalDeadline: '60',
    studyBreak: '5'
  })

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }))
  }

  const handleReminderTimeChange = (key: string, value: string) => {
    setReminderTimes(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="card">
      <h3 className="text-lg font-medium text-secondary-900 mb-4">Notification Settings</h3>
      <p className="text-sm text-secondary-600 mb-6">
        Configure how and when you receive notifications to stay on track with your studies.
      </p>

      <div className="space-y-6">
        {/* Task Notifications */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <CheckCircle className="h-4 w-4 text-secondary-500" />
            Task Notifications
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-secondary-700">
                  Task reminders
                </label>
                <p className="text-xs text-secondary-500">
                  Get notified before tasks are due
                </p>
              </div>
              <div className="flex items-center gap-x-3">
                <select
                  value={reminderTimes.taskReminder}
                  onChange={(e) => handleReminderTimeChange('taskReminder', e.target.value)}
                  className="input text-sm w-20"
                  disabled={!notifications.taskReminders}
                >
                  <option value="5">5m</option>
                  <option value="15">15m</option>
                  <option value="30">30m</option>
                  <option value="60">1h</option>
                  <option value="1440">1d</option>
                </select>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={notifications.taskReminders}
                    onChange={(e) => handleNotificationChange('taskReminders', e.target.checked)}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Habit Notifications */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <Clock className="h-4 w-4 text-secondary-500" />
            Habit Notifications
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-secondary-700">
                  Habit reminders
                </label>
                <p className="text-xs text-secondary-500">
                  Daily reminders to complete your habits
                </p>
              </div>
              <div className="flex items-center gap-x-3">
                <select
                  value={reminderTimes.habitReminder}
                  onChange={(e) => handleReminderTimeChange('habitReminder', e.target.value)}
                  className="input text-sm w-20"
                  disabled={!notifications.habitReminders}
                >
                  <option value="15">15m</option>
                  <option value="30">30m</option>
                  <option value="60">1h</option>
                  <option value="120">2h</option>
                </select>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={notifications.habitReminders}
                    onChange={(e) => handleNotificationChange('habitReminders', e.target.checked)}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Goal Notifications */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <AlertTriangle className="h-4 w-4 text-secondary-500" />
            Goal Notifications
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-secondary-700">
                  Goal deadline reminders
                </label>
                <p className="text-xs text-secondary-500">
                  Get notified when goals are approaching deadlines
                </p>
              </div>
              <div className="flex items-center gap-x-3">
                <select
                  value={reminderTimes.goalDeadline}
                  onChange={(e) => handleReminderTimeChange('goalDeadline', e.target.value)}
                  className="input text-sm w-20"
                  disabled={!notifications.goalDeadlines}
                >
                  <option value="60">1h</option>
                  <option value="1440">1d</option>
                  <option value="2880">2d</option>
                  <option value="10080">1w</option>
                </select>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={notifications.goalDeadlines}
                    onChange={(e) => handleNotificationChange('goalDeadlines', e.target.checked)}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Study Break Notifications */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <Clock className="h-4 w-4 text-secondary-500" />
            Study Break Notifications
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-secondary-700">
                  Break reminders
                </label>
                <p className="text-xs text-secondary-500">
                  Get notified when it's time to take a study break
                </p>
              </div>
              <div className="flex items-center gap-x-3">
                <select
                  value={reminderTimes.studyBreak}
                  onChange={(e) => handleReminderTimeChange('studyBreak', e.target.value)}
                  className="input text-sm w-20"
                  disabled={!notifications.studyBreaks}
                >
                  <option value="5">5m</option>
                  <option value="10">10m</option>
                  <option value="15">15m</option>
                  <option value="20">20m</option>
                </select>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={notifications.studyBreaks}
                    onChange={(e) => handleNotificationChange('studyBreaks', e.target.checked)}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Notifications */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <Bell className="h-4 w-4 text-secondary-500" />
            Summary Notifications
          </h4>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-secondary-700">Daily digest</span>
                <p className="text-xs text-secondary-500">
                  Summary of your day's progress
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifications.dailyDigest}
                onChange={(e) => handleNotificationChange('dailyDigest', e.target.checked)}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-secondary-700">Weekly report</span>
                <p className="text-xs text-secondary-500">
                  Weekly summary of your study progress
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifications.weeklyReport}
                onChange={(e) => handleNotificationChange('weeklyReport', e.target.checked)}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-secondary-200">
          <button className="btn-primary">
            Save Notification Settings
          </button>
        </div>
      </div>
    </div>
  )
}
