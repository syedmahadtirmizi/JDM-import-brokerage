import Link from "next/link";
import { bidStatuses, documents, shipments, getVehicle, formatJpy } from "@/lib/mock-data";

const STATUS_STYLE: Record<string, string> = {
  active: "text-amber border-amber/40 bg-amber/5",
  won: "text-verified border-verified/40 bg-verified/5",
  outbid: "text-signal border-signal/40 bg-signal/5",
  closed: "text-muted border-line bg-paper2",
};

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-6">
      <h1 className="font-head text-2xl font-700 text-ink mb-1">Buyer dashboard</h1>
      <p className="text-sm text-muted mb-6">Active bids, document vault, and shipment tracking.</p>

      {/* Active bids */}
      <section className="mb-8">
        <h2 className="font-head text-lg font-600 text-ink mb-3">Active bids</h2>
        <div className="bg-white border border-line rounded-md divide-y divide-line">
          {bidStatuses.map((b) => {
            const v = getVehicle(b.vehicleId);
            if (!v) return null;
            return (
              <Link
                key={b.vehicleId}
                href={`/vehicles/${v.id}`}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 hover:bg-paper2 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] border border-line rounded-sm px-1.5 py-0.5 text-muted">
                    {v.chassisCode}
                  </span>
                  <div>
                    <div className="font-600 text-sm text-ink">{v.make} {v.model}</div>
                    <div className="text-xs text-muted">{v.auctionSheet.auctionHouse} · Lot {v.auctionSheet.lotNumber}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-wide2 text-muted">Your max bid</div>
                    <div className="font-mono tabular text-sm">{formatJpy(b.maxBidJpy)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-wide2 text-muted">Current leader</div>
                    <div className="font-mono tabular text-sm">{formatJpy(b.currentLeaderJpy)}</div>
                  </div>
                  <span className={`stamp stamp-sm ${STATUS_STYLE[b.status]}`}>
                    {b.status}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Document vault */}
        <section>
          <h2 className="font-head text-lg font-600 text-ink mb-3">Document vault</h2>
          <div className="bg-white border border-line rounded-md divide-y divide-line">
            {documents.map((d) => (
              <div key={d.name} className="flex items-center justify-between px-4 py-3 text-sm">
                <div>
                  <div className="font-600 text-ink">{d.type}</div>
                  <div className="text-xs text-muted font-mono">{d.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted">{d.issuedDate}</div>
                  <button type="button" className="text-signal text-xs hover:underline">
                    Download ({d.fileSize})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shipment tracker */}
        <section>
          <h2 className="font-head text-lg font-600 text-ink mb-3">Port-to-port tracker</h2>
          {shipments.map((s) => {
            const v = getVehicle(s.vehicleId);
            return (
              <div key={s.vehicleId} className="bg-white border border-line rounded-md p-4">
                <div className="flex items-center justify-between mb-3 text-sm">
                  <span className="font-600 text-ink">{v?.make} {v?.model}</span>
                  <span className="font-mono text-[11px] text-muted">{s.vessel}</span>
                </div>
                <div className="text-xs text-muted mb-3 font-mono">
                  {s.originPort} → {s.destinationPort} · B/L {s.billOfLading}
                </div>
                <ol className="space-y-2">
                  {s.stages.map((stage, i) => (
                    <li key={stage.label} className="flex items-center gap-3 text-sm">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          stage.complete ? "bg-verified" : "bg-line"
                        }`}
                        aria-hidden
                      />
                      <span className={stage.complete ? "text-ink" : "text-muted"}>
                        {stage.label}
                      </span>
                      {stage.date && (
                        <span className="ml-auto font-mono text-[11px] text-muted">{stage.date}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
