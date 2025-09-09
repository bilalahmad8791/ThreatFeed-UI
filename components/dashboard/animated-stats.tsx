"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Network, Link, Shield, TrendingUp, TrendingDown } from "lucide-react"
import { useEffect, useState } from "react"
import { Progress } from "@/components/ui/progress"
import type { DashboardStats as StatsType } from "@/lib/types"

interface AnimatedStatsProps {
  stats: StatsType
}

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(value * easeOutQuart))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return <span>{count.toLocaleString()}</span>
}

export function AnimatedStats({ stats }: AnimatedStatsProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  const statCards = [
    {
      id: "total",
      title: "Total IOCs",
      value: stats.totalIOCs,
      icon: Shield,
      color: "text-primary",
      bgColor: "bg-primary/10",
      trend: "+12%",
      trendUp: true,
      description: "Active indicators",
    },
    {
      id: "ips",
      title: "IP Addresses",
      value: stats.ipCount,
      icon: Globe,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
      trend: "+8%",
      trendUp: true,
      description: "Malicious IPs",
    },
    {
      id: "subnets",
      title: "Subnets",
      value: stats.subnetCount,
      icon: Network,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
      trend: "-3%",
      trendUp: false,
      description: "Network ranges",
    },
    {
      id: "urls",
      title: "URLs",
      value: stats.urlCount,
      icon: Link,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      trend: "+15%",
      trendUp: true,
      description: "Malicious URLs",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat) => (
        <Card
          key={stat.id}
          className={`relative overflow-hidden transition-all duration-300 cursor-pointer ${
            hoveredCard === stat.id ? "shadow-lg scale-105 border-primary/50" : "hover:shadow-md"
          }`}
          onMouseEnter={() => setHoveredCard(stat.id)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Background decoration */}
          <div
            className={`absolute top-0 right-0 w-20 h-20 ${stat.bgColor} rounded-full -translate-y-10 translate-x-10 opacity-20`}
          />

          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>

          <CardContent className="relative z-10">
            <div className="text-2xl font-bold mb-1">
              <AnimatedCounter value={stat.value} />
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  stat.trendUp ? "text-success" : "text-destructive"
                }`}
              >
                {stat.trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {stat.trend}
              </div>
            </div>

            {/* Animated progress bar */}
            <div className="mt-3">
              <Progress value={hoveredCard === stat.id ? 100 : 0} className="h-1 transition-all duration-500" />
            </div>
          </CardContent>

          {/* Pulse animation for active card */}
          {hoveredCard === stat.id && (
            <div className="absolute inset-0 border-2 border-primary/30 rounded-lg animate-pulse" />
          )}
        </Card>
      ))}
    </div>
  )
}
