"use client"

import { useMemo } from "react"
import type { IOC, DashboardStats } from "@/lib/types"

export function useDashboardStats(iocs: IOC[], lastUpdate?: string): DashboardStats {
  return useMemo(() => {
    const stats: DashboardStats = {
      totalIOCs: iocs.length,
      ipCount: 0,
      subnetCount: 0,
      urlCount: 0,
      lastUpdate: lastUpdate || new Date().toISOString(),
      activeSources: 0,
    }

    // Count by type
    iocs.forEach((ioc) => {
      switch (ioc.type) {
        case "ip":
          stats.ipCount++
          break
        case "subnet":
          stats.subnetCount++
          break
        case "url":
          stats.urlCount++
          break
      }
    })

    // Count unique sources
    const sources = new Set(iocs.map((ioc) => ioc.source))
    stats.activeSources = sources.size

    return stats
  }, [iocs, lastUpdate])
}
