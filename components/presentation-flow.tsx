'use client'

import { useState } from 'react'
import { VerifiableCredential } from '@/lib/types'
import { walletUtils } from '@/lib/wallet'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface PresentationFlowProps {
  credential: VerifiableCredential | null
  onClose?: () => void
  onPresent?: (presentation: any) => void
}

export function PresentationFlow({
  credential,
  onClose,
  onPresent,
}: PresentationFlowProps) {
  const [step, setStep] = useState<'select' | 'preview' | 'verify'>('select')
  const [selectedAttributes, setSelectedAttributes] = useState<Set<string>>(
    new Set()
  )
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')
  const [verified, setVerified] = useState(false)

  if (!credential) return null

  const availableAttributes = Object.keys(credential.credentialSubject)

  const toggleAttribute = (attribute: string) => {
    const newSelected = new Set(selectedAttributes)
    if (newSelected.has(attribute)) {
      newSelected.delete(attribute)
    } else {
      newSelected.add(attribute)
    }
    setSelectedAttributes(newSelected)
  }

  const handleSelectAll = () => {
    if (selectedAttributes.size === availableAttributes.length) {
      setSelectedAttributes(new Set())
    } else {
      setSelectedAttributes(new Set(availableAttributes))
    }
  }

  const handleVerify = () => {
    setPinError('')
    if (!pin) {
      setPinError('PIN is required')
      return
    }
    if (pin.length < 4) {
      setPinError('Invalid PIN')
      return
    }
    setVerified(true)
    setTimeout(() => setStep('preview'), 500)
  }

  const handlePresent = () => {
    const presentation = walletUtils.createPresentation(
      credential.id,
      Array.from(selectedAttributes)
    )
    onPresent?.(presentation)
    onClose?.()
  }

  return (
    <Dialog open={!!credential} onOpenChange={() => onClose?.()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Share Credential</DialogTitle>
          <DialogDescription>
            Choose which information to share
          </DialogDescription>
        </DialogHeader>

        {/* Step 1: Select Attributes */}
        {step === 'select' && (
          <div className="space-y-6">
            <Alert>
              <Eye className="h-4 w-4" />
              <AlertDescription>
                You have control over what information to share. Select only what
                the verifier needs.
              </AlertDescription>
            </Alert>

            <div>
              <div className="flex items-center justify-between mb-4">
                <Label className="text-base font-semibold">
                  Select Attributes
                </Label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSelectAll}
                  className="text-xs"
                >
                  {selectedAttributes.size === availableAttributes.length
                    ? 'Deselect All'
                    : 'Select All'}
                </Button>
              </div>

              <div className="space-y-3 bg-muted rounded-lg p-4">
                {availableAttributes.map((attribute) => (
                  <div
                    key={attribute}
                    className="flex items-center space-x-3 hover:bg-background p-2 rounded cursor-pointer transition-colors"
                    onClick={() => toggleAttribute(attribute)}
                  >
                    <Checkbox
                      id={attribute}
                      checked={selectedAttributes.has(attribute)}
                      onCheckedChange={() => toggleAttribute(attribute)}
                    />
                    <Label
                      htmlFor={attribute}
                      className="flex-1 cursor-pointer mb-0"
                    >
                      <span className="capitalize">
                        {attribute.replace(/_/g, ' ')}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">
                        {String(credential.credentialSubject[attribute]).substring(0, 50)}
                      </p>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setStep('verify')}
                disabled={selectedAttributes.size === 0}
                className="flex-1"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: PIN Verification */}
        {step === 'verify' && (
          <div className="space-y-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Enter your PIN to authorize this disclosure
              </AlertDescription>
            </Alert>

            <div>
              <Label htmlFor="pin">Enter PIN</Label>
              <Input
                id="pin"
                type="password"
                inputMode="numeric"
                placeholder="••••"
                value={pin}
                onChange={(e) => {
                  if (/^\d{0,6}$/.test(e.target.value)) {
                    setPin(e.target.value)
                  }
                }}
                className="text-center text-2xl tracking-widest mt-2"
                maxLength={6}
              />
              {pinError && (
                <p className="text-xs text-destructive mt-2">{pinError}</p>
              )}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep('select')} className="flex-1">
                Back
              </Button>
              <Button onClick={handleVerify} className="flex-1">
                Verify
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Preview & Confirm */}
        {step === 'preview' && (
          <div className="space-y-6">
            {verified && (
              <div className="flex items-center justify-center gap-2 text-primary mb-4">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold">PIN Verified</span>
              </div>
            )}

            <Card className="bg-muted p-4">
              <p className="text-sm font-semibold mb-4">
                Attributes to be shared:
              </p>
              <div className="space-y-2">
                {Array.from(selectedAttributes).map((attr) => (
                  <div
                    key={attr}
                    className="flex justify-between text-sm"
                  >
                    <span className="capitalize text-muted-foreground">
                      {attr.replace(/_/g, ' ')}
                    </span>
                    <span className="font-medium">
                      {String(credential.credentialSubject[attr]).substring(0, 30)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                This information will be shared with the verifier. Your other
                attributes remain private.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button
                onClick={handlePresent}
                className="flex-1"
              >
                Confirm & Share
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
