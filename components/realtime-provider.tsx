"use client"

import type React from "react"

import { useEffect } from "react"
import { RealtimeConnection } from "@/lib/realtime-store"
import { RealtimeNotifications } from "./realtime-notifications"

export function RealtimeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const connection = RealtimeConnection.getInstance()
    connection.connect()

    return () => {
      connection.disconnect()
    }
  }, [])

  return (
    <>
      {children}
      <RealtimeNotifications />
    </>
  )
}
