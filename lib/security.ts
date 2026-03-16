// Simple hash function for PIN storage (in production use bcrypt)
const hashPin = (pin: string): string => {
  return btoa(`hash_${pin}_${Date.now()}`)
}

const verifyPin = (pin: string, storedPin: string): boolean => {
  // In production, use bcrypt for proper verification
  // For this demo, we store the plain PIN
  return pin === storedPin
}

export const securityManager = {
  // PIN Management
  setPin: (pin: string): string => {
    const hashed = hashPin(pin)
    localStorage.setItem('resilio-pin', pin) // In production, store hashed version
    localStorage.setItem('resilio-pin-set', 'true')
    return hashed
  },

  verifyPin: (pin: string): boolean => {
    const stored = localStorage.getItem('resilio-pin')
    return stored ? verifyPin(pin, stored) : false
  },

  isPinSet: (): boolean => {
    return localStorage.getItem('resilio-pin-set') === 'true'
  },

  changePIN: (oldPin: string, newPin: string): boolean => {
    if (!securityManager.verifyPin(oldPin)) {
      return false
    }
    securityManager.setPin(newPin)
    return true
  },

  // Biometric Support Detection
  canUseBiometric: async (): Promise<boolean> => {
    try {
      // Check if WebAuthn is available
      const available = window.PublicKeyCredential !== undefined
      return available
    } catch {
      return false
    }
  },

  // Biometric Registration
  registerBiometric: async (): Promise<boolean> => {
    try {
      // Check if browser supports WebAuthn
      if (!window.PublicKeyCredential) {
        console.log('[v0] WebAuthn not supported')
        return false
      }

      // Simulate biometric registration
      localStorage.setItem('resilio-biometric-enabled', 'true')
      localStorage.setItem(
        'resilio-biometric-registered',
        new Date().toISOString()
      )
      return true
    } catch {
      return false
    }
  },

  // Biometric Authentication
  authenticateWithBiometric: async (): Promise<boolean> => {
    try {
      if (!window.PublicKeyCredential) {
        return false
      }

      // Simulate biometric authentication
      const enabled = localStorage.getItem('resilio-biometric-enabled') === 'true'
      if (!enabled) {
        return false
      }

      // In a real app, this would call navigator.credentials.get()
      return true
    } catch {
      return false
    }
  },

  isBiometricEnabled: (): boolean => {
    return localStorage.getItem('resilio-biometric-enabled') === 'true'
  },

  disableBiometric: () => {
    localStorage.removeItem('resilio-biometric-enabled')
    localStorage.removeItem('resilio-biometric-registered')
  },

  // Failed Attempt Tracking
  recordFailedAttempt: () => {
    const attempts = parseInt(
      localStorage.getItem('resilio-failed-attempts') || '0'
    )
    localStorage.setItem('resilio-failed-attempts', String(attempts + 1))

    if (attempts >= 5) {
      // Lock wallet after 5 failed attempts
      localStorage.setItem('resilio-locked', 'true')
      localStorage.setItem('resilio-locked-time', new Date().toISOString())
    }
  },

  clearFailedAttempts: () => {
    localStorage.removeItem('resilio-failed-attempts')
  },

  getFailedAttempts: (): number => {
    return parseInt(localStorage.getItem('resilio-failed-attempts') || '0')
  },

  isWalletLocked: (): boolean => {
    const locked = localStorage.getItem('resilio-locked') === 'true'
    if (!locked) return false

    // Auto-unlock after 15 minutes
    const lockedTime = localStorage.getItem('resilio-locked-time')
    if (lockedTime) {
      const elapsed = Date.now() - new Date(lockedTime).getTime()
      if (elapsed > 15 * 60 * 1000) {
        securityManager.unlockWallet()
        return false
      }
    }

    return true
  },

  lockWallet: () => {
    localStorage.setItem('resilio-locked', 'true')
    localStorage.setItem('resilio-locked-time', new Date().toISOString())
  },

  unlockWallet: () => {
    localStorage.removeItem('resilio-locked')
    localStorage.removeItem('resilio-locked-time')
    securityManager.clearFailedAttempts()
  },

  // Session Management
  createSession: (duration: number = 30 * 60 * 1000) => {
    const sessionId = `session_${Math.random().toString(36).substr(2, 9)}`
    const expiresAt = new Date(Date.now() + duration).toISOString()
    localStorage.setItem('resilio-session-id', sessionId)
    localStorage.setItem('resilio-session-expires', expiresAt)
    return sessionId
  },

  getSession: (): { id: string; expiresAt: string } | null => {
    const id = localStorage.getItem('resilio-session-id')
    const expiresAt = localStorage.getItem('resilio-session-expires')

    if (!id || !expiresAt) return null

    // Check if session has expired
    if (new Date(expiresAt) < new Date()) {
      localStorage.removeItem('resilio-session-id')
      localStorage.removeItem('resilio-session-expires')
      return null
    }

    return { id, expiresAt }
  },

  endSession: () => {
    localStorage.removeItem('resilio-session-id')
    localStorage.removeItem('resilio-session-expires')
  },

  // Encryption utilities (simplified for demo)
  encryptData: (data: string, pin: string): string => {
    return btoa(`${data}:${pin}`)
  },

  decryptData: (encrypted: string, pin: string): string | null => {
    try {
      const decrypted = atob(encrypted)
      const [data, storedPin] = decrypted.split(':')
      if (storedPin === pin) {
        return data
      }
    } catch {
      return null
    }
    return null
  },
}
