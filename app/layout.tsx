import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'GENYON — Organic Algorithm',
  description: 'GENYON is not a supplement. It’s an organic algorithm.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}