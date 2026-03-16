import { VerifiableCredential } from './types'
import { storageManager } from './storage'

export interface SyncOperation {
  id: string
  type: 'add' | 'revoke' | 'update' | 'delete'
  credentialId: string
  data?: VerifiableCredential
  timestamp: string
  synced: boolean
}

class SyncManager {
  private queue: SyncOperation[] = []
  private isOnline = navigator.onLine

  constructor() {
    this.loadQueue()
    this.setupListeners()
  }

  private loadQueue() {
    try {
      const stored = localStorage.getItem('resilio-sync-queue')
      if (stored) {
        this.queue = JSON.parse(atob(stored))
      }
    } catch {
      this.queue = []
    }
  }

  private saveQueue() {
    localStorage.setItem('resilio-sync-queue', btoa(JSON.stringify(this.queue)))
  }

  private setupListeners() {
    window.addEventListener('online', () => {
      this.isOnline = true
      storageManager.addAuditLog('SYNC_STATUS_CHANGED', { status: 'online' })
      this.syncPending()
    })

    window.addEventListener('offline', () => {
      this.isOnline = false
      storageManager.addAuditLog('SYNC_STATUS_CHANGED', { status: 'offline' })
    })
  }

  // Add operation to queue
  queueOperation(
    type: SyncOperation['type'],
    credentialId: string,
    data?: VerifiableCredential
  ) {
    const operation: SyncOperation = {
      id: `op_${Math.random().toString(36).substr(2, 9)}`,
      type,
      credentialId,
      data,
      timestamp: new Date().toISOString(),
      synced: false,
    }

    this.queue.push(operation)
    this.saveQueue()

    // Try to sync immediately if online
    if (this.isOnline) {
      this.syncPending()
    }
  }

  // Sync pending operations
  async syncPending(): Promise<{ synced: number; failed: number }> {
    const pendingOps = this.queue.filter((op) => !op.synced)
    let synced = 0
    let failed = 0

    for (const op of pendingOps) {
      try {
        // Simulate network request
        await this.simulateSync(op)
        op.synced = true
        synced++
        storageManager.addAuditLog('OPERATION_SYNCED', {
          operationId: op.id,
          type: op.type,
        })
      } catch {
        failed++
        console.error('[v0] Failed to sync operation:', op.id)
      }
    }

    this.saveQueue()
    return { synced, failed }
  }

  private simulateSync(operation: SyncOperation): Promise<void> {
    return new Promise((resolve) => {
      // Simulate 1-3 second network delay
      setTimeout(() => {
        resolve()
      }, Math.random() * 2000 + 1000)
    })
  }

  // Get sync status
  getSyncStatus() {
    return {
      isOnline: this.isOnline,
      pendingOperations: this.queue.filter((op) => !op.synced).length,
      totalOperations: this.queue.length,
      lastSync: localStorage.getItem('resilio-last-sync'),
    }
  }

  // Get queue
  getQueue(): SyncOperation[] {
    return [...this.queue]
  }

  // Clear synced operations
  clearSynced() {
    this.queue = this.queue.filter((op) => !op.synced)
    this.saveQueue()
  }

  // Mark sync complete
  markSyncComplete() {
    localStorage.setItem('resilio-last-sync', new Date().toISOString())
  }
}

export const syncManager = new SyncManager()
