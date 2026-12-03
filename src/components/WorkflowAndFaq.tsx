import { ChevronDown, HelpCircle, Workflow } from "lucide-react";
import { FAQ_ITEMS, WORKFLOW_STEPS } from "@/data/seed3d3";

export function WorkflowAndFaq() {
  return (
    <>
      {/* 3-Step Workflow */}
      <section id="workflow" className="scroll-mt-20 border-t border-slate-800/70 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              <Workflow className="h-4 w-4" />
              <span>Section 05 • End-to-End Pipeline</span>
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              3-Step Seed3D 3.0 &amp; 3D Director Workflow
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Go from a multi-view turnaround sheet to a textured 3D asset staged inside Jimeng
              Canvas and the 3D Director in minutes.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#10141d] p-6"
              >
                <div>
                  <span className="inline-block rounded-lg bg-sky-500/10 px-3 py-1 font-mono text-xs font-bold text-sky-400">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3 text-xs text-slate-400">
                  <strong className="text-sky-300">Tip:</strong> {item.tip}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-20 border-t border-slate-800/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
              <HelpCircle className="h-4 w-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Seed3D 3.0 (seed3d3) FAQ
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-800 bg-[#10141d] px-5 py-4 transition open:border-sky-500/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white sm:text-base">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180 group-open:text-sky-400" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
