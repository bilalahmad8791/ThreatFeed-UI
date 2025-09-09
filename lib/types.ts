export interface IOC {
  id: string
  value: string
  type: "ip" | "subnet" | "url"
  source: "blocklist.de" | "spamhaus" | "digitalside"
  timestamp: string
  severity?: "low" | "medium" | "high" | "critical"
  description?: string
  tags?: string[]
}

export interface ThreatFeed {
  source: string
  lastUpdated: string
  count: number
  status: "active" | "inactive" | "error"
}

export interface DashboardStats {
  totalIOCs: number
  ipCount: number
  subnetCount: number
  urlCount: number
  lastUpdate: string
  activeSources: number
}

export interface FilterOptions {
  type: string[]
  source: string[]
  severity: string[]
  searchTerm: string
}

export interface SortOptions {
  field: keyof IOC
  direction: "asc" | "desc"
}
