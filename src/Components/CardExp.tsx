import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image"

export default function CardExp(props: { logo: StaticImport; logoClassName: string; subheading: string; title: string; }) {
  return (
    <div className="h-60 p-7 rounded-[14px] bg-surface border border-line flex flex-col justify-between">
      <Image src={props.logo} alt={`${props.title} logo`} className={`${props.logoClassName} self-start w-auto max-w-40 object-contain object-left`} />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.04em] text-muted mb-1.5">{props.subheading}</p>
        <h3 className="font-display text-[26px] font-medium tracking-[-0.02em]">{props.title}</h3>
      </div>
    </div>
  );
}
