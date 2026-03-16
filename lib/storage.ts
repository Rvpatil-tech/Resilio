import { VerifiableCredential, User } from './types'

// Simulated encryption (in production, use libsodium or similar)
const encryptData = (data: string): string => {
  return btoa(data)
}

const decryptData = (data: string): string => {
  return atob(data)
}

export const storageManager = {
  // User management
  saveUser: (user: User): void => {
    const encrypted = encryptData(JSON.stringify(user))
    localStorage.setItem('resilio-user-data', encrypted)
    localStorage.setItem('resilio-user-id', user.id)
  },

  getUser: (): User | null => {
    try {
      const encrypted = localStorage.getItem('resilio-user-data')
      if (!encrypted) return null
      const decrypted = decryptData(encrypted)
      return JSON.parse(decrypted)
    } catch {
      return null
    }
  },

  // Credential storage
  saveCredentials: (credentials: VerifiableCredential[]): void => {
    const encrypted = encryptData(JSON.stringify(credentials))
    localStorage.setItem('resilio-credentials', encrypted)
    localStorage.setItem('resilio-credentials-count', String(credentials.length))
    localStorage.setItem('resilio-credentials-sync', new Date().toISOString())
  },

  getCredentials: (): VerifiableCredential[] => {
    try {
      const encrypted = localStorage.getItem('resilio-credentials')
      if (!encrypted) return []
      const decrypted = decryptData(encrypted)
      return JSON.parse(decrypted)
    } catch {
      return []
    }
  },

  // Sync metadata
  getSyncMetadata: (): {
    lastSync: string | null
    credentialCount: number
    isOffline: boolean
  } => {
    return {
      lastSync: localStorage.getItem('resilio-credentials-sync'),
      credentialCount: parseInt(
        localStorage.getItem('resilio-credentials-count') || '0'
      ),
      isOffline: !navigator.onLine,
    }
  },

  // Backup & recovery
  createBackup: (): string => {
    const credentials = storageManager.getCredentials()
    const user = storageManager.getUser()
    const backup = {
      version: '1.0',
      timestamp: new Date().toISOString(),
      credentials,
      user,
    }
    return btoa(JSON.stringify(backup))
  },

  restoreBackup: (backupData: string): boolean => {
    try {
      const decrypted = atob(backupData)
      const backup = JSON.parse(decrypted)

      if (backup.credentials) {
        storageManager.saveCredentials(backup.credentials)
      }
      if (backup.user) {
        storageManager.saveUser(backup.user)
      }
      return true
    } catch {
      return false
    }
  },

  // Credential history
  addCredentialHistory: (credentialId: string, action: string): void => {
    try {
      const history = storageManager.getCredentialHistory(credentialId)
      history.push({
        action,
        timestamp: new Date().toISOString(),
      })
      const encrypted = encryptData(JSON.stringify(history))
      localStorage.setItem(`resilio-history-${credentialId}`, encrypted)
    } catch {
      console.error('[v0] Failed to add credential history')
    }
  },

  getCredentialHistory: (
    credentialId: string
  ): Array<{ action: string; timestamp: string }> => {
    try {
      const encrypted = localStorage.getItem(`resilio-history-${credentialId}`)
      if (!encrypted) return []
      const decrypted = decryptData(encrypted)
      return JSON.parse(decrypted)
    } catch {
      return []
    }
  },

  // Clear all data
  clearAllData: (): void => {
    const keys = Object.keys(localStorage)
    keys.forEach((key) => {
      if (key.startsWith('resilio-')) {
        localStorage.removeItem(key)
      }
    })
  },

  // Settings
  saveSettings: (settings: Record<string, any>): void => {
    const encrypted = encryptData(JSON.stringify(settings))
    localStorage.setItem('resilio-settings', encrypted)
  },

  getSettings: (): Record<string, any> => {
    try {
      const encrypted = localStorage.getItem('resilio-settings')
      if (!encrypted) return {}
      const decrypted = decryptData(encrypted)
      return JSON.parse(decrypted)
    } catch {
      return {}
    }
  },

  // Audit log
  addAuditLog: (action: string, details: any): void => {
    try {
      const logs = storageManager.getAuditLogs()
      logs.push({
        action,
        details,
        timestamp: new Date().toISOString(),
      })
      // Keep only last 100 logs
      const recentLogs = logs.slice(-100)
      const encrypted = encryptData(JSON.stringify(recentLogs))
      localStorage.setItem('resilio-audit-log', encrypted)
    } catch {
      console.error('[v0] Failed to add audit log')
    }
  },

  getAuditLogs: (): Array<{ action: string; details: any; timestamp: string }> => {
    try {
      const encrypted = localStorage.getItem('resilio-audit-log')
      if (!encrypted) return []
      const decrypted = decryptData(encrypted)
      return JSON.parse(decrypted)
    } catch {
      return []
    }
  },
}
