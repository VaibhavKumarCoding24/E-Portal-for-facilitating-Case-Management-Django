"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCases } from "@/lib/case-data"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function CasesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  let filteredCases = mockCases

  if (searchTerm) {
    filteredCases = filteredCases.filter(
      (c) =>
        c.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.title.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  if (filterStatus) {
    filteredCases = filteredCases.filter((c) => c.status === filterStatus)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Cases</h1>
              <p className="text-muted-foreground">Manage and track all cases</p>
            </div>

            {/* Search and Filter */}
            <Card className="p-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by case number or title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={filterStatus || ""}
                  onChange={(e) => setFilterStatus(e.target.value || null)}
                  className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
                >
                  <option value="">All Status</option>
                  <option value="Filed">Filed</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Hearing">Hearing</option>
                  <option value="Judgment">Judgment</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </Card>

            {/* Cases Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted border-b">
                    <tr>
                      <th className="text-left px-6 py-3 font-semibold">Case #</th>
                      <th className="text-left px-6 py-3 font-semibold">Title</th>
                      <th className="text-left px-6 py-3 font-semibold">Type</th>
                      <th className="text-left px-6 py-3 font-semibold">Status</th>
                      <th className="text-left px-6 py-3 font-semibold">Judge</th>
                      <th className="text-left px-6 py-3 font-semibold">Filed Date</th>
                      <th className="text-right px-6 py-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCases.map((c) => (
                      <tr key={c.id} className="border-b hover:bg-muted/50 transition">
                        <td className="px-6 py-4 font-medium">{c.caseNumber}</td>
                        <td className="px-6 py-4">{c.title}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-secondary/20 text-secondary-foreground text-xs rounded font-medium">
                            {c.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              c.status === "Scheduled"
                                ? "bg-blue-100 text-blue-800"
                                : c.status === "In Progress"
                                  ? "bg-amber-100 text-amber-800"
                                  : c.status === "Filed"
                                    ? "bg-gray-100 text-gray-800"
                                    : "bg-green-100 text-green-800"
                            }`}
                          >
                            {c.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">{c.judge || "Unassigned"}</td>
                        <td className="px-6 py-4 text-sm">{c.filedDate}</td>
                        <td className="px-6 py-4 text-right">
                          <Link href={`/cases/${c.id}`}>
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {filteredCases.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No cases found matching your criteria.</p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
