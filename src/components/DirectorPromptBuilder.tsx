"use client";

import React, { useMemo, useState } from "react";
import { Check, Clapperboard, Copy, Sparkles } from "lucide-react";

interface OptionItem {
  id: string;
  en: string;
  zh: string;
}

const FRAMING_OPTIONS: OptionItem[] = [
  { id: "wide", en: "Wide establishing shot", zh: "大远景/全景建立镜头" },
  { id: "medium", en: "Medium shot (waist-up)", zh: "中景（腰部以上）" },
  { id: "closeup", en: "Close-up detail shot", zh: "特写镜头" },
  { id: "low-angle", en: "Heroic low-angle shot", zh: "低角度仰拍" },
  { id: "ots", en: "Over-the-shoulder shot", zh: "过肩镜头" },
];

const CAMERA_OPTIONS: OptionItem[] = [
  { id: "orbit", en: "smooth 360-degree orbit around the 3D subject", zh: "围绕3D主体平滑环绕运镜" },
  { id: "dolly-in", en: "slow cinematic dolly-in push toward the subject", zh: "电影感缓慢推镜头靠近主体" },
  { id: "dolly-out", en: "gradual pull-back reveal exposing the full scene", zh: "缓慢拉远揭示完整场景" },
  { id: "pan-right", en: "steady horizontal pan from left to right", zh: "稳定向右横摇镜头" },
  { id: "tracking", en: "dynamic side-tracking follow shot", zh: "动态侧面跟拍" },
  { id: "crane-up", en: "elevating crane-up movement", zh: "摇臂上升俯视运镜" },
];

const BLOCKING_OPTIONS: OptionItem[] = [
  { id: "enter-turn", en: "character enters frame from the left, pauses, and turns toward camera", zh: "角色从画面左侧入画，停顿后转身面向镜头" },
  { id: "confront", en: "two subjects face off in tense standoff blocking", zh: "双主体在场景中形成对峙走位" },
  { id: "walk-through", en: "subject walks forward steadily through the foreground props", zh: "主体稳步向前穿梭经过前景道具" },
  { id: "idle-inspect", en: "subject remains centered in hero pose while light sweeps across textures", zh: "主体保持展示姿态，光影掠过表面纹理" },
  { id: "action-dash", en: "character dashes diagonally across the 3D stage with subtle motion blur", zh: "角色沿对角线快速穿过3D舞台" },
];

const LIGHTING_OPTIONS: OptionItem[] = [
  { id: "studio", en: "clean three-point studio rim lighting, sharp PBR reflections", zh: "干净的三点棚拍轮廓光，锐利PBR质感反射" },
  { id: "cyber", en: "neon cyan and magenta volumetric lighting, atmospheric haze", zh: "赛博霓虹青紫体积光，带氛围薄雾" },
  { id: "golden", en: "warm golden-hour sunlight casting soft ground shadows", zh: "温暖黄金时段阳光，投射柔和地面阴影" },
  { id: "dramatic", en: "high-contrast chiaroscuro key light", zh: "高对比戏剧性明暗主光" },
];

export function DirectorPromptBuilder() {
  const [subject, setSubject] = useState("textured 3D sci-fi character");
  const [framing, setFraming] = useState(FRAMING_OPTIONS[1].id);
  const [camera, setCamera] = useState(CAMERA_OPTIONS[0].id);
  const [blocking, setBlocking] = useState(BLOCKING_OPTIONS[0].id);
  const [lighting, setLighting] = useState(LIGHTING_OPTIONS[0].id);
  const [speed, setSpeed] = useState<"slow" | "medium" | "fast">("medium");
  const [copiedMode, setCopiedMode] = useState<"en" | "zh" | null>(null);

  const selected = useMemo(() => {
    const f = FRAMING_OPTIONS.find((o) => o.id === framing) || FRAMING_OPTIONS[0];
    const c = CAMERA_OPTIONS.find((o) => o.id === camera) || CAMERA_OPTIONS[0];
    const b = BLOCKING_OPTIONS.find((o) => o.id === blocking) || BLOCKING_OPTIONS[0];
    const l = LIGHTING_OPTIONS.find((o) => o.id === lighting) || LIGHTING_OPTIONS[0];
    return { f, c, b, l };
  }, [framing, camera, blocking, lighting]);

  const prompts = useMemo(() => {
    const paceEn =
      speed === "slow" ? "slow, deliberate pacing" : speed === "fast" ? "energetic, fast pacing" : "balanced cinematic pacing";
    const paceZh =
      speed === "slow" ? "缓慢沉稳节奏" : speed === "fast" ? "紧凑快速节奏" : "均衡电影感节奏";

    const en = `${selected.f.en} of the ${subject.trim() || "3D subject"}, ${selected.c.en} at ${paceEn}. Blocking: ${selected.b.en}. Lighting & look: ${selected.l.en}, consistent 3D geometry and texture fidelity across frames.`;
    const zh = `【即梦3D导演台分镜】${selected.f.zh}，主体为“${subject.trim() || "3D角色资产"}”，${selected.c.zh}（${paceZh}）。走位调度：${selected.b.zh}。光影质感：${selected.l.zh}，保持多帧3D几何与纹理一致性。`;
    return { en, zh };
  }, [selected, speed, subject]);

  const applyPreset = (preset: "hero" | "chase" | "standoff") => {
    if (preset === "hero") {
      setFraming("low-angle");
      setCamera("orbit");
      setBlocking("idle-inspect");
      setLighting("studio");
      setSpeed("slow");
    } else if (preset === "chase") {
      setFraming("wide");
      setCamera("tracking");
      setBlocking("action-dash");
      setLighting("cyber");
      setSpeed("fast");
    } else {
      setFraming("ots");
      setCamera("dolly-in");
      setBlocking("confront");
      setLighting("dramatic");
      setSpeed("medium");
    }
  };

  const copyText = async (text: string, mode: "en" | "zh") => {
    await navigator.clipboard.writeText(text);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 1800);
  };

  return (
    <section id="director" className="scroll-mt-20 border-t border-slate-800/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              <Clapperboard className="h-4 w-4" />
              <span>Tool 02 • Canvas &amp; 3D Director Stage</span>
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              3D Director Camera &amp; Blocking Prompt Builder
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Combine framing, camera movement, character blocking, and lighting into clean EN/ZH
              prompts tailored for Dreamina &amp; Jimeng&apos;s 3D Director stage.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyPreset("hero")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400"
            >
              <Sparkles className="h-3 w-3 text-sky-400" />
              Hero Orbit
            </button>
            <button
              type="button"
              onClick={() => applyPreset("chase")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400"
            >
              <Sparkles className="h-3 w-3 text-indigo-400" />
              Action Tracking
            </button>
            <button
              type="button"
              onClick={() => applyPreset("standoff")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400"
            >
              <Sparkles className="h-3 w-3 text-amber-400" />
              Dramatic Standoff
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Builder Controls */}
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#10141d] p-5 lg:col-span-6">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                3D Subject / Asset Description
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. cyberpunk mecha knight with weathered armor"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Shot Framing
                </label>
                <select
                  value={framing}
                  onChange={(e) => setFraming(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 focus:border-sky-400 focus:outline-none"
                >
                  {FRAMING_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Motion Pacing
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["slow", "medium", "fast"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSpeed(p)}
                      className={`rounded-lg border py-2.5 text-xs font-semibold capitalize transition ${
                        speed === p
                          ? "border-sky-400 bg-sky-500/15 text-sky-300"
                          : "border-slate-700 bg-slate-950 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Camera Movement
              </label>
              <select
                value={camera}
                onChange={(e) => setCamera(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 focus:border-sky-400 focus:outline-none"
              >
                {CAMERA_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Character Blocking / Action
              </label>
              <select
                value={blocking}
                onChange={(e) => setBlocking(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 focus:border-sky-400 focus:outline-none"
              >
                {BLOCKING_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Lighting &amp; Surface Mood
              </label>
              <select
                value={lighting}
                onChange={(e) => setLighting(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 focus:border-sky-400 focus:outline-none"
              >
                {LIGHTING_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#10141d] p-5 lg:col-span-6">
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                    English Prompt (Dreamina / Global)
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(prompts.en, "en")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-300 transition hover:bg-sky-400/25"
                  >
                    {copiedMode === "en" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy EN</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-slate-200">{prompts.en}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    Chinese Prompt (Jimeng 即梦中文版对照)
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(prompts.zh, "zh")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-400/15 px-3 py-1 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-400/25"
                  >
                    {copiedMode === "zh" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy 中文</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{prompts.zh}</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3.5 text-xs text-slate-400">
              <strong className="text-slate-200">Pro Tip:</strong> In the 3D Director stage, keep
              camera path + subject blocking separated cleanly so the 3D asset doesn&apos;t warp
              during fast orbit transitions.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
