import { NextResponse } from "next/server"
import { mockThreatFeeds } from "@/lib/mock-data"

export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  return NextResponse.json({
    feeds: mockThreatFeeds,
    lastUpdate: new Date().toISOString(),
  })
}
