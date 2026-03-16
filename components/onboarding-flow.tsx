'use client'

import React from "react"

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertCircle, CheckCircle2, QrCode, Lock } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface OnboardingFlowProps {
  onComplete?: (userData: { pin: string; language: string }) => void
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1)
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [language, setLanguage] = useState('en')
  const [pinError, setPinError] = useState('')

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (/^\d{0,6}$/.test(value)) {
      setPin(value)
      setPinError('')
    }
  }

  const handleNext = () => {
    if (step === 2) {
      if (pin.length < 4) {
        setPinError('PIN must be at least 4 digits')
        return
      }
      if (pin !== confirmPin) {
        setPinError('PINs do not match')
        return
      }
      setStep(3)
    } else if (step === 1) {
      setStep(2)
    }
  }

  const handleComplete = () => {
    onComplete?.({ pin, language })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Resilio</h1>
          <p className="text-muted-foreground mt-2">
            Decentralized Identity Wallet
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-all ${
                s <= step ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Welcome</h2>
            <p className="text-muted-foreground mb-6">
              Resilio is a secure wallet for managing your identity credentials.
              Your credentials are encrypted and stored locally on your device.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    1
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Self-Sovereign</p>
                  <p className="text-sm text-muted-foreground">
                    You control your identity
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    2
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Offline First</p>
                  <p className="text-sm text-muted-foreground">
                    Works without internet
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    3
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Privacy First</p>
                  <p className="text-sm text-muted-foreground">
                    Selective disclosure of attributes
                  </p>
                </div>
              </div>
            </div>

            <Button onClick={handleNext} className="w-full">
              Get Started
            </Button>
          </Card>
        )}

        {/* Step 2: Setup PIN */}
        {step === 2 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-2">Setup Security</h2>
            <p className="text-muted-foreground mb-6">
              Create a 4-6 digit PIN to protect your wallet
            </p>

            <div className="space-y-4">
              <div>
                <Label htmlFor="pin">Create PIN</Label>
                <Input
                  id="pin"
                  type="password"
                  inputMode="numeric"
                  placeholder="••••"
                  value={pin}
                  onChange={handlePinChange}
                  className="text-center text-2xl tracking-widest"
                  maxLength={6}
                />
              </div>

              <div>
                <Label htmlFor="confirmPin">Confirm PIN</Label>
                <Input
                  id="confirmPin"
                  type="password"
                  inputMode="numeric"
                  placeholder="••••"
                  value={confirmPin}
                  onChange={(e) => {
                    if (/^\d{0,6}$/.test(e.target.value)) {
                      setConfirmPin(e.target.value)
                    }
                  }}
                  className="text-center text-2xl tracking-widest"
                  maxLength={6}
                />
              </div>

              {pinError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{pinError}</AlertDescription>
                </Alert>
              )}

              <Alert>
                <Lock className="h-4 w-4" />
                <AlertDescription>
                  This PIN will be used to unlock your wallet
                </AlertDescription>
              </Alert>
            </div>

            <Button onClick={handleNext} className="w-full mt-6">
              Continue
            </Button>
          </Card>
        )}

        {/* Step 3: Language & Complete */}
        {step === 3 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Preferences</h2>

            <div className="space-y-4 mb-8">
              <div>
                <Label htmlFor="language">Interface Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger id="language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="ar">العربية (Arabic)</SelectItem>
                    <SelectItem value="fr">Français (French)</SelectItem>
                    <SelectItem value="sw">Kiswahili (Swahili)</SelectItem>
                    <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Alert>
                <QrCode className="h-4 w-4" />
                <AlertDescription>
                  Next, you can import credentials by scanning QR codes or add them manually
                </AlertDescription>
              </Alert>
            </div>

            <Button onClick={handleComplete} className="w-full">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Complete Setup
            </Button>
          </Card>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Your data is encrypted and stored locally
        </p>
      </div>
    </div>
  )
}
