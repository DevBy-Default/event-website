"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Calendar, TrendingUp, Search, Download, UserCheck, Activity, BarChart3 } from "lucide-react"
import type { User, EventRegistration } from "@/lib/types"
import LiveCounter from "@/components/live-counter" // Import LiveCounter component

interface AdminStats {
  totalUsers: number
  totalRegistrations: number
  registrations: EventRegistration[]
  users: User[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalRegistrations: 0,
    registrations: [],
    users: [],
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchAdminData()
  }, [])

  const fetchAdminData = async () => {
    try {
      const response = await fetch("/api/registrations")
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch admin data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredUsers = stats.users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.college.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const eventStats = stats.registrations.reduce(
    (acc, reg) => {
      acc[reg.eventName] = (acc[reg.eventName] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const exportData = () => {
    const csvContent = [
      ["Name", "Email", "College", "Phone", "Registered Events", "Registration Date"],
      ...stats.users.map((user) => {
        const userRegs = stats.registrations.filter((reg) => reg.userId === user.id)
        return [
          user.name,
          user.email,
          user.college,
          user.phone,
          userRegs.map((reg) => reg.eventName).join("; "),
          user.createdAt,
        ]
      }),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "fest-registrations.csv"
    a.click()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-cyan-300">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black">
      {/* Header */}
      <div className="border-b border-cyan-500/30 bg-black/40 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-400 mt-1">Festival Management Control Center</p>
              <LiveCounter className="mt-2" />
            </div>
            <Button
              onClick={exportData}
              className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-black/40 backdrop-blur-xl border border-cyan-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Users</p>
                  <p className="text-3xl font-bold text-cyan-400">{stats.totalUsers}</p>
                </div>
                <Users className="w-8 h-8 text-cyan-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-xl border border-purple-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Registrations</p>
                  <p className="text-3xl font-bold text-purple-400">{stats.totalRegistrations}</p>
                </div>
                <Calendar className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-xl border border-green-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Active Events</p>
                  <p className="text-3xl font-bold text-green-400">{Object.keys(eventStats).length}</p>
                </div>
                <Activity className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-xl border border-yellow-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Avg per Event</p>
                  <p className="text-3xl font-bold text-yellow-400">
                    {Object.keys(eventStats).length > 0
                      ? Math.round(stats.totalRegistrations / Object.keys(eventStats).length)
                      : 0}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="bg-black/40 backdrop-blur-xl border border-cyan-500/30">
            <TabsTrigger value="users" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300">
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger
              value="events"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Event Analytics
            </TabsTrigger>
            <TabsTrigger
              value="registrations"
              className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-300"
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Registrations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            <Card className="bg-black/40 backdrop-blur-xl border border-cyan-500/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-cyan-300">User Management</CardTitle>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-black/50 border-cyan-500/30 text-white placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => {
                    const userRegistrations = stats.registrations.filter((reg) => reg.userId === user.id)
                    return (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-700/50 hover:border-cyan-500/50 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-white">{user.name}</h3>
                            <Badge variant="outline" className="border-cyan-500/50 text-cyan-300">
                              {userRegistrations.length} events
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-400">{user.email}</p>
                          <p className="text-sm text-gray-500">
                            {user.college} • {user.phone}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">
                            Joined {new Date(user.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <Card className="bg-black/40 backdrop-blur-xl border border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-purple-300">Event Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(eventStats)
                    .sort(([, a], [, b]) => b - a)
                    .map(([eventName, count]) => (
                      <div
                        key={eventName}
                        className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-700/50"
                      >
                        <div>
                          <h3 className="font-semibold text-white">{eventName}</h3>
                          <p className="text-sm text-gray-400">{count} registrations</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-32 bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full"
                              style={{
                                width: `${(count / Math.max(...Object.values(eventStats))) * 100}%`,
                              }}
                            />
                          </div>
                          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/50">{count}</Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="registrations" className="space-y-6">
            <Card className="bg-black/40 backdrop-blur-xl border border-green-500/30">
              <CardHeader>
                <CardTitle className="text-green-300">Recent Registrations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.registrations
                    .sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime())
                    .slice(0, 20)
                    .map((registration) => {
                      const user = stats.users.find((u) => u.id === registration.userId)
                      return (
                        <div
                          key={registration.id}
                          className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-700/50"
                        >
                          <div>
                            <h3 className="font-semibold text-white">{user?.name || "Unknown User"}</h3>
                            <p className="text-sm text-gray-400">{registration.eventName}</p>
                            <p className="text-xs text-gray-500">{user?.email}</p>
                          </div>
                          <div className="text-right">
                            <Badge
                              className={`mb-2 ${
                                registration.status === "confirmed"
                                  ? "bg-green-500/20 text-green-300 border-green-500/50"
                                  : "bg-yellow-500/20 text-yellow-300 border-yellow-500/50"
                              }`}
                            >
                              {registration.status}
                            </Badge>
                            <p className="text-sm text-gray-400">
                              {new Date(registration.registeredAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
