'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Lock,
  Fingerprint,
  Download,
  Upload,
  Trash2,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react'
import { securityManager } from '@/lib/security'
import { walletUtils } from '@/lib/wallet'
import { storageManager } from '@/lib/storage'

interface SettingsModalProps {
  open: boolean
  onClose?: () => void
  onLogout?: () => void
}

export function SettingsModal({ open, onClose, onLogout }: SettingsModalProps) {
  const [currentPin, setCurrentPin] = useState('')
  const [newPin, setNewPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [pinError, setPinError] = useState('')
  const [pinSuccess, setPinSuccess] = useState('')

  const [biometricAvailable, setBiometricAvailable] = useState(false)
  const [biometricEnabled, setBiometricEnabled] = useState(
    securityManager.isBiometricEnabled()
  )

  const [backupData, setBackupData] = useState('')
  const [restoreError, setRestoreError] = useState('')

  useEffect(() => {
    const checkBiometric = async () => {
      const available = await securityManager.canUseBiometric()
      setBiometricAvailable(available)
    }
    checkBiometric()
  }, [])

  const handleChangePIN = () => {
    setPinError('')
    setPinSuccess('')

    if (!securityManager.verifyPin(currentPin)) {
      setPinError('Current PIN is incorrect')
      return
    }

    if (newPin.length < 4) {
      setPinError('New PIN must be at least 4 digits')
      return
    }

    if (newPin !== confirmPin) {
      setPinError('PINs do not match')
      return
    }

    securityManager.setPin(newPin)
    setPinSuccess('PIN changed successfully!')
    setCurrentPin('')
    setNewPin('')
    setConfirmPin('')

    setTimeout(() => setPinSuccess(''), 3000)
  }

  const handleToggleBiometric = async () => {
    if (!biometricEnabled) {
      const success = await securityManager.registerBiometric()
      if (success) {
        setBiometricEnabled(true)
      }
    } else {
      securityManager.disableBiometric()
      setBiometricEnabled(false)
    }
  }

  const handleBackup = () => {
    const backup = walletUtils.backupWallet()
    setBackupData(backup)
  }

  const handleDownloadBackup = () => {
    if (!backupData) return
    const blob = new Blob([backupData], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `resilio-backup-${new Date().getTime()}.txt`
    a.click()
  }

  const handleRestore = () => {
    if (!backupData) {
      setRestoreError('Please enter backup data first')
      return
    }

    const success = walletUtils.restoreWallet(backupData)
    if (success) {
      setRestoreError('')
      setBackupData('')
      alert('Wallet restored successfully!')
    } else {
      setRestoreError('Failed to restore wallet. Invalid backup data.')
    }
  }

  const handleExportData = () => {
    const data = {
      credentials: walletUtils.getCredentials(),
      stats: walletUtils.getCredentialStats(),
      logs: walletUtils.getAuditLogs(50),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `resilio-export-${new Date().getTime()}.json`
    a.click()
  }

  const handleClearAll = () => {
    if (
      window.confirm(
        'Are you sure? This will delete all credentials and settings.'
      )
    ) {
      storageManager.clearAllData()
      onLogout?.()
    }
  }

  return (
    <Dialog open={open} onOpenChange={() => onClose?.()}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Manage your wallet security and preferences</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="security" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="backup">Backup</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
          </TabsList>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            {/* PIN Management */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Change PIN
              </h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="currentPin">Current PIN</Label>
                  <Input
                    id="currentPin"
                    type="password"
                    inputMode="numeric"
                    placeholder="••••"
                    value={currentPin}
                    onChange={(e) => {
                      if (/^\d{0,6}$/.test(e.target.value)) {
                        setCurrentPin(e.target.value)
                      }
                    }}
                    className="mt-1 text-center"
                    maxLength={6}
                  />
                </div>

                <div>
                  <Label htmlFor="newPin">New PIN</Label>
                  <Input
                    id="newPin"
                    type="password"
                    inputMode="numeric"
                    placeholder="••••"
                    value={newPin}
                    onChange={(e) => {
                      if (/^\d{0,6}$/.test(e.target.value)) {
                        setNewPin(e.target.value)
                      }
                    }}
                    className="mt-1 text-center"
                    maxLength={6}
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPin">Confirm New PIN</Label>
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
                    className="mt-1 text-center"
                    maxLength={6}
                  />
                </div>

                {pinError && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{pinError}</AlertDescription>
                  </Alert>
                )}

                {pinSuccess && (
                  <Alert>
                    <CheckCircle2 className="h-4 w-4" />
                    <AlertDescription>{pinSuccess}</AlertDescription>
                  </Alert>
                )}

                <Button onClick={handleChangePIN} className="w-full">
                  Update PIN
                </Button>
              </div>
            </Card>

            {/* Biometric Security */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Fingerprint className="w-5 h-5" />
                  Biometric Authentication
                </h3>
                <Switch
                  checked={biometricEnabled}
                  onCheckedChange={handleToggleBiometric}
                  disabled={!biometricAvailable}
                />
              </div>

              <p className="text-sm text-muted-foreground">
                {biometricAvailable
                  ? 'Use your fingerprint or face to unlock your wallet'
                  : 'Biometric authentication is not available on this device'}
              </p>

              {biometricEnabled && (
                <Badge className="mt-4" variant="outline">
                  Enabled
                </Badge>
              )}
            </Card>

            {/* Security Status */}
            <Card className="p-6 bg-primary/5 border-primary/20">
              <p className="text-sm font-semibold mb-3">Security Status</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>PIN Protected</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Offline-First Storage</span>
                </div>
                {biometricEnabled && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Biometric Enabled</span>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Backup Tab */}
          <TabsContent value="backup" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Download className="w-5 h-5" />
                Create Backup
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                Export your credentials and settings for safekeeping
              </p>

              <Button onClick={handleBackup} className="w-full mb-4">
                Generate Backup
              </Button>

              {backupData && (
                <>
                  <textarea
                    readOnly
                    value={backupData}
                    className="w-full h-24 p-3 border border-border rounded-lg font-mono text-xs resize-none bg-muted"
                  />
                  <Button
                    onClick={handleDownloadBackup}
                    variant="outline"
                    className="w-full mt-3 bg-transparent"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Backup
                  </Button>
                </>
              )}
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Restore from Backup
              </h3>

              <div className="space-y-4">
                <textarea
                  placeholder="Paste backup data here"
                  value={backupData}
                  onChange={(e) => setBackupData(e.target.value)}
                  className="w-full h-24 p-3 border border-border rounded-lg font-mono text-xs resize-none"
                />

                {restoreError && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{restoreError}</AlertDescription>
                  </Alert>
                )}

                <Button onClick={handleRestore} className="w-full">
                  Restore Backup
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Data Tab */}
          <TabsContent value="data" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Export Data</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Export your credentials and audit logs as JSON
              </p>
              <Button onClick={handleExportData} className="w-full">
                Export as JSON
              </Button>
            </Card>

            <Card className="p-6 border-destructive/50">
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2 text-destructive">
                <Trash2 className="w-5 h-5" />
                Danger Zone
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                This action cannot be undone
              </p>
              <Button
                variant="destructive"
                onClick={handleClearAll}
                className="w-full"
              >
                Clear All Data
              </Button>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Logout */}
        <div className="flex gap-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
            Close
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              onLogout?.()
              onClose?.()
            }}
            className="flex-1"
          >
            Logout
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
