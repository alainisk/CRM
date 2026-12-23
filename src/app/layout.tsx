import { appName, suiteName } from '@/components/district-brand'
import type { Metadata } from 'next'

import './globals.css'

const product = `${appName} · ${suiteName}`

export const metadata: Metadata = {
  applicationName: appName,
  title: { default: product, template: `%s · ${product}` },
  description: 'Customer relationship management in the DISTRICT suite',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  )
}
