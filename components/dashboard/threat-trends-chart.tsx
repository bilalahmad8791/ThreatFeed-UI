"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Brush,
} from "recharts"
import { TrendingUp, TrendingDown, Activity, ZoomIn } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { IOC } from "@/lib/types"

interface ThreatTrendsChartProps {
  iocs: IOC[]
}

export function ThreatTrendsChart({ iocs }: ThreatTrendsChartProps) {
  // Generate trend data for the last 7 days
  const trendData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))

    const dayIOCs = iocs.filter((ioc) => {
      const iocDate = new Date(ioc.timestamp)
      return iocDate.toDateString() === date.toDateString()
    })

    return {
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      total: dayIOCs.length,
      critical: dayIOCs.filter((ioc) => ioc.severity === "critical").length,
      high: dayIOCs.filter((ioc) => ioc.severity === "high").length,
      medium: dayIOCs.filter((ioc) => ioc.severity === "medium").length,
      low: dayIOCs.filter((ioc) => ioc.severity === "low").length,
    }
  })

  const totalToday = trendData[trendData.length - 1]?.total || 0
  const totalYesterday = trendData[trendData.length - 2]?.total || 0
  const trend = totalToday - totalYesterday
  const trendPercentage = totalYesterday > 0 ? ((trend / totalYesterday) * 100).toFixed(1) : "0"

  const [selectedDataKey, setSelectedDataKey] = useState<string | null>(null)
  const [zoomEnabled, setZoomEnabled] = useState(false)

  const handleBarClick = (data: any, dataKey: string) => {
    setSelectedDataKey(selectedDataKey === dataKey ? null : dataKey)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card className="relative overflow-hidden">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Threat Activity (7 Days)
            </CardTitle>
            <Button variant="outline" size="sm" onClick={() => setZoomEnabled(!zoomEnabled)} className="h-8">
              <ZoomIn className="h-3 w-3 mr-1" />
              {zoomEnabled ? "Disable" : "Enable"} Zoom
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-semibold mb-2">{label}</p>
                          {payload.map((entry, index) => (
                            <div key={index} className="flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                                <span className="text-sm">{entry.name}</span>
                              </div>
                              <span className="font-mono font-medium">{entry.value}</span>
                            </div>
                          ))}
                          <p className="text-xs text-muted-foreground mt-2">Click chart to drill down</p>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{
                    fill: "#3b82f6",
                    strokeWidth: 2,
                    r: 5,
                    className: "cursor-pointer hover:r-6 transition-all duration-200",
                  }}
                  onClick={(data) => handleBarClick(data, "total")}
                />
                {zoomEnabled && <Brush dataKey="date" height={30} stroke="#3b82f6" />}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-2 mt-2">
            {trend >= 0 ? (
              <TrendingUp className="h-4 w-4 text-destructive" />
            ) : (
              <TrendingDown className="h-4 w-4 text-success" />
            )}
            <span className={`text-sm font-medium ${trend >= 0 ? "text-destructive" : "text-success"}`}>
              {trend >= 0 ? "+" : ""}
              {trendPercentage}% from yesterday
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Severity Distribution</CardTitle>
          {selectedDataKey && <p className="text-sm text-muted-foreground">Showing: {selectedDataKey} threats</p>}
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Bar
                  dataKey="critical"
                  stackId="a"
                  fill="#ef4444"
                  className="cursor-pointer hover:opacity-80 transition-opacity duration-200"
                  onClick={(data) => handleBarClick(data, "critical")}
                />
                <Bar
                  dataKey="high"
                  stackId="a"
                  fill="#f97316"
                  className="cursor-pointer hover:opacity-80 transition-opacity duration-200"
                  onClick={(data) => handleBarClick(data, "high")}
                />
                <Bar
                  dataKey="medium"
                  stackId="a"
                  fill="#eab308"
                  className="cursor-pointer hover:opacity-80 transition-opacity duration-200"
                  onClick={(data) => handleBarClick(data, "medium")}
                />
                <Bar
                  dataKey="low"
                  stackId="a"
                  fill="#22c55e"
                  className="cursor-pointer hover:opacity-80 transition-opacity duration-200"
                  onClick={(data) => handleBarClick(data, "low")}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
