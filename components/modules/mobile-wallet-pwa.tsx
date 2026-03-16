'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { platformDetector } from '@/lib/platform'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Download, Share2, MoreVertical, Lock, Wifi, WifiOff, 
  ArrowLeft, Shield, Fingerprint, CreditCard, ChevronRight,
  LogOut, UploadCloud, CheckCircle2, AlertCircle, QrCode
} from 'lucide-react'
import { ResilioLogo } from '@/components/resilio-logo'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'

interface PWAInstallPrompt extends Event {
  prompt?: () => Promise<void>
  userChoice?: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export const MobileWalletPWA: React.FC = () => {
  const [isOnline, setIsOnline] = useState(true)
  const [installPrompt, setInstallPrompt] = useState<PWAInstallPrompt | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [pin, setPin] = useState('')
  const [loginError, setLoginError] = useState('')
  
  interface Credential {
    title: string;
    issuer: string;
    verified: boolean;
    date: string;
    color: string;
  }
  
  // Credentials state
  const [credentials, setCredentials] = useState<Credential[]>([
    { title: "UNHCR Digital ID", issuer: "United Nations", verified: true, date: "2024-01-12", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
    { title: "Camp Registration", issuer: "Global Health", verified: true, date: "2025-05-18", color: "bg-green-500/10 text-green-500 border-green-500/20" },
    { title: "Vaccination Record", issuer: "WHO Clinic", verified: false, date: "2026-03-01", color: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  ]);
  const [isImporting, setIsImporting] = useState(false);
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);

  // Holographic card state
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e as PWAInstallPrompt)
      setDeferredPrompt(e)
    }

    const handleAppInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      console.log('[v0] PWA installed successfully')
    }

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const handleInstallApp = async () => {
    if (installPrompt) {
      try {
        await installPrompt.prompt?.()
        const { outcome } = await installPrompt.userChoice || {}
        console.log('[v0] Installation outcome:', outcome)
        setInstallPrompt(null)
      } catch (error) {
        console.error('[v0] Installation failed:', error)
      }
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Resilio',
          text: 'Download Resilio - Secure Decentralized Identity Wallet',
          url: window.location.href,
        })
      } catch (error) {
        console.error('[v0] Share failed:', error)
      }
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === 'demo@resilio.id' && pin === '1234') {
      setIsLoggedIn(true)
      setLoginError('')
    } else {
      setLoginError('Invalid demo credentials. Use demo@resilio.id / 1234')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setEmail('')
    setPin('')
  }

  const useDemoCredentials = () => {
    setEmail('demo@resilio.id')
    setPin('1234')
  }

  const handleImport = () => {
    setIsImporting(true)
    setTimeout(() => {
      setCredentials(prev => [
        ...prev,
        { 
          title: "Bank KYC Attestation", 
          issuer: "JPMorgan Chase", 
          verified: true, 
          date: new Date().toISOString().split('T')[0], 
          color: "bg-purple-500/10 text-purple-500 border-purple-500/20" 
        }
      ])
      setIsImporting(false)
    }, 2000)
  }

  const capabilities = platformDetector.getCapabilities()
  const viewportType = platformDetector.getViewportType()

  const transformStyle = isHovering 
    ? `perspective(1000px) rotateX(${(0.5 - mousePos.y) * 20}deg) rotateY(${(mousePos.x - 0.5) * 20}deg) scale3d(1.05, 1.05, 1.05)` 
    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

  // Main UI components
  return (
    <div className="w-full min-h-screen bg-background border-x border-border mx-auto max-w-[500px] shadow-2xl overflow-hidden relative pb-20">
      {/* Background Decor */}
      <div className="absolute top-0 w-full h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none -mt-32"></div>
      
      {/* Status Bar */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
              <Lock className="w-4 h-4 text-primary" />
            </div>
            <span className="font-bold tracking-tight">Identity Wallet</span>
          </div>

          <div className="flex items-center gap-2">
            {!isOnline && (
              <Badge variant="destructive" className="bg-yellow-500/20 text-yellow-600 hover:bg-yellow-500/30 border-yellow-500/50 flex gap-1 items-center px-2">
                <WifiOff className="w-3 h-3" /> Offline
              </Badge>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {isLoggedIn && (
                  <>
                    <DropdownMenuItem className="opacity-50 text-xs uppercase tracking-wider font-bold mb-1">
                      {email}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950">
                      <LogOut className="w-4 h-4 mr-2" /> Sign Out
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </>
                )}
                {!isInstalled && installPrompt && (
                  <DropdownMenuItem onClick={handleInstallApp}>
                    <Download className="w-4 h-4 mr-2 text-primary" />
                    Install Web App (PWA)
                  </DropdownMenuItem>
                )}
                {capabilities.canShare && (
                  <DropdownMenuItem onClick={handleShare}>
                    <Share2 className="w-4 h-4 mr-2 text-primary" />
                    Share Wallet Profile
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {!isLoggedIn ? (
        // Login View
        <div className="p-6 pt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center shadow-inner border border-primary/20">
              <Lock className="w-10 h-10 text-primary" />
            </div>
          </div>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black tracking-tight mb-2">Welcome Back</h2>
            <p className="text-muted-foreground text- balance">Enter your local PIN to access your decentralized credentials.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1 mb-1.5 block">Identity Identifier (Email)</label>
                <Input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-14 rounded-2xl bg-card border-border/60 text-base"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1 mb-1.5 block">Access PIN</label>
                <Input 
                  type="password" 
                  value={pin} 
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="h-14 rounded-2xl bg-card border-border/60 text-lg tracking-widest font-mono"
                  required
                />
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm font-medium animate-in shake">
                {loginError}
              </div>
            )}

            <Button type="submit" className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20">
              Unlock Wallet
            </Button>
            
            <div className="pt-6 relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button type="button" variant="outline" onClick={useDemoCredentials} className="w-full h-14 rounded-2xl text-primary font-bold border-border/60 bg-primary/5 hover:bg-primary/10 border-dashed">
              Use Demo Credentials
            </Button>
          </form>
        </div>
      ) : selectedCredential ? (
        // Credential Detail View
        <div className="p-6 pt-8 animate-in slide-in-from-right duration-300">
          <Button 
            variant="ghost" 
            className="mb-6 -ml-4 hover:bg-transparent" 
            onClick={() => setSelectedCredential(null)}
          >
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
          </Button>

          <div className="flex items-center justify-between mb-8">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm ${selectedCredential.color}`}>
              <Shield className="w-7 h-7" />
            </div>
            {selectedCredential.verified ? (
              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20 py-1.5 px-3">
                <CheckCircle2 className="w-4 h-4 mr-1.5" /> Verified
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20 py-1.5 px-3">
                <AlertCircle className="w-4 h-4 mr-1.5" /> Pending
              </Badge>
            )}
          </div>

          <h2 className="text-3xl font-black mb-1">{selectedCredential.title}</h2>
          <p className="text-muted-foreground mb-8 text-lg">{selectedCredential.issuer}</p>

          <Card className="border-border/60 shadow-sm overflow-hidden mb-8">
            <div className="bg-muted px-4 py-3 border-b border-border/60">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Verification Data</span>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Issue Date</p>
                <p className="font-mono text-sm">{selectedCredential.date}</p>
              </div>
              <div className="h-px bg-border/60" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Blockchain Anchor</p>
                <p className="font-mono text-sm text-primary break-all">0x4892fb8a91c92a9184ac</p>
              </div>
              <div className="h-px bg-border/60" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Document Hash (SHA-256)</p>
                <p className="font-mono text-xs text-muted-foreground break-all">a81fb930c29184b2c8a91083nba091...</p>
              </div>
            </div>
          </Card>

          <div className="flex justify-center mb-8 relative">
            <div className="w-48 h-48 bg-white dark:bg-white/90 rounded-2xl p-4 shadow-lg relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[length:10px_10px] rounded-lg"></div>
              <QrCode className="w-full h-full text-zinc-900 absolute p-6" />
            </div>
          </div>

          <Button className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20">
            <Share2 className="w-5 h-5 mr-2" /> Share Zero-Knowledge Proof
          </Button>
        </div>
      ) : (
        // Logged In Dashboard View
        <div className="p-6 pt-8 animate-in fade-in zoom-in-95 duration-500">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Status: <span className="text-green-500">ZKP Verifiable</span></p>
              <h2 className="text-2xl font-black mt-1">My Identity</h2>
            </div>
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center border border-accent/30 shadow-sm">
              <Fingerprint className="w-6 h-6 text-accent" />
            </div>
          </div>

          {/* Holographic Credential */}
          <div className="mb-10 flex justify-center perspective-[1500px]">
            <div 
              className="relative w-full aspect-[1.58] rounded-[1.5rem] cursor-pointer transition-transform duration-200 ease-out preserve-3d group shadow-2xl flex items-center justify-center bg-card border border-border/50"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => { setIsHovering(false); setMousePos({ x: 0.5, y: 0.5 }); }}
              style={{ transform: transformStyle }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-card to-background rounded-[1.5rem] border border-border/10 overflow-hidden p-6 flex flex-col justify-between shadow-inner">
                {/* Holographic reflection effect overlay */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-color-dodge z-20"
                  style={{
                    background: `radial-gradient(circle 200px at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255,255,255,0.4), transparent 40%)`
                  }}
                />
                
                {/* ID Header */}
                <div className="flex justify-between items-start relative z-10 w-full">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase mb-1">Decentralized</div>
                    <div className="font-black text-accent bg-accent/10 px-2 py-0.5 rounded-full text-[10px] box-shadow-inner border border-accent/20">STATE VERIFIED</div>
                  </div>
                </div>
                
                {/* ID Footer Content */}
                <div className="relative z-10 w-full mt-auto">
                  <div className="flex items-center justify-between mb-4">
                     <p className="font-mono text-xs text-foreground/70">{email}</p>
                     <p className="font-mono text-xs text-foreground/50">Exp: NEVER</p>
                  </div>
                  <div className="flex items-center gap-2 mb-2 opacity-90">
                    <Fingerprint className="w-5 h-5 text-primary animate-pulse" />
                    <code className="text-xs font-mono tracking-widest bg-black/20 dark:bg-white/10 px-2 py-1 rounded">did:ethr:0x89...1a2b</code>
                  </div>
                  <h3 className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">Universal Citizen</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-muted-foreground" /> Stored Credentials
            </h3>
            
            {credentials.map((cred, i) => (
              <div 
                key={i} 
                onClick={() => setSelectedCredential(cred)}
                className="flex items-center justify-between p-4 bg-card rounded-2xl border border-border/60 shadow-sm cursor-pointer hover:border-primary/40 transition-colors animate-in fade-in slide-in-from-bottom-2"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${cred.color}`}>
                     <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{cred.title}</h4>
                    <p className="text-xs text-muted-foreground">{cred.issuer}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground/50" />
              </div>
            ))}
            
            <Button 
              variant="outline" 
              onClick={handleImport}
              disabled={isImporting}
              className="w-full h-14 rounded-2xl border-dashed border-2 mt-4 text-muted-foreground hover:text-foreground relative overflow-hidden"
            >
              {isImporting ? (
                <>
                   <div className="absolute inset-0 bg-primary/10 overflow-hidden">
                     <div className="w-full h-[2px] bg-primary animate-scanline" />
                   </div>
                   <UploadCloud className="w-5 h-5 mr-2 animate-bounce text-primary" /> Scanning QR Code...
                </>
              ) : (
                <>
                  <UploadCloud className="w-5 h-5 mr-2" /> Import Credential
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MobileWalletPWA
