import Link from "next/link";

export default function TopBar() {
  return (
    <div className="flex justify-between flex-wrap gap-3 py-7 border-b border-line font-mono text-xs uppercase tracking-[0.04em] text-muted">
      <Link href="/portfolio" className="hover:text-paper transition-colors">Thomas Johnston</Link>
      <span className="flex items-center gap-2">
        <span className="size-[7px] rounded-full bg-signal" aria-hidden="true" />
        Sydney, AU
      </span>
    </div>
  );
}
