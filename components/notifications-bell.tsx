"use client"

import { useState, useRef, useEffect } from "react"
import { useNotifications } from "@/lib/notifications-context"
import { Bell, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function NotificationsBell() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "error":
        return "border-l-4 border-l-red-500"
      case "warning":
        return "border-l-4 border-l-yellow-500"
      case "success":
        return "border-l-4 border-l-green-500"
      default:
        return "border-l-4 border-l-blue-500"
    }
  }

  const sortedNotifications = [...notifications].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

  return (
    <div className="relative" ref={menuRef}>
      <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="relative">
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
            {unreadCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-background border border-border rounded-lg shadow-xl z-50">
          <div className="p-4 border-b border-border flex justify-between items-center">
            <h3 className="font-bold">Notifications</h3>
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                Mark all as read
              </Button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {sortedNotifications.length > 0 ? (
              <div className="space-y-1">
                {sortedNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-3 border-b border-border/50 hover:bg-muted/50 transition ${
                      notification.read ? "opacity-60" : "bg-primary/5"
                    } ${getNotificationColor(notification.type)}`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1">
                        {notification.actionUrl ? (
                          <Link href={notification.actionUrl}>
                            <h4
                              className="font-medium text-sm cursor-pointer hover:underline"
                              onClick={() => {
                                markAsRead(notification.id)
                                setIsOpen(false)
                              }}
                            >
                              {notification.title}
                            </h4>
                          </Link>
                        ) : (
                          <h4 className="font-medium text-sm">{notification.title}</h4>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(notification.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => clearNotification(notification.id)}
                        className="h-6 w-6"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <p>No notifications</p>
              </div>
            )}
          </div>

          {sortedNotifications.length > 0 && (
            <div className="p-3 border-t border-border text-center">
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                View All Notifications
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
