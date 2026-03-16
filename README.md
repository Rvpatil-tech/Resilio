# Resilio - Production-Grade Decentralized Identity Ecosystem

A comprehensive, modular platform for managing verifiable credentials with blockchain integration, cross-platform support, and advanced security features.

## Overview

Resilio is a complete decentralized identity solution built with:

- **Three Independent Modules**: Wallet, Issuer Portal, Verifier Gateway
- **Multiple Platforms**: Web PWA + React Native (iOS/Android)
- **Blockchain Integration**: Real blockchain anchoring on Polygon/Ethereum
- **Advanced Security**: End-to-end encryption, biometric auth, selective disclosure
- **Cross-Platform Sync**: Seamless synchronization across all platforms
- **Modular Architecture**: Component registry and feature-based availability

## Key Features

### Mobile Wallet (Web PWA + React Native)

- Secure credential storage with encryption
- QR code scanning and credential import
- Biometric + PIN authentication
- Selective attribute disclosure
- Offline-first with background sync
- Credential statistics and audit logs
- Settings and backup/restore

### Authority Issuer Portal

- Credential creation and issuance
- Batch credential management
- Blockchain anchoring for permanence
- Revocation management
- Issue analytics and reporting
- DID management

### Verifier Gateway

- Cryptographic credential verification
- Blockchain-based proof validation
- Revocation status checking
- Comprehensive audit trails
- Batch verification support
- DID resolution

## Technology Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **React 19** - UI library with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Shadcn/UI** - High-quality component library
- **Service Workers** - Progressive Web App

### Mobile

- **React Native** - Cross-platform mobile
- **Expo** - React Native framework
- **Secure Store** - Platform credential storage
- **Local Authentication** - Biometric API

### Backend

- **Next.js API Routes** - Serverless functions
- **Edge Functions** - Distributed computing
- **PostgreSQL** (optional) - Data persistence

### Blockchain

- **Web3.js** - Ethereum interaction
- **Ethers.js** - Smart contract interaction
- **Polygon Network** - Primary blockchain
- **DID Resolution** - W3C standard

### Security

- **TweetNaCl.js** - Cryptography
- **libsodium** - Encryption
- **Web Crypto API** - Browser crypto

## Quick Start

### Web PWA

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Run development server
npm run dev

# Build for production
npm run build
npm start

# Open http://localhost:3000
```

### React Native

```bash
# Install Expo CLI
npm install -g expo-cli

# Navigate to native directory
cd native

# Install dependencies
npm install

# Start development server
expo start

# Scan QR code with Expo Go app
```

### Access the Dashboard

```
http://localhost:3000/dashboard
```

Available modules:
- `/modules/wallet` - Mobile Wallet
- `/modules/issuer` - Issuer Portal
- `/modules/verifier` - Verifier Gateway

## Project Structure

```
resilio/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main wallet page
│   ├── dashboard/         # Module dashboard
│   ├── modules/           # Dynamic module routing
│   └── api/               # Backend API routes
│
├── components/            # React components
│   ├── modular/           # Module system
│   ├── modules/           # Module UIs
│   └── ui/                # Shadcn UI components
│
├── lib/                   # Core libraries
│   ├── modules.ts         # Module registry
│   ├── blockchain.ts      # Blockchain integration
│   ├── platform.ts        # Platform detection
│   ├── cross-platform-sync.ts  # Sync system
│   └── wallet.ts          # Wallet utilities
│
├── native/                # React Native app
│   └── screens/           # Native screens
│
└── public/                # Static assets
    ├── manifest.json      # PWA manifest
    └── sw.js             # Service Worker
```

## Configuration

### Environment Variables

Required:
```bash
NEXT_PUBLIC_POLYGON_RPC=https://polygon-rpc.com
NEXT_PUBLIC_ETHEREUM_RPC=https://eth.public.noindustry.org
NEXT_PUBLIC_CREDENTIAL_REGISTRY=0x...
```

Optional:
```bash
DATABASE_URL=postgresql://...
ENCRYPTION_KEY=your-32-char-key
API_BASE_URL=https://api.resilio.example.com
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete environment setup.

## Module System

### Module Registry

```typescript
import { ModuleType, ModuleRegistry, initializeModules } from '@/lib/modules'

// Initialize modules
initializeModules()

// Get module configuration
const walletModule = ModuleRegistry.getModule(ModuleType.WALLET)

// Register custom component
ModuleRegistry.registerComponent({
  id: 'my-component',
  name: 'My Component',
  module: ModuleType.WALLET,
  platform: [PlatformType.WEB],
})
```

### Platform Detection

```typescript
import { platformDetector } from '@/lib/platform'

// Detect platform
const platform = platformDetector.detect()  // web, native-ios, native-android
const isMobile = platformDetector.isMobile()
const capabilities = platformDetector.getCapabilities()
```

### Modular Components

```tsx
import { ModuleWrapper } from '@/components/modular/module-wrapper'
import { IssuerDashboard } from '@/components/modules/issuer-dashboard'

<ModuleWrapper moduleType={ModuleType.ISSUER} platformType={PlatformType.WEB}>
  <IssuerDashboard />
</ModuleWrapper>
```

## Cross-Platform Synchronization

### Recording Operations

```typescript
import { syncManager } from '@/lib/cross-platform-sync'

// Record a credential addition
syncManager.recordOperation(
  credentialId,
  'create',
  credentialData
)

// Automatic sync when online
// Or manual trigger
await syncManager.performSync()
```

### Sync State

```typescript
const state = syncManager.getSyncState()
console.log(state.isOnline)        // Network status
console.log(state.isSyncing)       // Sync in progress
console.log(state.lastSyncTime)    // Last sync timestamp
console.log(state.conflictCount)   // Detected conflicts
```

## Blockchain Integration

### Anchoring Credentials

```typescript
import { blockchainManager } from '@/lib/blockchain'

const anchor = await blockchainManager.anchorCredential(credential)
// Returns BlockchainAnchor with transactionHash, blockNumber, etc.
```

### Verifying Credentials

```typescript
const isValid = await blockchainManager.verifyCredential(
  credential,
  blockchainAnchor
)
// Checks crypto proof, revocation status, expiration
```

### DID Resolution

```typescript
const didDocument = await blockchainManager.resolveDID('did:web:example.com')
// Returns W3C DID Document
```

## API Endpoints

### Synchronization

```
POST /api/sync              # Sync operations
GET  /api/sync?since=1234   # Get changes since timestamp
```

### Verification

```
POST /api/verify            # Verify credential
GET  /api/verify/status     # Check verification status
```

### DID

```
GET  /api/did/resolve?did=...  # Resolve DID document
POST /api/did/create           # Create new DID
```

## Security Features

### Wallet Security

- PIN-based unlock (4-6 digits)
- Biometric authentication (iOS/Android)
- Session-based locking
- Audit trail of all operations
- Data export with encryption

### Credential Security

- End-to-end encryption
- Selective attribute disclosure
- Zero-knowledge proofs (future)
- Cryptographic signing
- Blockchain verification

### Network Security

- TLS 1.3+ for all connections
- Certificate pinning
- Secure headers (CSP, X-Frame-Options, etc.)
- Rate limiting on API endpoints
- CORS policy enforcement

## Testing

```bash
# Unit tests
npm run test

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# Security audit
npm audit
npm audit fix
```

## Performance

### Web PWA

- Service Worker caching
- Code splitting by module
- Image optimization
- Critical CSS extraction
- Zero JS on offline pages

### React Native

- Lazy module loading
- Memory-efficient image handling
- Native bridge optimization
- Performance monitoring

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions on:

- Vercel/AWS deployment
- React Native app store submission
- Database setup
- Blockchain configuration
- Production checklist

### Quick Deploy (Vercel)

```bash
vercel deploy --prod
```

### Docker

```bash
docker build -t resilio .
docker run -p 3000:3000 resilio
```

## Documentation

- [Architecture Guide](./ARCHITECTURE.md) - System design and structure
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment
- [API Documentation](./API.md) - Endpoint details (coming soon)
- [Security Guide](./SECURITY.md) - Security best practices (coming soon)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:
- Create an issue on GitHub
- Check existing documentation
- Review architecture guide

## Acknowledgments

Built with:
- [W3C Verifiable Credentials Spec](https://www.w3.org/TR/vc-data-model/)
- [DID Specification](https://www.w3.org/TR/did-core/)
- [Polygon Network](https://polygon.technology/)
- [Next.js](https://nextjs.org/)
- [React Native](https://reactnative.dev/)
- [Shadcn/UI](https://ui.shadcn.com/)

## Roadmap

- [ ] Advanced credential schemas
- [ ] DAO governance
- [ ] Hardware wallet support
- [ ] Multi-signature issuance
- [ ] Zero-knowledge proofs
- [ ] IPFS integration
- [ ] Advanced analytics
- [ ] Custom branding

---

**Resilio** - Enabling secure, decentralized identity for everyone.
