"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Globe, Network, Link, Clock, Tag } from "lucide-react"
import type { IOC, FilterOptions } from "@/lib/types"
import { formatTimestamp, getSeverityBadgeVariant } from "@/lib/utils/dashboard-utils"

interface IOCCardsProps {
  iocs: IOC[]
  isLoading: boolean
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
  currentPage: number
  onPageChange: (page: number) => void
  hasMore: boolean
  total: number
  pageSize: number
}

export function IOCCards({ iocs, isLoading, currentPage, onPageChange, hasMore, total, pageSize }: IOCCardsProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "ip":
        return Globe
      case "subnet":
        return Network
      case "url":
        return Link
      default:
        return Globe
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Threat Indicators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-muted animate-pulse rounded" />
                  <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Threat Indicators</h2>

      {iocs.length === 0 ? (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">No threat indicators found</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {iocs.map((ioc) => {
              const TypeIcon = getTypeIcon(ioc.type)

              return (
                <Card key={ioc.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TypeIcon className="h-4 w-4 text-muted-foreground" />
                        <Badge variant="outline" className="capitalize">
                          {ioc.type}
                        </Badge>
                      </div>
                      {ioc.severity && <Badge variant={getSeverityBadgeVariant(ioc.severity)}>{ioc.severity}</Badge>}
                    </div>
                    <CardTitle className="text-sm font-mono break-all">{ioc.value}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="capitalize font-medium">{ioc.source}</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatTimestamp(ioc.timestamp)}
                    </div>

                    {ioc.description && <p className="text-sm text-muted-foreground line-clamp-2">{ioc.description}</p>}

                    {ioc.tags && ioc.tags.length > 0 && (
                      <div className="flex items-center gap-1 flex-wrap">
                        <Tag className="h-3 w-3 text-muted-foreground" />
                        {ioc.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {ioc.tags.length > 3 && (
                          <span className="text-xs text-muted-foreground">+{ioc.tags.length - 3} more</span>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {currentPage * pageSize + 1} to {Math.min((currentPage + 1) * pageSize, total)} of {total} results
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 0}
              >
                Previous
              </Button>
              <Button variant="outline" size="sm" onClick={() => onPageChange(currentPage + 1)} disabled={!hasMore}>
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
