"use client"

import { useEffect } from "react"
import { useRealtimeStore } from "@/lib/realtime-store"
import { X, CheckCircle, Info, AlertTriangle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function RealtimeNotifications() {
  const { notifications, removeNotification } = useRealtimeStore()

  useEffect(() => {
    // Auto-remove notifications after their duration
    notifications.forEach((notification) => {
      if (notification.duration) {
        setTimeout(() => {
          removeNotification(notification.id)
        }, notification.duration)
      }
    })
  }, [notifications, removeNotification])

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case "info":
        return <Info className="w-5 h-5 text-blue-400" />
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-400" />
      default:
        return <Info className="w-5 h-5 text-blue-400" />
    }
  }

  const getColorClasses = (type: string) => {
    switch (type) {
      case "success":
        return "border-green-500/50 bg-green-500/10"
      case "info":
        return "border-blue-500/50 bg-blue-500/10"
      case "warning":
        return "border-yellow-500/50 bg-yellow-500/10"
      case "error":
        return "border-red-500/50 bg-red-500/10"
      default:
        return "border-blue-500/50 bg-blue-500/10"
    }
  }

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-4 rounded-lg border backdrop-blur-xl animate-in slide-in-from-right-full duration-300 ${getColorClasses(
            notification.type,
          )}`}
        >
          <div className="flex items-start gap-3">
            {getIcon(notification.type)}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-white text-sm">{notification.title}</h4>
              <p className="text-gray-300 text-xs mt-1">{notification.message}</p>
              <p className="text-gray-500 text-xs mt-1">{new Date(notification.timestamp).toLocaleTimeString()}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => removeNotification(notification.id)}
              className="h-6 w-6 p-0 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
