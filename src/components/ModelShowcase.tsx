"use client";

import React, { useEffect, useState } from "react";
import { Box, Eye, Layers, RotateCw } from "lucide-react";
import { MODEL_SAMPLES } from "@/data/seed3d3";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          alt?: string;
          "auto-rotate"?: boolean;
          "camera-controls"?: boolean;
          "shadow-intensity"?: string;
          exposure?: string;
          "environment-image"?: string;
          ar?: boolean;
          loading?: "auto" | "lazy" | "eager";
        },
        HTMLElement
      >;
    }
  }
}

export function ModelShowcase() {
  const [activeId, setActiveId] = useState(MODEL_SAMPLES[0].id);
  const [autoRotate, setAutoRotate] = useState(true);
  const [exposure, setExposure] = useState(1.0);
  const [viewerReady, setViewerReady] = useState(false);

  useEffect(() => {
    import("@google/model-viewer").then(() => {
      setViewerReady(true);
    });
  }, []);

  const activeModel =
    MODEL_SAMPLES.find((m) => m.id === activeId) || MODEL_SAMPLES[0];

  return (
    <section id="showcase" className="scroll-mt-20 border-t border-slate-800/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
              <Box className="h-4 w-4" />
              <span>Section 04 • Interactive GLB Inspector</span>
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Interactive 3D Texture Showcase
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Drag to orbit 360°, scroll to zoom, and inspect how multi-view reference sheets
              translate into watertight, textured GLB assets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                autoRotate
                  ? "border-sky-400 bg-sky-500/15 text-sky-300"
                  : "border-slate-700 bg-slate-900 text-slate-300"
              }`}
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Auto-Rotate: {autoRotate ? "ON" : "OFF"}</span>
            </button>

            <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300">
              <Eye className="h-3.5 w-3.5 text-slate-400" />
              <span>Exposure</span>
              <input
                type="range"
                min={0.6}
                max={1.6}
                step={0.1}
                value={exposure}
                onChange={(e) => setExposure(Number(e.target.value))}
                className="w-16 accent-sky-400"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Model Selector List */}
          <div className="space-y-3 lg:col-span-4">
            {MODEL_SAMPLES.map((model) => {
              const isActive = model.id === activeModel.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setActiveId(model.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    isActive
                      ? "border-sky-400 bg-sky-500/10"
                      : "border-slate-800 bg-[#10141d] hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{model.name}</span>
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-sky-300">
                      {model.fileSize}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-indigo-300">{model.category}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {model.description}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Layers className="h-3 w-3" /> {model.polyCount}
                    </span>
                    <span>• GLB / PBR</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 3D Viewport */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[radial-gradient(circle_at_center,#172033_0%,#090b10_75%)] lg:col-span-8">
            <div className="h-[380px] w-full sm:h-[450px]">
              {viewerReady ? (
                <model-viewer
                  key={activeModel.id}
                  src={activeModel.src}
                  alt={`${activeModel.name} interactive 3D GLB preview`}
                  auto-rotate={autoRotate || undefined}
                  camera-controls
                  shadow-intensity="1"
                  exposure={String(exposure)}
                  loading="eager"
                  style={{ width: "100%", height: "100%", backgroundColor: "transparent" }}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-400">
                  Loading 3D WebGL Viewer...
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-[#0d1118]/90 px-4 py-2.5 text-xs text-slate-400">
              <span>
                Inspecting: <strong className="text-slate-200">{activeModel.name}</strong>
              </span>
              <span>Drag to orbit • Scroll to zoom • Right-drag to pan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
