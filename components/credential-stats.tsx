'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, Clock, CheckCircle2, AlertCircle } from 'lucide-react'

interface CredentialStatsProps {
  stats: {
    total: number
    active: number
    revoked: number
    expired: number
    byType: Record<string, number>
  }
}

export function CredentialStats({ stats }: CredentialStatsProps) {
  return (
    <div className="space-y-4">
      {/* Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-2xl font-bold text-primary">{stats.total}</p>
            </div>
            <Shield className="w-4 h-4 text-primary/50" />
          </div>
        </Card>

        <Card className="p-4 bg-green-500/5 border-green-500/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Active</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-green-500/50" />
          </div>
        </Card>

        <Card className="p-4 bg-orange-500/5 border-orange-500/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Revoked</p>
              <p className="text-2xl font-bold text-orange-600">{stats.revoked}</p>
            </div>
            <AlertCircle className="w-4 h-4 text-orange-500/50" />
          </div>
        </Card>

        <Card className="p-4 bg-red-500/5 border-red-500/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Expired</p>
              <p className="text-2xl font-bold text-red-600">{stats.expired}</p>
            </div>
            <Clock className="w-4 h-4 text-red-500/50" />
          </div>
        </Card>
      </div>

      {/* By Type */}
      {Object.keys(stats.byType).length > 0 && (
        <Card className="p-4">
          <h3 className="text-sm font-semibold mb-3">By Type</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(stats.byType).map(([type, count]) => (
              <Badge key={type} variant="secondary">
                {type.replace(/_/g, ' ')}: {count}
              </Badge>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
