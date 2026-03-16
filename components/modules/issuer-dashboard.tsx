'use client'

import Link from "next/link"
import { ArrowLeft } from 'lucide-react'

import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Plus,
  Upload,
  BarChart3,
  Users,
  CheckCircle,
  AlertCircle,
  Download,
} from 'lucide-react'
import { ResilioLogo } from '@/components/resilio-logo'
import { DEMO_ISSUANCES } from '@/lib/mock-data'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface IssuedCredential {
  id: string
  subjectId: string
  subjectName: string
  credentialType: string
  issuedAt: string
  expiresAt: string
  status: 'active' | 'revoked' | 'expired'
  blockchainTx: string
}

interface IssuerStats {
  totalIssued: number
  active: number
  revoked: number
  expired: number
}

/**
 * Authority Issuer Portal Dashboard
 * Allows organizations to create, issue, and manage verifiable credentials
 */
export const IssuerDashboard: React.FC = () => {
  const [mounted, setMounted] = useState(false)
  const [credentials, setCredentials] = useState<IssuedCredential[]>([])
  const [stats, setStats] = useState<IssuerStats>({
    totalIssued: 0,
    active: 0,
    revoked: 0,
    expired: 0,
  })
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showBatchDialog, setShowBatchDialog] = useState(false)
  const [newCredential, setNewCredential] = useState({
    subjectId: '',
    subjectName: '',
    credentialType: 'UNHCR_ID',
    attributes: {} as Record<string, string>,
  })

  useEffect(() => {
    setMounted(true)
  }, [])
  
  useEffect(() => {
    // Load demo credentials
    const demoCredentials: IssuedCredential[] = [
      {
        id: 'cred_001',
        subjectId: 'subject_001',
        subjectName: 'Amira Hassan',
        credentialType: 'UNHCR_ID',
        issuedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        blockchainTx: '0xabcd1234',
      },
      {
        id: 'cred_002',
        subjectId: 'subject_002',
        subjectName: 'Hassan Ali',
        credentialType: 'CAMP_REGISTRATION',
        issuedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 335 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        blockchainTx: '0xefgh5678',
      },
      {
        id: 'cred_003',
        subjectId: 'subject_003',
        subjectName: 'Layla Ahmed',
        credentialType: 'NATIONALITY_CERT',
        issuedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'expired',
        blockchainTx: '0xijkl9012',
      },
    ]

    setCredentials(demoCredentials)
    calculateStats(demoCredentials)
  }, [])

  const calculateStats = (creds: IssuedCredential[]) => {
    setStats({
      totalIssued: creds.length,
      active: creds.filter((c) => c.status === 'active').length,
      revoked: creds.filter((c) => c.status === 'revoked').length,
      expired: creds.filter((c) => c.status === 'expired').length,
    })
  }

  const handleCreateCredential = () => {
    if (!newCredential.subjectId || !newCredential.subjectName) {
      return
    }

    const credential: IssuedCredential = {
      id: `cred_${Date.now()}`,
      subjectId: newCredential.subjectId,
      subjectName: newCredential.subjectName,
      credentialType: newCredential.credentialType,
      issuedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      blockchainTx: `0x${Math.random().toString(16).substr(2, 8)}`,
    }

    const updated = [...credentials, credential]
    setCredentials(updated)
    calculateStats(updated)
    setShowCreateDialog(false)
    setNewCredential({
      subjectId: '',
      subjectName: '',
      credentialType: 'UNHCR_ID',
      attributes: {},
    })
  }

  const handleRevokeCredential = (id: string) => {
    const updated = credentials.map((c) =>
      c.id === id ? { ...c, status: 'revoked' as const } : c
    )
    setCredentials(updated)
    calculateStats(updated)
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      active: 'bg-green-100 text-green-800',
      revoked: 'bg-red-100 text-red-800',
      expired: 'bg-yellow-100 text-yellow-800',
    }
    return variants[status] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="w-full bg-background">
      {/* Resilio Logo */}
      {mounted && <ResilioLogo />}

      {/* Header */}
      <div className="border-b border-border bg-card p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Authority Issuer Portal</h1>
          <p className="text-foreground/60">
            Create and manage verifiable credentials for your organization
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-6">
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Total Issued</p>
                <p className="text-2xl font-bold">{stats.totalIssued}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-primary/30" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Active</p>
                <p className="text-2xl font-bold text-green-600">{stats.active}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500/30" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Revoked</p>
                <p className="text-2xl font-bold text-red-600">{stats.revoked}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500/30" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Expired</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.expired}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-500/30" />
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          <Button onClick={() => setShowCreateDialog(true)} className="h-12">
            <Plus className="w-5 h-5 mr-2" />
            Create Credential
          </Button>
          <Button variant="outline" onClick={() => setShowBatchDialog(true)} className="h-12">
            <Upload className="w-5 h-5 mr-2" />
            Batch Import
          </Button>
          <Button variant="outline" className="h-12 bg-transparent">
            <Download className="w-5 h-5 mr-2" />
            Export Credentials
          </Button>
        </div>

        {/* Credentials Table */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="revoked">Revoked</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {credentials.length === 0 ? (
              <Card className="p-12 text-center">
                <Users className="w-12 h-12 mx-auto mb-4 text-foreground/30" />
                <p className="text-foreground/60">No credentials issued yet</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {credentials.map((cred) => (
                  <Card key={cred.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold">{cred.subjectName}</h3>
                        <p className="text-sm text-foreground/60">
                          {cred.credentialType} • ID: {cred.subjectId}
                        </p>
                        <p className="text-xs text-foreground/40 mt-1">
                          Blockchain TX: {cred.blockchainTx}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs text-foreground/60">
                            Issued:{' '}
                            {new Date(cred.issuedAt).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-foreground/60">
                            Expires:{' '}
                            {new Date(cred.expiresAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusBadge(cred.status)}>
                            {cred.status}
                          </Badge>
                          {cred.status === 'active' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRevokeCredential(cred.id)}
                              className="text-destructive hover:text-destructive/80"
                            >
                              Revoke
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="active">
            {credentials
              .filter((c) => c.status === 'active')
              .map((cred) => (
                <Card key={cred.id} className="p-4 mb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{cred.subjectName}</h3>
                      <p className="text-sm text-foreground/60">
                        {cred.credentialType}
                      </p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="revoked">
            {credentials
              .filter((c) => c.status === 'revoked')
              .map((cred) => (
                <Card key={cred.id} className="p-4 mb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{cred.subjectName}</h3>
                      <p className="text-sm text-foreground/60">
                        {cred.credentialType}
                      </p>
                    </div>
                    <Badge className="bg-red-100 text-red-800">Revoked</Badge>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="expired">
            {credentials
              .filter((c) => c.status === 'expired')
              .map((cred) => (
                <Card key={cred.id} className="p-4 mb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{cred.subjectName}</h3>
                      <p className="text-sm text-foreground/60">
                        {cred.credentialType}
                      </p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">
                      Expired
                    </Badge>
                  </div>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Create Credential Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Credential</DialogTitle>
            <DialogDescription>
              Issue a new verifiable credential to a subject
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="subject-id">Subject ID</Label>
              <Input
                id="subject-id"
                placeholder="e.g., refugee_123456"
                value={newCredential.subjectId}
                onChange={(e) =>
                  setNewCredential({
                    ...newCredential,
                    subjectId: e.target.value,
                  })
                }
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="subject-name">Subject Name</Label>
              <Input
                id="subject-name"
                placeholder="e.g., John Doe"
                value={newCredential.subjectName}
                onChange={(e) =>
                  setNewCredential({
                    ...newCredential,
                    subjectName: e.target.value,
                  })
                }
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="credential-type">Credential Type</Label>
              <select
                id="credential-type"
                value={newCredential.credentialType}
                onChange={(e) =>
                  setNewCredential({
                    ...newCredential,
                    credentialType: e.target.value,
                  })
                }
                className="w-full mt-2 px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="UNHCR_ID">UNHCR ID</option>
                <option value="CAMP_REGISTRATION">Camp Registration</option>
                <option value="NATIONALITY_CERT">Nationality Certificate</option>
                <option value="DISPLACEMENT_STATUS">Displacement Status</option>
              </select>
            </div>

            <Alert>
              <AlertDescription className="text-xs">
                This credential will be anchored to the blockchain and cannot be
                modified.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowCreateDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateCredential}
                disabled={
                  !newCredential.subjectId || !newCredential.subjectName
                }
                className="flex-1"
              >
                Create & Issue
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Batch Import Dialog */}
      <Dialog open={showBatchDialog} onOpenChange={setShowBatchDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Batch Import Credentials</DialogTitle>
            <DialogDescription>
              Import multiple credentials from a CSV or JSON file
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-muted/30">
              <Upload className="w-8 h-8 mx-auto mb-2 text-foreground/30" />
              <p className="text-sm font-medium">
                Drag and drop your file here
              </p>
              <p className="text-xs text-foreground/60">
                CSV, JSON, or XLSX files are supported
              </p>
            </div>

            <Alert>
              <AlertDescription className="text-xs">
                Each credential in the batch will be individually anchored to
                the blockchain.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowBatchDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button className="flex-1">Import</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default IssuerDashboard
