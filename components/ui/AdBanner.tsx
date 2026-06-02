"use client";

import { useEffect } from "react";

interface AdBannerProps {
  id: string;
  size?: "leaderboard" | "rectangle" | "sidebar";
  className?: string;
  slot?: string;
}

const PUBLISHER_ID = "ca-pub-4188117780979840";

export default function AdBanner({ id, size = "leaderboard", className = "", slot }: AdBannerProps) {
  useEffect(() => {
    try {
      (window as unknown as Record<string, unknown[]>).adsbygoogle =
        (window as unknown as Record<string, unknown[]>).adsbygoogle || [];
      (window as unknown as Record<string, unknown[]>).adsbygoogle.push({});
    } catch {}
  }, []);

  const heightClass = {
    leaderboard: "min-h-[90px]",
    rectangle: "min-h-[250px]",
    sidebar: "min-h-[600px]",
  }[size];

  if (!slot) {
    return (
      <div
        className={`w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 text-xs font-medium ${heightClass} ${className}`}
        id={id}
      >
        <span>Espacio publicitario - Anade el slot ID de AdSense</span>
      </div>
    );
  }

  return (
    <div className={`w-full overflow-hidden ${heightClass} ${className}`} id={id}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
