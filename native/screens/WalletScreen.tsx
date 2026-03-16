'use client';

/**
 * React Native Wallet Screen
 * Native implementation for iOS and Android using Expo
 */

import React, { useEffect, useState } from 'react'
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native'
import * as SecureStore from 'expo-secure-store'
import * as LocalAuthentication from 'expo-local-authentication'
import { BarChart3, QrCode, Plus } from 'lucide-react-native'

interface NativeCredential {
  id: string
  type: string
  issuer: string
  issuedAt: string
  expiresAt: string
  status: 'active' | 'revoked' | 'expired'
}

/**
 * Wallet Screen Component for React Native
 * Provides secure credential management with biometric authentication
 */
export const WalletScreen: React.FC = () => {
  const [credentials, setCredentials] = useState<NativeCredential[]>([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false)

  useEffect(() => {
    initializeWallet()
  }, [])

  const initializeWallet = async () => {
    try {
      // Check biometric availability
      const compatible = await LocalAuthentication.hasHardwareAsync()
      const enrolled = await LocalAuthentication.isEnrolledAsync()
      setIsBiometricAvailable(compatible && enrolled)

      // Load credentials from secure storage
      const stored = await SecureStore.getItemAsync('resilio_credentials')
      if (stored) {
        setCredentials(JSON.parse(stored))
      }
    } catch (error) {
      console.error('[v0] Wallet initialization failed:', error)
    }
  }

  const handleBiometricAuth = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        disableDeviceFallback: false,
        reason: 'Unlock your Resilio wallet',
      })

      if (result.success) {
        setIsAuthenticated(true)
      }
    } catch (error) {
      console.error('[v0] Biometric auth failed:', error)
    }
  }

  const addDemoCredential = async () => {
    const newCredential: NativeCredential = {
      id: `cred_${Date.now()}`,
      type: 'UNHCR_ID',
      issuer: 'UNHCR',
      issuedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active',
    }

    const updated = [...credentials, newCredential]
    setCredentials(updated)

    // Save to secure storage
    await SecureStore.setItemAsync(
      'resilio_credentials',
      JSON.stringify(updated)
    )
  }

  if (!isAuthenticated && isBiometricAvailable) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.unlockContainer}>
          <View style={styles.lockIcon}>
            <Text style={styles.lockText}>🔒</Text>
          </View>
          <Text style={styles.title}>Resilio Wallet</Text>
          <Text style={styles.subtitle}>Unlock with biometric</Text>
          <TouchableOpacity
            style={styles.bioButton}
            onPress={handleBiometricAuth}
          >
            <Text style={styles.bioButtonText}>Authenticate</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Wallet</Text>
          <Text style={styles.headerSubtitle}>
            {credentials.length} credential
            {credentials.length !== 1 ? 's' : ''}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton}>
            <QrCode width={20} height={20} color="#5B3C9B" />
            <Text style={styles.actionText}>Scan QR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Plus width={20} height={20} color="#5B3C9B" />
            <Text style={styles.actionText}>Import</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={addDemoCredential}
          >
            <BarChart3 width={20} height={20} color="#5B3C9B" />
            <Text style={styles.actionText}>Demo</Text>
          </TouchableOpacity>
        </View>

        {/* Credentials List */}
        <View style={styles.credentialsContainer}>
          {credentials.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No Credentials Yet</Text>
              <Text style={styles.emptyText}>
                Scan a QR code or import a credential to get started
              </Text>
            </View>
          ) : (
            credentials.map((credential) => (
              <View key={credential.id} style={styles.credentialCard}>
                <View>
                  <Text style={styles.credentialType}>
                    {credential.type}
                  </Text>
                  <Text style={styles.credentialIssuer}>
                    {credential.issuer}
                  </Text>
                  <Text style={styles.credentialDate}>
                    Issued:{' '}
                    {new Date(credential.issuedAt).toLocaleDateString()}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    credential.status === 'active' && styles.statusActive,
                  ]}
                >
                  <Text style={styles.statusText}>
                    {credential.status}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#F8F8F8',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 4,
  },
  credentialsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  credentialCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  credentialType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  credentialIssuer: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 4,
  },
  credentialDate: {
    fontSize: 12,
    color: '#999999',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: '#FEE2E2',
  },
  statusActive: {
    backgroundColor: '#DCFCE7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#991B1B',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  unlockContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  lockIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F0E6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  lockText: {
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 24,
  },
  bioButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#5B3C9B',
    alignItems: 'center',
  },
  bioButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
})

export default WalletScreen
