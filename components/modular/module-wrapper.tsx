'use client'

import React, { ReactNode, useEffect, useState } from 'react'
import { ModuleType, PlatformType, ModuleRegistry, initializeModules } from '@/lib/modules'
import { Spinner } from '@/components/ui/spinner'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertTriangle } from 'lucide-react'

interface ModuleWrapperProps {
  moduleType: ModuleType
  platformType: PlatformType
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Wrapper component for modular architecture
 * Handles module initialization, platform detection, and feature availability
 */
export const ModuleWrapper: React.FC<ModuleWrapperProps> = ({
  moduleType,
  platformType,
  children,
  fallback = null,
}) => {
  const [isInitialized, setIsInitialized] = useState(false)
  const [moduleError, setModuleError] = useState<string | null>(null)

  useEffect(() => {
    const initModule = async () => {
      try {
        // Initialize module registry if not already done
        initializeModules()

        const moduleConfig = ModuleRegistry.getModule(moduleType)
        if (!moduleConfig) {
          throw new Error(`Module ${moduleType} not found in registry`)
        }

        if (!moduleConfig.enabled) {
          throw new Error(`Module ${moduleType} is disabled`)
        }

        // Verify platform compatibility
        const components = ModuleRegistry.getComponentsByModule(moduleType)
        const platformComponents = components.filter((c) =>
          c.platform.includes(platformType)
        )

        if (platformComponents.length === 0 && components.length > 0) {
          console.warn(
            `[v0] No components for platform ${platformType} in module ${moduleType}`
          )
        }

        setIsInitialized(true)
      } catch (error) {
        setModuleError(
          error instanceof Error ? error.message : 'Module initialization failed'
        )
      }
    }

    initModule()
  }, [moduleType, platformType])

  if (moduleError) {
    return (
      <Alert variant="destructive" className="m-4">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>{moduleError}</AlertDescription>
      </Alert>
    )
  }

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    )
  }

  return <>{children}</>
}

export default ModuleWrapper
