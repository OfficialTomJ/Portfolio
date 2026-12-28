import Link from 'next/link'
import { SiSubstack } from 'react-icons/si'
import { compact, followerCount } from '../../lib/followers'
import InstagramIcon from './InstagramIcon'
import Portrait from './Portrait'
import { Lines, Words, step } from './Reveal'
import styles from './home.module.css'

const FORBES =
  'https://www.forbes.com/sites/elainepofeldt/2019/08/25/how-two-young-entrepreneurs-created-a-million-dollar-streetwear-brand/'
const SUBSTACK = 'https://thomasjohnston.substack.com'

export default async function HomeIntro() {
  const followers = compact(await followerCount())
  const socials = [
    {
      label: `${followers} followers`,
      name: `Instagram, @officialtomj, ${followers} followers`,
      href: 'https://www.instagram.com/officialtomj',
      icon: <InstagramIcon size={18} />,
    },
    { label: 'Substack', name: 'Substack', href: SUBSTACK, icon: <SiSubstack size={15} className="text-signal" aria-hidden="true" /> },
  ]

  return (
    <>
      <Portrait />
      <h1 className="mt-5 flex flex-col font-semibold text-[clamp(25px,7.9vw,60px)] leading-[1.1] tracking-[-0.045em]">
        <Lines lines={['Hey, I’m Tom.', 'I trade markets and build', 'things I wish existed.']} />
      </h1>

      <nav aria-label="Social" className="mt-6 flex flex-wrap justify-center gap-2">
        {socials.map(({ label, name, href, icon }, i) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            style={step(i)}
            className={`${styles.social} inline-flex h-11 items-center gap-2 rounded-full bg-[#1c1c1c] pr-4 pl-3.5 text-[15px] max-[359px]:pr-3 max-[359px]:pl-2.5 max-[359px]:text-sm font-medium hover:bg-[#262626]`}
          >
            {icon}
            {label}
          </a>
        ))}
      </nav>

      <p className="mt-[clamp(24px,2.4vw,30px)] max-w-[520px] text-[clamp(18px,4.6vw,20px)] leading-[1.6] text-[#b8b8b8] text-pretty">
        <Words>
          {[
            'I co-founded',
            <a key="blvck" className={styles.storyLink} href={FORBES}>BLVCK Paris</a>,
            'off the back of an Instagram page and later sold it. Then I got hooked on markets, which taught me how to take risk. Now I write',
            <Link key="software" className={styles.storyLink} href="/portfolio">software</Link>,
            'and build',
            <a key="chronicles" className={styles.storyLink} href={SUBSTACK}>Chronicles</a>,
            'on the side. A lot has gone right, a lot has gone wrong. If you’re building something too, I’ll share what I learn.',
          ]}
        </Words>
      </p>
    </>
  )
}
