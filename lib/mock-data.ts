import type { IOC, ThreatFeed } from "./types"

export const mockIOCs: IOC[] = [
  // Blocklist.de IPs
  {
    id: "1",
    value: "192.168.1.100",
    type: "ip",
    source: "blocklist.de",
    timestamp: "2025-01-09T10:30:00Z",
    severity: "high",
    description: "Malicious IP detected in botnet activity",
    tags: ["botnet", "malware"],
  },
  {
    id: "2",
    value: "10.0.0.50",
    type: "ip",
    source: "blocklist.de",
    timestamp: "2025-01-09T10:25:00Z",
    severity: "medium",
    description: "Suspicious scanning activity",
    tags: ["scanning", "reconnaissance"],
  },
  {
    id: "3",
    value: "172.16.0.25",
    type: "ip",
    source: "blocklist.de",
    timestamp: "2025-01-09T10:20:00Z",
    severity: "critical",
    description: "Known C2 server",
    tags: ["c2", "command-control"],
  },

  // Spamhaus DROP subnets
  {
    id: "4",
    value: "203.0.113.0/24",
    type: "subnet",
    source: "spamhaus",
    timestamp: "2025-01-09T10:15:00Z",
    severity: "high",
    description: "Compromised network range",
    tags: ["compromised", "spam"],
  },
  {
    id: "5",
    value: "198.51.100.0/24",
    type: "subnet",
    source: "spamhaus",
    timestamp: "2025-01-09T10:10:00Z",
    severity: "medium",
    description: "Spam source network",
    tags: ["spam", "email"],
  },

  // Digitalside OSINT URLs
  {
    id: "6",
    value: "http://malicious-site.com/virus.exe",
    type: "url",
    source: "digitalside",
    timestamp: "2025-01-09T10:05:00Z",
    severity: "critical",
    description: "Malware download URL",
    tags: ["malware", "download"],
  },
  {
    id: "7",
    value: "https://phishing-bank.com/login",
    type: "url",
    source: "digitalside",
    timestamp: "2025-01-09T10:00:00Z",
    severity: "high",
    description: "Banking phishing site",
    tags: ["phishing", "banking"],
  },
  {
    id: "8",
    value: "http://suspicious-domain.net/payload.php",
    type: "url",
    source: "digitalside",
    timestamp: "2025-01-09T09:55:00Z",
    severity: "medium",
    description: "Suspicious payload hosting",
    tags: ["payload", "suspicious"],
  },
]

export const mockThreatFeeds: ThreatFeed[] = [
  {
    source: "blocklist.de",
    lastUpdated: "2025-01-09T10:30:00Z",
    count: 3,
    status: "active",
  },
  {
    source: "spamhaus",
    lastUpdated: "2025-01-09T10:15:00Z",
    count: 2,
    status: "active",
  },
  {
    source: "digitalside",
    lastUpdated: "2025-01-09T10:05:00Z",
    count: 3,
    status: "active",
  },
]

// Function to generate additional mock data
export function generateMockIOCs(count: number): IOC[] {
  const types: IOC["type"][] = ["ip", "subnet", "url"]
  const sources: IOC["source"][] = ["blocklist.de", "spamhaus", "digitalside"]
  const severities: IOC["severity"][] = ["low", "medium", "high", "critical"]

  return Array.from({ length: count }, (_, i) => {
    const type = types[Math.floor(Math.random() * types.length)]
    const source = sources[Math.floor(Math.random() * sources.length)]

    let value: string
    switch (type) {
      case "ip":
        value = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
        break
      case "subnet":
        value = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.0/24`
        break
      case "url":
        value = `https://malicious-${i}.com/threat${i}.exe`
        break
    }

    return {
      id: `mock-${i + 100}`,
      value,
      type,
      source,
      timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
      severity: severities[Math.floor(Math.random() * severities.length)],
      description: `Generated threat indicator ${i + 1}`,
      tags: ["generated", "mock"],
    }
  })
}
