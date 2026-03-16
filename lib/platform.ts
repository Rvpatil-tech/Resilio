/**
 * Platform Detection & Utilities
 * Detects whether running on web, native mobile, or in development
 */

export enum Platform {
  WEB = 'web',
  NATIVE_IOS = 'native-ios',
  NATIVE_ANDROID = 'native-android',
  RESPONSIVE_WEB = 'responsive-web',
}

// Re-export PlatformType from modules for convenience
export enum PlatformType {
  WEB = 'web',
  NATIVE = 'native',
}

export interface PlatformCapabilities {
  platform: Platform
  isOfflineCapable: boolean
  hasBiometric: boolean
  hasCamera: boolean
  canShare: boolean
  canInstall: boolean
  hasStatusBar: boolean
  hasNotchSupport: boolean
}

class PlatformDetector {
  private platform: Platform | null = null
  private capabilities: PlatformCapabilities | null = null

  detect(): Platform {
    if (this.platform) return this.platform

    const ua = navigator.userAgent.toLowerCase()

    // Check for React Native
    if (ua.includes('resilio/native')) {
      if (ua.includes('iphone') || ua.includes('ipad')) {
        this.platform = Platform.NATIVE_IOS
      } else if (ua.includes('android')) {
        this.platform = Platform.NATIVE_ANDROID
      }
    } else {
      // Web-based - check if responsive design needed
      const isMobile =
        /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua)
      this.platform = isMobile ? Platform.RESPONSIVE_WEB : Platform.WEB
    }

    return this.platform
  }

  getCapabilities(): PlatformCapabilities {
    if (this.capabilities) return this.capabilities

    const platform = this.detect()
    const isNative = platform.startsWith('native-')

    this.capabilities = {
      platform,
      isOfflineCapable: true,
      hasBiometric: isNative,
      hasCamera: isNative || this.canAccessCamera(),
      canShare:
        isNative ||
        (typeof navigator !== 'undefined' &&
          'share' in navigator),
      canInstall:
        !isNative &&
        typeof window !== 'undefined' &&
        'BeforeInstallPromptEvent' in window,
      hasStatusBar: isNative,
      hasNotchSupport: isNative,
    }

    return this.capabilities
  }

  private canAccessCamera(): boolean {
    return (
      typeof navigator !== 'undefined' &&
      ('mediaDevices' in navigator ||
        'getUserMedia' in navigator)
    )
  }

  isNative(): boolean {
    return this.detect().startsWith('native-')
  }

  isMobile(): boolean {
    const platform = this.detect()
    return platform !== Platform.WEB
  }

  isWeb(): boolean {
    return this.detect() === Platform.WEB
  }

  isResponsiveWeb(): boolean {
    return this.detect() === Platform.RESPONSIVE_WEB
  }

  isIOS(): boolean {
    return this.detect() === Platform.NATIVE_IOS
  }

  isAndroid(): boolean {
    return this.detect() === Platform.NATIVE_ANDROID
  }

  getViewportType(): 'mobile' | 'tablet' | 'desktop' {
    if (typeof window === 'undefined') return 'desktop'

    const width = window.innerWidth
    if (width < 768) return 'mobile'
    if (width < 1024) return 'tablet'
    return 'desktop'
  }

  getSafeArea(): {
    top: number
    bottom: number
    left: number
    right: number
  } {
    if (typeof window === 'undefined') {
      return { top: 0, bottom: 0, left: 0, right: 0 }
    }

    const style = getComputedStyle(document.documentElement)
    return {
      top: parseInt(style.getPropertyValue('--safe-area-inset-top') || '0'),
      bottom: parseInt(
        style.getPropertyValue('--safe-area-inset-bottom') || '0'
      ),
      left: parseInt(
        style.getPropertyValue('--safe-area-inset-left') || '0'
      ),
      right: parseInt(
        style.getPropertyValue('--safe-area-inset-right') || '0'
      ),
    }
  }
}

export const platformDetector = new PlatformDetector()

export default PlatformDetector
