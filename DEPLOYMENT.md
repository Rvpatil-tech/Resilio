# Resilio - Deployment & Production Guide

## Overview

Resilio is a production-grade decentralized identity ecosystem with three core modules:
- **Mobile Wallet** (Web PWA + React Native)
- **Authority Issuer Portal**
- **Verifier Gateway**

All modules feature blockchain integration, end-to-end encryption, and cross-platform synchronization.

## System Architecture

### Three-Module Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Resilio Ecosystem                 │
├─────────────────────────────────────────────────────┤
│  Mobile Wallet  │  Issuer Portal  │  Verifier Gateway│
│  (Web/Native)   │   (Web Only)     │   (Web Only)     │
└─────────────────────────────────────────────────────┘
           ↓              ↓              ↓
┌─────────────────────────────────────────────────────┐
│         Modular Architecture & Module Registry       │
├─────────────────────────────────────────────────────┤
│ - Component Registry
│ - Platform Detection
│ - Feature Availability
└─────────────────────────────────────────────────────┘
           ↓              ↓              ↓
┌─────────────────────────────────────────────────────┐
│    Cross-Platform Synchronization Layer              │
├─────────────────────────────────────────────────────┤
│ - Operation Queuing
│ - Conflict Resolution
│ - Encryption/Decryption
│ - Offline Support
└─────────────────────────────────────────────────────┘
           ↓              ↓              ↓
┌─────────────────────────────────────────────────────┐
│       Blockchain & DID Integration Layer             │
├─────────────────────────────────────────────────────┤
│ - W3C Verifiable Credentials
│ - Blockchain Anchoring (Polygon/Ethereum)
│ - DID Resolution
│ - Revocation Management
│ - Cryptographic Verification
└─────────────────────────────────────────────────────┘
```

## Prerequisites

- Node.js 18+ (for Web PWA)
- Expo CLI 50+ (for React Native)
- Docker (optional, for containerization)
- PostgreSQL 14+ (for production database)
- Web3 wallet (Metamask/similar) for blockchain interaction

## Environment Variables

### Required for All Modules

```bash
# Blockchain Configuration
NEXT_PUBLIC_POLYGON_RPC=https://polygon-rpc.com
NEXT_PUBLIC_ETHEREUM_RPC=https://eth.public.noindustry.org
NEXT_PUBLIC_SEPOLIA_RPC=https://sepolia.infura.io
NEXT_PUBLIC_CREDENTIAL_REGISTRY=0x...  # Contract address

# DID Configuration
NEXT_PUBLIC_DID_METHOD=web  # or ethr, polygon
NEXT_PUBLIC_DID_DOMAIN=resilio.example.com

# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.resilio.example.com
API_SECRET_KEY=your-secret-key
```

### Optional for Enhanced Features

```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/resilio

# Encryption
ENCRYPTION_KEY=your-32-char-encryption-key

# Notifications
PUSH_NOTIFICATIONS_KEY=your-vapid-key
```

## Deployment Steps

### 1. Web PWA Deployment (Vercel/AWS)

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Deploy to Vercel (recommended)
vercel deploy --prod

# Or deploy to AWS S3 + CloudFront
aws s3 sync .next/static s3://your-bucket/
```

**Vercel Configuration (vercel.json):**
```json
{
  "buildCommand": "npm run build",
  "framework": "nextjs",
  "rewrites": [
    {
      "source": "/sw.js",
      "destination": "/public/sw.js"
    }
  ]
}
```

### 2. React Native Deployment (iOS + Android)

```bash
# Setup Expo
cd native
npm install

# Build standalone app
eas build --platform ios
eas build --platform android

# Submit to App Stores
eas submit --platform ios
eas submit --platform android
```

**EAS Configuration (eas.json):**
```json
{
  "build": {
    "production": {
      "ios": {
        "buildType": "archive"
      },
      "android": {
        "buildType": "apk"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "serviceAccount": "path/to/service-account.json"
      },
      "android": {
        "serviceAccount": "path/to/google-play-key.json"
      }
    }
  }
}
```

### 3. Backend Services

```bash
# Start API server
npm run dev

# Deploy with PM2 (production)
pm2 start "npm start" --name "resilio-api"
pm2 startup
pm2 save

# Or use Docker
docker build -t resilio-api .
docker run -p 3000:3000 resilio-api
```

### 4. Database Setup

```bash
# Create PostgreSQL database
psql -c "CREATE DATABASE resilio;"

# Run migrations (when available)
npx prisma migrate deploy

# Seed demo data
npx prisma db seed
```

## Security Best Practices

### 1. Credentials & Secrets

- Never commit `.env.local` or secrets to version control
- Use environment-specific `.env.production` files
- Rotate secrets regularly
- Use AWS Secrets Manager or Vault for production

### 2. Encryption

- End-to-end encryption for sensitive data using libsodium
- TLS 1.3+ for all network communication
- HKDF for key derivation
- Secure random number generation

### 3. Authentication

- Biometric + PIN on mobile platforms
- WebAuthn for web platform
- Session management with refresh tokens
- Rate limiting on API endpoints

### 4. Blockchain Security

- Use hardware wallets for issuer private keys
- Implement multi-sig for critical operations
- Regular security audits of smart contracts
- Monitor revocation registry for unauthorized changes

## Performance Optimization

### Web PWA

```javascript
// Service Worker caching strategy
- Static assets: Cache first, network fallback
- API requests: Network first, cache fallback
- HTML pages: Network first with cache fallback
```

### React Native

- Implement code splitting for faster startup
- Use react-native-fast-image for image caching
- Lazy load modules on demand
- Profile with React DevTools

### Database

```sql
-- Create indexes for frequent queries
CREATE INDEX idx_credentials_issuer ON credentials(issuer);
CREATE INDEX idx_credentials_status ON credentials(status);
CREATE INDEX idx_credentials_user_id ON credentials(user_id);
```

## Monitoring & Logging

### Application Monitoring

```bash
# Setup Sentry for error tracking
npm install @sentry/nextjs

# Setup CloudWatch for AWS
npm install aws-sdk

# Monitor performance with web vitals
npm install web-vitals
```

### Blockchain Monitoring

- Monitor blockchain transaction status
- Alert on contract failures
- Track gas prices and optimize spending
- Monitor DID resolution failures

## Testing

### Unit Tests

```bash
npm run test
```

### Integration Tests

```bash
npm run test:integration
```

### E2E Tests (Playwright)

```bash
npm run test:e2e
```

### Security Tests

```bash
npm audit
npm audit fix
```

## Scaling Considerations

### Horizontal Scaling

- Deploy multiple API instances behind load balancer
- Use read replicas for database
- Implement CDN for static assets
- Use message queue (Redis/RabbitMQ) for async tasks

### Vertical Scaling

- Optimize database queries with indexes
- Implement caching layer (Redis)
- Use connection pooling for database

## Disaster Recovery

### Backup Strategy

- Daily database backups to S3
- Version control for code
- Store private keys in secure vault
- Regular recovery drills

### Rollback Plan

- Keep previous version deployments available
- Database migration reversibility
- Feature flags for gradual rollouts
- Monitor error rates after deployment

## Production Checklist

- [ ] Environment variables configured
- [ ] Database setup and migrated
- [ ] Blockchain contract deployed
- [ ] SSL/TLS certificates installed
- [ ] CDN configured for static assets
- [ ] Backup and recovery tested
- [ ] Monitoring and alerting setup
- [ ] Rate limiting configured
- [ ] CORS properly configured
- [ ] Security headers set
- [ ] Load testing completed
- [ ] Documentation updated
- [ ] Support procedures documented

## Support & Maintenance

### Regular Maintenance

- Monitor dependency updates
- Apply security patches immediately
- Review access logs regularly
- Audit database performance

### Troubleshooting

**Service Worker not registering:**
```javascript
navigator.serviceWorker.getRegistrations().then(regs => {
  regs.forEach(reg => reg.unregister());
});
```

**Sync conflicts:**
Use conflict resolution strategy in `cross-platform-sync.ts`

**Blockchain transaction failures:**
Check RPC endpoint connectivity and contract address

## Additional Resources

- [W3C Verifiable Credentials Spec](https://www.w3.org/TR/vc-data-model/)
- [DID Specification](https://www.w3.org/TR/did-core/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Expo Deployment](https://docs.expo.dev/build/setup/)
- [Polygon Network Docs](https://polygon.technology/developers/)

## License

Resilio is open source. See LICENSE file for details.
