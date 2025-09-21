"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface HolographicCardProps {
  title: string
  description: string
  icon: React.ReactNode
  badge?: string
  delay?: number
}

export default function HolographicCard({ title, description, icon, badge, delay = 0 }: HolographicCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="relative overflow-hidden glass-morphism p-6 group cursor-pointer transition-all duration-500 hover:scale-105"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Holographic Overlay Effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent transform -skew-x-12 transition-transform duration-700 ${
          isHovered ? "translate-x-full" : "-translate-x-full"
        }`}
      />

      {/* Animated Border */}
      <div className="absolute inset-0 rounded-lg">
        <div
          className={`absolute inset-0 rounded-lg border-2 border-primary/50 transition-all duration-300 ${
            isHovered ? "border-primary shadow-[0_0_20px_rgba(0,191,255,0.5)]" : ""
          }`}
        />
      </div>

      <div className="relative z-10">
        {badge && <Badge className="mb-3 bg-gradient-cyber text-xs">{badge}</Badge>}

        <div className={`text-primary mb-4 transition-all duration-300 ${isHovered ? "scale-110 text-accent" : ""}`}>
          {icon}
        </div>

        <h3 className="font-display font-bold text-xl mb-3 text-neon group-hover:animate-pulse-neon">{title}</h3>

        <p className="text-muted-foreground leading-relaxed">{description}</p>

        {/* Floating Particles */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full animate-float opacity-60"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 2) * 40}%`,
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: "2s",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
