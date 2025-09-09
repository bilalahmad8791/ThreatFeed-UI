"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Clock, Shield, AlertTriangle, Database, RefreshCw } from "lucide-react"
import { formatTimestamp, getSeverityBadgeVariant } from "@/lib/utils/dashboard-utils"
import type { IOC } from "@/lib/types"

interface ActivityFeedProps {
  iocs: IOC[]
  isLoading: boolean
}

export function ActivityFeed({ iocs, isLoading }: ActivityFeedProps) {
  // Get recent activity (last 20 items, sorted by timestamp)
  const recentActivity = iocs
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 20)

  const getActivityIcon = (ioc: IOC) => {
    switch (ioc.severity) {
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      case "high":
        return <Shield className="h-4 w-4 text-warning" />
      default:
        return <Database className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getActivityMessage = (ioc: IOC) => {
    const typeLabel = ioc.type.toUpperCase()
    return `New ${typeLabel} detected from ${ioc.source}`
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <RefreshCw className="h-4 w-4 animate-spin" />
            Activity Feed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
                <div className="flex-1 space-y-1">
                  <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                  <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Clock className="h-4 w-4" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-80">
          <div className="p-4 space-y-3">
            {recentActivity.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No recent activity</p>
            ) : (
              recentActivity.map((ioc) => (
                <div key={ioc.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="mt-1">{getActivityIcon(ioc)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium truncate">{getActivityMessage(ioc)}</p>
                      {ioc.severity && (
                        <Badge variant={getSeverityBadgeVariant(ioc.severity)} className="text-xs">
                          {ioc.severity}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground font-mono truncate">{ioc.value}</p>
                    <p className="text-xs text-muted-foreground">{formatTimestamp(ioc.timestamp)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
