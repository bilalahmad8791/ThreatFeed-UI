"use client"

import { useState, useEffect, useMemo } from "react"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Search, Clock, Tag, Globe, Network, Link } from "lucide-react"
import type { IOC } from "@/lib/types"

interface SearchSuggestionsProps {
  iocs: IOC[]
  onSearch: (term: string) => void
  placeholder?: string
}

export function SearchSuggestions({
  iocs,
  onSearch,
  placeholder = "Search threat indicators...",
}: SearchSuggestionsProps) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  // Load recent searches from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("threat-dashboard-recent-searches")
    if (stored) {
      try {
        setRecentSearches(JSON.parse(stored))
      } catch (error) {
        console.warn("Failed to load recent searches:", error)
      }
    }
  }, [])

  // Generate suggestions based on IOC data
  const suggestions = useMemo(() => {
    const uniqueValues = new Set<string>()
    const uniqueTags = new Set<string>()
    const uniqueSources = new Set<string>()
    const uniqueTypes = new Set<string>()

    iocs.forEach((ioc) => {
      // Add IOC values (first 50 characters for display)
      uniqueValues.add(ioc.value.substring(0, 50))

      // Add sources
      uniqueSources.add(ioc.source)

      // Add types
      uniqueTypes.add(ioc.type)

      // Add tags
      ioc.tags?.forEach((tag) => uniqueTags.add(tag))
    })

    return {
      values: Array.from(uniqueValues).slice(0, 10),
      tags: Array.from(uniqueTags).slice(0, 10),
      sources: Array.from(uniqueSources),
      types: Array.from(uniqueTypes),
    }
  }, [iocs])

  const handleSearch = (searchTerm: string) => {
    if (searchTerm.trim()) {
      // Add to recent searches
      const newRecentSearches = [searchTerm, ...recentSearches.filter((s) => s !== searchTerm)].slice(0, 5)
      setRecentSearches(newRecentSearches)
      localStorage.setItem("threat-dashboard-recent-searches", JSON.stringify(newRecentSearches))

      onSearch(searchTerm)
      setValue(searchTerm)
      setOpen(false)
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "ip":
        return Globe
      case "subnet":
        return Network
      case "url":
        return Link
      default:
        return Search
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Command className="rounded-lg border">
            <CommandInput
              placeholder={placeholder}
              value={value}
              onValueChange={setValue}
              onFocus={() => setOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch(value)
                }
              }}
              className="pl-9"
            />
          </Command>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0" align="start">
        <Command>
          <CommandList>
            <CommandEmpty>No suggestions found.</CommandEmpty>

            {recentSearches.length > 0 && (
              <CommandGroup heading="Recent Searches">
                {recentSearches.map((search) => (
                  <CommandItem key={search} onSelect={() => handleSearch(search)} className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{search}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}

            <CommandGroup heading="Types">
              {suggestions.types.map((type) => {
                const Icon = getTypeIcon(type)
                return (
                  <CommandItem
                    key={type}
                    onSelect={() => handleSearch(`type:${type}`)}
                    className="flex items-center gap-2"
                  >
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="capitalize">{type}</span>
                    <Badge variant="outline" className="ml-auto">
                      type:{type}
                    </Badge>
                  </CommandItem>
                )
              })}
            </CommandGroup>

            <CommandGroup heading="Sources">
              {suggestions.sources.map((source) => (
                <CommandItem
                  key={source}
                  onSelect={() => handleSearch(`source:${source}`)}
                  className="flex items-center gap-2"
                >
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <span className="capitalize">{source}</span>
                  <Badge variant="outline" className="ml-auto">
                    source:{source}
                  </Badge>
                </CommandItem>
              ))}
            </CommandGroup>

            {suggestions.tags.length > 0 && (
              <CommandGroup heading="Popular Tags">
                {suggestions.tags.map((tag) => (
                  <CommandItem
                    key={tag}
                    onSelect={() => handleSearch(`tag:${tag}`)}
                    className="flex items-center gap-2"
                  >
                    <Tag className="h-4 w-4 text-muted-foreground" />
                    <span>{tag}</span>
                    <Badge variant="outline" className="ml-auto">
                      tag:{tag}
                    </Badge>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}

            {suggestions.values.length > 0 && (
              <CommandGroup heading="Recent IOCs">
                {suggestions.values.slice(0, 5).map((iocValue) => (
                  <CommandItem
                    key={iocValue}
                    onSelect={() => handleSearch(iocValue)}
                    className="flex items-center gap-2"
                  >
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono text-sm">{iocValue}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
