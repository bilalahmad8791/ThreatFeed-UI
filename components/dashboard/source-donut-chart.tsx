"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Database, Globe, Shield } from "lucide-react"
import { useState } from "react"
import type { IOC } from "@/lib/types"

interface SourceDonutChartProps {
  iocs: IOC[]
}

const SOURCE_COLORS = {
  "blocklist.de": "#2563eb",
  spamhaus: "#dc2626",
  digitalside: "#059669",
}

const SOURCE_ICONS = {
  "blocklist.de": Database,
  spamhaus: Shield,
  digitalside: Globe,
}

export function SourceDonutChart({ iocs }: SourceDonutChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const sourceData = Object.entries(SOURCE_COLORS)
    .map(([source, color]) => {
      const count = iocs.filter((ioc) => ioc.source === source).length
      const percentage = iocs.length > 0 ? ((count / iocs.length) * 100).toFixed(1) : "0"
      return {
        name: source.charAt(0).toUpperCase() + source.slice(1),
        value: count,
        percentage,
        color,
        icon: SOURCE_ICONS[source as keyof typeof SOURCE_ICONS],
      }
    })
    .filter((item) => item.value > 0)

  const totalIOCs = iocs.length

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
          <Database className="h-5 w-5" />
          Source Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-4">
          {/* Pie Chart */}
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  labelLine={false}
                  label={renderCenterLabel}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {sourceData.map((entry, index) => (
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
            {sourceData.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.name}
                  className={`flex items-center justify-between p-2 rounded transition-all duration-200 cursor-pointer ${
                    activeIndex === index ? "bg-muted" : "hover:bg-muted/50"
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" style={{ color: item.color }} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-mono font-bold">{item.value}</span>
                    <span className="text-muted-foreground">({item.percentage}%)</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
