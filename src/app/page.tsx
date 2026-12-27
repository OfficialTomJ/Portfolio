import type { Metadata } from 'next'
import Link from 'next/link'
import HomeIntro from '../Sections/home/HomeIntro'
import HomeSignup from '../Sections/home/HomeSignup'
import styles from '../Sections/home/home.module.css'
import { lora } from '../lib/homeFonts'
import { SITE_NAME } from '../lib/seo'

const description = 'I’m building a life off the usual path, and writing letters about it. What worked, what broke, what’s next.'
const image = { url: '/og-home.png', width: 1200, height: 630, alt: 'Hey, I’m Tom. I’m building a life off the usual path.' }

export const metadata: Metadata = {
  title: SITE_NAME,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: SITE_NAME, title: SITE_NAME, description, url: '/', images: [image] },
  twitter: { card: 'summary_large_image', title: SITE_NAME, description, images: [image.url] },
}

export default function Home() {
  return (
    <div className={`${lora.variable} ${styles.page} flex min-h-svh flex-col items-center bg-black px-5 pt-[clamp(28px,6vw,80px)] text-center text-[#f7f7f7]`}>
      <main className="flex w-full flex-col items-center">
        <HomeSignup intro={<HomeIntro />} />
      </main>
      <footer className={`${styles.footer} mt-[clamp(28px,4vw,48px)] flex gap-6 pb-7 text-sm text-[#8f8f8f]`}>
        <Link href="/portfolio" className="inline-flex min-h-11 items-center hover:text-white">My work</Link>
        <a href="https://mentor.thomas-johnston.com/privacy" className="inline-flex min-h-11 items-center hover:text-white">Privacy</a>
      </footer>
    </div>
  )
}
