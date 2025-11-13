"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { mockCases, mockHearings } from "@/lib/case-data"
import { AlertCircle, CheckCircle, Clock } from "lucide-react"

export function ClientDashboard() {
  const clientCases = mockCases.slice(0, 2)
  const upcomingHearings = mockHearings.filter((h) => new Date(h.date) > new Date()).slice(0, 3)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome</h1>
        <p className="text-muted-foreground">Track your cases and upcoming hearings</p>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Cases</p>
              <p className="text-3xl font-bold mt-1">{clientCases.length}</p>
            </div>
            <AlertCircle className="w-12 h-12 text-primary/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Upcoming Hearings</p>
              <p className="text-3xl font-bold mt-1">{upcomingHearings.length}</p>
            </div>
            <Clock className="w-12 h-12 text-accent/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Documents</p>
              <p className="text-3xl font-bold mt-1">5</p>
            </div>
            <CheckCircle className="w-12 h-12 text-green-500/30" />
          </div>
        </Card>
      </div>

      {/* Recent Cases */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">My Cases</h2>
          <Link href="/my-cases">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>
        <div className="space-y-3">
          {clientCases.map((c) => (
            <div key={c.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
              <div>
                <p className="font-medium">
                  {c.caseNumber}: {c.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {c.type} • {c.description}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  c.status === "Scheduled"
                    ? "bg-blue-100 text-blue-800"
                    : c.status === "In Progress"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-green-100 text-green-800"
                }`}
              >
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Upcoming Hearings */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Upcoming Hearings</h2>
        <div className="space-y-3">
          {upcomingHearings.map((h) => (
            <div key={h.id} className="p-4 border rounded-lg bg-primary/5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">
                    {h.caseNumber}: {h.title}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    📅 {new Date(h.date).toLocaleDateString()} at {h.time}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    👨‍⚖️ Judge: {h.judge} | 📍 {h.courtRoom}
                  </p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">{h.status}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
