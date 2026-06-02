import { ReactNode } from "react";
import AdBanner from "@/components/ui/AdBanner";

interface ToolLayoutProps {
  title: string;
  description: string;
  icon: string;
  children: ReactNode;
  sidebar?: ReactNode;
}

export default function ToolLayout({ title, description, icon, children, sidebar }: ToolLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top AdSense */}
      <AdBanner id="tool-top" size="leaderboard" className="mb-8" />

      <div className="mb-8 animate-slide-up">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{icon}</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">{title}</h1>
        </div>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl">{description}</p>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Main content */}
        <div className="flex-1 min-w-0">{children}</div>

        {/* Desktop sidebar with AdSense */}
        <div className="hidden xl:block w-72 space-y-4">
          <AdBanner id="tool-sidebar" size="rectangle" />
          {sidebar}
        </div>
      </div>

      {/* Bottom AdSense */}
      <AdBanner id="tool-bottom" size="leaderboard" className="mt-10" />
    </div>
  );
}
