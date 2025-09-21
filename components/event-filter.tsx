"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Users, Zap, Palette, Trophy, Wrench, Star } from "lucide-react"

interface EventFilterProps {
  onFilterChange: (filters: FilterState) => void
  eventCounts: Record<string, number>
}

interface FilterState {
  search: string
  category: string
  date: string
  featured: boolean
}

const categories = [
  { name: "All", icon: <Star className="w-4 h-4" />, color: "from-primary to-accent" },
  { name: "Technical", icon: <Zap className="w-4 h-4" />, color: "from-blue-500 to-cyan-500" },
  { name: "Cultural", icon: <Palette className="w-4 h-4" />, color: "from-purple-500 to-pink-500" },
  { name: "Sports", icon: <Trophy className="w-4 h-4" />, color: "from-green-500 to-emerald-500" },
  { name: "Workshop", icon: <Wrench className="w-4 h-4" />, color: "from-orange-500 to-red-500" },
  { name: "Competition", icon: <Users className="w-4 h-4" />, color: "from-yellow-500 to-amber-500" },
]

export default function EventFilter({ onFilterChange, eventCounts }: EventFilterProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "All",
    date: "",
    featured: false,
  })

  const updateFilter = (key: keyof FilterState, value: string | boolean) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search events..."
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="pl-10 glass-morphism border-primary/20 focus:border-primary"
        />
      </div>

      {/* Category Filters */}
      <div>
        <h3 className="font-display font-semibold text-lg mb-4 text-neon">Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant={filters.category === category.name ? "default" : "outline"}
              className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
                filters.category === category.name
                  ? `bg-gradient-to-r ${category.color} text-white border-0`
                  : "glass-morphism hover:border-primary/50"
              }`}
              onClick={() => updateFilter("category", category.name)}
            >
              {/* Holographic Effect */}
              {filters.category === category.name && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-pulse" />
              )}

              <div className="flex items-center space-x-2 relative z-10">
                {category.icon}
                <span className="font-medium">{category.name}</span>
                {eventCounts[category.name] && (
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {eventCounts[category.name]}
                  </Badge>
                )}
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Additional Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium mb-2 text-muted-foreground">Date</label>
          <Input
            type="date"
            value={filters.date}
            onChange={(e) => updateFilter("date", e.target.value)}
            className="glass-morphism border-primary/20 focus:border-primary"
          />
        </div>

        <div className="flex items-end">
          <Button
            variant={filters.featured ? "default" : "outline"}
            className={`transition-all duration-300 ${
              filters.featured ? "bg-gradient-cyber text-white neon-border" : "glass-morphism hover:border-primary/50"
            }`}
            onClick={() => updateFilter("featured", !filters.featured)}
          >
            <Star className="w-4 h-4 mr-2" />
            Featured Only
          </Button>
        </div>
      </div>

      {/* Active Filters Display */}
      {(filters.search || filters.category !== "All" || filters.date || filters.featured) && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filters.search && (
            <Badge variant="outline" className="glass-morphism">
              Search: {filters.search}
            </Badge>
          )}
          {filters.category !== "All" && (
            <Badge variant="outline" className="glass-morphism">
              Category: {filters.category}
            </Badge>
          )}
          {filters.date && (
            <Badge variant="outline" className="glass-morphism">
              Date: {filters.date}
            </Badge>
          )}
          {filters.featured && (
            <Badge variant="outline" className="glass-morphism">
              Featured
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const resetFilters = { search: "", category: "All", date: "", featured: false }
              setFilters(resetFilters)
              onFilterChange(resetFilters)
            }}
            className="text-xs text-muted-foreground hover:text-primary"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}
