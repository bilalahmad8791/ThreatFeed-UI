"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Clock } from "lucide-react"
import type { IOC } from "@/lib/types"

interface ThreatAreaChartProps {
  iocs: IOC[]
}

export function ThreatAreaChart({ iocs }: ThreatAreaChartProps) {
  // Generate hourly data for the last 24 hours
  const hourlyData = Array.from({ length: 24 }, (_, i) => {
    const hour = new Date()
    hour.setHours(hour.getHours() - (23 - i), 0, 0, 0)

    const hourIOCs = iocs.filter((ioc) => {
      const iocDate = new Date(ioc.timestamp)
      return iocDate.getHours() === hour.getHours() && iocDate.toDateString() === hour.toDateString()
    })

    return {
      time: hour.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      hour: hour.getHours(),
      total: hourIOCs.length,
      ips: hourIOCs.filter((ioc) => ioc.type === "ip").length,
      urls: hourIOCs.filter((ioc) => ioc.type === "url").length,
      subnets: hourIOCs.filter((ioc) => ioc.type === "subnet").length,
    }
  })

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-semibold mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-sm capitalize">{entry.dataKey}</span>
              </div>
              <span className="font-mono font-medium">{entry.value}</span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="h-5 w-5" />
          24-Hour Threat Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="ipsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="urlsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="subnetsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="time"
                className="text-xs fill-muted-foreground"
                tick={{ fontSize: 10 }}
                interval="preserveStartEnd"
              />
              <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="total"
                stackId="1"
                stroke="#3b82f6"
                fill="url(#totalGradient)"
                strokeWidth={2}
                animationDuration={1500}
              />
              <Area
                type="monotone"
                dataKey="ips"
                stackId="2"
                stroke="#ef4444"
                fill="url(#ipsGradient)"
                strokeWidth={1}
                animationDuration={1200}
              />
              <Area
                type="monotone"
                dataKey="urls"
                stackId="3"
                stroke="#f97316"
                fill="url(#urlsGradient)"
                strokeWidth={1}
                animationDuration={900}
              />
              <Area
                type="monotone"
                dataKey="subnets"
                stackId="4"
                stroke="#22c55e"
                fill="url(#subnetsGradient)"
                strokeWidth={1}
                animationDuration={600}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
