"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useEffect } from "react"
import { Bell, Lock, Globe, Database, Eye } from "lucide-react"

export default function SettingsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
    if (!isLoading && user && user.role !== "admin") {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  if (!user || user.role !== "admin") return null

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-background">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">System Settings</h1>
              <p className="text-muted-foreground">Configure system-wide settings and preferences</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1">
                <Card className="p-4 space-y-2">
                  {[
                    { icon: Bell, label: "Notifications", id: "notifications" },
                    { icon: Lock, label: "Security", id: "security" },
                    { icon: Globe, label: "System", id: "system" },
                    { icon: Database, label: "Database", id: "database" },
                    { icon: Eye, label: "Privacy", id: "privacy" },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-left"
                    >
                      <Icon className="w-5 h-5" />
                      <span>{label}</span>
                    </button>
                  ))}
                </Card>
              </div>

              {/* Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* General Settings */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">General Settings</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Portal Name</label>
                      <Input defaultValue="Case Management e-Portal" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Support Email</label>
                      <Input defaultValue="support@caseportal.gov" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Organization</label>
                      <Input defaultValue="Judicial System" />
                    </div>
                    <Button>Save Changes</Button>
                  </div>
                </Card>

                {/* Security Settings */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">Security Settings</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">Require 2FA for all users</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Session Timeout</p>
                        <p className="text-sm text-muted-foreground">Auto-logout after 30 minutes</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Encryption</p>
                        <p className="text-sm text-muted-foreground">Use end-to-end encryption</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5" defaultChecked />
                    </div>
                    <Button>Save Security Settings</Button>
                  </div>
                </Card>

                {/* Email Settings */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">Email Notifications</h2>
                  <div className="space-y-3">
                    {["Case updates", "Hearing reminders", "Document uploads", "System alerts"].map((setting) => (
                      <div key={setting} className="flex items-center justify-between p-3 border rounded">
                        <span className="text-sm">{setting}</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                      </div>
                    ))}
                    <Button>Save Notification Preferences</Button>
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
