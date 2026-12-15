"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/* Shared window chrome for every visual */
const Frame = ({
  label,
  status,
  children,
}: {
  label: string;
  status?: string;
  children: ReactNode;
}) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gray-950/80 shadow-[0_20px_60px_-20px_rgba(59,130,246,0.35)]">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-xs text-gray-400">{label}</span>
      </div>
      {status && (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {status}
        </span>
      )}
    </div>
    <div className="p-5 sm:p-6">{children}</div>
    <p className="border-t border-white/5 px-4 py-2 text-[11px] text-gray-500">Example workflow</p>
  </div>
);

/* ===== Business Automation: quote-to-invoice flow ===== */
export const AutomationFlow = () => {
  const steps = [
    { title: "Quote request received", meta: "Web form · webhook" },
    { title: "Site details checked", meta: "Charger type, panel, distance" },
    { title: "Pricing rules applied", meta: "Your rates and discounts" },
    { title: "Quote PDF sent", meta: "Logged against the deal in HubSpot" },
    { title: "Invoice raised on acceptance", meta: "Synced to Xero" },
  ];
  return (
    <Frame label="quote-to-invoice.flow" status="Running">
      <ol className="relative space-y-4">
        <span
          className="absolute left-[15px] top-4 bottom-4 w-px bg-linear-to-b from-blue-500/60 via-blue-500/30 to-transparent"
          aria-hidden="true"
        />
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            className="relative flex items-start gap-4"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: i * 0.12, duration: 0.45 }}
          >
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/40 bg-gray-950 font-mono text-xs text-blue-300">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2">
              <p className="text-sm font-medium text-white">{s.title}</p>
              <p className="text-xs text-gray-400">{s.meta}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </Frame>
  );
};

/* ===== CRM Optimization: pipeline board ===== */
export const PipelineBoard = () => {
  const columns = [
    { name: "New", items: ["Home charger enquiry", "Solar + battery"] },
    { name: "Qualified", items: ["Fleet depot install"] },
    { name: "Quoted", items: ["Workplace chargers", "Battery retrofit"] },
    { name: "Won", items: ["Apartment car park"] },
  ];
  return (
    <Frame label="hubspot · sales pipeline" status="Synced">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {columns.map((col, ci) => (
          <div key={col.name} className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
              <span
                className={`h-1.5 w-1.5 rounded-full ${ci === 3 ? "bg-emerald-400" : "bg-blue-400"}`}
                aria-hidden="true"
              />
              {col.name}
            </p>
            <div className="space-y-2">
              {col.items.map((item, ii) => (
                <motion.div
                  key={item}
                  className="rounded-lg border border-white/10 bg-gray-900 p-2"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ delay: ci * 0.1 + ii * 0.08, duration: 0.4 }}
                >
                  <p className="text-xs font-medium leading-snug text-white">{item}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="h-1 w-10 rounded-full bg-blue-500/40" aria-hidden="true" />
                    <span className="h-4 w-4 rounded-full bg-white/10" aria-hidden="true" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-gray-400">
        <span className="rounded-md border border-white/10 px-2 py-1">Auto follow-up when a quote goes quiet</span>
        <span className="rounded-md border border-white/10 px-2 py-1">Duplicate contacts merged</span>
      </div>
    </Frame>
  );
};

/* ===== Full Stack: code window ===== */
export const CodeWindow = () => {
  const kw = "text-purple-300";
  const fn = "text-blue-300";
  const str = "text-emerald-300";
  const cm = "text-gray-500";
  return (
    <Frame label="app/api/quote-request/route.ts">
      <pre className="overflow-x-auto font-mono text-[12.5px] leading-6 text-gray-200">
        <code>
          <span className={kw}>export async function</span> <span className={fn}>POST</span>(req: Request) {"{"}
          {"\n"}  <span className={kw}>const</span> lead = <span className={kw}>await</span> req.<span className={fn}>json</span>();
          {"\n"}
          {"\n"}  <span className={cm}>{"// AI reads the enquiry and scores fit"}</span>
          {"\n"}  <span className={kw}>const</span> fit = <span className={kw}>await</span> <span className={fn}>qualifyLead</span>(lead);
          {"\n"}
          {"\n"}  <span className={kw}>const</span> deal = <span className={kw}>await</span> hubspot.<span className={fn}>createDeal</span>(lead, fit);
          {"\n"}  <span className={kw}>await</span> <span className={fn}>sendQuote</span>(deal, {"{"} via: <span className={str}>&quot;email&quot;</span> {"}"});
          {"\n"}
          {"\n"}  <span className={kw}>return</span> Response.<span className={fn}>json</span>({"{"} ok: <span className={kw}>true</span> {"}"});
          {"\n"}{"}"}
        </code>
      </pre>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Typed end to end", "Tested with real data", "Deployed with monitoring"].map((t) => (
          <span key={t} className="rounded-md border border-blue-500/20 bg-blue-500/5 px-2 py-1 text-[11px] text-blue-200">
            {t}
          </span>
        ))}
      </div>
    </Frame>
  );
};

/* ===== AI Chatbots: conversation ===== */
export const ChatDemo = () => {
  const messages: { from: "user" | "bot" | "system"; text: string }[] = [
    { from: "user", text: "Hi, can you install a charger at my house?" },
    { from: "bot", text: "Yes, we can. Is it for one car, and do you have off-street parking?" },
    { from: "user", text: "One car, and yes, a driveway next to the garage." },
    { from: "bot", text: "Great. What's your postcode? I'll check availability and book a site survey." },
    { from: "system", text: "Lead qualified · deal created in HubSpot · team notified" },
  ];
  return (
    <Frame label="website assistant" status="Online">
      <div className="space-y-3">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: i * 0.25, duration: 0.4 }}
            className={
              m.from === "system"
                ? "flex justify-center pt-1"
                : m.from === "user"
                  ? "flex justify-end"
                  : "flex justify-start"
            }
          >
            {m.from === "system" ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {m.text}
              </span>
            ) : (
              <p
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                  m.from === "user"
                    ? "rounded-br-md bg-blue-600 text-white"
                    : "rounded-bl-md border border-white/10 bg-white/5 text-gray-200"
                }`}
              >
                {m.text}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </Frame>
  );
};
