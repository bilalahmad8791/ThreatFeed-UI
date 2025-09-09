"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Activity, Clock } from "lucide-react"
import type { IOC } from "@/lib/types"

interface ThreatHeatmapProps {
  iocs: IOC[]
}

export function ThreatHeatmap({ iocs }: ThreatHeatmapProps) {
  const [selectedHour, setSelectedHour] = useState<number | null>(null)

  // Generate heatmap data for 7 days x 24 hours
  const heatmapData = Array.from({ length: 7 }, (_, dayIndex) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - dayIndex))

    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      fullDate: date.toLocaleDateString(),
      hours: Array.from({ length: 24 }, (_, hourIndex) => {
        const intensity = Math.floor(Math.random() * 100)
        return {
          hour: hourIndex,
          intensity,
          threats: Math.floor(intensity * 2.5),
          level: intensity > 80 ? "critical" : intensity > 60 ? "high" : intensity > 30 ? "medium" : "low",
        }
      }),
    }
  })

  const getIntensityColor = (intensity: number) => {
    if (intensity > 80) return "bg-red-500"
    if (intensity > 60) return "bg-orange-500"
    if (intensity > 30) return "bg-yellow-500"
    return "bg-green-500/50"
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "critical":
        return "text-red-500"
      case "high":
        return "text-orange-500"
      case "medium":
        return "text-yellow-500"
      default:
        return "text-green-500"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Threat Activity Heatmap
          <Badge variant="outline" className="ml-auto">
            Last 7 Days
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Hour labels */}
          <div className="grid grid-cols-25 gap-1 text-xs text-muted-foreground">
            <div></div> {/* Empty cell for day labels */}
            {Array.from({ length: 24 }, (_, i) => (
              <div key={i} className="text-center">
                {i % 4 === 0 ? i.toString().padStart(2, "0") : ""}
              </div>
            ))}
          </div>

          {/* Heatmap grid */}
          {heatmapData.map((dayData, dayIndex) => (
            <div key={dayIndex} className="grid grid-cols-25 gap-1 items-center">
              {/* Day label */}
              <div className="text-sm font-medium text-muted-foreground w-12">{dayData.day}</div>

              {/* Hour cells */}
              {dayData.hours.map((hourData, hourIndex) => (
                <div
                  key={hourIndex}
                  className={`h-6 w-6 rounded cursor-pointer transition-all duration-200 ${getIntensityColor(hourData.intensity)} ${
                    selectedHour === hourData.hour ? "ring-2 ring-blue-500 scale-110" : "hover:scale-105"
                  }`}
                  onClick={() => setSelectedHour(selectedHour === hourData.hour ? null : hourData.hour)}
                  title={`${dayData.fullDate} ${hourData.hour}:00 - ${hourData.threats} threats (${hourData.level})`}
                />
              ))}
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Less</span>
              <div className="flex gap-1">
                <div className="h-3 w-3 rounded bg-green-500/50" />
                <div className="h-3 w-3 rounded bg-yellow-500" />
                <div className="h-3 w-3 rounded bg-orange-500" />
                <div className="h-3 w-3 rounded bg-red-500" />
              </div>
              <span className="text-sm text-muted-foreground">More</span>
            </div>

            {selectedHour !== null && (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Selected: {selectedHour.toString().padStart(2, "0")}:00</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
