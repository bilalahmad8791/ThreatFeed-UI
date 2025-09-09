"use client"

import { useState, useEffect } from "react"
import type { FilterOptions } from "@/lib/types"

interface FilterPreset {
  name: string
  filters: FilterOptions
  createdAt: string
}

const PRESETS_KEY = "threat-dashboard-filter-presets"

export function useFilterPresets() {
  const [presets, setPresets] = useState<FilterPreset[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load presets from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(PRESETS_KEY)
      if (stored) {
        const parsedPresets = JSON.parse(stored)
        setPresets(parsedPresets)
      }
    } catch (error) {
      console.warn("Failed to load filter presets:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save presets to localStorage when they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(PRESETS_KEY, JSON.stringify(presets))
      } catch (error) {
        console.warn("Failed to save filter presets:", error)
      }
    }
  }, [presets, isLoaded])

  const savePreset = (name: string, filters: FilterOptions) => {
    const newPreset: FilterPreset = {
      name,
      filters,
      createdAt: new Date().toISOString(),
    }

    setPresets((prev) => {
      // Remove existing preset with same name
      const filtered = prev.filter((p) => p.name !== name)
      return [...filtered, newPreset].sort((a, b) => a.name.localeCompare(b.name))
    })
  }

  const deletePreset = (name: string) => {
    setPresets((prev) => prev.filter((p) => p.name !== name))
  }

  const getPreset = (name: string) => {
    return presets.find((p) => p.name === name)
  }

  return {
    presets,
    savePreset,
    deletePreset,
    getPreset,
    isLoaded,
  }
}
