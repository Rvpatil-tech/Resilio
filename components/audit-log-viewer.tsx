'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { FileText, Download, Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface AuditLog {
  action: string
  details: any
  timestamp: string
}

interface AuditLogViewerProps {
  logs: AuditLog[]
  open: boolean
  onClose?: () => void
}

export function AuditLogViewer({ logs, open, onClose }: AuditLogViewerProps) {
  const [copied, setCopied] = useState(false)

  const getActionColor = (action: string) => {
    if (action.includes('ADDED')) return 'bg-green-500/10 text-green-700'
    if (action.includes('REVOKED')) return 'bg-red-500/10 text-red-700'
    if (action.includes('SHARED')) return 'bg-blue-500/10 text-blue-700'
    if (action.includes('IMPORTED')) return 'bg-purple-500/10 text-purple-700'
    return 'bg-muted'
  }

  const handleExport = () => {
    const csvContent = [
      ['Action', 'Timestamp', 'Details'],
      ...logs.map((log) => [
        log.action,
        new Date(log.timestamp).toLocaleString(),
        JSON.stringify(log.details),
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `audit-log-${new Date().getTime()}.csv`
    a.click()
  }

  const handleCopy = () => {
    const text = logs
      .map(
        (log) =>
          `${log.action} - ${new Date(log.timestamp).toLocaleString()}\n${JSON.stringify(
            log.details,
            null,
            2
          )}`
      )
      .join('\n\n')
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={() => onClose?.()}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Audit Log</DialogTitle>
          <DialogDescription>
            Activity history for your wallet ({logs.length} entries)
          </DialogDescription>
        </DialogHeader>

        {logs.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">No activity yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.slice().reverse().map((log, idx) => (
              <Card key={idx} className="p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={getActionColor(log.action)}>
                        {log.action}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <pre className="text-xs bg-muted p-2 rounded overflow-x-auto whitespace-pre-wrap break-words">
                      {JSON.stringify(log.details, null, 2)}
                    </pre>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {logs.length > 0 && (
          <div className="flex gap-2 pt-4 border-t">
            <Button
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Logs
                </>
              )}
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
