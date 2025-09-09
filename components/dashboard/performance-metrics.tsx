"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Zap, Database, Clock, Wifi } from "lucide-react"

export function PerformanceMetrics() {
  // Mock performance data
  const metrics = {
    apiResponseTime: 245, // ms
    dataFreshness: 98, // percentage
    systemLoad: 34, // percentage
    networkLatency: 12, // ms
  }

  const getPerformanceColor = (value: number, threshold: { good: number; warning: number }) => {
    if (value <= threshold.good) return "text-success"
    if (value <= threshold.warning) return "text-warning"
    return "text-destructive"
  }

  const getProgressColor = (value: number, threshold: { good: number; warning: number }) => {
    if (value <= threshold.good) return "bg-success"
    if (value <= threshold.warning) return "bg-warning"
    return "bg-destructive"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Zap className="h-4 w-4" />
          Performance Metrics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">API Response Time</span>
            </div>
            <span
              className={`text-sm font-medium ${getPerformanceColor(metrics.apiResponseTime, { good: 200, warning: 500 })}`}
            >
              {metrics.apiResponseTime}ms
            </span>
          </div>
          <Progress value={Math.min((1000 - metrics.apiResponseTime) / 10, 100)} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Data Freshness</span>
            </div>
            <span className="text-sm font-medium text-success">{metrics.dataFreshness}%</span>
          </div>
          <Progress value={metrics.dataFreshness} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">System Load</span>
            </div>
            <span
              className={`text-sm font-medium ${getPerformanceColor(metrics.systemLoad, { good: 50, warning: 80 })}`}
            >
              {metrics.systemLoad}%
            </span>
          </div>
          <Progress value={metrics.systemLoad} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Network Latency</span>
            </div>
            <span
              className={`text-sm font-medium ${getPerformanceColor(metrics.networkLatency, { good: 20, warning: 50 })}`}
            >
              {metrics.networkLatency}ms
            </span>
          </div>
          <Progress value={Math.min((100 - metrics.networkLatency) / 1, 100)} className="h-2" />
        </div>
      </CardContent>
    </Card>
  )
}
