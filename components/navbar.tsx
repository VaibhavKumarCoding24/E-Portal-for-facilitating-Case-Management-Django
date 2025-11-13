"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { NotificationsBell } from "@/components/notifications-bell"

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user) return null

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Case Portal</h1>
            <div className="hidden md:flex text-sm opacity-90">
              <span className="capitalize px-3 py-1 bg-primary-foreground/20 rounded-full">
                {user.role.replace("_", " ")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationsBell />

            <div className="hidden sm:flex flex-col text-right text-sm">
              <span className="font-medium">{user.name}</span>
              <span className="text-xs opacity-75">{user.email}</span>
            </div>

            <Button variant="ghost" size="icon" onClick={handleLogout} className="hover:bg-primary-foreground/20">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
