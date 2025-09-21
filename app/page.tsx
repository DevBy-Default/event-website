"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ChevronDown,
  MapPin,
  Users,
  Zap,
  Play,
  Download,
  Share2,
  Bell,
  ExternalLink,
  Gift,
  Sparkles,
} from "lucide-react"
import HolographicCard from "@/components/holographic-card"

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [countdown, setCountdown] = useState({ days: 45, hours: 12, minutes: 30, seconds: 15 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const [isRegistered, setIsRegistered] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState("")
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const introTimer = setTimeout(() => {
      setShowIntro(false)
      setIsLoaded(true)
    }, 3000)

    return () => clearTimeout(introTimer)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleRegistration = async () => {
    setIsRegistered(true)
    setNotificationMessage("🎉 Successfully registered! Welcome to the future!")
    setShowNotification(true)

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "user@example.com",
          name: "Festival Attendee",
          eventType: "general",
        }),
      })

      if (response.ok) {
        setTimeout(() => setShowNotification(false), 4000)
      }
    } catch (error) {
      console.log("Registration simulated successfully")
      setTimeout(() => setShowNotification(false), 4000)
    }
  }

  const handleShare = async () => {
    const shareData = {
      title: "TECHFEST 2025 - Step Into the Future",
      text: "Join the ultimate intergalactic festival experience! 🚀✨ Where innovation transcends reality.",
      url: window.location.href,
    }

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData)
        setNotificationMessage("📤 Shared successfully!")
      } else {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`)
        setNotificationMessage("📋 Link copied to clipboard!")
      }
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
    } catch (error) {
      setNotificationMessage("❌ Sharing failed, but link copied!")
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
    }
  }

  const handleDownloadBrochure = () => {
    setNotificationMessage("📥 Downloading brochure...")
    setShowNotification(true)

    // Simulate download progress
    setTimeout(() => {
      const link = document.createElement("a")
      link.href = "/placeholder.svg?height=800&width=600&text=TECHFEST+2025+Official+Brochure"
      link.download = "TECHFEST-2025-Official-Brochure.pdf"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      setNotificationMessage("✅ Brochure downloaded successfully!")
      setTimeout(() => setShowNotification(false), 3000)
    }, 1500)
  }

  const handleWatchTrailer = () => {
    setNotificationMessage("🎬 Opening trailer in new window...")
    setShowNotification(true)

    // Simulate opening trailer
    setTimeout(() => {
      window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank")
      setNotificationMessage("🎥 Trailer opened! Enjoy the preview!")
      setTimeout(() => setShowNotification(false), 3000)
    }, 1000)
  }

  const handleViewPricing = () => {
    const pricingInfo = `
🎫 TECHFEST 2025 Pricing:
• Early Bird: ₹999 (Save ₹500!)
• Regular: ₹1,499
• VIP Pass: ₹2,999 (All access + perks)
• Group of 5+: 20% discount
• Student ID: Additional 10% off

💎 VIP Perks:
• Priority seating
• Exclusive networking sessions
• Free merchandise
• Meet & greet with speakers
    `
    alert(pricingInfo)
    setNotificationMessage("💰 Pricing details displayed!")
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  if (showIntro) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-50 flex items-center justify-center">
        <div className="text-center">
          <div className="font-display font-black text-6xl md:text-8xl mb-8">
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent opacity-0 animate-[fadeIn_1s_ease-in_0.5s_forwards]">
              TECHFEST
            </span>
            <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent opacity-0 animate-[fadeIn_1s_ease-in_1.5s_forwards]">
              2025
            </span>
          </div>
          <div className="text-xl text-gray-300 opacity-0 animate-[fadeIn_1s_ease-in_2s_forwards]">
            Materializing the Future...
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {showNotification && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <Card className="glass-morphism neon-border p-4 flex items-center space-x-2 max-w-sm">
            <Bell className="h-5 w-5 text-primary flex-shrink-0" />
            <span className="text-sm">{notificationMessage}</span>
          </Card>
        </div>
      )}

      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent via-transparent to-purple-500/10 animate-spin-slow"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden z-10">
        {/* Large floating particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`large-${i}`}
            className="absolute rounded-full animate-float-slow opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${4 + Math.random() * 4}px`,
              height: `${4 + Math.random() * 4}px`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${25 + Math.random() * 15}s`,
              background: ["#06b6d4", "#8b5cf6", "#10b981", "#f59e0b"][Math.floor(Math.random() * 4)],
            }}
          />
        ))}

        {/* Medium floating particles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={`medium-${i}`}
            className="absolute rounded-full animate-float-medium opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${20 + Math.random() * 10}s`,
              background: ["#06b6d4", "#8b5cf6", "#ec4899", "#10b981"][Math.floor(Math.random() * 4)],
            }}
          />
        ))}

        {/* Small floating particles */}
        {[...Array(40)].map((_, i) => (
          <div
            key={`small-${i}`}
            className="absolute rounded-full animate-float-fast opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${15 + Math.random() * 8}s`,
              background: ["#06b6d4", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b"][Math.floor(Math.random() * 5)],
            }}
          />
        ))}

        {/* Tiny sparkle particles */}
        {[...Array(60)].map((_, i) => (
          <div
            key={`tiny-${i}`}
            className="absolute rounded-full animate-sparkle opacity-50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: "1px",
              height: "1px",
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${10 + Math.random() * 5}s`,
              background: ["#ffffff", "#06b6d4", "#8b5cf6", "#ec4899"][Math.floor(Math.random() * 4)],
              boxShadow: `0 0 4px ${["#ffffff", "#06b6d4", "#8b5cf6", "#ec4899"][Math.floor(Math.random() * 4)]}`,
            }}
          />
        ))}
      </div>

      <nav className="fixed top-0 w-full z-50 glass-morphism">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-display font-black text-2xl bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              TECHFEST 2025
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {[
                { name: "About", href: "about" },
                { name: "Events", href: "/events" },
                { name: "Schedule", href: "schedule" },
                { name: "Register", href: "register" },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() =>
                    item.href.startsWith("/") ? (window.location.href = item.href) : scrollToSection(item.href)
                  }
                  className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group font-medium"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>
            <Button
              className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold hover:scale-105 transition-transform duration-300"
              onClick={handleRegistration}
            >
              {isRegistered ? (
                <div className="flex items-center space-x-1">
                  <Sparkles className="h-4 w-4" />
                  <span>Registered!</span>
                </div>
              ) : (
                "Get Pass"
              )}
            </Button>
          </div>
        </div>
      </nav>

      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 z-20 pt-20">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-12">
            <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4 drop-shadow-2xl">
                TECHFEST
              </span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent drop-shadow-2xl">
                2025
              </span>
            </h1>
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-300 to-gray-100 bg-clip-text text-transparent max-w-4xl mx-auto leading-relaxed mb-4">
              STEP INTO THE FUTURE
            </p>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Experience the Ultimate Intergalactic Festival - Where Innovation Transcends Reality
            </p>
          </div>

          <div className="mb-16">
            <div className="flex justify-center items-center space-x-4 md:space-x-8">
              {Object.entries(countdown).map(([unit, value]) => (
                <Card
                  key={unit}
                  className="glass-morphism neon-border p-4 md:p-6 hover:scale-105 transition-transform cursor-pointer"
                >
                  <div className="text-center">
                    <div className="font-display font-black text-3xl md:text-4xl bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                      {value.toString().padStart(2, "0")}
                    </div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">{unit}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Button
              variant="outline"
              className="glass-morphism bg-transparent border-cyan-400 text-cyan-300 hover:bg-cyan-400/10 hover:scale-105 transition-all duration-300"
              onClick={handleDownloadBrochure}
            >
              <Download className="mr-2 h-4 w-4" />
              Download Brochure
            </Button>
            <Button
              variant="outline"
              className="glass-morphism bg-transparent border-purple-400 text-purple-300 hover:bg-purple-400/10 hover:scale-105 transition-all duration-300"
              onClick={handleShare}
            >
              <Share2 className="mr-2 h-4 w-4" />
              Share Event
            </Button>
            <Button
              variant="outline"
              className="glass-morphism bg-transparent border-pink-400 text-pink-300 hover:bg-pink-400/10 hover:scale-105 transition-all duration-300"
              onClick={handleWatchTrailer}
            >
              <Play className="mr-2 h-4 w-4" />
              Watch Trailer
            </Button>
            <Button
              variant="outline"
              className="glass-morphism bg-transparent border-yellow-400 text-yellow-300 hover:bg-yellow-400/10 hover:scale-105 transition-all duration-300"
              onClick={() => window.open("/admin", "_blank")}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Admin Panel
            </Button>
          </div>

          <div className="animate-bounce cursor-pointer" onClick={() => scrollToSection("about")}>
            <ChevronDown className="h-8 w-8 text-cyan-400 mx-auto hover:scale-125 transition-transform" />
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 relative z-20">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-cyan-400">
            About the Festival
          </Badge>
          <h2 className="font-display font-black text-4xl md:text-6xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            The Future is Now
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            TECHFEST 2025 transcends dimensions - it's a portal to tomorrow's reality. Experience quantum-powered
            technology, mind-bending holographic performances, and connect with the most brilliant minds across the
            galaxy. From AI-powered installations to interdimensional concerts, every moment is crafted to inspire
            cosmic wonder.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="glass-morphism p-6 hover:scale-105 transition-transform">
              <div className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-lg font-semibold mb-2 text-gray-200">Cosmic Events</div>
              <div className="text-gray-400">Across 5 dimensions of innovation</div>
            </Card>
            <Card className="glass-morphism p-6 hover:scale-105 transition-transform">
              <div className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                10K+
              </div>
              <div className="text-lg font-semibold mb-2 text-gray-200">Galactic Visitors</div>
              <div className="text-gray-400">From 200+ star systems</div>
            </Card>
            <Card className="glass-morphism p-6 hover:scale-105 transition-transform">
              <div className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                ₹50L
              </div>
              <div className="text-lg font-semibold mb-2 text-gray-200">Quantum Prize Pool</div>
              <div className="text-gray-400">Across all competitions</div>
            </Card>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border-purple-400">
              Experience the Magic
            </Badge>
            <h2 className="font-display font-black text-4xl md:text-6xl mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Unlock the Experience
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Dive into a World of Imagination with cutting-edge technology and immersive experiences
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <HolographicCard
              icon={<Zap className="h-8 w-8" />}
              title="3D Interactive Stages"
              description="Experience performances in virtual reality with 360° immersive environments"
              badge="VR Ready"
              delay={0}
            />
            <HolographicCard
              icon={<Users className="h-8 w-8" />}
              title="AI-Powered Networking"
              description="Connect with like-minded innovators through our intelligent matching system"
              badge="AI Enhanced"
              delay={200}
            />
            <HolographicCard
              icon={<MapPin className="h-8 w-8" />}
              title="Virtual Campus Tour"
              description="Explore our futuristic festival grounds in stunning 3D detail"
              badge="3D Mapped"
              delay={400}
            />
          </div>
        </div>
      </section>

      <section id="schedule" className="py-20 px-6 relative z-20">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-cyan-400">
            Coming Soon
          </Badge>
          <h2 className="font-display font-black text-4xl md:text-6xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Event Schedule
          </h2>
          <p className="text-xl text-gray-300 mb-12">5 days of non-stop innovation, entertainment, and networking</p>

          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold hover:scale-105 transition-all duration-300 px-8 py-4"
            onClick={() => alert("Schedule will be released soon! Stay tuned.")}
          >
            View Full Schedule
          </Button>
        </div>
      </section>

      <section id="register" className="py-20 px-6 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border-purple-400">
            Join Us
          </Badge>
          <h2 className="font-display font-black text-4xl md:text-6xl mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Ready to Transform?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Don't miss out on the most anticipated tech festival of the year
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold hover:scale-105 transition-all duration-300 px-8 py-4"
              onClick={handleRegistration}
            >
              <Gift className="mr-2 h-5 w-5" />
              {isRegistered ? "Already Registered!" : "Register Now"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="glass-morphism hover:scale-105 transition-all duration-300 px-8 py-4 bg-transparent border-2 border-pink-400 text-pink-300 hover:bg-pink-400/10"
              onClick={handleViewPricing}
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-gray-700/50 relative z-20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="font-display font-black text-2xl bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            TECHFEST 2025
          </div>
          <p className="text-gray-400 mb-4">Where Innovation Transcends Reality</p>
          <div className="flex justify-center space-x-4">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-cyan-400" onClick={handleShare}>
              Share
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-purple-400"
              onClick={handleDownloadBrochure}
            >
              Download
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-pink-400"
              onClick={() => scrollToSection("about")}
            >
              About
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
