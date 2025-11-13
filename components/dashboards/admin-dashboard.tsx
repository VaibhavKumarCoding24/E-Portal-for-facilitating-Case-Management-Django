"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCases, mockHearings } from "@/lib/case-data"
import { Settings, Users, BarChart3, Lock } from "lucide-react"

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">System overview and management</p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Cases</p>
              <p className="text-2xl font-bold mt-1">{mockCases.length}</p>
            </div>
            <BarChart3 className="w-10 h-10 text-primary/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Users</p>
              <p className="text-2xl font-bold mt-1">45</p>
            </div>
            <Users className="w-10 h-10 text-secondary/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Hearings</p>
              <p className="text-2xl font-bold mt-1">{mockHearings.filter((h) => h.status !== "Completed").length}</p>
            </div>
            <BarChart3 className="w-10 h-10 text-accent/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">System Health</p>
              <p className="text-2xl font-bold mt-1">100%</p>
            </div>
            <Lock className="w-10 h-10 text-green-500/30" />
          </div>
        </Card>
      </div>

      {/* Management Options */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">System Management</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <Button variant="outline" className="w-full bg-transparent">
            <Users className="w-4 h-4 mr-2" /> Manage Users
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <Settings className="w-4 h-4 mr-2" /> Settings
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <BarChart3 className="w-4 h-4 mr-2" /> Reports
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <Lock className="w-4 h-4 mr-2" /> Security
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <BarChart3 className="w-4 h-4 mr-2" /> Analytics
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <Settings className="w-4 h-4 mr-2" /> Logs
          </Button>
        </div>
      </Card>
    </div>
  )
}
