import { ArrowDown, ExternalLink, Layers, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/seed3d3";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Independent Unofficial Companion Tool &amp; Guide for Seed3D 3.0</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            Seed3D 3.0: Multi-View Image to 3D &amp;{" "}
            <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              3D Director Companion
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Upload up to 6 multi-view images to generate textured 3D models and seamlessly stage
            them in Jimeng Canvas &amp; the 3D Director. Slice turnaround sheets locally in your
            browser, craft camera &amp; blocking prompts, and inspect 360° GLB assets.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="#splitter"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-300 sm:w-auto"
            >
              <Layers className="h-4 w-4" />
              <span>Try 6-View Prep Tool</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={SITE_CONFIG.dreaminaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 sm:w-auto"
            >
              <span>Launch in Dreamina / Jimeng</span>
              <ExternalLink className="h-4 w-4 text-slate-400" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span>✓ 100% Client-Side Canvas Processing</span>
            <span>✓ No Sign-up or Watermark</span>
            <span>✓ Up to 6-View ZIP Export</span>
            <span>✓ English &amp; Chinese Director Prompts</span>
          </div>
        </div>
      </div>
    </section>
  );
}
