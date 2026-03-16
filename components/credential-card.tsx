'use client'

import { VerifiableCredential } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Share2, Eye, MoreVertical } from 'lucide-react'

interface CredentialCardProps {
  credential: VerifiableCredential
  onSelect?: (credential: VerifiableCredential) => void
  onShare?: (credential: VerifiableCredential) => void
  isSelected?: boolean
}

export function CredentialCard({
  credential,
  onSelect,
  onShare,
  isSelected = false,
}: CredentialCardProps) {
  const getCredentialColor = (type: string) => {
    switch (type) {
      case 'UNHCR_ID':
        return 'bg-gradient-to-br from-primary to-accent'
      case 'CAMP_REGISTRATION':
        return 'bg-gradient-to-br from-secondary to-primary'
      case 'NATIONALITY':
        return 'bg-gradient-to-br from-accent to-secondary'
      default:
        return 'bg-gradient-to-br from-muted to-primary'
    }
  }

  const getCredentialLabel = (type: string) => {
    const labels: Record<string, string> = {
      UNHCR_ID: 'UNHCR ID',
      CAMP_REGISTRATION: 'Camp Registration',
      NATIONALITY: 'Nationality',
      DISPLACEMENT_STATUS: 'Displacement Status',
      FAMILY_COMPOSITION: 'Family Info',
    }
    return labels[type] || type
  }

  const isExpired =
    credential.expiresAt &&
    new Date(credential.expiresAt) < new Date()

  return (
    <Card
      className={`relative overflow-hidden cursor-pointer transition-all duration-300 ${
        isSelected ? 'ring-2 ring-primary' : 'hover:shadow-lg'
      } ${getCredentialColor()}`}
      onClick={() => onSelect?.(credential)}
    >
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2220%22 cy=%2220%22 r=%225%22/></svg>')]" />

      <div className="relative p-6 text-white">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-sm font-medium opacity-90">
              {getCredentialLabel(credential.type)}
            </h3>
            <p className="text-xs opacity-75 mt-1">
              Issued by {credential.issuer}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation()
            }}
          >
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-4 mb-6">
          {Object.entries(credential.credentialSubject).slice(0, 2).map(
            ([key, value]) => (
              <div key={key}>
                <p className="text-xs opacity-75 capitalize">
                  {key.replace(/_/g, ' ')}
                </p>
                <p className="text-sm font-semibold">
                  {String(value).substring(0, 30)}
                </p>
              </div>
            )
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/20">
          <div className="flex gap-2">
            <Badge
              variant={credential.status === 'active' ? 'default' : 'secondary'}
              className="text-xs"
            >
              {credential.status || 'active'}
            </Badge>
            {isExpired && (
              <Badge variant="destructive" className="text-xs">
                Expired
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation()
              onShare?.(credential)
            }}
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
