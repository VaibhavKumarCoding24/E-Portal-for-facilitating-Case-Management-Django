"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockHearings } from "@/lib/case-data"
import { useEffect } from "react"

export default function SchedulePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  // Group hearings by date
  const hearingsByDate = mockHearings.reduce(
    (acc, h) => {
      if (!acc[h.date]) acc[h.date] = []
      acc[h.date].push(h)
      return acc
    },
    {} as Record<string, typeof mockHearings>,
  )

  const sortedDates = Object.keys(hearingsByDate).sort()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Court Schedule</h1>
                <p className="text-muted-foreground">View all scheduled hearings by date</p>
              </div>
              <Button>Schedule Hearing</Button>
            </div>

            {/* Schedule by Date */}
            <div className="space-y-6">
              {sortedDates.map((date) => (
                <div key={date}>
                  <h2 className="text-xl font-bold mb-4">
                    {new Date(date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </h2>

                  <div className="space-y-3">
                    {hearingsByDate[date].map((h) => (
                      <Card key={h.id} className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold text-lg">
                              {h.time} - {h.courtRoom}
                            </p>
                            <p className="text-muted-foreground">{h.caseNumber}</p>
                            <p className="font-medium mt-1">{h.title}</p>
                            <p className="text-sm text-muted-foreground mt-1">Judge: {h.judge}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              h.status === "Scheduled"
                                ? "bg-blue-100 text-blue-800"
                                : h.status === "In Progress"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {h.status}
                          </span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
