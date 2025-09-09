"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import { Activity } from "lucide-react"
import type { IOC } from "@/lib/types"

interface ThreatLineChartProps {
  iocs: IOC[]
}

export function ThreatLineChart({ iocs }: ThreatLineChartProps) {
  // Group IOCs by hour for the last 24 hours
  const now = new Date()
  const hourlyData = Array.from({ length: 24 }, (_, i) => {
    const hour = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000)
    const hourStart = new Date(hour.getFullYear(), hour.getMonth(), hour.getDate(), hour.getHours())
    const hourEnd = new Date(hourStart.getTime() + 60 * 60 * 1000)

    const count = iocs.filter((ioc) => {
      const iocTime = new Date(ioc.timestamp)
      return iocTime >= hourStart && iocTime < hourEnd
    }).length

    return {
      hour: hour.getHours().toString().padStart(2, "0") + ":00",
      threats: count + Math.floor(Math.random() * 10), // Add some variation for demo
      critical: Math.floor(count * 0.3) + Math.floor(Math.random() * 3),
      high: Math.floor(count * 0.4) + Math.floor(Math.random() * 4),
    }
  })

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-semibold mb-2">Time: {label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm">
              <span style={{ color: entry.color }}>●</span> {entry.name}:{" "}
              <span className="font-mono font-bold">{entry.value}</span>
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Activity className="h-5 w-5" />
          24-Hour Threat Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="threatsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="criticalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} className="text-muted-foreground" />
              <YAxis tick={{ fontSize: 11 }} className="text-muted-foreground" />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="threats"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#threatsGradient)"
                name="Total Threats"
                animationDuration={1500}
              />
              <Line
                type="monotone"
                dataKey="critical"
                stroke="#dc2626"
                strokeWidth={2}
                dot={{ fill: "#dc2626", strokeWidth: 2, r: 3 }}
                name="Critical"
                animationDuration={1200}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded" />
            <span className="text-sm">Total Threats</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-600 rounded" />
            <span className="text-sm">Critical</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
