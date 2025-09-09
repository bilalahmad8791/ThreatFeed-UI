"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Settings, Save } from "lucide-react"
import { useDashboardConfig } from "@/lib/hooks/use-dashboard-config"
import { useTheme } from "next-themes"
import { toast } from "@/hooks/use-toast"

export function SettingsDialog() {
  const [open, setOpen] = useState(false)
  const { config, updateConfig } = useDashboardConfig()
  const { theme, setTheme } = useTheme()

  const handleSave = () => {
    toast({
      title: "Settings Updated",
      description: "Your preferences have been saved.",
    })
    setOpen(false)
  }

  const formatInterval = (ms: number) => {
    const minutes = ms / 60000
    if (minutes < 60) return `${minutes}m`
    return `${minutes / 60}h`
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Quick Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Auto Refresh</Label>
              <p className="text-xs text-muted-foreground">Automatically update feeds</p>
            </div>
            <Switch
              checked={config.autoRefresh}
              onCheckedChange={(checked) => updateConfig({ autoRefresh: checked })}
            />
          </div>

          {config.autoRefresh && (
            <div className="space-y-2">
              <Label>Interval: {formatInterval(config.refreshInterval)}</Label>
              <Slider
                value={[config.refreshInterval / 60000]}
                onValueChange={([minutes]) => updateConfig({ refreshInterval: minutes * 60000 })}
                min={1}
                max={30}
                step={1}
                className="w-full"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label>Theme</Label>
            <Select value={theme} onValueChange={setTheme}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Default View</Label>
            <Select
              value={config.defaultView}
              onValueChange={(value: "table" | "cards") => updateConfig({ defaultView: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="table">Table</SelectItem>
                <SelectItem value="cards">Cards</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
