export interface User {
  id: string
  email: string
  name: string
  college: string
  phone: string
  createdAt: string
}

export interface EventRegistration {
  id: string
  userId: string
  eventId: string
  eventName: string
  registeredAt: string
  status: "confirmed" | "pending" | "cancelled"
}

export interface RegistrationData {
  name: string
  email: string
  college: string
  phone: string
  eventId: string
  eventName: string
}
