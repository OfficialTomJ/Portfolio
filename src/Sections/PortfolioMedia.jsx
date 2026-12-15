import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import SectionHeader from '../Components/SectionHeader.tsx';
import FORBES from "../../public/ForbesLogo.png";
import FOUNDATION from "../../public/AppleFoundationLogo.png";

const press = [
  {
    href: "https://www.forbes.com/sites/elainepofeldt/2019/08/25/how-two-young-entrepreneurs-created-a-million-dollar-streetwear-brand/",
    logo: FORBES,
    logoClassName: "max-h-11",
    alt: "Forbes",
    meta: "Forbes · Aug 2019",
    title: "How two young entrepreneurs created a million-dollar streetwear brand",
  },
  {
    href: "https://www.uts.edu.au/about/faculty-engineering-and-information-technology/apple-foundation-program-uts",
    logo: FOUNDATION,
    logoClassName: "max-h-12",
    alt: "Apple Foundation Program",
    meta: "UTS · Alumnus",
    title: "Apple Foundation Program",
  },
];

export default function PortfolioMedia() {
    return (
        <section className="py-12">
            <SectionHeader index="03" title="Media" />
            <div className="flex flex-col">
                {press.map((item) => (
                    <a
                        key={item.alt}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-wrap items-center gap-x-10 gap-y-5 py-7 px-1 border-b border-line"
                    >
                        <div className="flex-[0_0_180px] h-14 flex items-center">
                            <Image alt={item.alt} src={item.logo} className={`${item.logoClassName} w-auto max-w-[170px]`} />
                        </div>
                        <div className="flex-[1_1_360px] min-w-0">
                            <p className="font-mono text-xs uppercase tracking-[0.04em] text-muted mb-1.5">{item.meta}</p>
                            <h3 className="font-display text-[22px] font-medium tracking-[-0.015em] leading-snug">{item.title}</h3>
                        </div>
                        <span className="hidden sm:flex flex-none size-10 rounded-full border border-line-strong items-center justify-center transition duration-250 group-hover:border-paper group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
                            <FiArrowUpRight className="size-4" aria-hidden="true" />
                        </span>
                    </a>
                ))}
            </div>
        </section>
    )
}
