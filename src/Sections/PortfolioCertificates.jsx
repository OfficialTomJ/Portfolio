import Image from 'next/image';
import SectionHeader from '../Components/SectionHeader.tsx';
import UTS from "../../public/utslogo.png";

const facts = [
  { k: "Course code", v: "C10148v4" },
  { k: "Major", v: "Enterprise Systems" },
  { k: "Minors", v: "Cybersecurity, Data Analytics" },
  { k: "GPA", v: "6.25" },
  { k: "WAM", v: "82.08" },
];

export default function PortfolioCertificates() {
    return (
        <section className="pt-12 pb-24 lg:pb-30">
            <SectionHeader index="04" title="Certificates" />
            <div className="flex flex-wrap gap-8 items-start">
                <Image alt="UTS logo" src={UTS} className="size-16" />
                <div className="flex-[1_1_420px] min-w-0">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.015em] mb-5">Bachelor of Science in Information Technology @ UTS</h3>
                    <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-px bg-line border border-line rounded-xl overflow-hidden">
                        {facts.map((f) => (
                            <div key={f.k} className="bg-ink px-[18px] py-4">
                                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted mb-1.5">{f.k}</dt>
                                <dd className="text-[15px] font-medium">{f.v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
