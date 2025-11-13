"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { ClientDashboard } from "@/components/dashboards/client-dashboard"
import { LawyerDashboard } from "@/components/dashboards/lawyer-dashboard"
import { JudgeDashboard } from "@/components/dashboards/judge-dashboard"
import { CourtStaffDashboard } from "@/components/dashboards/court-staff-dashboard"
import { AdminDashboard } from "@/components/dashboards/admin-dashboard"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  const renderDashboard = () => {
    switch (user.role) {
      case "client":
        return <ClientDashboard />
      case "lawyer":
        return <LawyerDashboard />
      case "judge":
        return <JudgeDashboard />
      case "court_staff":
        return <CourtStaffDashboard />
      case "admin":
        return <AdminDashboard />
      default:
        return <div>Unknown role</div>
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">{renderDashboard()}</div>
        </main>
      </div>
    </div>
  )
}
