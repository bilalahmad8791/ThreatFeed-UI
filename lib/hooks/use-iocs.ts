import useSWR from "swr"
import type { IOC, FilterOptions, SortOptions } from "@/lib/types"

interface IOCResponse {
  data: IOC[]
  total: number
  limit: number
  offset: number
  hasMore: boolean
}

interface UseIOCsOptions {
  filters?: Partial<FilterOptions>
  sort?: SortOptions
  limit?: number
  offset?: number
  refreshInterval?: number
}

const fetcher = async (url: string): Promise<IOCResponse> => {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error("Failed to fetch IOCs")
  }
  return response.json()
}

export function useIOCs(options: UseIOCsOptions = {}) {
  const { filters = {}, sort, limit = 50, offset = 0, refreshInterval = 0 } = options

  // Build query parameters
  const params = new URLSearchParams()
  params.set("limit", limit.toString())
  params.set("offset", offset.toString())

  if (filters.type?.length) {
    params.set("type", filters.type[0]) // API supports single type for now
  }

  if (filters.source?.length) {
    params.set("source", filters.source[0]) // API supports single source for now
  }

  const url = `/api/iocs?${params.toString()}`

  const { data, error, isLoading, mutate } = useSWR<IOCResponse>(url, fetcher, {
    refreshInterval,
    revalidateOnFocus: false,
    dedupingInterval: 5000,
  })

  // Apply client-side filtering for fields not supported by API
  let filteredData = data?.data || []

  if (filters.severity?.length) {
    filteredData = filteredData.filter((ioc) => filters.severity!.includes(ioc.severity || ""))
  }

  if (filters.searchTerm) {
    const searchTerm = filters.searchTerm.toLowerCase()
    filteredData = filteredData.filter(
      (ioc) =>
        ioc.value.toLowerCase().includes(searchTerm) ||
        ioc.description?.toLowerCase().includes(searchTerm) ||
        ioc.tags?.some((tag) => tag.toLowerCase().includes(searchTerm)),
    )
  }

  // Apply client-side sorting
  if (sort) {
    filteredData.sort((a, b) => {
      const aValue = a[sort.field]
      const bValue = b[sort.field]

      if (aValue < bValue) return sort.direction === "asc" ? -1 : 1
      if (aValue > bValue) return sort.direction === "asc" ? 1 : -1
      return 0
    })
  }

  return {
    iocs: filteredData,
    total: data?.total || 0,
    hasMore: data?.hasMore || false,
    isLoading,
    error,
    refresh: mutate,
  }
}
