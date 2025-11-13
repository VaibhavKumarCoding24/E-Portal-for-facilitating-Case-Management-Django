"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, FileText, Calendar, Users, BarChart3, Settings } from "lucide-react"

const navLinks = {
  client: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/my-cases", label: "My Cases", icon: FileText },
    { href: "/hearings", label: "Hearings", icon: Calendar },
    { href: "/documents", label: "Documents", icon: FileText },
  ],
  lawyer: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/cases", label: "Cases", icon: FileText },
    { href: "/hearings", label: "Hearings", icon: Calendar },
    { href: "/documents", label: "Documents", icon: FileText },
    { href: "/clients", label: "Clients", icon: Users },
  ],
  judge: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/cases", label: "Cases", icon: FileText },
    { href: "/hearings", label: "Hearings", icon: Calendar },
    { href: "/schedule", label: "Schedule", icon: BarChart3 },
  ],
  court_staff: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/cases", label: "Cases", icon: FileText },
    { href: "/hearings", label: "Hearings", icon: Calendar },
    { href: "/users", label: "Users", icon: Users },
    { href: "/schedule", label: "Schedule", icon: BarChart3 },
  ],
  admin: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/cases", label: "Cases", icon: FileText },
    { href: "/hearings", label: "Hearings", icon: Calendar },
    { href: "/users", label: "Users", icon: Users },
    { href: "/settings", label: "Settings", icon: Settings },
  ],
}

export function Sidebar() {
  const { user } = useAuth()
  const pathname = usePathname()

  if (!user) return null

  const links = navLinks[user.role] || []

  return (
    <aside className="bg-sidebar text-sidebar-foreground w-64 min-h-screen border-r border-sidebar-border">
      <div className="p-6 space-y-6">
        <div className="pb-4 border-b border-sidebar-border">
          <h2 className="font-bold text-sm uppercase tracking-wider">Navigation</h2>
        </div>

        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
