import type { IOC } from "@/lib/types"

export function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`

  return date.toLocaleDateString()
}

export function getSeverityColor(severity?: string): string {
  switch (severity) {
    case "critical":
      return "text-destructive"
    case "high":
      return "text-warning"
    case "medium":
      return "text-chart-3"
    case "low":
      return "text-success"
    default:
      return "text-muted-foreground"
  }
}

export function getSeverityBadgeVariant(severity?: string): "default" | "destructive" | "secondary" | "outline" {
  switch (severity) {
    case "critical":
      return "destructive"
    case "high":
      return "destructive"
    case "medium":
      return "secondary"
    case "low":
      return "outline"
    default:
      return "outline"
  }
}

export function getTypeIcon(type: string): string {
  switch (type) {
    case "ip":
      return "🌐"
    case "subnet":
      return "🔗"
    case "url":
      return "🔗"
    default:
      return "❓"
  }
}

export function exportIOCsToCSV(iocs: IOC[]): string {
  const headers = ["ID", "Value", "Type", "Source", "Severity", "Timestamp", "Description", "Tags"]
  const rows = iocs.map((ioc) => [
    ioc.id,
    ioc.value,
    ioc.type,
    ioc.source,
    ioc.severity || "",
    ioc.timestamp,
    ioc.description || "",
    ioc.tags?.join(";") || "",
  ])

  const csvContent = [headers, ...rows].map((row) => row.map((field) => `"${field}"`).join(",")).join("\n")

  return csvContent
}

export function downloadCSV(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", filename)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

export function validateIOCValue(value: string, type: IOC["type"]): boolean {
  switch (type) {
    case "ip":
      const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
      return ipRegex.test(value)
    case "subnet":
      const subnetRegex =
        /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\/(?:[0-9]|[1-2][0-9]|3[0-2])$/
      return subnetRegex.test(value)
    case "url":
      try {
        new URL(value)
        return true
      } catch {
        return false
      }
    default:
      return false
  }
}
