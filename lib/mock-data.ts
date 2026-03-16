// Mock credentials for demo purposes
export const DEMO_CREDENTIALS = [
  {
    id: 'cred-001',
    type: 'UNHCR_ID',
    issuer: 'UNHCR',
    subject: {
      name: 'Amira Hassan',
      birthDate: '1990-05-15',
      nationality: 'Syrian',
      gender: 'Female',
    },
    issuedAt: '2024-01-15T10:30:00Z',
    expiresAt: '2026-01-15T10:30:00Z',
    status: 'active' as const,
    qrCode: 'UNHCR|UHN-2024-001234|Amira Hassan',
  },
  {
    id: 'cred-002',
    type: 'CAMP_REGISTRATION',
    issuer: 'Zaatari Camp',
    subject: {
      name: 'Amira Hassan',
      familyId: 'FAM-001',
      campName: 'Zaatari Camp',
      registrationNumber: 'ZAT-2024-5678',
    },
    issuedAt: '2024-02-01T08:00:00Z',
    expiresAt: '2025-02-01T08:00:00Z',
    status: 'active' as const,
    qrCode: 'ZAATARI|ZAT-2024-5678|FAM-001',
  },
  {
    id: 'cred-003',
    type: 'VACCINATION',
    issuer: 'WHO',
    subject: {
      name: 'Amira Hassan',
      vaccineType: 'COVID-19 Pfizer',
      doses: '3',
      lastDose: '2024-03-10',
    },
    issuedAt: '2024-03-10T14:00:00Z',
    expiresAt: '2025-03-10T14:00:00Z',
    status: 'active' as const,
    qrCode: 'WHO|VAX-2024-9876|Amira Hassan',
  },
]

export const DEMO_ISSUANCES = [
  {
    id: 'issue-001',
    credentialType: 'UNHCR_ID',
    issuer: 'UNHCR',
    totalIssued: 127,
    lastIssued: '2024-11-25T14:30:00Z',
    status: 'active' as const,
    batchId: 'BATCH-001',
  },
  {
    id: 'issue-002',
    credentialType: 'CAMP_REGISTRATION',
    issuer: 'Zaatari Camp',
    totalIssued: 89,
    lastIssued: '2024-11-24T09:15:00Z',
    status: 'active' as const,
    batchId: 'BATCH-002',
  },
  {
    id: 'issue-003',
    credentialType: 'VACCINATION',
    issuer: 'WHO',
    totalIssued: 156,
    lastIssued: '2024-11-23T11:45:00Z',
    status: 'active' as const,
    batchId: 'BATCH-003',
  },
  {
    id: 'issue-004',
    credentialType: 'EDUCATION',
    issuer: 'UNHCR Education Program',
    totalIssued: 42,
    lastIssued: '2024-11-20T16:20:00Z',
    status: 'active' as const,
    batchId: 'BATCH-004',
  },
]

export const DEMO_VERIFICATIONS = [
  {
    id: 'verify-001',
    subjectName: 'Amira Hassan',
    credentialType: 'UNHCR_ID',
    status: 'valid' as const,
    timestamp: '2024-11-25T15:45:00Z',
    issuer: 'UNHCR',
    blockchainHash: '0x7a3f8c9e2b1d4a6f9c8e1a3b5d7f9e1c',
    verifier: 'Border Control - Turkey',
  },
  {
    id: 'verify-002',
    subjectName: 'Mohammed Ahmed',
    credentialType: 'VACCINATION',
    status: 'valid' as const,
    timestamp: '2024-11-25T14:30:00Z',
    issuer: 'WHO',
    blockchainHash: '0x2c4e9f1a3d5b8e7c9a1f3e5b7d9c1a3e',
    verifier: 'Health Organization',
  },
  {
    id: 'verify-003',
    subjectName: 'Fatima Al-Mansour',
    credentialType: 'CAMP_REGISTRATION',
    status: 'valid' as const,
    timestamp: '2024-11-25T13:20:00Z',
    issuer: 'Zaatari Camp',
    blockchainHash: '0x9f1c3e5a7b2d4f8e1a9c3b5d7f9e1a3c',
    verifier: 'Camp Administration',
  },
  {
    id: 'verify-004',
    subjectName: 'Hassan Khalil',
    credentialType: 'EDUCATION',
    status: 'invalid' as const,
    timestamp: '2024-11-24T10:15:00Z',
    issuer: 'UNHCR Education Program',
    blockchainHash: 'REVOKED',
    verifier: 'University Admissions',
  },
  {
    id: 'verify-005',
    subjectName: 'Layla Ibrahim',
    credentialType: 'UNHCR_ID',
    status: 'valid' as const,
    timestamp: '2024-11-24T09:00:00Z',
    issuer: 'UNHCR',
    blockchainHash: '0x1a3b5d7e9f2c4a6b8d0e2f4a6b8c0e2f',
    verifier: 'Aid Distribution Center',
  },
]

// Demo authentication details
export const DEMO_AUTH = {
  wallet: {
    email: 'demo@resilio.example',
    pin: '1234',
    password: 'ResilioDemoPass@2024',
  },
  issuer: {
    username: 'issuer@unhcr.org',
    password: 'IssuerAccess@2024',
    organizationId: 'ORG-UNHCR-001',
  },
  verifier: {
    username: 'verifier@immigration.gov',
    password: 'VerifierAccess@2024',
    agencyId: 'AGENCY-BORDER-001',
  },
}

// Demo users
export const DEMO_USERS = [
  {
    id: 'user-001',
    name: 'Amira Hassan',
    role: 'refugee',
    email: 'amira@example.com',
    credentials: ['cred-001', 'cred-002', 'cred-003'],
  },
  {
    id: 'user-002',
    name: 'Mohammed Ahmed',
    role: 'refugee',
    email: 'mohammed@example.com',
    credentials: [],
  },
  {
    id: 'user-003',
    name: 'Fatima Al-Mansour',
    role: 'refugee',
    email: 'fatima@example.com',
    credentials: [],
  },
  {
    id: 'org-001',
    name: 'UNHCR',
    role: 'issuer',
    email: 'org@unhcr.org',
    credentials: [],
  },
  {
    id: 'org-002',
    name: 'Zaatari Camp',
    role: 'issuer',
    email: 'camp@zaatari.org',
    credentials: [],
  },
]
