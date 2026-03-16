/**
 * Sync API Endpoint
 * Handles cross-platform synchronization requests
 */

import { NextRequest, NextResponse } from 'next/server'

// In-memory store for demo purposes (replace with database in production)
const syncOperations: any[] = []
const credentials: any[] = []

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    if (data.type === 'sync-operations') {
      // Store sync operations
      syncOperations.push(...data.operations)

      return NextResponse.json(
        {
          success: true,
          message: 'Sync operations recorded',
          count: data.operations.length,
        },
        { status: 200 }
      )
    }

    if (data.type === 'sync-credentials') {
      // Store credentials
      credentials.push(...data.credentials)

      return NextResponse.json(
        {
          success: true,
          message: 'Credentials synced',
          count: data.credentials.length,
        },
        { status: 200 }
      )
    }

    return NextResponse.json(
      { error: 'Invalid sync request' },
      { status: 400 }
    )
  } catch (error) {
    console.error('[v0] Sync API error:', error)
    return NextResponse.json(
      { error: 'Sync failed' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const since = request.nextUrl.searchParams.get('since')
    const timestamp = since ? parseInt(since) : 0

    // Return recent operations
    const changes = syncOperations.filter((op) => op.timestamp > timestamp)

    return NextResponse.json({
      operations: changes,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('[v0] Sync GET error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch changes' },
      { status: 500 }
    )
  }
}
