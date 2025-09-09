"use client"

import { useState, useEffect } from "react"

export interface DashboardConfig {
  refreshInterval: number // in milliseconds
  autoRefresh: boolean
  pageSize: number
  defaultView: "table" | "cards"
  theme: "light" | "dark" | "system"
}

const DEFAULT_CONFIG: DashboardConfig = {
  refreshInterval: 300000, // 5 minutes
  autoRefresh: true,
  pageSize: 50,
  defaultView: "table",
  theme: "dark",
}

const CONFIG_KEY = "threat-dashboard-config"

export function useDashboardConfig() {
  const [config, setConfig] = useState<DashboardConfig>(DEFAULT_CONFIG)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load config from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONFIG_KEY)
      if (stored) {
        const parsedConfig = JSON.parse(stored)
        setConfig({ ...DEFAULT_CONFIG, ...parsedConfig })
      }
    } catch (error) {
      console.warn("Failed to load dashboard config:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save config to localStorage when it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
      } catch (error) {
        console.warn("Failed to save dashboard config:", error)
      }
    }
  }, [config, isLoaded])

  const updateConfig = (updates: Partial<DashboardConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }))
  }

  const resetConfig = () => {
    setConfig(DEFAULT_CONFIG)
  }

  return {
    config,
    updateConfig,
    resetConfig,
    isLoaded,
  }
}
