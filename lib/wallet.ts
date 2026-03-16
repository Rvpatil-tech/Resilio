import { VerifiableCredential, WalletState, BlockchainAnchor } from './types'
import { storageManager } from './storage'

// Simulated blockchain/IPFS storage
let credentialStore: VerifiableCredential[] = []
let blockchainRegistry: Map<string, BlockchainAnchor> = new Map()

// Initialize from storage
const initializeFromStorage = () => {
  const stored = storageManager.getCredentials()
  if (stored.length > 0) {
    credentialStore = stored
  }
}

export const walletUtils = {
  // Generate a mock DID
  generateDID: (): string => {
    return `did:resilio:${Math.random().toString(36).substr(2, 9)}`
  },

  // Create a verifiable credential
  createCredential: (
    type: VerifiableCredential['type'],
    issuer: string,
    subject: Record<string, any>
  ): VerifiableCredential => {
    const now = new Date()
    const expiresAt = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000) // 1 year

    return {
      id: `vc:${Math.random().toString(36).substr(2, 9)}`,
      type,
      issuer,
      issuedAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      credentialSubject: subject,
      proof: {
        type: 'RsaSignature2018',
        created: now.toISOString(),
        proofValue: `proof_${Math.random().toString(36).substr(2, 9)}`,
      },
      status: 'active',
    }
  },

  // Add credential to wallet
  addCredential: (credential: VerifiableCredential): void => {
    credentialStore.push(credential)
    storageManager.saveCredentials(credentialStore)
    storageManager.addAuditLog('CREDENTIAL_ADDED', {
      credentialId: credential.id,
      type: credential.type,
      issuer: credential.issuer,
    })
    // Simulate blockchain anchoring
    blockchainRegistry.set(credential.id, {
      credentialId: credential.id,
      blockchainHash: `0x${Math.random().toString(16).substr(2)}`,
      transactionId: `tx_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      network: Math.random() > 0.5 ? 'polygon' : 'ethereum',
    })
  },

  // Get all credentials
  getCredentials: (): VerifiableCredential[] => {
    return [...credentialStore]
  },

  // Get credential by ID
  getCredential: (id: string): VerifiableCredential | undefined => {
    return credentialStore.find((c) => c.id === id)
  },

  // Revoke credential
  revokeCredential: (credentialId: string): boolean => {
    const credential = credentialStore.find((c) => c.id === credentialId)
    if (credential) {
      credential.status = 'revoked'
      storageManager.saveCredentials(credentialStore)
      storageManager.addAuditLog('CREDENTIAL_REVOKED', { credentialId })
      return true
    }
    return false
  },

  // Get blockchain anchor
  getBlockchainAnchor: (credentialId: string): BlockchainAnchor | undefined => {
    return blockchainRegistry.get(credentialId)
  },

  // Simulate QR code import (in real app, this would parse a QR)
  importCredentialFromQR: (qrData: string): VerifiableCredential | null => {
    try {
      // Simulate parsing QR code
      const credential = JSON.parse(atob(qrData))
      if (credential.id && credential.type) {
        walletUtils.addCredential(credential)
        return credential
      }
    } catch {
      console.error('[v0] Failed to import credential from QR')
    }
    return null
  },

  // Export credential to QR format
  exportCredentialToQR: (credential: VerifiableCredential): string => {
    return btoa(JSON.stringify(credential))
  },

  // Selective disclosure - create presentation with subset of attributes
  createPresentation: (
    credentialId: string,
    disclosedAttributes: string[]
  ): any => {
    const credential = credentialStore.find((c) => c.id === credentialId)
    if (!credential) return null

    const presentation = {
      '@context': 'https://www.w3.org/2018/credentials/v1',
      type: ['VerifiablePresentation'],
      verifiableCredential: [
        {
          ...credential,
          credentialSubject: Object.keys(credential.credentialSubject)
            .filter((key) => disclosedAttributes.includes(key))
            .reduce((obj, key) => {
              obj[key] = credential.credentialSubject[key]
              return obj
            }, {} as Record<string, any>),
        },
      ],
      proof: {
        type: 'RsaSignature2018',
        created: new Date().toISOString(),
        proofValue: `proof_${Math.random().toString(36).substr(2, 9)}`,
      },
    }

    return presentation
  },

  // Clear all credentials (for testing)
  clearWallet: (): void => {
    credentialStore = []
    blockchainRegistry.clear()
    storageManager.clearAllData()
  },

  // Get wallet state
  getWalletState: (): WalletState => {
    return {
      credentials: credentialStore,
      selectedCredential: null,
      lastSyncTime: storageManager.getSyncMetadata().lastSync,
      isOffline: !navigator.onLine,
    }
  },

  // Backup wallet
  backupWallet: (): string => {
    return storageManager.createBackup()
  },

  // Restore wallet
  restoreWallet: (backupData: string): boolean => {
    const success = storageManager.restoreBackup(backupData)
    if (success) {
      initializeFromStorage()
    }
    return success
  },

  // Get audit logs
  getAuditLogs: (limit?: number) => {
    const logs = storageManager.getAuditLogs()
    return limit ? logs.slice(-limit) : logs
  },

  // Get credential statistics
  getCredentialStats: () => {
    return {
      total: credentialStore.length,
      active: credentialStore.filter((c) => c.status === 'active').length,
      revoked: credentialStore.filter((c) => c.status === 'revoked').length,
      expired: credentialStore.filter(
        (c) =>
          c.expiresAt &&
          new Date(c.expiresAt) < new Date()
      ).length,
      byType: credentialStore.reduce(
        (acc, c) => {
          acc[c.type] = (acc[c.type] || 0) + 1
          return acc
        },
        {} as Record<string, number>
      ),
    }
  },
}

// Initialize on module load
initializeFromStorage()
