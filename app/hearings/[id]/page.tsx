"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter, useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockHearings, mockCases } from "@/lib/case-data"
import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, MapPin, Users, FileText } from "lucide-react"

export default function HearingDetailPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const hearingId = params.id as string

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  const hearing = mockHearings.find((h) => h.id === hearingId)
  const caseData = hearing ? mockCases.find((c) => c.id === hearing.caseId) : null

  if (!hearing || !caseData) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 bg-background p-8">
            <p className="text-muted-foreground">Hearing not found</p>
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
              <Link href="/hearings">
                <Button variant="outline" size="icon">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">{hearing.title}</h1>
                <p className="text-muted-foreground">{hearing.caseNumber}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Hearing Details */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-6">Hearing Details</h2>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-start gap-4">
                      <Calendar className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-medium text-lg mt-1">
                          {new Date(hearing.date).toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Time</p>
                        <p className="font-medium text-lg mt-1">{hearing.time}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Court Room</p>
                        <p className="font-medium text-lg mt-1">{hearing.courtRoom}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Users className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Judge</p>
                        <p className="font-medium text-lg mt-1">{hearing.judge}</p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Case Information */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">Associated Case</h2>
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-bold text-lg mb-2">{caseData.caseNumber}</h3>
                    <p className="text-muted-foreground mb-4">{caseData.title}</p>
                    <p className="text-sm mb-4">
                      <strong>Type:</strong> {caseData.type}
                    </p>
                    <p className="text-sm mb-4">
                      <strong>Status:</strong> {caseData.status}
                    </p>
                    <Link href={`/cases/${caseData.id}`}>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Case Details
                      </Button>
                    </Link>
                  </div>
                </Card>

                {/* Participants */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Participants ({hearing.participants.length})
                  </h2>
                  <div className="space-y-2">
                    {hearing.participants.map((p, idx) => (
                      <div key={idx} className="p-3 border rounded-lg">
                        <p className="font-medium">{p}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Status */}
                <Card className="p-6">
                  <h3 className="font-bold mb-4">Hearing Status</h3>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium inline-block ${
                      hearing.status === "Scheduled"
                        ? "bg-blue-100 text-blue-800"
                        : hearing.status === "In Progress"
                          ? "bg-amber-100 text-amber-800"
                          : hearing.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                    }`}
                  >
                    {hearing.status}
                  </span>
                </Card>

                {/* Actions */}
                <Card className="p-6">
                  <h3 className="font-bold mb-4">Actions</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full bg-transparent">
                      Reschedule
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Send Notification
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Generate Minutes
                    </Button>
                  </div>
                </Card>

                {/* Documents */}
                <Card className="p-6">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Documents
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">Court hearing documents and evidence</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    View Documents
                  </Button>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
