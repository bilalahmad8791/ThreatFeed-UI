import useSWR from "swr"
import type { ThreatFeed } from "@/lib/types"

interface FeedResponse {
  feeds: ThreatFeed[]
  lastUpdate: string
}

const fetcher = async (url: string): Promise<FeedResponse> => {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error("Failed to fetch threat feeds")
  }
  return response.json()
}

export function useThreatFeeds(refreshInterval = 30000) {
  const { data, error, isLoading, mutate } = useSWR<FeedResponse>("/api/feeds", fetcher, {
    refreshInterval,
    revalidateOnFocus: true,
    dedupingInterval: 10000,
  })

  return {
    feeds: data?.feeds || [],
    lastUpdate: data?.lastUpdate,
    isLoading,
    error,
    refresh: mutate,
  }
}
