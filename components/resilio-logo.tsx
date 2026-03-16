'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export function ResilioLogo() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <Link href="/" className="fixed top-4 left-4 z-50 group">
      <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/10 transition">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center font-bold text-sm text-primary-foreground">
          R
        </div>
        <span className="text-sm font-semibold text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          Resilio
        </span>
      </div>
    </Link>
  )
}
