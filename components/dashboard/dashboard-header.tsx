"use client"

import { RefreshCw, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { useRefreshFeeds } from "@/lib/hooks/use-refresh-feeds"
import { SettingsDialog } from "./settings-dialog"
import type { DashboardStats } from "@/lib/types"
import { formatTimestamp } from "@/lib/utils/dashboard-utils"
import Link from "next/link"

interface DashboardHeaderProps {
  stats: DashboardStats
  onRefresh: () => void
  isRefreshing: boolean
}

export function DashboardHeader({ stats, onRefresh, isRefreshing }: DashboardHeaderProps) {
  const { theme, setTheme } = useTheme()
  const { refreshFeeds, isRefreshing: isManualRefreshing } = useRefreshFeeds()

  const handleRefresh = async () => {
    await refreshFeeds()
    onRefresh()
  }

  return (
    <header className="border-b bg-card px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Threat Intelligence Dashboard</h1>
          <p className="text-sm text-muted-foreground">Last updated: {formatTimestamp(stats.lastUpdate)}</p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing || isManualRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing || isManualRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>

          <Button variant="outline" size="sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <SettingsDialog />

          <Link href="/settings">
            <Button variant="outline" size="sm">
              Advanced Settings
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
