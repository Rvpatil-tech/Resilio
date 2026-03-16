// Credential Schema Types
export type CredentialType = 
  | 'UNHCR_ID' 
  | 'CAMP_REGISTRATION' 
  | 'NATIONALITY' 
  | 'DISPLACEMENT_STATUS' 
  | 'FAMILY_COMPOSITION'

export interface VerifiableCredential {
  id: string
  type: CredentialType
  issuer: string
  issuedAt: string
  expiresAt?: string
  credentialSubject: Record<string, any>
  proof: {
    type: string
    created: string
    proofValue: string
  }
  status?: 'active' | 'revoked' | 'expired'
}

export interface WalletState {
  credentials: VerifiableCredential[]
  selectedCredential: VerifiableCredential | null
  lastSyncTime: string | null
  isOffline: boolean
}

export interface CredentialPresentation {
  credentialId: string
  disclosedAttributes: string[]
  presentedAt: string
  verifierId: string
}

export interface User {
  id: string
  walletAddress: string
  pin?: string
  biometricEnabled: boolean
  language: 'en' | 'ar' | 'fr' | 'sw' | 'hi'
  createdAt: string
  lastAccessedAt: string
}

export interface BlockchainAnchor {
  credentialId: string
  blockchainHash: string
  transactionId: string
  timestamp: string
  network: 'polygon' | 'ethereum'
}
