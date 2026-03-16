'use client'

import { useState, useEffect } from 'react'
import { syncManager } from '@/lib/sync-manager'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { WifiOff, Wifi, RefreshCw, Clock } from 'lucide-react'

interface SyncIndicatorProps {
  onSyncClick?: () => void
}

export function SyncIndicator({ onSyncClick }: SyncIndicatorProps) {
  const [status, setStatus] = useState(syncManager.getSyncStatus())
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(syncManager.getSyncStatus())
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const handleSync = async () => {
    setSyncing(true)
    await syncManager.syncPending()
    syncManager.markSyncComplete()
    setStatus(syncManager.getSyncStatus())
    setSyncing(false)
    onSyncClick?.()
  }

  return (
    <div className="flex items-center gap-2">
      {/* Online/Offline Status */}
      <Badge variant={status.isOnline ? 'default' : 'secondary'} className="gap-1">
        {status.isOnline ? (
          <>
            <Wifi className="w-3 h-3" />
            Online
          </>
        ) : (
          <>
            <WifiOff className="w-3 h-3" />
            Offline
          </>
        )}
      </Badge>

      {/* Pending Operations */}
      {status.pendingOperations > 0 && (
        <Badge variant="outline" className="gap-1">
          <Clock className="w-3 h-3" />
          {status.pendingOperations} pending
        </Badge>
      )}

      {/* Sync Button */}
      {status.isOnline && status.pendingOperations > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleSync}
          disabled={syncing}
          className="gap-1 bg-transparent"
        >
          <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
          {syncing ? 'Syncing...' : 'Sync'}
        </Button>
      )}

      {/* Last Sync Time */}
      {status.lastSync && (
        <span className="text-xs text-muted-foreground">
          {new Date(status.lastSync).toLocaleTimeString()}
        </span>
      )}
    </div>
  )
}
