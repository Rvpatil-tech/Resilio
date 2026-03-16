/**
 * DID Resolution API
 * Handles DID document resolution for all supported methods
 */

import { NextRequest, NextResponse } from 'next/server'
import { blockchainManager } from '@/lib/blockchain'

export async function GET(request: NextRequest) {
  try {
    const did = request.nextUrl.searchParams.get('did')

    if (!did) {
      return NextResponse.json(
        { error: 'DID parameter required' },
        { status: 400 }
      )
    }

    // Resolve DID using blockchain manager
    const didDocument = await blockchainManager.resolveDID(did)

    return NextResponse.json({
      did,
      didDocument,
      resolvedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error('[v0] DID resolution error:', error)
    return NextResponse.json(
      { error: 'Failed to resolve DID' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { did, publicKey } = await request.json()

    if (!did || !publicKey) {
      return NextResponse.json(
        { error: 'DID and publicKey required' },
        { status: 400 }
      )
    }

    // Create new DID document
    const didDocument = await blockchainManager.createDID(did, publicKey)

    return NextResponse.json({
      success: true,
      did,
      didDocument,
      createdAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error('[v0] DID creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create DID' },
      { status: 500 }
    )
  }
}
