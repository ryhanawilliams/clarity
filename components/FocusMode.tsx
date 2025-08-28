'use client'

import { useState } from 'react'
import { Eye, EyeOff, Timer, Volume2, VolumeX } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function FocusMode() {
  const [isFocusMode, setIsFocusMode] = useState(false)
  const [showTimer, setShowTimer] = useState(false)
  const [muteNotifications, setMuteNotifications] = useState(false)

  const toggleFocusMode = () => {
    setIsFocusMode(!isFocusMode)
    if (!isFocusMode) {
      // Enable focus mode - hide distractions
      document.body.classList.add('focus-mode')
    } else {
      // Disable focus mode - show everything
      document.body.classList.remove('focus-mode')
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-secondary-900">Focus Mode</h3>
          <p className="text-sm text-secondary-600">
            Minimize distractions and stay focused on your studies
          </p>
        </div>
        
        <div className="flex items-center gap-x-3">
          {/* Timer toggle */}
          <button
            onClick={() => setShowTimer(!showTimer)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              showTimer 
                ? "bg-primary-100 text-primary-700" 
                : "bg-secondary-100 text-secondary-600 hover:bg-secondary-200"
            )}
            title="Show Pomodoro Timer"
          >
            <Timer className="h-5 w-5" />
          </button>

          {/* Notifications toggle */}
          <button
            onClick={() => setMuteNotifications(!muteNotifications)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              muteNotifications 
                ? "bg-accent-100 text-accent-700" 
                : "bg-secondary-100 text-secondary-600 hover:bg-secondary-200"
            )}
            title={muteNotifications ? "Unmute Notifications" : "Mute Notifications"}
          >
            {muteNotifications ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>

          {/* Main focus mode toggle */}
          <button
            onClick={toggleFocusMode}
            className={cn(
              "flex items-center gap-x-2 px-4 py-2 rounded-lg font-medium transition-all",
              isFocusMode
                ? "bg-primary-600 text-white shadow-lg"
                : "bg-secondary-100 text-secondary-700 hover:bg-secondary-200"
            )}
          >
            {isFocusMode ? (
              <>
                <EyeOff className="h-4 w-4" />
                <span>Exit Focus</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" />
                <span>Enter Focus</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Focus mode status */}
      {isFocusMode && (
        <div className="mt-4 p-3 bg-primary-50 border border-primary-200 rounded-lg">
          <div className="flex items-center gap-x-2 text-primary-700">
            <Eye className="h-4 w-4" />
            <span className="text-sm font-medium">Focus Mode Active</span>
          </div>
          <p className="text-xs text-primary-600 mt-1">
            Distractions are minimized. Stay focused on your current task.
          </p>
        </div>
      )}

      {/* Pomodoro Timer */}
      {showTimer && (
        <div className="mt-4 p-4 bg-secondary-50 border border-secondary-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-secondary-900">Pomodoro Timer</h4>
              <p className="text-sm text-secondary-600">25 min focus, 5 min break</p>
            </div>
            <div className="text-2xl font-bold text-primary-600">25:00</div>
          </div>
          <div className="flex gap-x-2 mt-3">
            <button className="btn-primary text-sm px-3 py-1">Start</button>
            <button className="btn-secondary text-sm px-3 py-1">Reset</button>
          </div>
        </div>
      )}
    </div>
  )
}
