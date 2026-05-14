'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// This component runs inside the site (not admin)
// It sends the current pathname to the parent window (admin design page)
// so the sidebar can filter settings contextually
export function PathnameBroadcaster() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.parent !== window) {
      window.parent.postMessage(
        { type: 'PATHNAME_CHANGE', pathname },
        '*'
      )
    }
  }, [pathname])

  return null
}
