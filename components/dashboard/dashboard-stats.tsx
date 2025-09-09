"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Network, Link, Shield } from "lucide-react"
import type { DashboardStats as StatsType } from "@/lib/types"

interface DashboardStatsProps {
  stats: StatsType
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      title: "Total IOCs",
      value: stats.totalIOCs.toLocaleString(),
      icon: Shield,
      color: "text-primary",
    },
    {
      title: "IP Addresses",
      value: stats.ipCount.toLocaleString(),
      icon: Globe,
      color: "text-chart-1",
    },
    {
      title: "Subnets",
      value: stats.subnetCount.toLocaleString(),
      icon: Network,
      color: "text-chart-2",
    },
    {
      title: "URLs",
      value: stats.urlCount.toLocaleString(),
      icon: Link,
      color: "text-chart-3",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">From {stats.activeSources} active sources</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
