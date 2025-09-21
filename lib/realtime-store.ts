"use client"

import { create } from "zustand"
import type { EventRegistration, User } from "./types"

interface RealtimeState {
  registrations: EventRegistration[]
  users: User[]
  notifications: Notification[]
  isConnected: boolean
  addRegistration: (registration: EventRegistration) => void
  addUser: (user: User) => void
  addNotification: (notification: Notification) => void
  removeNotification: (id: string) => void
  updateRegistrations: (registrations: EventRegistration[]) => void
  updateUsers: (users: User[]) => void
  setConnected: (connected: boolean) => void
}

interface Notification {
  id: string
  type: "success" | "info" | "warning" | "error"
  title: string
  message: string
  timestamp: string
  duration?: number
}

export const useRealtimeStore = create<RealtimeState>((set, get) => ({
  registrations: [],
  users: [],
  notifications: [],
  isConnected: false,

  addRegistration: (registration) =>
    set((state) => ({
      registrations: [...state.registrations, registration],
    })),

  addUser: (user) =>
    set((state) => ({
      users: [...state.users, user],
    })),

  addNotification: (notification) =>
    set((state) => ({
      notifications: [...state.notifications, notification],
    })),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  updateRegistrations: (registrations) =>
    set(() => ({
      registrations,
    })),

  updateUsers: (users) =>
    set(() => ({
      users,
    })),

  setConnected: (connected) =>
    set(() => ({
      isConnected: connected,
    })),
}))

// Simulated real-time connection
export class RealtimeConnection {
  private static instance: RealtimeConnection
  private intervalId: NodeJS.Timeout | null = null
  private store = useRealtimeStore.getState()

  static getInstance(): RealtimeConnection {
    if (!RealtimeConnection.instance) {
      RealtimeConnection.instance = new RealtimeConnection()
    }
    return RealtimeConnection.instance
  }

  connect() {
    this.store.setConnected(true)

    // Poll for updates every 5 seconds
    this.intervalId = setInterval(async () => {
      try {
        const response = await fetch("/api/registrations")
        const data = await response.json()

        const currentStore = useRealtimeStore.getState()

        // Check for new registrations
        const newRegistrations = data.registrations.filter(
          (reg: EventRegistration) => !currentStore.registrations.find((existing) => existing.id === reg.id),
        )

        // Check for new users
        const newUsers = data.users.filter(
          (user: User) => !currentStore.users.find((existing) => existing.id === user.id),
        )

        // Update store
        currentStore.updateRegistrations(data.registrations)
        currentStore.updateUsers(data.users)

        // Add notifications for new activity
        newRegistrations.forEach((reg: EventRegistration) => {
          const user = data.users.find((u: User) => u.id === reg.userId)
          currentStore.addNotification({
            id: Math.random().toString(36).substr(2, 9),
            type: "success",
            title: "New Registration!",
            message: `${user?.name || "Someone"} registered for ${reg.eventName}`,
            timestamp: new Date().toISOString(),
            duration: 5000,
          })
        })
      } catch (error) {
        console.error("Failed to fetch real-time updates:", error)
        this.store.setConnected(false)
      }
    }, 5000)
  }

  disconnect() {
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = null
    }
    this.store.setConnected(false)
  }
}
