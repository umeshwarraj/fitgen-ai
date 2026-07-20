import { useEffect } from 'react'

export default function BlankPageDebug() {
  useEffect(() => {
    // Helpful for diagnosing blank page issues
    console.log('[BlankPageDebug] mounted')
  }, [])

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 18, fontWeight: 700 }}>Debug page</h1>
      <p style={{ marginTop: 8, color: '#94a3b8' }}>
        If you see this, the app is rendering. Otherwise, there is a runtime error before React mounts.
      </p>
    </div>
  )
}

