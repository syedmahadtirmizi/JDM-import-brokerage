import { vehicles, formatJpy } from "@/lib/mock-data";

export default function AuctionTicker() {
  const items = [...vehicles, ...vehicles]; // doubled for seamless loop

  return (
    <div className="border border-lineDark bg-steel rounded-md overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-lineDark">
        <span className="text-[11px] font-mono uppercase tracking-wide3 text-paper/70">
          Live lots closing this week
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-mono text-verified">
          <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden />
          UPDATING
        </span>
      </div>
      <div className="overflow-hidden py-2">
        <div className="ticker-track flex gap-3 w-max px-3">
          {items.map((v, i) => (
            <div
              key={`${v.id}-${i}`}
              className="shrink-0 w-56 border border-lineDark bg-steel2 rounded-sm px-3 py-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-paper/60">{v.chassisCode}</span>
                <span className="font-mono text-[11px] text-amber">G{v.auctionSheet.overallGrade}</span>
              </div>
              <div className="font-head text-sm text-paper leading-tight mt-0.5">
                {v.make} {v.model}
              </div>
              <div className="font-mono tabular text-sm text-paper mt-1">{formatJpy(v.bidCurrentJpy)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
