"use client"

import { Card } from "@/components/ui/card"
import { mockCases, mockHearings } from "@/lib/case-data"
import { Gavel, Calendar, FileText } from "lucide-react"

export function JudgeDashboard() {
  const todayHearings = mockHearings.filter((h) => h.status === "In Progress")
  const scheduledHearings = mockHearings.filter((h) => h.status === "Scheduled")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Judge Dashboard</h1>
        <p className="text-muted-foreground">Review cases and manage hearings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Cases</p>
              <p className="text-3xl font-bold mt-1">{mockCases.filter((c) => c.judge).length}</p>
            </div>
            <Gavel className="w-12 h-12 text-primary/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-3xl font-bold mt-1">{todayHearings.length}</p>
            </div>
            <Calendar className="w-12 h-12 text-accent/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Scheduled</p>
              <p className="text-3xl font-bold mt-1">{scheduledHearings.length}</p>
            </div>
            <FileText className="w-12 h-12 text-secondary/30" />
          </div>
        </Card>
      </div>

      {/* Today's Hearings */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">In Progress Hearings</h2>
        <div className="space-y-3">
          {todayHearings.map((h) => (
            <div key={h.id} className="p-4 border rounded-lg bg-accent/5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">{h.caseNumber}</p>
                  <p className="text-sm text-muted-foreground">{h.title}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    📍 {h.courtRoom} • {h.time}
                  </p>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">
                  In Progress
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Scheduled */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Scheduled Hearings</h2>
        <div className="space-y-3">
          {scheduledHearings.slice(0, 3).map((h) => (
            <div key={h.id} className="p-3 border rounded-lg hover:bg-muted/50">
              <p className="font-medium text-sm">{h.caseNumber}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(h.date).toLocaleDateString()} at {h.time}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
