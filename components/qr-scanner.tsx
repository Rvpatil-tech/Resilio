'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  QrCode,
  Upload,
  AlertCircle,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
} from 'lucide-react'

interface QRScannerProps {
  open: boolean
  onClose?: () => void
  onImport?: (qrData: string) => void
}

export function QRScanner({ open, onClose, onImport }: QRScannerProps) {
  const [method, setMethod] = useState<'manual' | 'upload'>('manual')
  const [qrData, setQrData] = useState('')
  const [importedData, setImportedData] = useState<any>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string
        setQrData(content)
        parseAndPreview(content)
      } catch (err) {
        setError('Failed to read file')
      }
    }
    reader.readAsText(file)
  }

  const parseAndPreview = (data: string) => {
    try {
      setError('')
      // Try to parse as base64 or JSON
      let parsed = null
      try {
        parsed = JSON.parse(atob(data))
      } catch {
        parsed = JSON.parse(data)
      }

      if (!parsed.id || !parsed.type) {
        throw new Error('Invalid credential format')
      }

      setImportedData(parsed)
      setShowPreview(true)
    } catch (err) {
      setError('Invalid credential data. Please check the QR code or file.')
    }
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setQrData(text)
      parseAndPreview(text)
    } catch {
      setError('Failed to read clipboard')
    }
  }

  const handleImport = () => {
    onImport?.(qrData)
    setSuccess(true)
    setTimeout(() => {
      setQrData('')
      setImportedData(null)
      setShowPreview(false)
      setSuccess(false)
      onClose?.()
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={() => onClose?.()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Import Credential</DialogTitle>
          <DialogDescription>
            Scan a QR code or import credential data
          </DialogDescription>
        </DialogHeader>

        {success && (
          <div className="flex items-center justify-center gap-2 text-primary py-4">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-semibold">Credential imported successfully!</span>
          </div>
        )}

        {!success && (
          <Tabs value={method} onValueChange={(v) => setMethod(v as any)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="manual">Manual Entry</TabsTrigger>
              <TabsTrigger value="upload">Upload File</TabsTrigger>
            </TabsList>

            {/* Manual Entry */}
            <TabsContent value="manual" className="space-y-4">
              <div>
                <label className="text-sm font-medium">Credential Data</label>
                <textarea
                  placeholder="Paste QR code content or credential JSON"
                  value={qrData}
                  onChange={(e) => setQrData(e.target.value)}
                  className="w-full h-32 p-3 border border-border rounded-lg font-mono text-xs mt-2 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={handlePaste}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Paste from Clipboard
                </Button>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </TabsContent>

            {/* File Upload */}
            <TabsContent value="upload" className="space-y-4">
              <div
                className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium">Drop file here or click to select</p>
                <p className="text-xs text-muted-foreground">
                  Supported: JSON, TXT
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </TabsContent>

            {/* Preview */}
            {showPreview && importedData && (
              <Card className="bg-muted p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm">Credential Preview</h4>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPreview(!showPreview)}
                  >
                    {showPreview ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="font-mono">{importedData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Issuer:</span>
                    <span className="font-mono">{importedData.issuer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="font-mono">{importedData.status || 'active'}</span>
                  </div>
                  <div className="border-t border-border pt-2 mt-2">
                    <p className="text-muted-foreground mb-1">Subject Data:</p>
                    {Object.entries(importedData.credentialSubject || {})
                      .slice(0, 3)
                      .map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-muted-foreground capitalize">
                            {key.replace(/_/g, ' ')}
                          </span>
                          <span className="font-mono text-right">
                            {String(value).substring(0, 30)}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={handleImport}
                disabled={!qrData || !importedData}
                className="flex-1"
              >
                <QrCode className="w-4 h-4 mr-2" />
                Import Credential
              </Button>
            </div>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  )
}
