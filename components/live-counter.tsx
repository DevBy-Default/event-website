"use client"

import { useEffect, useState } from "react"
import { useRealtimeStore } from "@/lib/realtime-store"
import { Users, Activity } from "lucide-react"

interface LiveCounterProps {
  eventId?: string
  eventName?: string
  className?: string
}

export default function LiveCounter({ eventId, eventName, className = "" }: LiveCounterProps) {
  const { registrations, isConnected } = useRealtimeStore()
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const newCount = eventId ? registrations.filter((reg) => reg.eventId === eventId).length : registrations.length

    if (newCount !== count) {
      setIsAnimating(true)
      setCount(newCount)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }, [registrations, eventId, count])

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1">
        <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-400" : "bg-red-400"} animate-pulse`} />
        <Activity className="w-4 h-4 text-gray-400" />
      </div>
      <div className="flex items-center gap-1">
        <Users className="w-4 h-4 text-cyan-400" />
        <span
          className={`font-semibold text-cyan-400 transition-all duration-300 ${
            isAnimating ? "scale-110 text-cyan-300" : ""
          }`}
        >
          {count}
        </span>
        <span className="text-gray-400 text-sm">{eventName ? "registered" : "total registrations"}</span>
      </div>
    </div>
  )
}
