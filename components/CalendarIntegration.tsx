'use client'

import { useState } from 'react'
import { Calendar, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react'

export default function CalendarIntegration() {
  const [googleConnected, setGoogleConnected] = useState(false)
  const [outlookConnected, setOutlookConnected] = useState(false)

  const connectGoogleCalendar = () => {
    // Here you would implement Google Calendar OAuth
    setGoogleConnected(true)
  }

  const connectOutlook = () => {
    // Here you would implement Outlook OAuth
    setOutlookConnected(true)
  }

  const disconnectCalendar = (type: 'google' | 'outlook') => {
    if (type === 'google') {
      setGoogleConnected(false)
    } else {
      setOutlookConnected(false)
    }
  }

  return (
    <div className="card">
      <h3 className="text-lg font-medium text-secondary-900 mb-4">Calendar Integration</h3>
      <p className="text-sm text-secondary-600 mb-6">
        Connect your calendar to automatically sync deadlines and events with your study planner.
      </p>

      <div className="space-y-4">
        {/* Google Calendar */}
        <div className="flex items-center justify-between p-4 border border-secondary-200 rounded-lg">
          <div className="flex items-center gap-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Calendar className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <h4 className="font-medium text-secondary-900">Google Calendar</h4>
              <p className="text-sm text-secondary-600">
                Sync with your Google Calendar events and deadlines
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-x-3">
            {googleConnected ? (
              <>
                <div className="flex items-center gap-x-2 text-success-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Connected</span>
                </div>
                <button
                  onClick={() => disconnectCalendar('google')}
                  className="btn-ghost text-sm px-3 py-1"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={connectGoogleCalendar}
                className="btn-primary text-sm px-4 py-2"
              >
                Connect
              </button>
            )}
          </div>
        </div>

        {/* Outlook Calendar */}
        <div className="flex items-center justify-between p-4 border border-secondary-200 rounded-lg">
          <div className="flex items-center gap-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-secondary-900">Outlook Calendar</h4>
              <p className="text-sm text-secondary-600">
                Sync with your Outlook/Office 365 calendar
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-x-3">
            {outlookConnected ? (
              <>
                <div className="flex items-center gap-x-2 text-success-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Connected</span>
                </div>
                <button
                  onClick={() => disconnectCalendar('outlook')}
                  className="btn-ghost text-sm px-3 py-1"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={connectOutlook}
                className="btn-primary text-sm px-4 py-2"
              >
                Connect
              </button>
            )}
          </div>
        </div>

        {/* Sync Settings */}
        <div className="mt-6 p-4 bg-secondary-50 rounded-lg">
          <h4 className="font-medium text-secondary-900 mb-3">Sync Settings</h4>
          <div className="space-y-3">
            <label className="flex items-center gap-x-3">
              <input type="checkbox" defaultChecked className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500" />
              <span className="text-sm text-secondary-700">Automatically sync new events</span>
            </label>
            <label className="flex items-center gap-x-3">
              <input type="checkbox" defaultChecked className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500" />
              <span className="text-sm text-secondary-700">Create tasks from calendar events</span>
            </label>
            <label className="flex items-center gap-x-3">
              <input type="checkbox" className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500" />
              <span className="text-sm text-secondary-700">Send notifications for upcoming deadlines</span>
            </label>
          </div>
        </div>

        {/* Info */}
        <div className="flex items-start gap-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium">How it works</p>
            <p className="mt-1">
              When connected, your calendar events will automatically appear in your daily planner. 
              You can drag them into time blocks or use them as reminders for your study sessions.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
