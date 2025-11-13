"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter, useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCases } from "@/lib/case-data"
import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Upload, Download, FileText, Share2, Trash2 } from "lucide-react"

export default function CaseDocumentsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const caseId = params.caseId as string

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  const caseData = mockCases.find((c) => c.id === caseId)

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
              <Link href={`/cases/${caseId}`}>
                <Button variant="outline" size="icon">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">{caseData.caseNumber} - Documents</h1>
                <p className="text-muted-foreground">{caseData.title}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <Card className="p-6 mb-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Case Documents ({caseData.documents.length})</h2>
                    <Button>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Document
                    </Button>
                  </div>

                  {caseData.documents.length > 0 ? (
                    <div className="space-y-3">
                      {caseData.documents.map((doc) => (
                        <div key={doc.id} className="p-4 border rounded-lg hover:bg-muted/50 transition">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 flex-1">
                              <FileText className="w-8 h-8 text-primary" />
                              <div className="flex-1">
                                <h3 className="font-bold">{doc.name}</h3>
                                <div className="flex gap-3 text-xs text-muted-foreground mt-1">
                                  <span>{doc.type}</span>
                                  <span>•</span>
                                  <span>{doc.uploadedDate}</span>
                                  <span>•</span>
                                  <span>{(doc.size / 1024).toFixed(2)} MB</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="icon">
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Share2 className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center border border-dashed rounded-lg">
                      <FileText className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
                      <p className="text-muted-foreground">No documents uploaded yet</p>
                    </div>
                  )}
                </Card>
              </div>

              {/* Sidebar Stats */}
              <div className="space-y-4">
                <Card className="p-4">
                  <h3 className="font-bold mb-3">Document Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Documents:</span>
                      <span className="font-medium">{caseData.documents.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Size:</span>
                      <span className="font-medium">
                        {(caseData.documents.reduce((sum, d) => sum + d.size, 0) / 1024).toFixed(2)} MB
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <h3 className="font-bold mb-3">Document Types</h3>
                  <div className="space-y-2 text-sm">
                    {Array.from(new Set(caseData.documents.map((d) => d.type))).map((type) => (
                      <div key={type} className="flex justify-between">
                        <span className="text-muted-foreground">{type}</span>
                        <span className="font-medium">{caseData.documents.filter((d) => d.type === type).length}</span>
                      </div>
                    ))}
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
