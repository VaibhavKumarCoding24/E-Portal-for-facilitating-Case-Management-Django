"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCases } from "@/lib/case-data"
import { useEffect, useState } from "react"
import { FileText, Download, Share2, Trash2, Upload, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function DocumentsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user) return null

  // Collect all documents from all cases
  const allDocuments = mockCases.flatMap((c) =>
    c.documents.map((d) => ({ ...d, caseNumber: c.caseNumber, caseId: c.id })),
  )

  let filteredDocuments = allDocuments

  if (searchTerm) {
    filteredDocuments = filteredDocuments.filter((d) => d.name.toLowerCase().includes(searchTerm.toLowerCase()))
  }

  if (selectedType) {
    filteredDocuments = filteredDocuments.filter((d) => d.type === selectedType)
  }

  const documentTypes = Array.from(new Set(allDocuments.map((d) => d.type)))

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "Petition":
        return "📋"
      case "Response":
        return "💬"
      case "Evidence":
        return "🔍"
      case "Order":
        return "⚖️"
      default:
        return "📄"
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Documents</h1>
                <p className="text-muted-foreground">Manage case documents and evidence</p>
              </div>
              <Button>
                <Upload className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </div>

            {/* Search and Filter */}
            <Card className="p-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={selectedType || ""}
                  onChange={(e) => setSelectedType(e.target.value || null)}
                  className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
                >
                  <option value="">All Types</option>
                  {documentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </Card>

            {/* Documents List */}
            <div className="space-y-4">
              {filteredDocuments.map((doc) => (
                <Card key={doc.id} className="p-4 hover:shadow-lg transition">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-3xl">{getDocumentIcon(doc.type)}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{doc.name}</h3>
                        <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                          <span>{doc.caseNumber}</span>
                          <span className="px-2 py-0.5 bg-secondary/20 rounded text-xs font-medium">{doc.type}</span>
                          <span>Uploaded: {doc.uploadedDate}</span>
                          <span>By: {doc.uploadedBy}</span>
                          <span>{(doc.size / 1024).toFixed(2)} MB</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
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
                </Card>
              ))}
            </div>

            {filteredDocuments.length === 0 && (
              <Card className="p-8 text-center">
                <FileText className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">No documents found matching your criteria.</p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
