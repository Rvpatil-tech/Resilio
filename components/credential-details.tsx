'use client'

import { VerifiableCredential, BlockchainAnchor } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { X, Copy, ExternalLink, Check } from 'lucide-react'
import { useState } from 'react'

interface CredentialDetailsProps {
  credential: VerifiableCredential | null
  blockchainAnchor?: BlockchainAnchor | null
  onClose?: () => void
  onPresent?: () => void
}

export function CredentialDetails({
  credential,
  blockchainAnchor,
  onClose,
  onPresent,
}: CredentialDetailsProps) {
  const [copied, setCopied] = useState('')

  if (!credential) return null

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopied(field)
    setTimeout(() => setCopied(''), 2000)
  }

  const isExpired =
    credential.expiresAt && new Date(credential.expiresAt) < new Date()

  return (
    <Dialog open={!!credential} onOpenChange={() => onClose?.()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Credential Details</DialogTitle>
          <DialogDescription>
            View and manage your credential
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status */}
          <div className="flex items-center gap-3">
            <Badge
              variant={credential.status === 'active' ? 'default' : 'secondary'}
            >
              {credential.status || 'active'}
            </Badge>
            {isExpired && (
              <Badge variant="destructive">Expired</Badge>
            )}
          </div>

          {/* Credential Type */}
          <div>
            <p className="text-sm text-muted-foreground mb-1">Type</p>
            <p className="text-base font-semibold">
              {credential.type.replace(/_/g, ' ')}
            </p>
          </div>

          {/* Subject Data */}
          <div>
            <p className="text-sm text-muted-foreground mb-3">Information</p>
            <div className="bg-muted rounded-lg p-4 space-y-3">
              {Object.entries(credential.credentialSubject).map(
                ([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between items-start gap-2"
                  >
                    <span className="text-sm capitalize text-muted-foreground">
                      {key.replace(/_/g, ' ')}
                    </span>
                    <span className="text-sm font-medium text-right max-w-xs break-words">
                      {String(value)}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Issuer */}
          <div>
            <p className="text-sm text-muted-foreground mb-1">Issued By</p>
            <p className="text-base font-semibold">{credential.issuer}</p>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Issued Date</p>
              <p className="text-sm font-medium">
                {new Date(credential.issuedAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Expires</p>
              <p className="text-sm font-medium">
                {credential.expiresAt
                  ? new Date(credential.expiresAt).toLocaleDateString()
                  : 'Never'}
              </p>
            </div>
          </div>

          {/* Blockchain Info */}
          {blockchainAnchor && (
            <Card className="bg-primary/5 border-primary/20 p-4">
              <p className="text-xs text-muted-foreground mb-3 font-semibold">
                Blockchain Anchor
              </p>
              <div className="space-y-2 text-xs">
                <div
                  className="flex items-center justify-between gap-2 cursor-pointer hover:bg-primary/10 p-2 rounded"
                  onClick={() =>
                    handleCopy(blockchainAnchor.blockchainHash, 'hash')
                  }
                >
                  <span className="text-muted-foreground">Hash:</span>
                  <span className="font-mono text-foreground">
                    {blockchainAnchor.blockchainHash.substring(0, 20)}...
                  </span>
                  {copied === 'hash' ? (
                    <Check className="w-4 h-4 text-primary" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">Network:</span>
                  <Badge variant="outline" className="text-xs">
                    {blockchainAnchor.network}
                  </Badge>
                </div>
              </div>
            </Card>
          )}

          {/* Proof */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">Proof</p>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground mb-1">Type</p>
              <p className="text-xs font-mono text-foreground break-all">
                {credential.proof.type}
              </p>
              <div
                className="mt-3 text-xs flex items-center justify-between cursor-pointer hover:bg-background p-2 rounded -mx-2"
                onClick={() =>
                  handleCopy(credential.proof.proofValue, 'proof')
                }
              >
                <span className="text-muted-foreground">Proof Value:</span>
                {copied === 'proof' ? (
                  <Check className="w-4 h-4 text-primary" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              className="flex-1"
              onClick={() => onPresent?.()}
            >
              Present Credential
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
