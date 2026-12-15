import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'

const display = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-space-grotesk' })
const sans = Inter({ subsets: ['latin'], variable: '--font-inter' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains-mono' })

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`
