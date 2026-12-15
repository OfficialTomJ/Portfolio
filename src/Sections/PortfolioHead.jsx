import Image from 'next/image';
import ProfilePic from '../../public/profile.png';
import { FiArrowUpRight } from 'react-icons/fi'

const links = [
  { label: 'GitHub', href: 'https://github.com/OfficialTomJ' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thomas-johnston3301ab/' },
];

export default function PortfolioHead() {
  return (
    <section className="pt-16 pb-12 lg:pt-24 lg:pb-[72px]">
      <Image src={ProfilePic} className="w-[72px] h-auto mb-8" alt="Tom's avatar" priority />
      <h1 className="font-display font-medium text-[44px] sm:text-6xl lg:text-[84px] leading-[1.02] tracking-[-0.035em] max-w-[900px]">
        I&apos;m Tom - Graduate Software Engineer.
        <span className="inline-block w-[0.08em] h-[0.82em] ml-[0.08em] align-[-0.04em] bg-signal animate-blink" aria-hidden="true" />
      </h1>
      <div className="grid gap-10 mt-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <p className="text-lg leading-relaxed text-body max-w-[560px]">
          I&apos;m currently a Software Engineer at <strong className="text-paper font-semibold">Commonwealth Bank</strong>.
          <br /><br />
          I began my career by running an e-commerce brand, but I have since delved into the world of technology, where I have
          been involved in building products and user interfaces for thousands of users. Additionally, I am proud to be an
          alumni of the <strong className="text-paper font-semibold">Apple Foundation Program</strong> and UTS graduate.
        </p>
        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 h-11 px-[18px] rounded-full border border-line-strong text-sm font-medium transition-colors hover:border-paper"
            >
              {link.label}
              <FiArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
