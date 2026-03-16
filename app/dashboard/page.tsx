'use client'

import React, { useEffect, useState } from 'react'
import { ModuleType, ModuleRegistry, initializeModules } from '@/lib/modules'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Smartphone,
  Building2,
  CheckCircle,
  Package,
  Server,
  Zap,
  Database,
  Lock,
  ArrowLeft,
} from 'lucide-react'
import Link from 'next/link'
import { ResilioLogo } from '@/components/resilio-logo'

interface ModuleInfo {
  id: ModuleType
  name: string
  description: string
  icon: React.ReactNode
  features: string[]
  url: string
  status: 'active' | 'beta' | 'coming-soon'
}

/**
 * Module Dashboard
 * Central hub showing all available modules and their status
 */
export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)
  const [modules, setModules] = useState<ModuleInfo[]>([])

  useEffect(() => {
    setMounted(true)
    initializeModules()
    loadModules()
  }, [])

  const loadModules = () => {
    const moduleList: ModuleInfo[] = [
      {
        id: ModuleType.WALLET,
        name: 'Mobile Wallet',
        description:
          'Secure decentralized identity wallet for managing verifiable credentials',
        icon: <Smartphone className="w-8 h-8" />,
        features: [
          'Credential Storage',
          'QR Code Import',
          'Biometric Auth',
          'Offline Sync',
          'Selective Disclosure',
        ],
        url: '/modules/wallet',
        status: 'active',
      },
      {
        id: ModuleType.ISSUER,
        name: 'Authority Issuer Portal',
        description:
          'Create and issue verifiable credentials with blockchain anchoring',
        icon: <Building2 className="w-8 h-8" />,
        features: [
          'Credential Creation',
          'Batch Issuance',
          'Revocation Management',
          'Analytics Dashboard',
          'Blockchain Anchoring',
        ],
        url: '/modules/issuer',
        status: 'active',
      },
      {
        id: ModuleType.VERIFIER,
        name: 'Verifier Gateway',
        description:
          'Cryptographically verify credentials and check revocation status',
        icon: <CheckCircle className="w-8 h-8" />,
        features: [
          'Credential Verification',
          'Revocation Checking',
          'Proof Validation',
          'Audit Logging',
          'Batch Verification',
        ],
        url: '/modules/verifier',
        status: 'active',
      },
    ]

    setModules(moduleList)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'beta':
        return 'bg-blue-100 text-blue-800'
      case 'coming-soon':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Resilio Logo */}
      {mounted && <ResilioLogo />}

      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto p-6">
          <h1 className="text-3xl font-bold mb-2">Resilio Ecosystem</h1>
          <p className="text-foreground/60">
            Complete decentralized identity solution with modular architecture
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <Tabs defaultValue="modules" className="mb-8">
          <TabsList>
            <TabsTrigger value="modules">Modules</TabsTrigger>
            <TabsTrigger value="architecture">Architecture</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
          </TabsList>

          {/* Modules Tab */}
          <TabsContent value="modules" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module) => (
                <Card
                  key={module.id}
                  className="p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-primary">{module.icon}</div>
                    <Badge className={getStatusColor(module.status)}>
                      {module.status}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-bold mb-2">{module.name}</h3>
                  <p className="text-sm text-foreground/60 mb-4">
                    {module.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {module.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Zap className="w-3 h-3 text-primary" />
                        <span className="text-xs text-foreground/70">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link href={module.url}>
                    <Button className="w-full">
                      Access Module
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Architecture Tab */}
          <TabsContent value="architecture" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Server className="w-5 h-5" />
                System Architecture
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Database className="w-4 h-4" />
                      Data Layer
                    </h4>
                    <ul className="text-sm text-foreground/70 space-y-1">
                      <li>Blockchain Anchoring (Polygon/Ethereum)</li>
                      <li>DID Resolution</li>
                      <li>Revocation Registry</li>
                      <li>Encrypted Local Storage</li>
                    </ul>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Security Layer
                    </h4>
                    <ul className="text-sm text-foreground/70 space-y-1">
                      <li>Biometric Authentication</li>
                      <li>PIN Protection</li>
                      <li>End-to-End Encryption</li>
                      <li>Selective Disclosure</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-semibold mb-3">Module Integration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span>Wallet ↔ Issuer</span>
                      <Badge>QR Import/Export</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Wallet ↔ Verifier</span>
                      <Badge>Selective Share</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>All Modules</span>
                      <Badge>Blockchain Sync</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Features Tab */}
          <TabsContent value="features" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="font-bold mb-4">Wallet Features</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Offline-first credential management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>QR code scanning and import</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Biometric and PIN security</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Selective attribute disclosure</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h4 className="font-bold mb-4">Issuer Features</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Credential creation and issuance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Batch credential management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Blockchain anchoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Revocation and analytics</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h4 className="font-bold mb-4">Verifier Features</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Cryptographic verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Revocation status checking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Proof validation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Audit logging</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h4 className="font-bold mb-4">Cross-Platform Features</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Web PWA with offline support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Native iOS/Android apps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Cross-platform synchronization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Multilingual support</span>
                  </li>
                </ul>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
