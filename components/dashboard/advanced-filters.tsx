"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, X, Save, Filter, RotateCcw } from "lucide-react"
import { format } from "date-fns"
import type { FilterOptions } from "@/lib/types"

interface AdvancedFiltersProps {
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
  onSavePreset?: (name: string, filters: FilterOptions) => void
  savedPresets?: Array<{ name: string; filters: FilterOptions }>
}

export function AdvancedFilters({ filters, onFiltersChange, onSavePreset, savedPresets = [] }: AdvancedFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})
  const [presetName, setPresetName] = useState("")

  const typeOptions = [
    { value: "ip", label: "IP Address" },
    { value: "subnet", label: "Subnet" },
    { value: "url", label: "URL" },
  ]

  const sourceOptions = [
    { value: "blocklist.de", label: "Blocklist.de" },
    { value: "spamhaus", label: "Spamhaus" },
    { value: "digitalside", label: "Digitalside" },
  ]

  const severityOptions = [
    { value: "critical", label: "Critical" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
  ]

  const handleTypeChange = (type: string, checked: boolean) => {
    const newTypes = checked ? [...filters.type, type] : filters.type.filter((t) => t !== type)
    onFiltersChange({ ...filters, type: newTypes })
  }

  const handleSourceChange = (source: string, checked: boolean) => {
    const newSources = checked ? [...filters.source, source] : filters.source.filter((s) => s !== source)
    onFiltersChange({ ...filters, source: newSources })
  }

  const handleSeverityChange = (severity: string, checked: boolean) => {
    const newSeverities = checked ? [...filters.severity, severity] : filters.severity.filter((s) => s !== severity)
    onFiltersChange({ ...filters, severity: newSeverities })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      type: [],
      source: [],
      severity: [],
      searchTerm: "",
    })
    setDateRange({})
  }

  const removeFilter = (category: keyof FilterOptions, value: string) => {
    if (category === "searchTerm") {
      onFiltersChange({ ...filters, searchTerm: "" })
    } else {
      const currentValues = filters[category] as string[]
      const newValues = currentValues.filter((v) => v !== value)
      onFiltersChange({ ...filters, [category]: newValues })
    }
  }

  const activeFiltersCount =
    filters.type.length + filters.source.length + filters.severity.length + (filters.searchTerm ? 1 : 0)

  const handleSavePreset = () => {
    if (presetName.trim() && onSavePreset) {
      onSavePreset(presetName.trim(), filters)
      setPresetName("")
    }
  }

  return (
    <div className="space-y-4">
      {/* Filter Summary and Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsExpanded(!isExpanded)} className="gap-2">
            <Filter className="h-4 w-4" />
            Advanced Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-1">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Clear All
            </Button>
          )}
        </div>

        {/* Active Filter Chips */}
        <div className="flex items-center gap-2 flex-wrap">
          {filters.searchTerm && (
            <Badge variant="secondary" className="gap-1">
              Search: {filters.searchTerm}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => removeFilter("searchTerm", "")}
              />
            </Badge>
          )}
          {filters.type.map((type) => (
            <Badge key={type} variant="secondary" className="gap-1">
              Type: {type}
              <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => removeFilter("type", type)} />
            </Badge>
          ))}
          {filters.source.map((source) => (
            <Badge key={source} variant="secondary" className="gap-1">
              Source: {source}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => removeFilter("source", source)}
              />
            </Badge>
          ))}
          {filters.severity.map((severity) => (
            <Badge key={severity} variant="secondary" className="gap-1">
              Severity: {severity}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => removeFilter("severity", severity)}
              />
            </Badge>
          ))}
        </div>
      </div>

      {/* Expanded Filter Panel */}
      {isExpanded && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Filter Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Search */}
            <div className="space-y-2">
              <Label>Search</Label>
              <Input
                placeholder="Search IOCs, descriptions, or tags..."
                value={filters.searchTerm}
                onChange={(e) => onFiltersChange({ ...filters, searchTerm: e.target.value })}
              />
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <Label>Date Range</Label>
              <div className="flex gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.from ? format(dateRange.from, "PPP") : "From date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateRange.from}
                      onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.to ? format(dateRange.to, "PPP") : "To date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateRange.to}
                      onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Type Filters */}
              <div className="space-y-3">
                <Label>Type</Label>
                <div className="space-y-2">
                  {typeOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`type-${option.value}`}
                        checked={filters.type.includes(option.value)}
                        onCheckedChange={(checked) => handleTypeChange(option.value, checked as boolean)}
                      />
                      <Label htmlFor={`type-${option.value}`} className="text-sm font-normal">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Source Filters */}
              <div className="space-y-3">
                <Label>Source</Label>
                <div className="space-y-2">
                  {sourceOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`source-${option.value}`}
                        checked={filters.source.includes(option.value)}
                        onCheckedChange={(checked) => handleSourceChange(option.value, checked as boolean)}
                      />
                      <Label htmlFor={`source-${option.value}`} className="text-sm font-normal">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Severity Filters */}
              <div className="space-y-3">
                <Label>Severity</Label>
                <div className="space-y-2">
                  {severityOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`severity-${option.value}`}
                        checked={filters.severity.includes(option.value)}
                        onCheckedChange={(checked) => handleSeverityChange(option.value, checked as boolean)}
                      />
                      <Label htmlFor={`severity-${option.value}`} className="text-sm font-normal capitalize">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Saved Presets */}
            {savedPresets.length > 0 && (
              <div className="space-y-2">
                <Label>Saved Presets</Label>
                <div className="flex gap-2 flex-wrap">
                  {savedPresets.map((preset) => (
                    <Button
                      key={preset.name}
                      variant="outline"
                      size="sm"
                      onClick={() => onFiltersChange(preset.filters)}
                    >
                      {preset.name}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Save Preset */}
            {onSavePreset && activeFiltersCount > 0 && (
              <div className="space-y-2">
                <Label>Save Current Filters</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Preset name..."
                    value={presetName}
                    onChange={(e) => setPresetName(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleSavePreset} disabled={!presetName.trim()}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
