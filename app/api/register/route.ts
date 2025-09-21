import { type NextRequest, NextResponse } from "next/server"
import { dataStore } from "@/lib/data-store"
import type { RegistrationData } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const registrationData: RegistrationData = await request.json()

    // Validate required fields
    const { name, email, college, phone, eventId, eventName } = registrationData

    if (!name || !email || !college || !phone || !eventId || !eventName) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Check if user already exists
    let user = dataStore.getUserByEmail(email)

    // Create user if doesn't exist
    if (!user) {
      user = dataStore.createUser({
        name,
        email,
        college,
        phone,
      })
    }

    // Check if already registered for this event
    if (dataStore.isUserRegisteredForEvent(user.id, eventId)) {
      return NextResponse.json({ error: "Already registered for this event" }, { status: 409 })
    }

    // Create registration
    const registration = dataStore.createRegistration({
      userId: user.id,
      eventId,
      eventName,
      status: "confirmed",
    })

    return NextResponse.json({
      success: true,
      message: "Registration successful!",
      registration,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
