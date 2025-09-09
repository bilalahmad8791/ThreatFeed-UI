"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, XCircle, Clock } from "lucide-react"
import type { ThreatFeed } from "@/lib/types"

interface SourceReliabilityProps {
  feeds: ThreatFeed[]
}

export function SourceReliability({ feeds }: SourceReliabilityProps) {
  const getReliabilityScore = (source: string) => {
    // Mock reliability scores based on source
    const scores = {
      "blocklist.de": 95,
      spamhaus: 98,
      digitalside: 87,
    }
    return scores[source as keyof typeof scores] || 85
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-success" />
      case "inactive":
        return <Clock className="h-4 w-4 text-warning" />
      case "error":
        return <XCircle className="h-4 w-4 text-destructive" />
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/20"
      case "inactive":
        return "bg-warning/10 text-warning border-warning/20"
      case "error":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Source Reliability</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {feeds.map((feed) => {
          const reliability = getReliabilityScore(feed.source)
          return (
            <div key={feed.source} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getStatusIcon(feed.status)}
                  <span className="font-medium capitalize">{feed.source.replace(".", " ")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{reliability}%</span>
                  <Badge variant="outline" className={getStatusColor(feed.status)}>
                    {feed.status}
                  </Badge>
                </div>
              </div>
              <Progress value={reliability} className="h-2" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{feed.count} indicators</span>
                <span>Updated {new Date(feed.lastUpdated).toLocaleTimeString()}</span>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
