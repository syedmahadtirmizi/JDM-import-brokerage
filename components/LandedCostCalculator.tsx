"use client";

import { useMemo, useState } from "react";
import { calculateLandedCost } from "@/lib/landed-cost";
import { formatJpy, formatUsd } from "@/lib/mock-data";

export default function LandedCostCalculator({
  currentBidJpy,
  buyNowJpy,
}: {
  currentBidJpy: number;
  buyNowJpy: number | null;
}) {
  const min = Math.round(currentBidJpy * 0.9);
  const max = buyNowJpy ? Math.round(buyNowJpy * 1.15) : Math.round(currentBidJpy * 1.6);
  const [maxBid, setMaxBid] = useState(Math.round(currentBidJpy * 1.08));

  const breakdown = useMemo(() => calculateLandedCost(maxBid), [maxBid]);

  const rows: { label: string; value: string; muted?: boolean }[] = [
    { label: "Max bid (JPY → USD)", value: formatUsd(breakdown.usdEquivalent) },
    { label: "Japan inland freight", value: formatUsd(breakdown.japanInlandFreightUsd) },
    { label: "Broker commission", value: formatUsd(breakdown.brokerCommissionUsd) },
    { label: "Ocean freight (RoRo)", value: formatUsd(breakdown.oceanFreightUsd) },
    { label: "Customs & duty (est.)", value: formatUsd(breakdown.customsDutyEstimateUsd) },
  ];

  return (
    <div className="bg-white border border-line rounded-md sticky top-20">
      <div className="border-b border-line px-4 py-3">
        <h3 className="font-head text-lg font-600 text-ink">Total landed cost</h3>
        <p className="text-xs text-muted">Estimate only — confirmed by broker after auction win.</p>
      </div>

      <div className="p-4">
        <label htmlFor="maxbid" className="block text-[11px] uppercase tracking-wide2 text-muted mb-1.5">
          Max bid (JPY)
        </label>
        <input
          id="maxbid"
          type="range"
          min={min}
          max={max}
          step={10000}
          value={maxBid}
          onChange={(e) => setMaxBid(Number(e.target.value))}
          className="w-full accent-signal"
        />
        <div className="flex items-center justify-between mt-1">
          <span className="text-[11px] text-muted font-mono">{formatJpy(min)}</span>
          <span className="font-mono tabular text-lg font-700 text-ink">{formatJpy(maxBid)}</span>
          <span className="text-[11px] text-muted font-mono">{formatJpy(max)}</span>
        </div>

        <div className="mt-4 border-t border-line pt-3 space-y-2">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between text-sm">
              <span className="text-muted">{r.label}</span>
              <span className="font-mono tabular">{r.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 border-t border-line pt-3 flex items-center justify-between">
          <span className="font-600 text-ink">Total landed</span>
          <span className="font-mono tabular text-xl font-700 text-signal">
            {formatUsd(breakdown.totalLandedUsd)}
          </span>
        </div>

        <div className="mt-1 text-[11px] text-muted font-mono">
          Rate used: 1 JPY = {breakdown.jpyUsdRate} USD
        </div>

        <button
          type="button"
          className="mt-4 w-full bg-signal hover:bg-signalDark text-white font-600 text-sm py-2.5 rounded-sm transition-colors"
        >
          Place proxy bid
        </button>
      </div>
    </div>
  );
}
