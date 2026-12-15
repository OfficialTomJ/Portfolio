import { ReactNode } from "react";

export default function SectionHeader(props: { index: string; title: string; aside?: ReactNode }) {
  return (
    <div className="flex items-baseline gap-4 pb-5 mb-7 border-b border-line">
      <span className="font-mono text-[13px] text-signal">{props.index}</span>
      <h2 className="font-display font-medium text-[28px] tracking-[-0.02em]">{props.title}</h2>
      {props.aside && <span className="ml-auto font-mono text-xs text-muted">{props.aside}</span>}
    </div>
  );
}
