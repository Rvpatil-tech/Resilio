/**
 * Modular Architecture for Resilio
 * Defines interface for each module to work independently and together
 */

export enum ModuleType {
  WALLET = 'wallet',
  ISSUER = 'issuer',
  VERIFIER = 'verifier',
}

export enum PlatformType {
  WEB = 'web',
  NATIVE = 'native',
}

export interface ModuleConfig {
  type: ModuleType
  platform: PlatformType
  enabled: boolean
  version: string
  features: string[]
}

export interface ModuleContext {
  config: ModuleConfig
  apiBaseUrl: string
  blockchainNetwork: string
  offlineMode: boolean
}

// Module lifecycle hooks
export interface ModuleHooks {
  onInit?: (context: ModuleContext) => Promise<void>
  onDestroy?: () => Promise<void>
  onSyncStart?: () => Promise<void>
  onSyncComplete?: () => Promise<void>
}

// Component registry for modular UI
export interface UIComponent {
  id: string
  name: string
  module: ModuleType
  platform: PlatformType[]
  props?: Record<string, any>
}

export class ModuleRegistry {
  private static modules: Map<ModuleType, ModuleConfig> = new Map()
  private static components: Map<string, UIComponent> = new Map()

  static registerModule(config: ModuleConfig) {
    this.modules.set(config.type, config)
  }

  static getModule(type: ModuleType): ModuleConfig | undefined {
    return this.modules.get(type)
  }

  static getAllModules(): ModuleConfig[] {
    return Array.from(this.modules.values())
  }

  static registerComponent(component: UIComponent) {
    this.components.set(component.id, component)
  }

  static getComponent(id: string): UIComponent | undefined {
    return this.components.get(id)
  }

  static getComponentsByModule(module: ModuleType): UIComponent[] {
    return Array.from(this.components.values()).filter(
      (c) => c.module === module
    )
  }

  static getComponentsByPlatform(platform: PlatformType): UIComponent[] {
    return Array.from(this.components.values()).filter((c) =>
      c.platform.includes(platform)
    )
  }

  static clear() {
    this.modules.clear()
    this.components.clear()
  }
}

// Initialize core modules
export const initializeModules = () => {
  ModuleRegistry.registerModule({
    type: ModuleType.WALLET,
    platform: PlatformType.WEB,
    enabled: true,
    version: '1.0.0',
    features: [
      'credential-storage',
      'selective-disclosure',
      'biometric-auth',
      'offline-sync',
      'qr-import',
    ],
  })

  ModuleRegistry.registerModule({
    type: ModuleType.ISSUER,
    platform: PlatformType.WEB,
    enabled: true,
    version: '1.0.0',
    features: [
      'credential-creation',
      'batch-issuance',
      'revocation',
      'analytics',
      'user-management',
    ],
  })

  ModuleRegistry.registerModule({
    type: ModuleType.VERIFIER,
    platform: PlatformType.WEB,
    enabled: true,
    version: '1.0.0',
    features: [
      'credential-verification',
      'revocation-check',
      'batch-verification',
      'audit-logging',
    ],
  })
}

export default ModuleRegistry
