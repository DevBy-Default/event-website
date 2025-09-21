"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, MapPin, Users, Star, Share2, Heart, Bookmark, X } from "lucide-react"
import { RegistrationForm } from "@/components/registration-form"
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
  longDescription?: string
  organizer?: string
  prizes?: string[]
  requirements?: string[]
  schedule?: { time: string; activity: string }[]
}

interface EventDetailsModalProps {
  event: Event | null
  isOpen: boolean
  onClose: () => void
  onRegister: (eventId: string) => void
}

export default function EventDetailsModal({ event, isOpen, onClose, onRegister }: EventDetailsModalProps) {
  const [isRegistering, setIsRegistering] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [showRegistrationForm, setShowRegistrationForm] = useState(false)

  if (!event) return null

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

  const handleRegister = async () => {
    setShowRegistrationForm(true)
  }

  const handleRegistrationSuccess = () => {
    setShowRegistrationForm(false)
    onRegister(event.id)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-morphism border-primary/20">
        {showRegistrationForm ? (
          <RegistrationForm
            eventId={event.id}
            eventName={event.title}
            onSuccess={handleRegistrationSuccess}
            onClose={() => setShowRegistrationForm(false)}
          />
        ) : (
          <>
            <DialogHeader className="relative">
              <Button variant="ghost" size="sm" className="absolute right-0 top-0" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>

              <div className="relative h-64 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-lg">
                <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />

                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass-morphism hover:scale-110 transition-transform bg-transparent"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass-morphism hover:scale-110 transition-transform bg-transparent"
                    onClick={() => setIsLiked(!isLiked)}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? "fill-current text-red-500" : ""}`} />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass-morphism hover:scale-110 transition-transform bg-transparent"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="absolute top-4 left-4 flex space-x-2">
                  <Badge className={`bg-gradient-to-r ${getCategoryColor(event.category)} text-white border-0`}>
                    {event.category}
                  </Badge>
                  {event.featured && (
                    <Badge className="bg-gradient-cyber animate-pulse">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>
              </div>

              <DialogTitle className="text-3xl font-display font-black text-neon animate-pulse-neon">
                {event.title}
              </DialogTitle>
            </DialogHeader>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="font-display font-semibold text-lg mb-3 text-neon">About This Event</h3>
                  <p className="text-muted-foreground leading-relaxed">{event.longDescription || event.description}</p>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-lg mb-3 text-neon">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="glass-morphism">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {event.schedule && (
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-3 text-neon">Schedule</h3>
                    <div className="space-y-2">
                      {event.schedule.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 glass-morphism rounded-lg">
                          <Badge variant="outline" className="min-w-[80px] justify-center">
                            {item.time}
                          </Badge>
                          <span className="text-sm">{item.activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {event.prizes && (
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-3 text-neon">Prizes</h3>
                    <div className="grid gap-2">
                      {event.prizes.map((prize, index) => (
                        <div key={index} className="flex items-center space-x-2 p-2 glass-morphism rounded">
                          <Badge className="bg-gradient-cyber">#{index + 1}</Badge>
                          <span className="text-sm">{prize}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <Card className="glass-morphism p-4 neon-border">
                  <h3 className="font-display font-semibold text-lg mb-4 text-neon">Event Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <Calendar className="w-4 h-4 mr-3 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="w-4 h-4 mr-3 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <MapPin className="w-4 h-4 mr-3 text-primary" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Users className="w-4 h-4 mr-3 text-primary" />
                      <span>
                        {event.registered}/{event.capacity} registered
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <LiveCounter eventId={event.id} eventName={event.title} />
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-muted-foreground mb-2">
                      <span>Registration Progress</span>
                      <span>{Math.round((event.registered / event.capacity) * 100)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r ${getCategoryColor(event.category)} transition-all duration-500`}
                        style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </Card>

                <Button
                  size="lg"
                  className="w-full bg-gradient-cyber hover:scale-105 transition-all duration-300 neon-border"
                  onClick={handleRegister}
                  disabled={isRegistering || event.registered >= event.capacity}
                >
                  {isRegistering ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Registering...</span>
                    </div>
                  ) : event.registered >= event.capacity ? (
                    "Event Full"
                  ) : (
                    "Register Now"
                  )}
                </Button>

                {event.organizer && (
                  <Card className="glass-morphism p-4">
                    <h3 className="font-display font-semibold text-sm mb-2 text-neon">Organized by</h3>
                    <p className="text-sm text-muted-foreground">{event.organizer}</p>
                  </Card>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
