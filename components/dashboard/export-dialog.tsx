"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Download, FileText, Database } from "lucide-react"
import type { IOC } from "@/lib/types"
import { exportIOCsToCSV, downloadCSV } from "@/lib/utils/dashboard-utils"

interface ExportDialogProps {
  iocs: IOC[]
  filteredCount: number
  totalCount: number
}

export function ExportDialog({ iocs, filteredCount, totalCount }: ExportDialogProps) {
  const [open, setOpen] = useState(false)
  const [format, setFormat] = useState("csv")
  const [includeFields, setIncludeFields] = useState({
    value: true,
    type: true,
    source: true,
    severity: true,
    timestamp: true,
    description: true,
    tags: true,
  })

  const handleExport = () => {
    if (format === "csv") {
      // Filter IOCs based on selected fields
      const filteredIOCs = iocs.map((ioc) => {
        const filtered: Partial<IOC> = {}
        if (includeFields.value) filtered.value = ioc.value
        if (includeFields.type) filtered.type = ioc.type
        if (includeFields.source) filtered.source = ioc.source
        if (includeFields.severity) filtered.severity = ioc.severity
        if (includeFields.timestamp) filtered.timestamp = ioc.timestamp
        if (includeFields.description) filtered.description = ioc.description
        if (includeFields.tags) filtered.tags = ioc.tags
        return { ...ioc, ...filtered }
      })

      const csvContent = exportIOCsToCSV(filteredIOCs as IOC[])
      const filename = `threat-indicators-${new Date().toISOString().split("T")[0]}.csv`
      downloadCSV(csvContent, filename)
    }

    setOpen(false)
  }

  const handleFieldChange = (field: keyof typeof includeFields, checked: boolean) => {
    setIncludeFields((prev) => ({ ...prev, [field]: checked }))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export Threat Indicators</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Exporting {filteredCount} of {totalCount} indicators
          </div>

          <div className="space-y-2">
            <Label>Format</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    CSV (Comma Separated Values)
                  </div>
                </SelectItem>
                <SelectItem value="json">
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4" />
                    JSON (JavaScript Object Notation)
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Include Fields</Label>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(includeFields).map(([field, checked]) => (
                <div key={field} className="flex items-center space-x-2">
                  <Checkbox
                    id={field}
                    checked={checked}
                    onCheckedChange={(checked) =>
                      handleFieldChange(field as keyof typeof includeFields, checked as boolean)
                    }
                  />
                  <Label htmlFor={field} className="text-sm font-normal capitalize">
                    {field}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
