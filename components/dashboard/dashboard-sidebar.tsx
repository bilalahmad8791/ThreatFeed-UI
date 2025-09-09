"use client"

import { Shield, Activity, AlertTriangle, Database, Settings, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { ThreatFeed } from "@/lib/types"
import { formatTimestamp } from "@/lib/utils/dashboard-utils"

interface DashboardSidebarProps {
  feeds: ThreatFeed[]
  isLoading: boolean
  onRefresh: () => void
}

export function DashboardSidebar({ feeds, isLoading, onRefresh }: DashboardSidebarProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-success text-success-foreground"
      case "inactive":
        return "bg-muted text-muted-foreground"
      case "error":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-6">
          <Shield className="h-6 w-6 text-sidebar-primary" />
          <span className="font-semibold text-sidebar-foreground">ThreatIntel</span>
        </div>

        <nav className="space-y-2">
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
            <Home className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
            <Activity className="h-4 w-4 mr-2" />
            Live Feed
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Alerts
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
            <Database className="h-4 w-4 mr-2" />
            IOC Database
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </nav>
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <h3 className="text-sm font-medium text-sidebar-foreground mb-3">Threat Feeds</h3>
        <div className="space-y-3">
          {isLoading ? (
            <div className="text-xs text-sidebar-foreground/60">Loading feeds...</div>
          ) : (
            feeds.map((feed) => (
              <div key={feed.source} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-sidebar-foreground capitalize">
                    {feed.source.replace(".", " ")}
                  </span>
                  <Badge variant="outline" className={`text-xs ${getStatusColor(feed.status)}`}>
                    {feed.status}
                  </Badge>
                </div>
                <div className="text-xs text-sidebar-foreground/60">
                  {feed.count} IOCs • {formatTimestamp(feed.lastUpdated)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  )
}
