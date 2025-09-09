import { NextResponse } from "next/server"
import { mockIOCs, generateMockIOCs } from "@/lib/mock-data"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limit = Number.parseInt(searchParams.get("limit") || "50")
  const offset = Number.parseInt(searchParams.get("offset") || "0")
  const type = searchParams.get("type")
  const source = searchParams.get("source")

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  let allIOCs = [...mockIOCs]

  // Add some generated data for pagination testing
  if (allIOCs.length < 100) {
    allIOCs = [...allIOCs, ...generateMockIOCs(50)]
  }

  // Apply filters
  let filteredIOCs = allIOCs

  if (type) {
    filteredIOCs = filteredIOCs.filter((ioc) => ioc.type === type)
  }

  if (source) {
    filteredIOCs = filteredIOCs.filter((ioc) => ioc.source === source)
  }

  // Apply pagination
  const paginatedIOCs = filteredIOCs.slice(offset, offset + limit)

  return NextResponse.json({
    data: paginatedIOCs,
    total: filteredIOCs.length,
    limit,
    offset,
    hasMore: offset + limit < filteredIOCs.length,
  })
}

export async function POST() {
  // Simulate refresh/fetch operation
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return NextResponse.json({
    message: "Threat feeds refreshed successfully",
    timestamp: new Date().toISOString(),
    updated: mockIOCs.length,
  })
}
