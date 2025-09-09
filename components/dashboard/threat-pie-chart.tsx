"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Shield } from "lucide-react"
import { useState } from "react"
import type { IOC } from "@/lib/types"

interface ThreatPieChartProps {
  iocs: IOC[]
}

const SEVERITY_COLORS = {
  critical: "#dc2626", // Bright red
  high: "#ea580c", // Bright orange
  medium: "#ca8a04", // Bright yellow
  low: "#16a34a", // Bright green
}

export function ThreatPieChart({ iocs }: ThreatPieChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  // Calculate severity distribution
  const severityData = Object.entries(SEVERITY_COLORS)
    .map(([severity, color]) => {
      const count = iocs.filter((ioc) => ioc.severity === severity).length
      const percentage = iocs.length > 0 ? ((count / iocs.length) * 100).toFixed(1) : "0"

      return {
        name: severity.charAt(0).toUpperCase() + severity.slice(1),
        value: count,
        percentage,
        color,
      }
    })
    .filter((item) => item.value > 0)

  const totalIOCs = iocs.length

  // Center label
  const renderCenterLabel = () => (
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-white">
      <tspan className="text-2xl font-bold">{totalIOCs}</tspan>
      <tspan x="50%" dy="1.4em" className="fill-gray-400 text-sm">
        Total IOCs
      </tspan>
    </text>
  )

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Threat Severity Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-4">
          {/* Pie Chart */}
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  labelLine={false}
                  label={renderCenterLabel}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {severityData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      stroke={activeIndex === index ? "#ffffff" : "none"}
                      strokeWidth={activeIndex === index ? 3 : 0}
                      style={{
                        filter:
                          activeIndex === index
                            ? "brightness(1.2) drop-shadow(0 0 8px rgba(255,255,255,0.3))"
                            : "none",
                        transition: "all 0.3s ease-in-out",
                      }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Stats under chart - interactive hover */}
          <div className="w-full space-y-2">
            {severityData.map((item, index) => (
              <div
                key={item.name}
                className={`flex items-center justify-between p-2 rounded transition-all duration-200 cursor-pointer ${
                  activeIndex === index ? "bg-muted" : "hover:bg-muted/50"
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="font-medium">{item.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-mono font-bold">{item.value}</span>
                  <span className="text-muted-foreground">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
