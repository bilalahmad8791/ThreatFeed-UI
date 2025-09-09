"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Save, RotateCcw, Bell, Database, Palette, Clock } from "lucide-react"
import { useDashboardConfig } from "@/lib/hooks/use-dashboard-config"
import { useFilterPresets } from "@/lib/hooks/use-filter-presets"
import { useTheme } from "next-themes"
import { toast } from "@/hooks/use-toast"
import Link from "next/link"

export default function SettingsPage() {
  const { config, updateConfig, resetConfig } = useDashboardConfig()
  const { presets, deletePreset } = useFilterPresets()
  const { theme, setTheme } = useTheme()
  const [hasChanges, setHasChanges] = useState(false)

  const handleConfigChange = (updates: Partial<typeof config>) => {
    updateConfig(updates)
    setHasChanges(true)
  }

  const handleSave = () => {
    setHasChanges(false)
    toast({
      title: "Settings Saved",
      description: "Your dashboard configuration has been updated.",
    })
  }

  const handleReset = () => {
    resetConfig()
    setHasChanges(false)
    toast({
      title: "Settings Reset",
      description: "Dashboard configuration has been reset to defaults.",
    })
  }

  const formatInterval = (ms: number) => {
    const minutes = ms / 60000
    if (minutes < 60) return `${minutes} minutes`
    const hours = minutes / 60
    return `${hours} hours`
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Settings</h1>
              <p className="text-sm text-muted-foreground">Configure your threat intelligence dashboard</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button onClick={handleSave} disabled={!hasChanges}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Refresh Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Refresh Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Auto Refresh</Label>
                <p className="text-sm text-muted-foreground">Automatically refresh threat feeds</p>
              </div>
              <Switch
                checked={config.autoRefresh}
                onCheckedChange={(checked) => handleConfigChange({ autoRefresh: checked })}
              />
            </div>

            {config.autoRefresh && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Refresh Interval: {formatInterval(config.refreshInterval)}</Label>
                  <Slider
                    value={[config.refreshInterval / 60000]}
                    onValueChange={([minutes]) => handleConfigChange({ refreshInterval: minutes * 60000 })}
                    min={1}
                    max={60}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>1 minute</span>
                    <span>60 minutes</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Display Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Display Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  onValueChange={(value: "table" | "cards") => handleConfigChange({ defaultView: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="table">Table View</SelectItem>
                    <SelectItem value="cards">Card View</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Items per Page</Label>
              <Select
                value={config.pageSize.toString()}
                onValueChange={(value) => handleConfigChange({ pageSize: Number.parseInt(value) })}
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25">25 items</SelectItem>
                  <SelectItem value="50">50 items</SelectItem>
                  <SelectItem value="100">100 items</SelectItem>
                  <SelectItem value="200">200 items</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Feed Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Feed Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Blocklist.de</Label>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="text-sm font-medium">IP Addresses</p>
                    <p className="text-xs text-muted-foreground">Malicious IPs</p>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    Active
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Spamhaus DROP</Label>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="text-sm font-medium">IP Subnets</p>
                    <p className="text-xs text-muted-foreground">Spam sources</p>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    Active
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Digitalside OSINT</Label>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="text-sm font-medium">Malicious URLs</p>
                    <p className="text-xs text-muted-foreground">Threat URLs</p>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    Active
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Critical Threats</Label>
                  <p className="text-sm text-muted-foreground">Get notified of critical severity threats</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Feed Updates</Label>
                  <p className="text-sm text-muted-foreground">Notifications when feeds are updated</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>System Alerts</Label>
                  <p className="text-sm text-muted-foreground">System status and error notifications</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Saved Filter Presets */}
        {presets.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Saved Filter Presets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {presets.map((preset) => (
                  <div key={preset.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{preset.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Created {new Date(preset.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deletePreset(preset.name)}
                      className="text-destructive hover:text-destructive"
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Export Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Export Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Default Export Format</Label>
              <Select defaultValue="csv">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csv">CSV</SelectItem>
                  <SelectItem value="json">JSON</SelectItem>
                  <SelectItem value="xml">XML</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Include Metadata</Label>
                <p className="text-sm text-muted-foreground">Include export timestamp and filters in exported files</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Advanced Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Advanced Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>API Timeout (seconds)</Label>
              <Input type="number" defaultValue="30" className="w-32" />
            </div>

            <div className="space-y-2">
              <Label>Cache Duration (minutes)</Label>
              <Input type="number" defaultValue="5" className="w-32" />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Debug Mode</Label>
                <p className="text-sm text-muted-foreground">Enable detailed logging for troubleshooting</p>
              </div>
              <Switch />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label className="text-destructive">Danger Zone</Label>
              <div className="p-4 border border-destructive/20 rounded-lg bg-destructive/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Clear All Data</p>
                    <p className="text-sm text-muted-foreground">Remove all cached data, settings, and saved presets</p>
                  </div>
                  <Button variant="destructive" size="sm">
                    Clear Data
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
