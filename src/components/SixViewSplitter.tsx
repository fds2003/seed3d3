"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import {
  Download,
  Grid,
  ImagePlus,
  PackageCheck,
  RefreshCw,
  Sparkles,
  Trash2,
} from "lucide-react";

type GridLayout = "2x3" | "3x2";
type AspectPreset = "original" | "1:1" | "3:4" | "4:3";
type BgFill = "transparent" | "#ffffff" | "#e2e8f0" | "#0f172a";

interface SlicedView {
  index: number;
  label: string;
  dataUrl: string;
  width: number;
  height: number;
}

const DEFAULT_LABELS = [
  "01_front",
  "02_back",
  "03_left",
  "04_right",
  "05_top",
  "06_bottom",
];

const VIEW_NAME_PRESETS = [
  "01_front",
  "02_back",
  "03_left",
  "04_right",
  "05_top",
  "06_bottom",
  "07_three_quarter_left",
  "08_three_quarter_right",
];

function computeTargetDimensions(
  cellW: number,
  cellH: number,
  preset: AspectPreset
): { width: number; height: number } {
  if (preset === "original") {
    return { width: Math.max(1, Math.round(cellW)), height: Math.max(1, Math.round(cellH)) };
  }
  if (preset === "1:1") return { width: 1024, height: 1024 };
  if (preset === "3:4") return { width: 768, height: 1024 };
  return { width: 1024, height: 768 };
}

export function SixViewSplitter() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [sourceName, setSourceName] = useState<string>("seed3d3_views");
  const [layout, setLayout] = useState<GridLayout>("3x2");
  const [aspect, setAspect] = useState<AspectPreset>("1:1");
  const [bgFill, setBgFill] = useState<BgFill>("#ffffff");
  const [paddingPct, setPaddingPct] = useState<number>(6);
  const [labels, setLabels] = useState<string[]>(DEFAULT_LABELS);
  const [slices, setSlices] = useState<SlicedView[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isZipping, setIsZipping] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const sliceImage = useCallback(
    (imgSrc: string) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const cols = layout === "3x2" ? 3 : 2;
        const rows = layout === "3x2" ? 2 : 3;
        const cellW = img.width / cols;
        const cellH = img.height / rows;
        const { width: outW, height: outH } = computeTargetDimensions(cellW, cellH, aspect);

        const nextSlices: SlicedView[] = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const canvas = document.createElement("canvas");
            canvas.width = outW;
            canvas.height = outH;
            const ctx = canvas.getContext("2d");
            if (!ctx) continue;

            if (bgFill !== "transparent") {
              ctx.fillStyle = bgFill;
              ctx.fillRect(0, 0, outW, outH);
            } else {
              ctx.clearRect(0, 0, outW, outH);
            }

            const padX = (outW * paddingPct) / 100;
            const padY = (outH * paddingPct) / 100;
            const availW = Math.max(1, outW - padX * 2);
            const availH = Math.max(1, outH - padY * 2);

            const scale = Math.min(availW / cellW, availH / cellH);
            const drawW = cellW * scale;
            const drawH = cellH * scale;
            const dx = (outW - drawW) / 2;
            const dy = (outH - drawH) / 2;

            ctx.drawImage(
              img,
              c * cellW,
              r * cellH,
              cellW,
              cellH,
              dx,
              dy,
              drawW,
              drawH
            );

            nextSlices.push({
              index: idx,
              label: labels[idx] || `view_${idx + 1}`,
              dataUrl: canvas.toDataURL("image/png"),
              width: outW,
              height: outH,
            });
          }
        }
        setSlices(nextSlices);
      };
      img.src = imgSrc;
    },
    [aspect, bgFill, labels, layout, paddingPct]
  );

  useEffect(() => {
    if (sourceUrl) {
      sliceImage(sourceUrl);
    }
  }, [sourceUrl, sliceImage]);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const baseName = file.name.replace(/\.[^/.]+$/, "") || "seed3d3_views";
    setSourceName(baseName);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === "string") {
        setSourceUrl(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const generateSampleSheet = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, 1200, 800);

    const viewTitles = ["FRONT", "BACK", "LEFT", "RIGHT", "TOP", "BOTTOM"];
    const colors = ["#0284c7", "#4f46e5", "#0ea5e9", "#6366f1", "#38bdf8", "#818cf8"];

    for (let i = 0; i < 6; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = col * 400;
      const y = row * 400;

      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 8, y + 8, 384, 384);

      // Stylized 3D cube/character silhouette
      ctx.fillStyle = colors[i];
      ctx.beginPath();
      ctx.arc(x + 200, y + 175, 58, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(x + 145, y + 235, 110, 90);

      ctx.fillStyle = "#334155";
      ctx.font = "bold 22px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(viewTitles[i], x + 200, y + 365);
    }

    setLayout("3x2");
    setSourceName("sample_6view_turnaround");
    setSourceUrl(canvas.toDataURL("image/png"));
  };

  const handleDownloadSingle = (slice: SlicedView) => {
    saveAs(slice.dataUrl, `${slice.label}.png`);
  };

  const handleDownloadZip = async () => {
    if (slices.length === 0) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();
      slices.forEach((s) => {
        const base64 = s.dataUrl.split(",")[1];
        if (base64) {
          zip.file(`${s.label}.png`, base64, { base64: true });
        }
      });
      const blob = await zip.generateAsync({ type: "blob" });
      saveAs(blob, `${sourceName}_6views.zip`);
    } finally {
      setIsZipping(false);
    }
  };

  const updateLabel = (idx: number, val: string) => {
    setLabels((prev) => prev.map((item, i) => (i === idx ? val : item)));
  };

  return (
    <section id="splitter" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
              <Grid className="h-4 w-4" />
              <span>Tool 01 • Browser-Only Canvas Engine</span>
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              6-View Reference Grid &amp; Splitter
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Turn a single AI-generated 6-view turnaround sheet into 6 cleanly cropped, padded, and
              named PNG files ready for Seed3D 3.0 multi-view upload.
            </p>
          </div>

          <button
            type="button"
            onClick={generateSampleSheet}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Load Demo 6-View Sheet</span>
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Controls & Upload Panel */}
          <div className="space-y-5 rounded-2xl border border-slate-800 bg-[#10141d] p-5 lg:col-span-4">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleFile(file);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition ${
                isDragging
                  ? "border-sky-400 bg-sky-500/10"
                  : "border-slate-700 bg-slate-900/60 hover:border-slate-500"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />
              <ImagePlus className="mx-auto h-8 w-8 text-sky-400" />
              <p className="mt-2 text-sm font-semibold text-slate-200">
                Drop your 6-view sheet here
              </p>
              <p className="mt-1 text-xs text-slate-400">
                PNG, JPG, WebP • Processed 100% locally
              </p>
            </div>

            {/* Grid Layout */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Grid Layout (Cols × Rows)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["3x2", "2x3"] as GridLayout[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setLayout(mode)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      layout === mode
                        ? "border-sky-400 bg-sky-500/15 text-sky-300"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {mode === "3x2" ? "3 × 2 (Landscape)" : "2 × 3 (Portrait)"}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Output Aspect &amp; Size
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "1:1", label: "1:1 (1024²)" },
                    { id: "3:4", label: "3:4 (768×1024)" },
                    { id: "4:3", label: "4:3 (1024×768)" },
                    { id: "original", label: "Original Cell" },
                  ] as { id: AspectPreset; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAspect(item.id)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      aspect === item.id
                        ? "border-sky-400 bg-sky-500/15 text-sky-300"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Background Fill */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Padding Background Color
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(
                  [
                    { val: "#ffffff", label: "White" },
                    { val: "#e2e8f0", label: "Studio" },
                    { val: "#0f172a", label: "Dark" },
                    { val: "transparent", label: "None" },
                  ] as { val: BgFill; label: string }[]
                ).map((bg) => (
                  <button
                    key={bg.val}
                    type="button"
                    onClick={() => setBgFill(bg.val)}
                    className={`rounded-lg border px-2 py-2 text-xs font-medium transition ${
                      bgFill === bg.val
                        ? "border-sky-400 bg-sky-500/15 text-sky-300"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Padding Slider */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-slate-400">
                  Safe Margin Padding
                </span>
                <span className="font-mono text-sky-400">{paddingPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                step={2}
                value={paddingPct}
                onChange={(e) => setPaddingPct(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>

            {slices.length > 0 && (
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={isZipping}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300 disabled:opacity-60"
                >
                  {isZipping ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <PackageCheck className="h-4 w-4" />
                  )}
                  <span>{isZipping ? "Packaging..." : "Download All (.ZIP)"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSourceUrl(null);
                    setSlices([]);
                  }}
                  title="Clear"
                  className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-slate-400 transition hover:border-rose-500/50 hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Preview Grid */}
          <div className="rounded-2xl border border-slate-800 bg-[#10141d] p-5 lg:col-span-8">
            {slices.length === 0 ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-950/50 p-8 text-center">
                <Grid className="h-10 w-10 text-slate-600" />
                <h3 className="mt-3 text-base font-semibold text-slate-200">
                  No turnaround sheet loaded yet
                </h3>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-400">
                  Upload a 2×3 or 3×2 reference grid on the left, or click{" "}
                  <button
                    type="button"
                    onClick={generateSampleSheet}
                    className="font-semibold text-sky-400 underline underline-offset-2 hover:text-sky-300"
                  >
                    Load Demo 6-View Sheet
                  </button>{" "}
                  to test slicing and ZIP export right away.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    6 Sliced Views ({slices[0]?.width}×{slices[0]?.height}px PNG)
                  </span>
                  <span className="text-xs text-slate-500">
                    Rename view tags below before exporting ZIP
                  </span>
                </div>
                <div
                  className={`grid gap-4 ${
                    layout === "3x2" ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"
                  }`}
                >
                  {slices.map((slice, idx) => (
                    <div
                      key={slice.index}
                      className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80"
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-[linear-gradient(45deg,#1e293b_25%,transparent_25%),linear-gradient(-45deg,#1e293b_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#1e293b_75%),linear-gradient(-45deg,transparent_75%,#1e293b_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={slice.dataUrl}
                          alt={slice.label}
                          className="h-full w-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => handleDownloadSingle(slice)}
                          title="Download PNG"
                          className="absolute right-2 top-2 rounded-lg bg-slate-950/80 p-1.5 text-slate-200 opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-sky-400 hover:text-slate-950"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="border-t border-slate-800 p-2.5">
                        <select
                          value={
                            VIEW_NAME_PRESETS.includes(labels[idx]) ? labels[idx] : "custom"
                          }
                          onChange={(e) => {
                            if (e.target.value !== "custom") {
                              updateLabel(idx, e.target.value);
                            }
                          }}
                          className="mb-1.5 w-full rounded border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200 focus:border-sky-400 focus:outline-none"
                        >
                          {VIEW_NAME_PRESETS.map((preset) => (
                            <option key={preset} value={preset}>
                              {preset}
                            </option>
                          ))}
                          <option value="custom">Custom name...</option>
                        </select>
                        <input
                          type="text"
                          value={labels[idx] || ""}
                          onChange={(e) => updateLabel(idx, e.target.value)}
                          className="w-full rounded border border-slate-800 bg-slate-950/60 px-2 py-1 font-mono text-[11px] text-sky-300 focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
