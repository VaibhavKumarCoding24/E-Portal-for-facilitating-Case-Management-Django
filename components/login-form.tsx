"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (err) {
      setError("Invalid credentials. Use demo credentials to test.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 p-4">
      <Card className="w-full max-w-md">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Case Portal</h1>
            <p className="text-muted-foreground">Digital Case Management System</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            {error && <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">{error}</div>}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t">
            <p className="text-sm text-muted-foreground mb-3 font-medium">Demo Credentials:</p>
            <div className="space-y-2 text-xs">
              <div>
                <p className="font-medium">Client:</p>
                <p className="text-muted-foreground">client@test.com / password123</p>
              </div>
              <div>
                <p className="font-medium">Lawyer:</p>
                <p className="text-muted-foreground">lawyer@test.com / password123</p>
              </div>
              <div>
                <p className="font-medium">Judge:</p>
                <p className="text-muted-foreground">judge@test.com / password123</p>
              </div>
              <div>
                <p className="font-medium">Court Staff:</p>
                <p className="text-muted-foreground">staff@test.com / password123</p>
              </div>
              <div>
                <p className="font-medium">Admin:</p>
                <p className="text-muted-foreground">admin@test.com / password123</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
