"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { AnimatedStats } from "@/components/dashboard/animated-stats"
import { IOCTable } from "@/components/dashboard/ioc-table"
import { IOCCards } from "@/components/dashboard/ioc-cards"
import { AdvancedFilters } from "@/components/dashboard/advanced-filters"
import { SearchSuggestions } from "@/components/dashboard/search-suggestions"
import { ExportDialog } from "@/components/dashboard/export-dialog"
import { ThreatTrendsChart } from "@/components/dashboard/threat-trends-chart"
import { InteractiveThreatMap } from "@/components/dashboard/interactive-threat-map"
import { ThreatHeatmap } from "@/components/dashboard/threat-heatmap"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { SourceReliability } from "@/components/dashboard/source-reliability"
import { PerformanceMetrics } from "@/components/dashboard/performance-metrics"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { useIOCs } from "@/lib/hooks/use-iocs"
import { useThreatFeeds } from "@/lib/hooks/use-threat-feeds"
import { useDashboardConfig } from "@/lib/hooks/use-dashboard-config"
import { useDashboardStats } from "@/lib/hooks/use-dashboard-stats"
import { useFilterPresets } from "@/lib/hooks/use-filter-presets"
import type { FilterOptions, SortOptions } from "@/lib/types"
import { ThreatPieChart } from "@/components/dashboard/threat-pie-chart"
import { SourceDonutChart } from "@/components/dashboard/source-donut-chart"
import { ThreatAreaChart } from "@/components/dashboard/threat-area-chart"


export default function DashboardPage() {
  const { config, isLoaded } = useDashboardConfig()
  const { presets, savePreset } = useFilterPresets()
  const [filters, setFilters] = useState<FilterOptions>({
    type: [],
    source: [],
    severity: [],
    searchTerm: "",
  })
  const [sort, setSort] = useState<SortOptions>({
    field: "timestamp",
    direction: "desc",
  })
  const [currentPage, setCurrentPage] = useState(0)

  const refreshInterval = config.autoRefresh ? config.refreshInterval : 0

  const { iocs, total, hasMore, isLoading, error, refresh } = useIOCs({
    filters,
    sort,
    limit: config.pageSize,
    offset: currentPage * config.pageSize,
    refreshInterval,
  })

  const { feeds, lastUpdate, isLoading: feedsLoading } = useThreatFeeds(refreshInterval)
  const stats = useDashboardStats(iocs, lastUpdate)

  const handleSearch = (searchTerm: string) => {
    if (searchTerm.includes(":")) {
      const [prefix, value] = searchTerm.split(":", 2)
      switch (prefix.toLowerCase()) {
        case "type":
          setFilters({ ...filters, type: [value], searchTerm: "" })
          break
        case "source":
          setFilters({ ...filters, source: [value], searchTerm: "" })
          break
        case "tag":
          setFilters({ ...filters, searchTerm: `tag:${value}` })
          break
        default:
          setFilters({ ...filters, searchTerm })
      }
    } else {
      setFilters({ ...filters, searchTerm })
    }
    setCurrentPage(0)
  }

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar feeds={feeds} isLoading={feedsLoading} onRefresh={refresh} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader stats={stats} onRefresh={refresh} isRefreshing={isLoading} />

        <main className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            <ErrorBoundary>
              <AnimatedStats stats={stats} />
            </ErrorBoundary>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              <ErrorBoundary>
                <ThreatPieChart iocs={iocs} />
              </ErrorBoundary>

              <ErrorBoundary>
                <SourceDonutChart iocs={iocs} />
              </ErrorBoundary>

              <ErrorBoundary>
                <ThreatAreaChart iocs={iocs} />
              </ErrorBoundary>
            </div>

            <ErrorBoundary>
              <InteractiveThreatMap iocs={iocs} />
            </ErrorBoundary>

            <ErrorBoundary>
              <ThreatHeatmap iocs={iocs} />
            </ErrorBoundary>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="xl:col-span-3 space-y-6">
                <ErrorBoundary>
                  <ThreatTrendsChart iocs={iocs} />
                </ErrorBoundary>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <SearchSuggestions iocs={iocs} onSearch={handleSearch} />
                    <ExportDialog iocs={iocs} filteredCount={iocs.length} totalCount={total} />
                  </div>

                  <ErrorBoundary>
                    <AdvancedFilters
                      filters={filters}
                      onFiltersChange={setFilters}
                      onSavePreset={savePreset}
                      savedPresets={presets}
                    />
                  </ErrorBoundary>
                </div>

                {error && (
                  <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4">
                    <p className="text-sm text-destructive">
                      Failed to load threat intelligence data. Please try refreshing.
                    </p>
                  </div>
                )}

                <ErrorBoundary>
                  {config.defaultView === "table" ? (
                    <IOCTable
                      iocs={iocs}
                      isLoading={isLoading}
                      filters={filters}
                      onFiltersChange={setFilters}
                      sort={sort}
                      onSortChange={setSort}
                      currentPage={currentPage}
                      onPageChange={setCurrentPage}
                      hasMore={hasMore}
                      total={total}
                      pageSize={config.pageSize}
                    />
                  ) : (
                    <IOCCards
                      iocs={iocs}
                      isLoading={isLoading}
                      filters={filters}
                      onFiltersChange={setFilters}
                      currentPage={currentPage}
                      onPageChange={setCurrentPage}
                      hasMore={hasMore}
                      total={total}
                      pageSize={config.pageSize}
                    />
                  )}
                </ErrorBoundary>
              </div>

              <div className="space-y-6">
                <ErrorBoundary>
                  <ActivityFeed iocs={iocs} isLoading={isLoading} />
                </ErrorBoundary>

                <ErrorBoundary>
                  <SourceReliability feeds={feeds} />
                </ErrorBoundary>

                <ErrorBoundary>
                  <PerformanceMetrics />
                </ErrorBoundary>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
