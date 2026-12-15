import './globals.css'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { fontVariables } from '../lib/fonts'

export const metadata = {
  title: 'Thomas Johnston',
  description: 'Personal Portfolio'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
