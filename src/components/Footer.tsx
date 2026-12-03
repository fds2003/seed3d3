import { SITE_CONFIG } from "@/data/seed3d3";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#07090d] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="text-sm font-semibold text-slate-200">
            seed3d3.com — Companion Toolkit for Seed3D 3.0
          </p>
          <p className="mt-1 text-xs text-slate-500">{SITE_CONFIG.disclaimer}</p>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-400">
          <a
            href={SITE_CONFIG.dreaminaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-sky-400"
          >
            Dreamina ↗
          </a>
          <a
            href={SITE_CONFIG.jimengUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-sky-400"
          >
            Jimeng ↗
          </a>
          <a href="#splitter" className="transition hover:text-sky-400">
            6-View Splitter
          </a>
          <a href="#director" className="transition hover:text-sky-400">
            Prompt Builder
          </a>
        </div>
      </div>
    </footer>
  );
}
