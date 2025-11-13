"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter, useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCases, mockHearings } from "@/lib/case-data"
import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, FileText, Users, Calendar } from "lucide-react"

export default function CaseDetailPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const caseId = params.id as string

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  const caseData = mockCases.find((c) => c.id === caseId)
  const caseHearings = mockHearings.filter((h) => h.caseId === caseId)

  if (!caseData) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 bg-background p-8">
            <p className="text-muted-foreground">Case not found</p>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <Link href="/cases">
                <Button variant="outline" size="icon">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">{caseData.caseNumber}</h1>
                <p className="text-muted-foreground">{caseData.title}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Case Information */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">Case Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-medium mt-1">{caseData.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <p
                        className={`font-medium mt-1 ${
                          caseData.status === "Scheduled"
                            ? "text-blue-600"
                            : caseData.status === "In Progress"
                              ? "text-amber-600"
                              : "text-green-600"
                        }`}
                      >
                        {caseData.status}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Filed Date</p>
                      <p className="font-medium mt-1">{caseData.filedDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Assigned Judge</p>
                      <p className="font-medium mt-1">{caseData.judge || "Unassigned"}</p>
                    </div>
                  </div>
                </Card>

                {/* Parties Involved */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Parties Involved
                  </h2>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">Plaintiff</p>
                      <p className="font-medium mt-1">{caseData.plaintiff}</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">Defendant</p>
                      <p className="font-medium mt-1">{caseData.defendant}</p>
                    </div>
                  </div>
                </Card>

                {/* Description */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">Description</h2>
                  <p className="text-muted-foreground">{caseData.description}</p>
                </Card>

                {/* Hearings */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Hearings
                  </h2>
                  {caseHearings.length > 0 ? (
                    <div className="space-y-3">
                      {caseHearings.map((h) => (
                        <div key={h.id} className="p-4 border rounded-lg hover:bg-muted/50">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium">{h.title}</p>
                              <p className="text-sm text-muted-foreground mt-1">
                                📅 {new Date(h.date).toLocaleDateString()} at {h.time}
                              </p>
                              <p className="text-sm text-muted-foreground">📍 {h.courtRoom}</p>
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
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No hearings scheduled yet</p>
                  )}
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Documents */}
                <Card className="p-6">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Documents ({caseData.documents.length})
                  </h3>
                  {caseData.documents.length > 0 ? (
                    <div className="space-y-2">
                      {caseData.documents.map((doc) => (
                        <div key={doc.id} className="p-3 border rounded-lg hover:bg-muted/50">
                          <p className="text-sm font-medium truncate">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.type}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No documents uploaded</p>
                  )}
                </Card>

                {/* Next Steps */}
                <Card className="p-6">
                  <h3 className="font-bold mb-4">Next Steps</h3>
                  <div className="space-y-2 text-sm">
                    {caseData.nextHearing ? (
                      <>
                        <p className="text-muted-foreground">
                          Next hearing scheduled for <strong>{caseData.nextHearing}</strong>
                        </p>
                        <Button variant="outline" className="w-full bg-transparent">
                          View Hearing Details
                        </Button>
                      </>
                    ) : (
                      <p className="text-muted-foreground">No upcoming hearings</p>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
