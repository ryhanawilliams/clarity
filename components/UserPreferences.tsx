'use client'

import { useState } from 'react'
import { Settings, Palette, Clock, Bell } from 'lucide-react'

export default function UserPreferences() {
  const [preferences, setPreferences] = useState({
    theme: 'light',
    timeFormat: '12h',
    startTime: '06:00',
    endTime: '22:00',
    defaultStudyDuration: '60',
    autoBreak: true,
    breakDuration: '15'
  })

  const handlePreferenceChange = (key: string, value: string | boolean) => {
    setPreferences(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="card">
      <h3 className="text-lg font-medium text-secondary-900 mb-4">User Preferences</h3>
      <p className="text-sm text-secondary-600 mb-6">
        Customize your study planner experience to match your preferences and study habits.
      </p>

      <div className="space-y-6">
        {/* Theme Settings */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <Palette className="h-4 w-4 text-secondary-500" />
            Appearance
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Theme
              </label>
              <select
                value={preferences.theme}
                onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                className="input"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto (System)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Time Settings */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <Clock className="h-4 w-4 text-secondary-500" />
            Time Settings
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Time Format
              </label>
              <select
                value={preferences.timeFormat}
                onChange={(e) => handlePreferenceChange('timeFormat', e.target.value)}
                className="input"
              >
                <option value="12h">12-hour (AM/PM)</option>
                <option value="24h">24-hour</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Start Time
              </label>
              <input
                type="time"
                value={preferences.startTime}
                onChange={(e) => handlePreferenceChange('startTime', e.target.value)}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                End Time
              </label>
              <input
                type="time"
                value={preferences.endTime}
                onChange={(e) => handlePreferenceChange('endTime', e.target.value)}
                className="input"
              />
            </div>
          </div>
        </div>

        {/* Study Settings */}
        <div>
          <h4 className="font-medium text-secondary-900 mb-3 flex items-center gap-x-2">
            <Settings className="h-4 w-4 text-secondary-500" />
            Study Settings
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Default Study Duration (minutes)
              </label>
              <select
                value={preferences.defaultStudyDuration}
                onChange={(e) => handlePreferenceChange('defaultStudyDuration', e.target.value)}
                className="input"
              >
                <option value="25">25 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
                <option value="90">90 minutes</option>
                <option value="120">120 minutes</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Break Duration (minutes)
              </label>
              <select
                value={preferences.breakDuration}
                onChange={(e) => handlePreferenceChange('breakDuration', e.target.value)}
                className="input"
                disabled={!preferences.autoBreak}
              >
                <option value="5">5 minutes</option>
                <option value="10">10 minutes</option>
                <option value="15">15 minutes</option>
                <option value="20">20 minutes</option>
                <option value="30">30 minutes</option>
              </select>
            </div>
          </div>
          <div className="mt-3">
            <label className="flex items-center gap-x-3">
              <input
                type="checkbox"
                checked={preferences.autoBreak}
                onChange={(e) => handlePreferenceChange('autoBreak', e.target.checked)}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-secondary-700">
                Automatically suggest breaks between study sessions
              </span>
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-secondary-200">
          <button className="btn-primary">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  )
}
