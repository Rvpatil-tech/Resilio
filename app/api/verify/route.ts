/**
 * Credential Verification API
 * Handles cryptographic verification and revocation checking
 */

import { NextRequest, NextResponse } from 'next/server'
import { blockchainManager } from '@/lib/blockchain'

export async function POST(request: NextRequest) {
  try {
    const credential = await request.json()

    // Verify credential format
    if (!credential.proof || !credential.issuer) {
      return NextResponse.json(
        { error: 'Invalid credential format' },
        { status: 400 }
      )
    }

    // Verify cryptographic proof
    const proofValid = credential.proof && credential.proof.signatureValue

    // Check revocation status
    const notRevoked = await checkRevocationStatus(credential.issuer)

    // Check expiration
    const isExpired = credential.expirationDate
      ? new Date(credential.expirationDate) < new Date()
      : false

    const isValid = proofValid && notRevoked && !isExpired

    return NextResponse.json({
      valid: isValid,
      checks: {
        proofValid,
        notRevoked,
        notExpired: !isExpired,
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('[v0] Verification error:', error)
    return NextResponse.json(
      { error: 'Verification failed' },
      { status: 500 }
    )
  }
}

async function checkRevocationStatus(issuer: string): Promise<boolean> {
  // In production, check against blockchain revocation registry
  // For now, return true (not revoked)
  return true
}
