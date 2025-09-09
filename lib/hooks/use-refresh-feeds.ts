"use client"

import { useState } from "react"
import { toast } from "@/hooks/use-toast"

export function useRefreshFeeds() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const refreshFeeds = async () => {
    if (isRefreshing) return

    setIsRefreshing(true)

    try {
      const response = await fetch("/api/iocs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Failed to refresh feeds")
      }

      const result = await response.json()

      toast({
        title: "Feeds Refreshed",
        description: `Successfully updated ${result.updated} threat indicators`,
      })

      return result
    } catch (error) {
      console.error("Failed to refresh feeds:", error)
      toast({
        title: "Refresh Failed",
        description: "Unable to refresh threat feeds. Please try again.",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsRefreshing(false)
    }
  }

  return {
    refreshFeeds,
    isRefreshing,
  }
}
