import { type NextRequest, NextResponse } from "next/server"
import { dataStore } from "@/lib/data-store"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const eventId = searchParams.get("eventId")

    if (userId) {
      // Get registrations for a specific user
      const registrations = dataStore.getUserRegistrations(userId)
      return NextResponse.json({ registrations })
    }

    if (eventId) {
      // Get registrations for a specific event
      const registrations = dataStore.getEventRegistrations(eventId)
      const count = registrations.length
      return NextResponse.json({ registrations, count })
    }

    // Get all registrations (for admin)
    const registrations = dataStore.getAllRegistrations()
    const users = dataStore.getAllUsers()

    return NextResponse.json({
      registrations,
      users,
      totalRegistrations: registrations.length,
      totalUsers: users.length,
    })
  } catch (error) {
    console.error("Fetch registrations error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
