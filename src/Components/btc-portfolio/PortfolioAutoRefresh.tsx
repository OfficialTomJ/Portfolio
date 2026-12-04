"use client";

import { useEffect, useState } from "react";
import type { PublicPortfolio } from "@/lib/btc-portfolio/schema";
import { watchPortfolio, type PortfolioFreshness } from "@/lib/btc-portfolio/refresh";
import { portfolioHeadCopyForData } from "@/lib/btc-portfolio/head-copy";
import PortfolioDashboard from "./PortfolioDashboard";

/** Public releases only. Admin draft previews deliberately do not subscribe to this feed. */
export default function PortfolioAutoRefresh({ data }: { data: PublicPortfolio }) {
  const [snapshot, setSnapshot] = useState<{ data: PublicPortfolio; freshness: PortfolioFreshness }>({ data, freshness: { status: "checking", checkedAt: null } });
  const delayed = snapshot.data.valuation?.status === "delayed";
  const title = portfolioHeadCopyForData(snapshot.data).title;
  useEffect(() => { document.title = title; }, [title]);
  useEffect(() => {
    const watcher = watchPortfolio({
      // Keep the tab-bar return current in background tabs too.
      isActive: () => navigator.onLine,
      onData: result => setSnapshot(previous => {
        const sameRelease = previous.data.release === result.data.release && previous.data.publishedAt === result.data.publishedAt;
        // Separate server instances can return differently aged valuations for the same release.
        const next = sameRelease && previous.data.asOf > result.data.asOf ? previous.data : result.data;
        return { data: next, freshness: { status: result.data.valuation?.status === "delayed" ? "error" : "ready", checkedAt: result.checkedAt } };
      }),
      onError: () => setSnapshot(previous => ({ ...previous, freshness: { ...previous.freshness, status: navigator.onLine ? "error" : "offline" } })),
    });
    const resume = () => { void watcher.refresh(); };
    const visibility = () => { if (document.visibilityState === "visible") resume(); };
    const offline = () => { watcher.cancel(); setSnapshot(previous => ({ ...previous, freshness: { ...previous.freshness, status: "offline" } })); };
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("focus", resume);
    window.addEventListener("online", resume);
    window.addEventListener("offline", offline);
    return () => {
      watcher.stop();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("focus", resume);
      window.removeEventListener("online", resume);
      window.removeEventListener("offline", offline);
    };
  }, []);
  return <PortfolioDashboard data={snapshot.data} freshness={{ ...snapshot.freshness, status: delayed && snapshot.freshness.status === "ready" ? "error" : snapshot.freshness.status }}/>;
}
