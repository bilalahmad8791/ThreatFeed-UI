"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp } from "lucide-react"
import type { IOC } from "@/lib/types"

interface ThreatBarChartProps {
  iocs: IOC[]
}

export function ThreatBarChart({ iocs }: ThreatBarChartProps) {
  // Group IOCs by type and count them
  const typeData = [
    {
      type: "IP Addresses",
      count: iocs.filter((ioc) => ioc.type === "ip").length,
      color: "#3b82f6",
    },
    {
      type: "Subnets",
      count: iocs.filter((ioc) => ioc.type === "subnet").length,
      color: "#ef4444",
    },
    {
      type: "URLs",
      count: iocs.filter((ioc) => ioc.type === "url").length,
      color: "#10b981",
    },
  ]

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Count: <span className="font-mono font-bold text-primary">{payload[0].value}</span>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          IOC Types Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={typeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="type" tick={{ fontSize: 12 }} className="text-muted-foreground" />
              <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} animationDuration={1000}>
                {typeData.map((entry, index) => (
                  <Bar key={`bar-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          {typeData.map((item) => (
            <div key={item.type} className="text-center">
              <div className="w-4 h-4 rounded mx-auto mb-1" style={{ backgroundColor: item.color }} />
              <div className="text-xs text-muted-foreground">{item.type}</div>
              <div className="font-mono font-bold">{item.count}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
