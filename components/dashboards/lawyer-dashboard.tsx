"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { mockCases, mockHearings } from "@/lib/case-data"
import { Briefcase, Users, Calendar } from "lucide-react"

export function LawyerDashboard() {
  const allCases = mockCases
  const allHearings = mockHearings

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Lawyer Dashboard</h1>
        <p className="text-muted-foreground">Manage your cases and clients</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Cases</p>
              <p className="text-3xl font-bold mt-1">{allCases.length}</p>
            </div>
            <Briefcase className="w-12 h-12 text-primary/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Scheduled Hearings</p>
              <p className="text-3xl font-bold mt-1">{allHearings.filter((h) => h.status === "Scheduled").length}</p>
            </div>
            <Calendar className="w-12 h-12 text-accent/30" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Clients</p>
              <p className="text-3xl font-bold mt-1">12</p>
            </div>
            <Users className="w-12 h-12 text-secondary/30" />
          </div>
        </Card>
      </div>

      {/* Cases List */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Active Cases</h2>
          <Link href="/cases">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr>
                <th className="text-left py-3 font-medium">Case #</th>
                <th className="text-left py-3 font-medium">Type</th>
                <th className="text-left py-3 font-medium">Status</th>
                <th className="text-left py-3 font-medium">Next Hearing</th>
              </tr>
            </thead>
            <tbody>
              {allCases.slice(0, 5).map((c) => (
                <tr key={c.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 font-medium">{c.caseNumber}</td>
                  <td className="py-3">{c.type}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        c.status === "Scheduled"
                          ? "bg-blue-100 text-blue-800"
                          : c.status === "In Progress"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3">{c.nextHearing || "TBD"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
