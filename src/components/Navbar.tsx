import { Box } from "lucide-react";
import { SITE_CONFIG } from "@/data/seed3d3";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#090b10]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-slate-900 text-sky-400 transition group-hover:border-sky-400">
            <Box className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-slate-100 sm:text-base">
              seed3d3<span className="text-sky-400">.com</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Unofficial Companion
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a href="#splitter" className="transition hover:text-sky-400">
            6-View Splitter
          </a>
          <a href="#director" className="transition hover:text-sky-400">
            3D Director Prompts
          </a>
          <a href="#showcase" className="transition hover:text-sky-400">
            3D Showcase
          </a>
          <a href="#workflow" className="transition hover:text-sky-400">
            Workflow
          </a>
          <a href="#faq" className="transition hover:text-sky-400">
            FAQ
          </a>
        </nav>

        <a
          href={SITE_CONFIG.dreaminaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20 sm:text-sm"
        >
          Dreamina ↗
        </a>
      </div>
    </header>
  );
}
