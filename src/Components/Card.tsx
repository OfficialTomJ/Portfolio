import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image"
import { FiArrowUpRight } from "react-icons/fi";

export default function Card(props: { link: string; image: StaticImport; index: string; subheading: string; title: string; imagePosition?: string }) {
  const external = props.link.startsWith("http");
  return (
    <a
      href={props.link}
      className="group flex flex-col gap-[18px]"
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      <div className="aspect-[81/64] overflow-hidden rounded-[14px] border border-line bg-surface">
        <Image
          src={props.image}
          alt={props.title}
          sizes="(min-width: 1040px) 508px, 100vw"
          className={`size-full object-cover ${props.imagePosition ?? "object-center"} transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]`}
        />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.04em] text-muted mb-1.5">{props.index} · {props.subheading}</p>
          <h3 className="font-display text-[26px] font-medium tracking-[-0.02em]">{props.title}</h3>
        </div>
        <span className="flex-none size-10 rounded-full bg-signal text-ink flex items-center justify-center transition-transform duration-250 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
          <FiArrowUpRight className="size-[18px]" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
