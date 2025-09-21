"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Users, Play, Star } from "lucide-react"
import LiveCounter from "@/components/live-counter"

interface Event {
  id: string
  title: string
  description: string
  category: string
  date: string
  time: string
  venue: string
  capacity: number
  registered: number
  image: string
  featured: boolean
  tags: string[]
}

interface EventCard3DProps {
  event: Event
  onViewDetails: (event: Event) => void
  delay?: number
}

export default function EventCard3D({ event, onViewDetails, delay = 0 }: EventCard3DProps) {
  const [isHovered, setIsHovered] = useState(false)

  const getCategoryColor = (category: string) => {
    const colors = {
      Technical: "from-blue-500 to-cyan-500",
      Cultural: "from-purple-500 to-pink-500",
      Sports: "from-green-500 to-emerald-500",
      Workshop: "from-orange-500 to-red-500",
      Competition: "from-yellow-500 to-amber-500",
    }
    return colors[category as keyof typeof colors] || "from-primary to-accent"
  }

  return (
    <Card
      className="relative overflow-hidden glass-morphism group cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-1"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(event)}
    >
      {/* 3D Tilt Effect Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(event.category)} opacity-10 transition-all duration-500 ${
          isHovered ? "opacity-20 scale-110" : ""
        }`}
      />

      {/* Holographic Scan Line */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent transform -skew-x-12 transition-transform duration-1000 ${
          isHovered ? "translate-x-full" : "-translate-x-full"
        }`}
      />

      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isHovered ? "scale-110 brightness-110" : ""
          }`}
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

        {/* Featured Badge */}
        {event.featured && (
          <Badge className="absolute top-4 right-4 bg-gradient-cyber animate-pulse">
            <Star className="w-3 h-3 mr-1" />
            Featured
          </Badge>
        )}

        {/* Category Badge */}
        <Badge
          className={`absolute top-4 left-4 bg-gradient-to-r ${getCategoryColor(event.category)} text-white border-0`}
        >
          {event.category}
        </Badge>

        {/* Play Button Overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <Button size="lg" className="rounded-full bg-primary/20 backdrop-blur-sm border-primary/50">
            <Play className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Event Details */}
      <div className="p-6 relative z-10">
        <h3 className="font-display font-bold text-xl mb-2 text-neon group-hover:animate-pulse-neon">{event.title}</h3>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{event.description}</p>

        {/* Event Meta */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 mr-2 text-primary" />
            {event.date}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-2 text-primary" />
            {event.time}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            {event.venue}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="w-4 h-4 mr-2 text-primary" />
            {event.registered}/{event.capacity} registered
          </div>
          <LiveCounter eventId={event.id} eventName={event.title} className="text-xs" />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {event.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs glass-morphism">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Registration Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Registration</span>
            <span>{Math.round((event.registered / event.capacity) * 100)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className={`h-2 rounded-full bg-gradient-to-r ${getCategoryColor(event.category)} transition-all duration-500`}
              style={{ width: `${(event.registered / event.capacity) * 100}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <Button
          className="w-full bg-gradient-cyber hover:scale-105 transition-all duration-300 neon-border"
          onClick={(e) => {
            e.stopPropagation()
            onViewDetails(event)
          }}
        >
          View Details
        </Button>
      </div>

      {/* Floating Particles on Hover */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full animate-float opacity-60"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 30}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: "3s",
              }}
            />
          ))}
        </div>
      )}
    </Card>
  )
}
