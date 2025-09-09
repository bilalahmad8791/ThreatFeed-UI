"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Globe, TrendingUp } from "lucide-react"
import type { IOC } from "@/lib/types"

interface InteractiveThreatMapProps {
  iocs: IOC[]
}

export function InteractiveThreatMap({ iocs }: InteractiveThreatMapProps) {
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null)
  const [hoveredData, setHoveredData] = useState<any>(null)

  // Generate geographic threat distribution (mock data)
  const geoData = [
    { region: "North America", threats: 1245, color: "#ef4444", percentage: 35 },
    { region: "Europe", threats: 892, color: "#f97316", percentage: 25 },
    { region: "Asia Pacific", threats: 756, color: "#eab308", percentage: 21 },
    { region: "South America", threats: 423, color: "#22c55e", percentage: 12 },
    { region: "Africa", threats: 234, color: "#3b82f6", percentage: 7 },
  ]

  // Generate hourly threat activity
  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, "0")}:00`,
    threats: Math.floor(Math.random() * 100) + 20,
    critical: Math.floor(Math.random() * 20),
    high: Math.floor(Math.random() * 30),
  }))

  const handlePieClick = (data: any) => {
    setSelectedSegment(selectedSegment === data.region ? null : data.region)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Interactive Pie Chart */}
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            Global Threat Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={geoData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="threats"
                  onMouseEnter={(data) => setHoveredData(data)}
                  onMouseLeave={() => setHoveredData(null)}
                  onClick={handlePieClick}
                  className="cursor-pointer"
                >
                  {geoData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      stroke={selectedSegment === entry.region ? "#fff" : "none"}
                      strokeWidth={selectedSegment === entry.region ? 3 : 0}
                      style={{
                        filter: selectedSegment === entry.region ? "brightness(1.1)" : "none",
                        transform: selectedSegment === entry.region ? "scale(1.05)" : "scale(1)",
                        transformOrigin: "center",
                        transition: "all 0.3s ease",
                      }}
                    />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-semibold">{data.region}</p>
                          <p className="text-sm text-muted-foreground">
                            {data.threats.toLocaleString()} threats ({data.percentage}%)
                          </p>
                        </div>
                      )
                    }
                    return null
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Interactive Legend */}
          <div className="grid grid-cols-1 gap-2 mt-4">
            {geoData.map((item) => (
              <div
                key={item.region}
                className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedSegment === item.region ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                }`}
                onClick={() => handlePieClick(item)}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium">{item.region}</span>
                </div>
                <Badge variant="outline">{item.threats.toLocaleString()}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 24-Hour Activity Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-chart-1" />
            24-Hour Threat Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyData}>
                <defs>
                  <linearGradient id="threatGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="criticalGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="hour" className="text-xs fill-muted-foreground" tick={{ fontSize: 10 }} />
                <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 10 }} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-semibold mb-2">{label}</p>
                          {payload.map((entry, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                              <span>
                                {entry.name}: {entry.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="threats"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#threatGradient)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="critical"
                  stroke="#ef4444"
                  fillOpacity={1}
                  fill="url(#criticalGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
