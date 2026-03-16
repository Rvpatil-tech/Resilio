'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  ArrowRight, Shield, Lock, Globe, Zap, Users, CheckCircle2, Play, 
  Menu, X, Fingerprint, Scan, Network, Cpu, SmartphoneNfc, Sparkles, QrCode
} from 'lucide-react'

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isHovering, setIsHovering] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const transformStyle = isHovering 
    ? `perspective(1000px) rotateX(${(0.5 - mousePos.y) * 20}deg) rotateY(${(mousePos.x - 0.5) * 20}deg) scale3d(1.05, 1.05, 1.05)` 
    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(1000%); opacity: 0; }
        }
        .animate-scanline {
          animation: scanline 3s ease-in-out infinite;
        }
      `}} />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'backdrop-blur-xl bg-background/80 border-border shadow-sm' : 'bg-transparent border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold shadow-md shadow-primary/20">R</div>
            <span>Resilio</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium hover:text-accent transition-colors">Features</a>
            <a href="#innovations" className="text-sm font-medium hover:text-accent transition-colors flex items-center gap-1 group">
              Innovations <Sparkles className="w-3 h-3 text-accent group-hover:animate-pulse" />
            </a>
            <a href="#modules" className="text-sm font-medium hover:text-accent transition-colors">Modules</a>
            <a href="#security" className="text-sm font-medium hover:text-accent transition-colors">Security</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/modules/wallet">
              <Button variant="outline" className="bg-background/50 backdrop-blur-md border-border hover:border-primary/50 transition-colors" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm" className="shadow-lg shadow-primary/20 transition-transform hover:scale-105">Get Started</Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground hover:bg-muted rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute w-full bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="p-4 flex flex-col gap-4 shadow-xl">
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium hover:text-accent p-2 rounded-md hover:bg-muted/50 transition-colors">Features</a>
            <a href="#innovations" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium flex items-center gap-2 hover:text-accent p-2 rounded-md hover:bg-muted/50 transition-colors">
              Innovations <Sparkles className="w-4 h-4 text-accent" />
            </a>
            <a href="#modules" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium hover:text-accent p-2 rounded-md hover:bg-muted/50 transition-colors">Modules</a>
            <a href="#security" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium hover:text-accent p-2 rounded-md hover:bg-muted/50 transition-colors">Security</a>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Link href="/modules/wallet" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full justify-center border-border">Sign In</Button>
              </Link>
              <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full justify-center">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-background to-background pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 rounded-full border border-accent/30 bg-accent/5">
            <span className="text-sm text-accent font-medium">Decentralized Identity for Everyone</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-balance leading-tight">
            Control Your Identity,<br />
            <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent drop-shadow-sm">
              Own Your Data
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance leading-relaxed">
            Resilio is a state-of-the-art decentralized identity platform. Store credentials, issue certificates, and verify authenticity—all without relying on centralized authorities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/modules/wallet">
              <Button size="lg" className="h-14 px-8 rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all text-lg">
                Launch Wallet
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 rounded-full font-semibold border-border hover:bg-accent/5 hover:text-accent hover:border-accent/30 transition-all text-lg"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-y border-border backdrop-blur-sm bg-background/30">
            <div className="text-center group">
              <div className="text-4xl font-black mb-2 group-hover:text-primary transition-colors">100%</div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Decentralized</p>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-black mb-2 group-hover:text-primary transition-colors">ZKP</div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Privacy Tech</p>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-black mb-2 group-hover:text-primary transition-colors">24/7</div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Offline Access</p>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-black mb-2 group-hover:text-primary transition-colors">OSS</div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Community Built</p>
            </div>
          </div>
        </div>
      </section>

      {/* Innovations Section */}
      <section id="innovations" className="py-24 px-4 md:px-6 relative bg-background border-t border-border overflow-hidden">
        {/* Decorative background vectors */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex justify-center mb-6">
            <div className="px-4 py-2 rounded-full border border-accent/50 bg-accent/10 w-max shadow-lg shadow-accent/5">
              <span className="text-sm text-accent font-bold flex items-center gap-2 tracking-wide uppercase">
                <Sparkles className="w-4 h-4 animate-pulse" /> Next-Gen Innovations
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-center mb-6 tracking-tight">Redefining Identity Technology</h2>
          <p className="text-center text-muted-foreground text-xl mb-24 max-w-3xl mx-auto text-balance leading-relaxed">
            We're setting a new standard for Web3 interaction with real-time zero-knowledge proofs, passwordless omni-auth, and offline verifications.
          </p>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="order-2 lg:order-1 space-y-8">
              <h3 className="text-3xl md:text-4xl font-bold flex items-center gap-4 text-primary">
                <SmartphoneNfc className="w-10 h-10 p-2 bg-primary/10 rounded-xl" /> Holographic Credentials
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Take your credentials offline safely. With our custom interactive protocol, share digital proofs instantaneously via NFC or QR code without internet connection.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="p-1 rounded-full bg-accent/10 mt-1"><CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" /></div>
                  <span className="text-lg"><strong>Zero-Knowledge Context:</strong> Prove you're over 18 without revealing your exact birthdate securely on-device.</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-1 rounded-full bg-accent/10 mt-1"><CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" /></div>
                  <span className="text-lg"><strong>Offline Interoperability:</strong> Transfer proofs securely via Bluetooth Low Energy (BLE) or smart NFC tap.</span>
                </li>
              </ul>
            </div>

            <div className="order-1 lg:order-2 flex justify-center perspective-[1500px]">
              <div 
                className="relative w-full max-w-md aspect-[1.58] rounded-2xl cursor-pointer transition-transform duration-200 ease-out preserve-3d group shadow-2xl flex items-center justify-center bg-card border border-border/50"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => { setIsHovering(false); setMousePos({ x: 0.5, y: 0.5 }); }}
                style={{ transform: transformStyle }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-card to-background rounded-2xl border border-border/10 overflow-hidden p-8 flex flex-col justify-between shadow-inner">
                  {/* Holographic reflection effect overlay */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-color-dodge z-20"
                    style={{
                      background: `radial-gradient(circle 200px at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255,255,255,0.4), transparent 40%)`
                    }}
                  />
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
                  
                  <div className="flex justify-between items-start relative z-10 w-full">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
                      <Shield className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono text-muted-foreground tracking-widest uppercase mb-1">State Verified</div>
                      <div className="font-black text-accent bg-accent/10 px-3 py-1 rounded-full text-xs box-shadow-inner border border-accent/20">ZKP ENABLED</div>
                    </div>
                  </div>
                  
                  <div className="relative z-10 w-full mt-auto">
                    <div className="flex items-center gap-3 mb-3 opacity-90">
                      <Fingerprint className="w-6 h-6 text-primary animate-pulse" />
                      <code className="text-sm font-mono tracking-widest bg-black/20 dark:bg-white/10 px-2 py-1 rounded">did:ethr:0x...a8f4</code>
                    </div>
                    <h3 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">Universal Citizen ID</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="flex justify-center relative perspective-[1200px]">
              <div className="absolute -inset-4 bg-gradient-to-tr from-accent/20 to-primary/20 blur-3xl opacity-50 rounded-full"></div>
              <div className="relative p-10 w-full max-w-lg bg-card/80 backdrop-blur-xl rounded-[2.5rem] border border-border/60 shadow-2xl flex flex-col items-center overflow-hidden z-10 transform transition-transform hover:-translate-y-2 duration-500">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 animate-scanline" />
                <div className="w-20 h-20 bg-background shadow-inner rounded-full flex items-center justify-center mb-6 border border-border/50">
                  <Scan className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-center mb-2">Passwordless Gateway</h4>
                <p className="text-base text-center text-muted-foreground mb-8 text-balance">Scan this code using your Resilio Mobile Wallet to authenticate instantly.</p>
                <div className="w-56 h-56 bg-white dark:bg-white/90 rounded-2xl flex items-center justify-center p-3 mb-8 relative shadow-[0_0_40px_rgba(0,0,0,0.1)]">
                   <div className="absolute -inset-2 rounded-2xl border border-dashed border-primary/40 animate-[spin_10s_linear_infinite]" />
                   <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[length:10px_10px] rounded-lg"></div>
                   <QrCode className="w-full h-full text-zinc-900 absolute p-6" />
                </div>
                <div className="flex gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary/40 animate-bounce" />
                  <div className="w-2.5 h-2.5 rounded-full bg-primary/60 animate-bounce delay-150" />
                  <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce delay-300" />
                </div>
                <p className="text-sm font-medium text-primary mt-6 tracking-wide uppercase font-mono bg-primary/10 px-4 py-1.5 rounded-full">Awaiting Device Sync...</p>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-3xl md:text-4xl font-bold flex items-center gap-4 text-accent">
                <Scan className="w-10 h-10 p-2 bg-accent/10 rounded-xl" /> Universal Sign-In Widget
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Eradicate passwords from the internet. Integrate "Sign in with Resilio" into any Web2 app using OpenID4VC seamlessly to drop authentication friction to zero.
              </p>
              <div className="pt-4">
                <Link href="/modules/wallet" className="block sm:inline-block w-full sm:w-auto">
                  <Button className="h-14 px-8 rounded-full font-bold shadow-lg shadow-accent/20 hover:scale-105 transition-all w-full text-lg" size="lg" variant="default">
                    <QrCode className="w-5 h-5 mr-3" /> Try Passwordless Login
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <h3 className="text-3xl md:text-4xl font-bold flex items-center gap-4 text-secondary">
                <Cpu className="w-10 h-10 p-2 bg-secondary/10 rounded-xl" /> AI-Verified Trust Protocol
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Say goodbye to arbitrary credit systems. Our deterministic scoring engine builds an unforgeable Trust Score locally on your device by evaluating your Soulbound network credentials, preserving 100% privacy.
              </p>
              <div className="flex flex-col gap-4 pt-2">
                <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm flex items-center gap-4 hover:border-secondary/30 transition-colors">
                  <Network className="w-8 h-8 text-secondary" />
                  <div>
                    <h5 className="font-bold">Cross-chain Attestations</h5>
                    <p className="text-sm text-muted-foreground">Syncs with Polygon, Arbitrum and Optimism natively.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative w-full h-[28rem] bg-card rounded-[2.5rem] border border-border/60 shadow-2xl flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-secondary/5 group-hover:bg-secondary/10 transition-colors duration-500"></div>
              <Network className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] text-secondary/5 stroke-[0.3] group-hover:rotate-[5deg] group-hover:scale-110 transition-all duration-[2s] ease-in-out" />
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_40%,rgba(10,10,10,1)_100%)]"></div>
              <div className="z-10 text-center relative pointer-events-none">
                <div className="inline-flex items-center justify-center w-40 h-40 rounded-full bg-background border-4 border-secondary/20 mb-8 relative shadow-[0_0_50px_rgba(var(--secondary),0.2)]">
                  <div className="absolute inset-[-6px] rounded-full border border-t-secondary border-r-transparent border-b-secondary/30 border-l-transparent animate-[spin_3s_linear_infinite]" />
                  <div className="absolute inset-[-12px] rounded-full border border-l-secondary/50 border-t-transparent border-r-transparent border-b-secondary/10 border-dashed animate-[spin_5s_linear_infinite_reverse]" />
                  <span className="text-6xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-br from-secondary to-primary">98.5</span>
                </div>
                <h4 className="font-black text-2xl mb-2 tracking-wide text-foreground">Reputation Score</h4>
                <p className="text-base text-muted-foreground font-mono bg-background/80 px-4 py-1 rounded-full border border-border backdrop-blur-sm inline-block shadow-sm">Soulbound Verified Network</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 md:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Core Architecture</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built on battle-tested cryptography to manage digital identities securely at any scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group p-8 rounded-[2rem] border border-border bg-card hover:border-accent/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <Shield className="w-12 h-12 text-accent mb-6 transform group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-3">Military-Grade Security</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                End-to-end encryption with libsodium, cryptographic verification, and state-of-the-art secure enclave processing.
              </p>
              <a href="#" className="inline-flex items-center text-accent font-semibold hover:gap-3 transition-all">
                Learn more <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>

            <div className="group p-8 rounded-[2rem] border border-border bg-card hover:border-primary/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <Lock className="w-12 h-12 text-primary mb-6 transform group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-3">Selective Disclosure</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Full granular control over attribute sharing. Minimize tracking by transmitting only what is strictly required.
              </p>
              <a href="#" className="inline-flex items-center text-primary font-semibold hover:gap-3 transition-all">
                Learn more <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>

            <div className="group p-8 rounded-[2rem] border border-border bg-card hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <Globe className="w-12 h-12 text-secondary mb-6 transform group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-3">Offline First Platform</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Critical functionality never goes down. Validate credentials without internet via P2P cryptographically secure tunnels.
              </p>
              <a href="#" className="inline-flex items-center text-secondary font-semibold hover:gap-3 transition-all">
                Learn more <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-24 px-4 md:px-6 relative bg-card/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Three Powerful Modules</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive ecosystem empowering issuers, holders, and verifiers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/modules/wallet" className="group">
              <div className="p-8 rounded-[2rem] border border-border bg-background hover:border-accent/50 h-full hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-background transition-colors duration-300 shadow-sm">
                  <Lock className="w-8 h-8 text-accent group-hover:text-background transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Mobile Identity Wallet</h3>
                <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                  Secure credential storage on iOS, Android, and Web. Multi-factor bio auth, offline presentation layer, and selective sharing schemas.
                </p>
                <div className="flex items-center text-accent font-semibold group-hover:gap-3 transition-all">
                  Access Wallet <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              </div>
            </Link>

            <Link href="/modules/issuer" className="group">
              <div className="p-8 rounded-[2rem] border border-border bg-background hover:border-primary/50 h-full hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-background transition-colors duration-300 shadow-sm">
                  <Shield className="w-8 h-8 text-primary group-hover:text-background transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Authority Issuer Portal</h3>
                <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                  Enterprise dashboard to issue verifiable credentials natively. Seamlessly integrate legacy data and anchor issuance proofs to blockchain.
                </p>
                <div className="flex items-center text-primary font-semibold group-hover:gap-3 transition-all">
                  Access Portal <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              </div>
            </Link>

            <Link href="/modules/verifier" className="group">
              <div className="p-8 rounded-[2rem] border border-border bg-background hover:border-secondary/50 h-full hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-background transition-colors duration-300 shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-secondary group-hover:text-background transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Enterprise Verifier Gateway</h3>
                <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                  Cryptographically audit incoming proofs. Ping smart contracts for real-time revocation status and maintain robust compliance logs.
                </p>
                <div className="flex items-center text-secondary font-semibold group-hover:gap-3 transition-all">
                  Access Gateway <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Demo Credentials Section */}
      <section className="py-24 px-4 md:px-6 relative bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Developer Playground Sandbox</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A pre-configured sandbox to start testing Resilio API integrations immediately. No database setup required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-border rounded-3xl p-8 bg-card shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Lock className="w-24 h-24" /></div>
              <h3 className="font-bold mb-6 text-xl relative z-10 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent animate-pulse" /> Wallet Agent Demo</h3>
              <div className="space-y-4 text-sm relative z-10">
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1.5 font-bold">Email</p>
                  <code className="bg-background border border-border px-4 py-2.5 rounded-lg block break-all font-mono shadow-inner text-foreground">demo@resilio.id</code>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1.5 font-bold">Local Passcode</p>
                  <code className="bg-background border border-border px-4 py-2.5 rounded-lg block font-mono shadow-inner text-foreground">1234</code>
                </div>
                <p className="text-sm text-muted-foreground mt-6 leading-relaxed bg-accent/5 p-4 rounded-xl border border-accent/10">Pre-seeded with 3 standardized W3C credentials (eID, Health Pass, Bank KYC).</p>
              </div>
            </div>

            <div className="border border-border rounded-3xl p-8 bg-card shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Shield className="w-24 h-24" /></div>
              <h3 className="font-bold mb-6 text-xl relative z-10 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Issuer Authority</h3>
              <div className="space-y-4 text-sm relative z-10">
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1.5 font-bold">Username</p>
                  <code className="bg-background border border-border px-4 py-2.5 rounded-lg block break-all font-mono shadow-inner text-foreground">issuer@un.gov</code>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1.5 font-bold">Access Token</p>
                  <code className="bg-background border border-border px-4 py-2.5 rounded-lg block font-mono shadow-inner text-foreground text-xs truncate">iss_zkp_2026_demo_key</code>
                </div>
                <p className="text-sm text-muted-foreground mt-6 leading-relaxed bg-primary/5 p-4 rounded-xl border border-primary/10">Mint unlimited staging credentials anchored to the Polygon Mumbai Testnet automatically.</p>
              </div>
            </div>

            <div className="border border-border rounded-3xl p-8 bg-card shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><CheckCircle2 className="w-24 h-24" /></div>
              <h3 className="font-bold mb-6 text-xl relative z-10 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-secondary animate-pulse" /> Verifier Endpoint</h3>
              <div className="space-y-4 text-sm relative z-10">
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1.5 font-bold">API KEY Id</p>
                  <code className="bg-background border border-border px-4 py-2.5 rounded-lg block break-all font-mono shadow-inner text-foreground">vfr_client_req</code>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1.5 font-bold">Secret</p>
                  <code className="bg-background border border-border px-4 py-2.5 rounded-lg block font-mono shadow-inner text-foreground text-xs truncate">vfs_500x_verify_hash</code>
                </div>
                <p className="text-sm text-muted-foreground mt-6 leading-relaxed bg-secondary/5 p-4 rounded-xl border border-secondary/10">Includes access to 500 daily verification proofs using the simulated ZKP verification engine.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 backdrop-blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">Ready to integrate?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Build the future of digital identity with Resilio. Self-hosted, universally compatible, completely passwordless.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="h-16 px-10 rounded-full font-bold shadow-2xl shadow-primary/30 hover:scale-105 transition-all w-full text-lg">
                Get Started Free
                <ArrowRight className="w-6 h-6 ml-3" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-16 px-10 rounded-full font-bold bg-background/50 backdrop-blur-md border-border hover:bg-muted w-full sm:w-auto text-lg">
              Read Developer Docs
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/10 pt-16 pb-8 px-4 md:px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 md:col-span-2 md:pr-12">
              <div className="flex items-center gap-3 font-bold mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-black text-lg shadow-md shadow-primary/20">R</div>
                <span className="text-2xl tracking-tight">Resilio.id</span>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed mb-6">Building next-gen identity layers for an open internet. Trustless, secure, and completely decentralized.</p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-accent hover:border-accent hover:text-background transition-all cursor-pointer"><Network className="w-5 h-5" /></div>
                <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-background transition-all cursor-pointer"><Globe className="w-5 h-5" /></div>
                <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-background transition-all cursor-pointer"><Cpu className="w-5 h-5" /></div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-foreground">Ecosystem</h4>
              <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                <li><a href="#" className="hover:text-accent transition-colors block">Mobile Wallet</a></li>
                <li><a href="#" className="hover:text-primary transition-colors block">Issuer Portal</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors block">Zero-Knowledge Verifier</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors block">Identity Router</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-foreground">Developers</h4>
              <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                <li><a href="#" className="hover:text-foreground transition-colors block">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors block">React Native SDK</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors block">GitHub Repositories</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors block">API Reference (v3)</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-foreground">Foundation</h4>
              <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                <li><a href="#" className="hover:text-foreground transition-colors block">Open Source Vision</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors block">Technical Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors block">Decentralization Roadmap</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors block">Contact Team</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-muted-foreground gap-4">
            <p>© 2026 Resilio Platform. Fully Open Source Protocol.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Architecture</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Protocol</a>
              <a href="#" className="hover:text-foreground transition-colors">Security Audit Report</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
