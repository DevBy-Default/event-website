"use client"

import { useState, useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import EventCard3D from "@/components/event-card-3d"
import EventFilter from "@/components/event-filter"
import EventDetailsModal from "@/components/event-details-modal"

// Mock event data
const mockEvents = [
  {
    id: "1",
    title: "AI & Machine Learning Summit",
    description:
      "Explore the future of artificial intelligence with industry experts and cutting-edge research presentations.",
    longDescription:
      "Join us for an immersive experience into the world of AI and Machine Learning. This summit features keynote speakers from top tech companies, hands-on workshops, and networking opportunities with fellow AI enthusiasts.",
    category: "Technical",
    date: "March 15, 2025",
    time: "9:00 AM - 6:00 PM",
    venue: "Tech Auditorium",
    capacity: 500,
    registered: 387,
    image: "/placeholder.svg?height=300&width=400",
    featured: true,
    tags: ["AI", "Machine Learning", "Technology", "Innovation"],
    organizer: "Tech Club & CS Department",
    prizes: ["₹50,000 Cash Prize", "Internship Opportunities", "Certificates"],
    schedule: [
      { time: "9:00 AM", activity: "Registration & Welcome Coffee" },
      { time: "10:00 AM", activity: "Keynote: Future of AI" },
      { time: "11:30 AM", activity: "Workshop: ML Fundamentals" },
      { time: "1:00 PM", activity: "Lunch Break" },
      { time: "2:00 PM", activity: "Panel Discussion" },
      { time: "4:00 PM", activity: "Networking Session" },
    ],
  },
  {
    id: "2",
    title: "Cultural Night Extravaganza",
    description: "A spectacular evening of music, dance, and cultural performances from around the world.",
    category: "Cultural",
    date: "March 18, 2025",
    time: "7:00 PM - 11:00 PM",
    venue: "Main Stage",
    capacity: 1000,
    registered: 756,
    image: "/placeholder.svg?height=300&width=400",
    featured: true,
    tags: ["Music", "Dance", "Performance", "Culture"],
    organizer: "Cultural Committee",
  },
  {
    id: "3",
    title: "Hackathon 2025",
    description: "48-hour coding marathon to build innovative solutions for real-world problems.",
    category: "Competition",
    date: "March 20-22, 2025",
    time: "6:00 PM - 6:00 PM",
    venue: "Computer Lab Complex",
    capacity: 200,
    registered: 156,
    image: "/placeholder.svg?height=300&width=400",
    featured: false,
    tags: ["Coding", "Innovation", "Competition", "Technology"],
    organizer: "Programming Club",
    prizes: ["₹1,00,000 First Prize", "₹50,000 Second Prize", "₹25,000 Third Prize"],
  },
  {
    id: "4",
    title: "Sports Championship",
    description: "Inter-college sports competition featuring multiple games and tournaments.",
    category: "Sports",
    date: "March 25-27, 2025",
    time: "8:00 AM - 8:00 PM",
    venue: "Sports Complex",
    capacity: 800,
    registered: 234,
    image: "/placeholder.svg?height=300&width=400",
    featured: false,
    tags: ["Sports", "Competition", "Fitness", "Team"],
    organizer: "Sports Committee",
  },
  {
    id: "5",
    title: "Web Development Workshop",
    description: "Learn modern web development with React, Next.js, and cutting-edge technologies.",
    category: "Workshop",
    date: "March 16, 2025",
    time: "10:00 AM - 4:00 PM",
    venue: "Workshop Hall",
    capacity: 100,
    registered: 89,
    image: "/placeholder.svg?height=300&width=400",
    featured: false,
    tags: ["Web Dev", "React", "Next.js", "Workshop"],
    organizer: "Web Development Club",
  },
  {
    id: "6",
    title: "Robotics Competition",
    description: "Build and program robots to compete in various challenges and obstacles.",
    category: "Technical",
    date: "March 23, 2025",
    time: "9:00 AM - 5:00 PM",
    venue: "Engineering Lab",
    capacity: 150,
    registered: 67,
    image: "/placeholder.svg?height=300&width=400",
    featured: false,
    tags: ["Robotics", "Engineering", "Competition", "Innovation"],
    organizer: "Robotics Club",
  },
]

interface FilterState {
  search: string
  category: string
  date: string
  featured: boolean
}

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<(typeof mockEvents)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "All",
    date: "",
    featured: false,
  })

  // Filter events based on current filters
  const filteredEvents = useMemo(() => {
    return mockEvents.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        event.description.toLowerCase().includes(filters.search.toLowerCase())
      const matchesCategory = filters.category === "All" || event.category === filters.category
      const matchesFeatured = !filters.featured || event.featured
      const matchesDate = !filters.date || event.date.includes(filters.date)

      return matchesSearch && matchesCategory && matchesFeatured && matchesDate
    })
  }, [filters])

  // Calculate event counts by category
  const eventCounts = useMemo(() => {
    const counts: Record<string, number> = { All: mockEvents.length }
    mockEvents.forEach((event) => {
      counts[event.category] = (counts[event.category] || 0) + 1
    })
    return counts
  }, [])

  const handleViewDetails = (event: (typeof mockEvents)[0]) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const handleRegister = (eventId: string) => {
    console.log("Registering for event:", eventId)
    // Handle registration logic here
    setIsModalOpen(false)
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full animate-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-cyber">Events</Badge>
            <h1 className="font-display font-black text-4xl md:text-6xl mb-6 text-neon animate-pulse-neon">
              Explore Events
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover amazing events, workshops, and competitions designed to inspire and challenge you
            </p>
          </div>

          {/* Filters */}
          <div className="mb-12">
            <EventFilter onFilterChange={setFilters} eventCounts={eventCounts} />
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event, index) => (
              <EventCard3D key={event.id} event={event} onViewDetails={handleViewDetails} delay={index * 100} />
            ))}
          </div>

          {/* No Results */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display font-bold text-2xl mb-2 text-neon">No Events Found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to find more events</p>
            </div>
          )}
        </div>
      </div>

      {/* Event Details Modal */}
      <EventDetailsModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRegister={handleRegister}
      />
    </div>
  )
}
