import { Lora } from 'next/font/google'

// Kept apart from fonts.ts so only the homepage downloads it.
export const lora = Lora({ subsets: ['latin'], variable: '--font-lora' })
