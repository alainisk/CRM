import { appName } from '@/components/district-brand'
import type { Metadata } from 'next'

import './globals.css'

const product = `District | ${appName}`

export const metadata: Metadata = {
  applicationName: appName,
  title: { default: product, template: product },
  description: 'Customer relationship management in the DISTRICT suite',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  )
}
