"use client";

import { useState } from "react";
import { AuctionSheet, DamageMark } from "@/lib/types";
import { GradeStamp, SubGradeStamp } from "./GradeStamp";

const CATEGORY_LABEL: Record<DamageMark["category"], string> = {
  scratch: "Scratch",
  dent: "Dent",
  repaint: "Repaint",
  corrosion: "Rust / Corrosion",
};

const CATEGORY_COLOR: Record<DamageMark["category"], string> = {
  scratch: "#C98A2C",
  dent: "#C6402B",
  repaint: "#5C6572",
  corrosion: "#9E3121",
};

export default function AuctionSheetReader({ sheet }: { sheet: AuctionSheet }) {
  const [active, setActive] = useState<DamageMark | null>(null);
  const [showTranslation, setShowTranslation] = useState(true);

  return (
    <div className="bg-white border border-line rounded-md">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="font-head text-lg font-600 text-ink">Auction Sheet</h3>
          <p className="text-xs text-muted font-mono">
            {sheet.auctionHouse} · Lot {sheet.lotNumber} · {sheet.auctionDate}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <GradeStamp grade={sheet.overallGrade} />
          <SubGradeStamp ext={sheet.exteriorGrade} int={sheet.interiorGrade} />
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_260px] gap-0">
        {/* Body diagram */}
        <div className="p-4 border-b md:border-b-0 md:border-r border-line">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] uppercase tracking-wide2 text-muted">Body diagram</span>
            <span className="text-[11px] font-mono text-muted">
              {sheet.damage.length} mark{sheet.damage.length === 1 ? "" : "s"} recorded
            </span>
          </div>
          <div className="relative bg-paper2 border border-line rounded-sm" style={{ aspectRatio: "16/9" }}>
            {/* Simplified top-down car silhouette */}
            <svg
              viewBox="0 0 100 56"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <rect x="30" y="4" width="40" height="48" rx="10" fill="none" stroke="#D8DBE0" strokeWidth="1.2" />
              <rect x="34" y="10" width="32" height="14" rx="3" fill="none" stroke="#D8DBE0" strokeWidth="1" />
              <line x1="30" y1="30" x2="70" y2="30" stroke="#D8DBE0" strokeWidth="1" />
              <rect x="24" y="8" width="6" height="10" rx="2" fill="none" stroke="#D8DBE0" strokeWidth="1" />
              <rect x="70" y="8" width="6" height="10" rx="2" fill="none" stroke="#D8DBE0" strokeWidth="1" />
              <rect x="24" y="38" width="6" height="10" rx="2" fill="none" stroke="#D8DBE0" strokeWidth="1" />
              <rect x="70" y="38" width="6" height="10" rx="2" fill="none" stroke="#D8DBE0" strokeWidth="1" />
            </svg>

            {sheet.damage.map((d, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(d)}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center h-6 w-6 rounded-full border-2 bg-white text-[10px] font-mono font-700 hover:scale-110 transition-transform"
                style={{
                  left: `${d.x}%`,
                  top: `${d.y}%`,
                  borderColor: CATEGORY_COLOR[d.category],
                  color: CATEGORY_COLOR[d.category],
                }}
                aria-label={`${d.code}: ${CATEGORY_LABEL[d.category]} — ${d.location}`}
              >
                {d.code}
              </button>
            ))}
          </div>

          {active && (
            <div className="mt-3 border border-line rounded-sm bg-paper px-3 py-2 text-sm">
              <span className="font-mono font-700" style={{ color: CATEGORY_COLOR[active.category] }}>
                {active.code}
              </span>{" "}
              <span className="text-muted">— {CATEGORY_LABEL[active.category]}</span>
              <div className="text-ink mt-0.5">{active.location}</div>
            </div>
          )}

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
            <span><span className="inline-block h-2 w-2 rounded-full mr-1" style={{ background: "#C98A2C" }} />A1–A3 Scratch</span>
            <span><span className="inline-block h-2 w-2 rounded-full mr-1" style={{ background: "#C6402B" }} />U1–U3 Dent</span>
            <span><span className="inline-block h-2 w-2 rounded-full mr-1" style={{ background: "#5C6572" }} />W1–W3 Repaint</span>
            <span><span className="inline-block h-2 w-2 rounded-full mr-1" style={{ background: "#9E3121" }} />Rust / Corrosion</span>
          </div>
        </div>

        {/* Specs + notes */}
        <div className="p-4">
          <dl className="text-sm space-y-2 border-b border-line pb-3 mb-3">
            <div className="flex justify-between">
              <dt className="text-muted">Odometer</dt>
              <dd className="font-mono tabular">
                {sheet.odometerKm.toLocaleString()} km
                {!sheet.odometerVerified && (
                  <span className="ml-1.5 text-signal text-[10px] align-middle">UNVERIFIED</span>
                )}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Exterior</dt>
              <dd className="font-mono">{sheet.exteriorGrade}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Interior</dt>
              <dd className="font-mono">{sheet.interiorGrade}</dd>
            </div>
          </dl>

          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] uppercase tracking-wide2 text-muted">Inspector notes</span>
            <button
              type="button"
              onClick={() => setShowTranslation((s) => !s)}
              className="text-[11px] font-mono text-signal hover:underline"
            >
              {showTranslation ? "Show 原文" : "Show EN"}
            </button>
          </div>

          {showTranslation ? (
            <ul className="space-y-1.5 text-sm">
              {sheet.inspectorNotesEn.map((note, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-muted">·</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm leading-relaxed" lang="ja">
              {sheet.inspectorNotesJa}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
