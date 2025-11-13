"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react"
import { Search, Plus, Eye, MessageSquare } from "lucide-react"

interface Client {
  id: string
  name: string
  email: string
  caseCount: number
  phone: string
  status: "active" | "inactive"
}

const mockClients: Client[] = [
  { id: "1", name: "John Smith", email: "john@example.com", caseCount: 2, phone: "555-0101", status: "active" },
  { id: "2", name: "Sarah Wilson", email: "sarah@example.com", caseCount: 1, phone: "555-0102", status: "active" },
  { id: "3", name: "Michael Brown", email: "michael@example.com", caseCount: 3, phone: "555-0103", status: "active" },
]

export default function ClientsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
    if (!isLoading && user && user.role !== "lawyer" && user.role !== "court_staff") {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user || (user.role !== "lawyer" && user.role !== "court_staff")) return null

  const filteredClients = mockClients.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Clients</h1>
                <p className="text-muted-foreground">Manage your clients and their cases</p>
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Client
              </Button>
            </div>

            {/* Search */}
            <Card className="p-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search clients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </Card>

            {/* Clients Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClients.map((client) => (
                <Card key={client.id} className="p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold">{client.name}</h3>
                      <p className="text-sm text-muted-foreground">{client.email}</p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                      {client.status}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <p>
                      <strong>Cases:</strong> {client.caseCount}
                    </p>
                    <p>
                      <strong>Phone:</strong> {client.phone}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      Message
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {filteredClients.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No clients found matching your search.</p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
