"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockHearings } from "@/lib/case-data"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Calendar, Clock, MapPin, Users } from "lucide-react"

export default function HearingsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  let filteredHearings = mockHearings

  if (filterStatus) {
    filteredHearings = filteredHearings.filter((h) => h.status === filterStatus)
  }

  const statusColors: Record<string, string> = {
    Scheduled: "bg-blue-100 text-blue-800",
    "In Progress": "bg-amber-100 text-amber-800",
    Completed: "bg-green-100 text-green-800",
    Cancelled: "bg-red-100 text-red-800",
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Hearings</h1>
                <p className="text-muted-foreground">Manage and track all scheduled hearings</p>
              </div>
              <Button>Schedule New Hearing</Button>
            </div>

            {/* Filter */}
            <Card className="p-4 mb-6">
              <div className="flex gap-2">
                {["Scheduled", "In Progress", "Completed", "Cancelled"].map((status) => (
                  <Button
                    key={status}
                    variant={filterStatus === status ? "default" : "outline"}
                    onClick={() => setFilterStatus(filterStatus === status ? null : status)}
                    size="sm"
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Hearings List */}
            <div className="space-y-4">
              {filteredHearings.map((hearing) => (
                <Card key={hearing.id} className="p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{hearing.caseNumber}</h3>
                      <p className="text-muted-foreground">{hearing.title}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[hearing.status] || "bg-gray-100"}`}
                    >
                      {hearing.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Date</p>
                        <p className="font-medium">{new Date(hearing.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Time</p>
                        <p className="font-medium">{hearing.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Court Room</p>
                        <p className="font-medium">{hearing.courtRoom}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Judge</p>
                        <p className="font-medium">{hearing.judge}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Participants:</p>
                    <div className="flex flex-wrap gap-2">
                      {hearing.participants.map((p, idx) => (
                        <span key={idx} className="px-2 py-1 bg-secondary/20 text-secondary-foreground text-xs rounded">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link href={`/hearings/${hearing.id}`}>
                    <Button variant="outline" className="w-full bg-transparent">
                      View Details
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>

            {filteredHearings.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No hearings found matching your criteria.</p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
