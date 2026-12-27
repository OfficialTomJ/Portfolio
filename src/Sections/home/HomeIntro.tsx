import { Fragment } from 'react'
import Link from 'next/link'
import { FaInstagram } from 'react-icons/fa6'
import { SiSubstack } from 'react-icons/si'
import DeskPhoto from './DeskPhoto'
import Portrait from './Portrait'
import { Lines, Words, step } from './Reveal'
import styles from './home.module.css'

const FORBES =
  'https://www.forbes.com/sites/elainepofeldt/2019/08/25/how-two-young-entrepreneurs-created-a-million-dollar-streetwear-brand/'
const SUBSTACK = 'https://thomasjohnston.substack.com'

const socials = [
  { label: '@officialtomj', name: 'Instagram', href: 'https://www.instagram.com/officialtomj', Icon: FaInstagram },
  { label: 'Substack', name: 'Substack', href: SUBSTACK, Icon: SiSubstack },
]

export default function HomeIntro() {
  return (
    <>
      <Portrait />
      <h1 className="mt-5 flex flex-col font-serif font-semibold text-[clamp(34px,9.4vw,58px)] leading-[1.12] tracking-[-0.02em]">
        <Lines lines={['Hey, I’m Tom.', 'I’m building a life', 'off the usual path.']} />
      </h1>

      <nav aria-label="Social" className="mt-3.5 flex flex-wrap justify-center gap-x-[22px]">
        {socials.map(({ label, name, href, Icon }, i) => (
          <a
            key={name}
            href={href}
            aria-label={label === name ? undefined : `${name}, ${label}`}
            style={step(i)}
            className={`${styles.social} inline-flex min-h-11 items-center gap-2 px-1 text-[15px] font-medium text-[#d0d0d0] hover:text-white`}
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>

      <p className="mt-[clamp(18px,2vw,24px)] max-w-[520px] text-[clamp(18px,4.6vw,20px)] leading-[1.6] text-[#b8b8b8] text-pretty">
        <Words>
          {[
            'I co-founded',
            <a key="blvck" className={styles.storyLink} href={FORBES}>BLVCK Paris</a>,
            'in 2017 and later sold it. Markets taught me how to take risk. Now I write',
            <Link key="software" className={styles.storyLink} href="/portfolio">software</Link>,
            'and build',
            <Fragment key="chronicles"><a className={styles.storyLink} href={SUBSTACK}>Chronicles</a>.</Fragment>,
            'I’m sharing the process from the start, for anyone building their own version.',
          ]}
        </Words>
      </p>

      <DeskPhoto />
    </>
  )
}
