# Resilio - Demo Access Guide

Welcome to Resilio, a complete decentralized identity platform. This guide provides all the information you need to explore the system using our pre-configured demo accounts.

## Quick Start

1. Visit the landing page at `/`
2. Scroll to the "Demo Access" section to see all credentials
3. Click on any module to explore the features

---

## Demo Accounts

### 1. Mobile Wallet (Web PWA)

**Access URL:** `/modules/wallet`

**Credentials:**
- **Email:** `demo@resilio.example`
- **PIN:** `1234`
- **Password:** `ResilioDemoPass@2024`

**Pre-loaded Credentials:**
- UNHCR ID (ID: cred-001)
- Camp Registration (ID: cred-002)
- Vaccination Certificate (ID: cred-003)

**Features to Explore:**
- View and manage credentials
- Biometric authentication
- Selective attribute disclosure
- Offline capability
- Credential statistics
- Audit logging
- PWA installation banner

---

### 2. Authority Issuer Portal

**Access URL:** `/modules/issuer`

**Credentials:**
- **Username:** `issuer@unhcr.org`
- **Password:** `IssuerAccess@2024`
- **Organization ID:** `ORG-UNHCR-001`

**Mock Data:**
- **Total Issued:** 414 credentials across 4 credential types
- **Active Issuances:** 4 (UNHCR ID, Camp Registration, Vaccination, Education)
- **Last Issued:** 2024-11-25

**Issuances Breakdown:**
1. UNHCR ID - 127 credentials
2. Camp Registration - 89 credentials
3. Vaccination - 156 credentials
4. Education - 42 credentials

**Features to Explore:**
- View credential issuance statistics
- Create new credentials
- Batch import credentials
- Export credentials
- Revoke credentials
- Blockchain anchoring
- Batch management

---

### 3. Verifier Gateway

**Access URL:** `/modules/verifier`

**Credentials:**
- **Username:** `verifier@immigration.gov`
- **Password:** `VerifierAccess@2024`
- **Agency ID:** `AGENCY-BORDER-001`

**Mock Verification Data:**
- **Total Verifications:** 5 completed
- **Valid:** 4 credentials
- **Invalid/Revoked:** 1 credential

**Sample Verifications:**
1. Amira Hassan - UNHCR ID (Valid)
   - Verifier: Border Control - Turkey
   - Hash: `0x7a3f8c9e2b1d4a6f9c8e1a3b5d7f9e1c`

2. Mohammed Ahmed - Vaccination (Valid)
   - Verifier: Health Organization
   - Hash: `0x2c4e9f1a3d5b8e7c9a1f3e5b7d9c1a3e`

3. Fatima Al-Mansour - Camp Registration (Valid)
   - Verifier: Camp Administration
   - Hash: `0x9f1c3e5a7b2d4f8e1a9c3b5d7f9e1a3c`

4. Hassan Khalil - Education (Invalid - Revoked)
   - Verifier: University Admissions
   - Hash: `REVOKED`

5. Layla Ibrahim - UNHCR ID (Valid)
   - Verifier: Aid Distribution Center
   - Hash: `0x1a3b5d7e9f2c4a6b8d0e2f4a6b8c0e2f`

**Features to Explore:**
- Scan QR codes
- Upload credentials
- Manual verification
- Blockchain verification
- Revocation checking
- Verification results
- Audit trails

---

## Demo Users

### Refugees/Individuals

1. **Amira Hassan** (Primary Demo User)
   - ID: `user-001`
   - Email: `amira@example.com`
   - Credentials: 3 (UNHCR ID, Camp Registration, Vaccination)

2. **Mohammed Ahmed**
   - ID: `user-002`
   - Email: `mohammed@example.com`
   - Status: No credentials yet

3. **Fatima Al-Mansour**
   - ID: `user-003`
   - Email: `fatima@example.com`
   - Status: No credentials yet

### Organizations

1. **UNHCR** (Issuer)
   - ID: `org-001`
   - Email: `org@unhcr.org`
   - Role: Credential Issuer

2. **Zaatari Camp** (Issuer)
   - ID: `org-002`
   - Email: `camp@zaatari.org`
   - Role: Credential Issuer

---

## Mock Data Overview

### Credential Types

1. **UNHCR_ID**
   - Issuer: UNHCR
   - Subject: Name, Birth Date, Nationality, Gender
   - Status: Active
   - Expiry: 2 years

2. **CAMP_REGISTRATION**
   - Issuer: Camp Authority
   - Subject: Family ID, Camp Name, Registration Number
   - Status: Active
   - Expiry: 1 year

3. **VACCINATION**
   - Issuer: WHO
   - Subject: Vaccine Type, Doses, Last Dose Date
   - Status: Active
   - Expiry: 1 year

4. **EDUCATION**
   - Issuer: UNHCR Education Program
   - Subject: School/Program, Completion Date, Certificate Number
   - Status: Active/Revoked
   - Expiry: Varies

---

## Testing Scenarios

### Scenario 1: Holder Workflow
1. Access Mobile Wallet with PIN `1234`
2. View pre-loaded credentials
3. Share credential with selective disclosure
4. Check audit logs
5. View statistics

### Scenario 2: Issuer Workflow
1. Log into Authority Portal
2. View issuance statistics
3. Create a new credential
4. Import batch credentials
5. View active issuances

### Scenario 3: Verifier Workflow
1. Log into Verifier Gateway
2. Scan/upload a credential
3. Review verification results
4. Check blockchain hash
5. Verify revocation status

---

## Key Features Highlighted

### Security
- ✓ End-to-end encryption
- ✓ Biometric authentication
- ✓ PIN protection
- ✓ Zero-knowledge proofs

### Blockchain Integration
- ✓ Real blockchain anchoring (Polygon/Ethereum)
- ✓ Cryptographic verification
- ✓ Immutable audit trails
- ✓ Revocation management

### User Experience
- ✓ Offline-first capability
- ✓ PWA installation
- ✓ Selective disclosure
- ✓ Multi-language support

### Enterprise
- ✓ Batch operations
- ✓ Admin dashboards
- ✓ Comprehensive logging
- ✓ Scalable architecture

---

## Navigation

All modules include a **Resilio logo** in the top-left corner. Click it to return to the home page from any module.

**Available Routes:**
- `/` - Landing page with demo credentials
- `/dashboard` - Ecosystem overview and module selection
- `/modules/wallet` - Mobile Wallet
- `/modules/issuer` - Authority Portal
- `/modules/verifier` - Verifier Gateway

---

## Support

For questions or issues with the demo, refer to:
- `/ARCHITECTURE.md` - System design and data flow
- `/DEPLOYMENT.md` - Deployment and configuration guide
- `/README.md` - Complete project documentation

Enjoy exploring Resilio!
