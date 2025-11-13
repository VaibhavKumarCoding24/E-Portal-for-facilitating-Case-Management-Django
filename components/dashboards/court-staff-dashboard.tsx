"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCases, mockHearings } from "@/lib/case-data"
import { ClipboardList, Users, BarChart3 } from "lucide-react"

export function CourtStaffDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Court Staff Dashboard</h1>
        <p className="text-muted-foreground">Manage court operations and schedule</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Cases</p>
              <p className="text-3xl font-bold mt-1">{mockCases.length}</p>
            </div>
            <ClipboardList className="w-12 h-12 text-primary/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Hearings</p>
              <p className="text-3xl font-bold mt-1">{mockHearings.length}</p>
            </div>
            <BarChart3 className="w-12 h-12 text-secondary/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Users</p>
              <p className="text-3xl font-bold mt-1">23</p>
            </div>
            <Users className="w-12 h-12 text-accent/30" />
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button variant="outline" className="w-full bg-transparent">
            New Case
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            Schedule Hearing
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            Assign Judge
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            Generate Report
          </Button>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Recent Cases</h2>
        <div className="space-y-2">
          {mockCases.slice(0, 4).map((c) => (
            <div key={c.id} className="p-3 border rounded-lg hover:bg-muted/50">
              <p className="font-medium text-sm">
                {c.caseNumber}: {c.title}
              </p>
              <p className="text-xs text-muted-foreground">Filed: {c.filedDate}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
