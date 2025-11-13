"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCases } from "@/lib/case-data"
import { useEffect } from "react"
import Link from "next/link"

export default function MyCasesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  const clientCases = mockCases.slice(0, 2)

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">My Cases</h1>
              <p className="text-muted-foreground">All cases assigned to you</p>
            </div>

            {/* Cases Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {clientCases.map((c) => (
                <Card key={c.id} className="p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{c.caseNumber}</h3>
                      <p className="text-muted-foreground">{c.title}</p>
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

                  <div className="space-y-2 text-sm mb-4">
                    <p>
                      <strong>Type:</strong> {c.type}
                    </p>
                    <p>
                      <strong>Plaintiff:</strong> {c.plaintiff}
                    </p>
                    <p>
                      <strong>Defendant:</strong> {c.defendant}
                    </p>
                    <p>
                      <strong>Judge:</strong> {c.judge || "Unassigned"}
                    </p>
                    <p>
                      <strong>Next Hearing:</strong> {c.nextHearing || "TBD"}
                    </p>
                  </div>

                  <Link href={`/cases/${c.id}`}>
                    <Button className="w-full">View Details</Button>
                  </Link>
                </Card>
              ))}
            </div>

            {clientCases.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">You have no cases assigned yet.</p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
