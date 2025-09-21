import type { User, EventRegistration } from "./types"

// In-memory data store for demo purposes
// In production, this would be replaced with a database
class DataStore {
  private users: User[] = []
  private registrations: EventRegistration[] = []

  // User methods
  createUser(userData: Omit<User, "id" | "createdAt">): User {
    const user: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    }
    this.users.push(user)
    return user
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find((user) => user.email === email)
  }

  getAllUsers(): User[] {
    return [...this.users]
  }

  // Registration methods
  createRegistration(registrationData: Omit<EventRegistration, "id" | "registeredAt">): EventRegistration {
    const registration: EventRegistration = {
      ...registrationData,
      id: Math.random().toString(36).substr(2, 9),
      registeredAt: new Date().toISOString(),
      status: "confirmed",
    }
    this.registrations.push(registration)
    return registration
  }

  getUserRegistrations(userId: string): EventRegistration[] {
    return this.registrations.filter((reg) => reg.userId === userId)
  }

  getEventRegistrations(eventId: string): EventRegistration[] {
    return this.registrations.filter((reg) => reg.eventId === eventId)
  }

  getAllRegistrations(): EventRegistration[] {
    return [...this.registrations]
  }

  isUserRegisteredForEvent(userId: string, eventId: string): boolean {
    return this.registrations.some(
      (reg) => reg.userId === userId && reg.eventId === eventId && reg.status === "confirmed",
    )
  }
}

export const dataStore = new DataStore()
