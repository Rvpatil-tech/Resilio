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
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  QrCode,
  Upload,
  Search,
} from 'lucide-react'
import { ResilioLogo } from '@/components/resilio-logo'
import { DEMO_VERIFICATIONS } from '@/lib/mock-data'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface VerificationResult {
  id: string
  credentialId: string
  subjectName: string
  credentialType: string
  status: 'valid' | 'invalid' | 'revoked' | 'expired'
  verifiedAt: string
  issuer: string
  blockchainHash: string
  cryptoProofValid: boolean
  revocationStatus: boolean
  expirationValid: boolean
}

interface VerifierStats {
  totalVerifications: number
  valid: number
  invalid: number
  revoked: number
}

/**
 * Verifier Gateway
 * Allows entities to cryptographically verify credentials and check revocation status
 */
export const VerifierGateway: React.FC = () => {
  const [mounted, setMounted] = useState(false)
  const [results, setResults] = useState<VerificationResult[]>(DEMO_VERIFICATIONS)
  const [stats, setStats] = useState<VerifierStats>({
    totalVerifications: DEMO_VERIFICATIONS.length,
    valid: DEMO_VERIFICATIONS.filter(v => v.status === 'valid').length,
    invalid: DEMO_VERIFICATIONS.filter(v => v.status === 'invalid').length,
    revoked: 0,
  })
  const [showVerifyDialog, setShowVerifyDialog] = useState(false)
  const [verifyInput, setVerifyInput] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleVerifyCredential = async () => {
    if (!verifyInput.trim()) return

    setIsVerifying(true)

    // Simulate verification process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const result: VerificationResult = {
      id: `verify_${Date.now()}`,
      credentialId: 'cred_001',
      subjectName: 'Amira Hassan',
      credentialType: 'UNHCR_ID',
      status: Math.random() > 0.3 ? 'valid' : 'invalid',
      verifiedAt: new Date().toISOString(),
      issuer: 'did:web:unhcr.org',
      blockchainHash: `0x${Math.random().toString(16).substr(2, 16)}`,
      cryptoProofValid: true,
      revocationStatus: true,
      expirationValid: true,
    }

    const updated = [result, ...results]
    setResults(updated)
    calculateStats(updated)
    setVerifyInput('')
    setShowVerifyDialog(false)
    setIsVerifying(false)
  }

  const calculateStats = (verifications: VerificationResult[]) => {
    setStats({
      totalVerifications: verifications.length,
      valid: verifications.filter((v) => v.status === 'valid').length,
      invalid: verifications.filter((v) => v.status === 'invalid').length,
      revoked: verifications.filter((v) => v.status === 'revoked').length,
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'invalid':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'revoked':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      case 'expired':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />
      default:
        return <Clock className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      valid: 'bg-green-100 text-green-800',
      invalid: 'bg-red-100 text-red-800',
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
          <h1 className="text-3xl font-bold mb-2">Verifier Gateway</h1>
          <p className="text-foreground/60">
            Cryptographically verify credentials and check revocation status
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
                <p className="text-sm text-foreground/60 mb-2">
                  Total Verifications
                </p>
                <p className="text-2xl font-bold">{stats.totalVerifications}</p>
              </div>
              <Search className="w-8 h-8 text-primary/30" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Valid</p>
                <p className="text-2xl font-bold text-green-600">{stats.valid}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500/30" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Invalid</p>
                <p className="text-2xl font-bold text-red-600">{stats.invalid}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500/30" />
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
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          <Button onClick={() => setShowVerifyDialog(true)} className="h-12">
            <QrCode className="w-5 h-5 mr-2" />
            Scan QR Code
          </Button>
          <Button variant="outline" className="h-12 bg-transparent">
            <Upload className="w-5 h-5 mr-2" />
            Upload Credential
          </Button>
          <Button variant="outline" className="h-12 bg-transparent">
            <Search className="w-5 h-5 mr-2" />
            Manual Verification
          </Button>
        </div>

        {/* Verification Results */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList>
            <TabsTrigger value="all">All Results</TabsTrigger>
            <TabsTrigger value="valid">Valid</TabsTrigger>
            <TabsTrigger value="invalid">Invalid</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {results.length === 0 ? (
              <Card className="p-12 text-center">
                <Search className="w-12 h-12 mx-auto mb-4 text-foreground/30" />
                <p className="text-foreground/60">
                  No verifications performed yet
                </p>
              </Card>
            ) : (
              <div className="space-y-3">
                {results.map((result) => (
                  <Card key={result.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="mt-1">{getStatusIcon(result.status)}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold">
                            {result.subjectName}
                          </h3>
                          <p className="text-sm text-foreground/60">
                            {result.credentialType} • Issuer:{' '}
                            {result.issuer}
                          </p>
                          <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                            <div>
                              <span className="text-foreground/60">
                                Blockchain Hash:{' '}
                              </span>
                              <code className="text-xs font-mono">
                                {result.blockchainHash.slice(0, 16)}...
                              </code>
                            </div>
                            <div>
                              <span className="text-foreground/60">
                                Crypto Proof:{' '}
                              </span>
                              <Badge
                                className={
                                  result.cryptoProofValid
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }
                              >
                                {result.cryptoProofValid ? 'Valid' : 'Invalid'}
                              </Badge>
                            </div>
                            <div>
                              <span className="text-foreground/60">
                                Not Revoked:{' '}
                              </span>
                              <Badge
                                className={
                                  result.revocationStatus
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }
                              >
                                {result.revocationStatus ? 'Yes' : 'No'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={getStatusBadge(result.status)}>
                          {result.status}
                        </Badge>
                        <p className="text-xs text-foreground/60">
                          {new Date(result.verifiedAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="valid">
            {results
              .filter((r) => r.status === 'valid')
              .map((result) => (
                <Card key={result.id} className="p-4 mb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{result.subjectName}</h3>
                      <p className="text-sm text-foreground/60">
                        {result.credentialType}
                      </p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      Valid
                    </Badge>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="invalid">
            {results
              .filter((r) => r.status === 'invalid')
              .map((result) => (
                <Card key={result.id} className="p-4 mb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{result.subjectName}</h3>
                      <p className="text-sm text-foreground/60">
                        {result.credentialType}
                      </p>
                    </div>
                    <Badge className="bg-red-100 text-red-800">
                      Invalid
                    </Badge>
                  </div>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Verification Dialog */}
      <Dialog open={showVerifyDialog} onOpenChange={setShowVerifyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify Credential</DialogTitle>
            <DialogDescription>
              Scan a QR code or paste credential data to verify
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="verify-input">Credential Data</Label>
              <textarea
                id="verify-input"
                placeholder="Paste credential data or JSON..."
                value={verifyInput}
                onChange={(e) => setVerifyInput(e.target.value)}
                className="w-full mt-2 px-3 py-2 border border-border rounded-md bg-background font-mono text-xs h-32"
              />
            </div>

            <Alert>
              <AlertDescription className="text-xs">
                This will verify the credential against the blockchain and check
                all cryptographic proofs.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowVerifyDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleVerifyCredential}
                disabled={!verifyInput.trim() || isVerifying}
                className="flex-1"
              >
                {isVerifying ? 'Verifying...' : 'Verify'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default VerifierGateway
