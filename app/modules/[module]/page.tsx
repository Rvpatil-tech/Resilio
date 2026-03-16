'use client'

import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { ModuleType, ModuleRegistry, initializeModules } from '@/lib/modules'
import { PlatformType, platformDetector } from '@/lib/platform'
import { ModuleWrapper } from '@/components/modular/module-wrapper'
import { IssuerDashboard } from '@/components/modules/issuer-dashboard'
import { VerifierGateway } from '@/components/modules/verifier-gateway'
import { MobileWalletPWA } from '@/components/modules/mobile-wallet-pwa'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertTriangle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

/**
 * Module Router
 * Routes to different modules based on URL parameter
 */
export default function ModulePage() {
  const params = useParams()
  const moduleParam = params?.module as string
  const [isInitialized, setIsInitialized] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const platformType =
    platformDetector.getViewportType() === 'mobile'
      ? PlatformType.WEB
      : PlatformType.WEB

  useEffect(() => {
    try {
      initializeModules()
      setIsInitialized(true)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to initialize modules'
      )
    }
  }, [])

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8">
          <p className="text-muted-foreground">Initializing modules...</p>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <Link href="/">
            <Button variant="outline" className="mt-4 w-full bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  // Render appropriate module
  const renderModule = () => {
    switch (moduleParam?.toLowerCase()) {
      case 'wallet':
        return (
          <ModuleWrapper
            moduleType={ModuleType.WALLET}
            platformType={platformType}
          >
            <MobileWalletPWA />
          </ModuleWrapper>
        )

      case 'issuer':
        return (
          <ModuleWrapper
            moduleType={ModuleType.ISSUER}
            platformType={platformType}
          >
            <IssuerDashboard />
          </ModuleWrapper>
        )

      case 'verifier':
        return (
          <ModuleWrapper
            moduleType={ModuleType.VERIFIER}
            platformType={platformType}
          >
            <VerifierGateway />
          </ModuleWrapper>
        )

      default:
        return (
          <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="w-full max-w-md p-6">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Unknown module: {moduleParam}
                </AlertDescription>
              </Alert>
              <Link href="/">
                <Button variant="outline" className="mt-4 w-full bg-transparent">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </Card>
          </div>
        )
    }
  }

  return <>{renderModule()}</>
}
