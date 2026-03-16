# Resilio Architecture Documentation

## Project Structure

```
resilio/
├── app/
│   ├── page.tsx                          # Main wallet page
│   ├── dashboard/page.tsx                # Module dashboard
│   ├── modules/[module]/page.tsx         # Dynamic module router
│   ├── api/
│   │   ├── sync/route.ts                 # Synchronization API
│   │   ├── verify/route.ts               # Verification API
│   │   └── did/resolve/route.ts          # DID Resolution API
│   ├── layout.tsx                        # Root layout
│   └── globals.css                       # Global styles
│
├── components/
│   ├── modular/
│   │   ├── module-wrapper.tsx            # Module initialization wrapper
│   │   └── module-selector.tsx           # Module selection UI
│   │
│   ├── modules/
│   │   ├── issuer-dashboard.tsx          # Issuer Portal UI
│   │   ├── verifier-gateway.tsx          # Verifier Gateway UI
│   │   └── mobile-wallet-pwa.tsx         # Mobile Wallet PWA UI
│   │
│   ├── ui/                               # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ... (other UI components)
│   │
│   ├── wallet-header.tsx                 # Wallet header
│   ├── credential-card.tsx               # Credential display
│   ├── credential-details.tsx            # Detailed view
│   ├── credential-stats.tsx              # Statistics
│   ├── audit-log-viewer.tsx              # Activity log
│   ├── qr-scanner.tsx                    # QR scanning
│   ├── settings-modal.tsx                # Wallet settings
│   ├── sync-indicator.tsx                # Sync status
│   ├── onboarding-flow.tsx               # Setup wizard
│   ├── presentation-flow.tsx             # Credential sharing
│   └── theme-provider.tsx                # Theme management
│
├── lib/
│   ├── modules.ts                        # Module registry & lifecycle
│   ├── blockchain.ts                     # Blockchain & DID integration
│   ├── platform.ts                       # Platform detection
│   ├── cross-platform-sync.ts            # Synchronization manager
│   ├── wallet.ts                         # Wallet utilities
│   ├── types.ts                          # TypeScript types
│   ├── storage.ts                        # Local storage manager
│   ├── security.ts                       # Security utilities
│   ├── utils.ts                          # Helper functions
│   └── sync-manager.ts                   # Sync state management
│
├── native/
│   ├── screens/
│   │   └── WalletScreen.tsx              # React Native wallet
│   ├── app.json                          # Expo config
│   ├── eas.json                          # EAS config
│   └── package.json                      # Native dependencies
│
├── public/
│   ├── manifest.json                     # PWA manifest
│   ├── sw.js                             # Service Worker
│   └── icon-*.png                        # App icons
│
├── DEPLOYMENT.md                         # Deployment guide
└── ARCHITECTURE.md                       # This file
```

## Module Architecture

### Module Registry

The modular architecture uses a registry pattern to manage three independent modules:

```typescript
// Module Types
enum ModuleType {
  WALLET = 'wallet',
  ISSUER = 'issuer',
  VERIFIER = 'verifier',
}

// Platform Support
enum PlatformType {
  WEB = 'web',
  NATIVE = 'native',
}

// Module Configuration
interface ModuleConfig {
  type: ModuleType
  platform: PlatformType
  enabled: boolean
  version: string
  features: string[]
}
```

### Module Lifecycle

1. **Initialization**: `initializeModules()` registers all modules
2. **Detection**: Platform detection determines capabilities
3. **Rendering**: Module wrapper validates module availability
4. **Execution**: Module-specific logic runs in isolated context
5. **Cleanup**: On unmount, hooks clean up resources

## Data Layer

### Credential Schema (W3C VC)

```typescript
interface VerifiableCredential {
  '@context': string[]
  type: string[]
  issuer: string
  issuanceDate: string
  expirationDate?: string
  credentialSubject: Record<string, any>
  proof: VerificationProof
}
```

### Storage Architecture

```
┌─────────────────────────────────────┐
│      Application Layer              │
├─────────────────────────────────────┤
│  Wallet Utils / Module Components   │
├─────────────────────────────────────┤
│      Sync Manager                   │
│ (cross-platform-sync.ts)            │
├─────────────────────────────────────┤
│      Storage Manager                │
│ - LocalStorage (Web)                │
│ - Secure Store (Native)             │
├─────────────────────────────────────┤
│  Blockchain / DID Layer             │
│ - Polygon/Ethereum                  │
│ - IPFS for documents                │
└─────────────────────────────────────┘
```

## Synchronization System

### Sync Flow

```
┌─────────────┐
│   Local     │
│  Operation  │
└──────┬──────┘
       │
       ↓
┌─────────────────────────────┐
│   Sync Queue               │
│  - Operation buffering     │
│  - Conflict detection      │
└──────┬──────────────────────┘
       │
       ├─ Online ──→ Immediate sync
       │
       └─ Offline → Queue until online
                      ↓
                  ┌──────────────┐
                  │   Remote     │
                  │   Server     │
                  └──────────────┘
```

### Conflict Resolution Strategies

- **Local**: Keep local version if newer
- **Remote**: Replace with remote version
- **Manual**: Present both to user for decision

## Security Architecture

### Multi-Layer Security

```
┌────────────────────────────────┐
│   Application Security         │
│ - Input validation             │
│ - Rate limiting                │
│ - CORS policies                │
└────────────────────────────────┘
           ↓
┌────────────────────────────────┐
│   Transport Security           │
│ - TLS 1.3+                     │
│ - Certificate pinning          │
│ - Secure headers               │
└────────────────────────────────┘
           ↓
┌────────────────────────────────┐
│   Credential Security          │
│ - End-to-end encryption        │
│ - Selective disclosure         │
│ - Biometric auth               │
│ - PIN protection               │
└────────────────────────────────┘
           ↓
┌────────────────────────────────┐
│   Blockchain Security          │
│ - Cryptographic proofs         │
│ - DID verification             │
│ - Revocation checking          │
│ - Contract audits              │
└────────────────────────────────┘
```

### Encryption Implementation

```typescript
// Key Derivation
const key = HKDF(masterSeed, salt, info)

// Encryption (libsodium)
const encrypted = crypto_secretbox(plaintext, nonce, key)

// Signing
const signature = crypto_sign_detached(message, secretKey)
```

## Blockchain Integration

### Credential Anchoring Flow

```
Credential Created
       ↓
Hash with SHA-256
       ↓
Submit to Blockchain
       ↓
Get Transaction Hash
       ↓
Store BlockchainAnchor
       ↓
Return to User
```

### DID Resolution

Supported DID Methods:
- `did:web` - DNS-based DID
- `did:ethr` - Ethereum-based DID
- `did:polygon` - Polygon-based DID

## API Endpoints

### Synchronization APIs

```
POST /api/sync                  # Push local operations
GET  /api/sync?since=timestamp  # Pull remote changes
```

### Verification APIs

```
POST /api/verify               # Verify credential
GET  /api/verify/revocation    # Check revocation status
```

### DID APIs

```
GET  /api/did/resolve?did=...  # Resolve DID document
POST /api/did/create           # Create new DID
```

## Performance Optimizations

### Web PWA

- Service Worker caching (offline support)
- Code splitting by module
- Image lazy loading
- CSS-in-JS with critical CSS extraction

### React Native

- React Native fast image
- Module lazy loading
- Memory profiling
- Native bridge optimization

### Database

- Connection pooling
- Query indexing
- Read replicas
- Caching with Redis

## Deployment Architecture

### Web PWA

```
┌──────────────────────────────┐
│  Vercel / AWS CloudFront    │
│  (CDN Layer)                │
└──────────────┬───────────────┘
               ↓
┌──────────────────────────────┐
│  Next.js Server              │
│  (API Routes)                │
└──────────────┬───────────────┘
               ↓
┌──────────────────────────────┐
│  PostgreSQL / MongoDB        │
│  (Data Persistence)          │
└──────────────────────────────┘
```

### React Native

```
┌──────────────────┐
│  App Stores      │
│  (iOS/Android)   │
└────────┬─────────┘
         ↓
┌──────────────────┐
│  Device Storage  │
│  + Biometric API │
└─────────────────────┘
```

## Testing Strategy

### Unit Tests

- Utility functions
- Type definitions
- Helper methods

### Integration Tests

- API endpoints
- Database operations
- Blockchain interactions

### E2E Tests

- Complete user flows
- Cross-module interactions
- Platform compatibility

## Monitoring & Observability

### Application Metrics

- Request latency
- Error rates
- User engagement
- Module usage

### Blockchain Metrics

- Transaction success rate
- Gas costs
- DID resolution latency
- Revocation status

### Security Monitoring

- Failed login attempts
- Unusual account activity
- Smart contract anomalies
- Data breach detection

## Future Enhancements

- [ ] Multi-signature credential issuance
- [ ] Zero-knowledge proofs
- [ ] DAO governance for Issuer
- [ ] Advanced analytics dashboard
- [ ] IPFS integration for documents
- [ ] Hardware wallet support
- [ ] Multi-language support (i18n)
- [ ] Advanced revocation policies

## References

- [W3C Verifiable Credentials](https://www.w3.org/TR/vc-data-model/)
- [W3C DID Specification](https://www.w3.org/TR/did-core/)
- [OpenID Connect](https://openid.net/connect/)
- [OAUTH 2.0](https://oauth.net/2/)
- [Polygon Documentation](https://polygon.technology/)
- [Next.js Architecture](https://nextjs.org/docs)
- [React Native Architecture](https://reactnative.dev/)
