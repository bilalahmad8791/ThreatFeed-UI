"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronUp, ChevronDown, Search, Filter } from "lucide-react"
import type { IOC, FilterOptions, SortOptions } from "@/lib/types"
import { formatTimestamp, getSeverityBadgeVariant } from "@/lib/utils/dashboard-utils"

interface IOCTableProps {
  iocs: IOC[]
  isLoading: boolean
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
  sort: SortOptions
  onSortChange: (sort: SortOptions) => void
  currentPage: number
  onPageChange: (page: number) => void
  hasMore: boolean
  total: number
  pageSize: number
}

export function IOCTable({
  iocs,
  isLoading,
  filters,
  onFiltersChange,
  sort,
  onSortChange,
  currentPage,
  onPageChange,
  hasMore,
  total,
  pageSize,
}: IOCTableProps) {
  const [showFilters, setShowFilters] = useState(false)

  const handleSort = (field: keyof IOC) => {
    if (sort.field === field) {
      onSortChange({
        field,
        direction: sort.direction === "asc" ? "desc" : "asc",
      })
    } else {
      onSortChange({ field, direction: "desc" })
    }
  }

  const SortIcon = ({ field }: { field: keyof IOC }) => {
    if (sort.field !== field) return null
    return sort.direction === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Threat Indicators</h2>
        <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg bg-card">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search IOCs..."
              value={filters.searchTerm}
              onChange={(e) => onFiltersChange({ ...filters, searchTerm: e.target.value })}
              className="pl-9"
            />
          </div>

          <Select
            value={filters.type[0] || "all"}
            onValueChange={(value) =>
              onFiltersChange({
                ...filters,
                type: value === "all" ? [] : [value],
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="ip">IP Address</SelectItem>
              <SelectItem value="subnet">Subnet</SelectItem>
              <SelectItem value="url">URL</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.source[0] || "all"}
            onValueChange={(value) =>
              onFiltersChange({
                ...filters,
                source: value === "all" ? [] : [value],
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="blocklist.de">Blocklist.de</SelectItem>
              <SelectItem value="spamhaus">Spamhaus</SelectItem>
              <SelectItem value="digitalside">Digitalside</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.severity[0] || "all"}
            onValueChange={(value) =>
              onFiltersChange({
                ...filters,
                severity: value === "all" ? [] : [value],
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("value")}>
                <div className="flex items-center gap-2">
                  Value
                  <SortIcon field="value" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("type")}>
                <div className="flex items-center gap-2">
                  Type
                  <SortIcon field="type" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("source")}>
                <div className="flex items-center gap-2">
                  Source
                  <SortIcon field="source" />
                </div>
              </TableHead>
              <TableHead>Severity</TableHead>
              <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("timestamp")}>
                <div className="flex items-center gap-2">
                  Last Seen
                  <SortIcon field="timestamp" />
                </div>
              </TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <div className="h-4 bg-muted animate-pulse rounded" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-muted animate-pulse rounded w-16" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-muted animate-pulse rounded w-20" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-muted animate-pulse rounded w-16" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-muted animate-pulse rounded w-20" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-muted animate-pulse rounded" />
                  </TableCell>
                </TableRow>
              ))
            ) : iocs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No threat indicators found
                </TableCell>
              </TableRow>
            ) : (
              iocs.map((ioc) => (
                <TableRow key={ioc.id}>
                  <TableCell className="font-mono text-sm">{ioc.value}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {ioc.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="capitalize">{ioc.source}</TableCell>
                  <TableCell>
                    {ioc.severity && <Badge variant={getSeverityBadgeVariant(ioc.severity)}>{ioc.severity}</Badge>}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatTimestamp(ioc.timestamp)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs truncate">{ioc.description}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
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
    </div>
  )
}
