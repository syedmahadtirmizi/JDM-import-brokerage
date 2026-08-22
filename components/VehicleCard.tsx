import Link from "next/link";
import { Vehicle } from "@/lib/types";
import { formatJpy } from "@/lib/mock-data";
import { GradeStamp } from "./GradeStamp";

function timeRemaining(iso: string): string {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return "Closed";
  const hrs = Math.floor(diff / 36e5);
  if (hrs < 24) return `${hrs}h remaining`;
  return `${Math.floor(hrs / 24)}d ${hrs % 24}h remaining`;
}

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const eligibleCount = vehicle.compliance.filter((c) => c.eligible).length;

  return (
    <Link
      href={`/vehicles/${vehicle.id}`}
      className="group block bg-white border border-line rounded-md overflow-hidden hover:border-ink/40 transition-colors"
    >
      <div className="relative aspect-[4/3] bg-paper2 border-b border-line overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted font-mono text-xs">
          {vehicle.chassisCode} — photo set
        </div>
        <div className="absolute top-2 left-2">
          <GradeStamp grade={vehicle.auctionSheet.overallGrade} size="sm" />
        </div>
        <div className="absolute top-2 right-2 bg-ink/85 text-paper text-[10px] font-mono px-1.5 py-1 rounded-sm">
          {timeRemaining(vehicle.auctionCloseAt)}
        </div>
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-head text-lg font-600 leading-tight text-ink">
              {vehicle.make} {vehicle.model}
            </div>
            <div className="text-xs text-muted">{vehicle.trim} · {vehicle.year}</div>
          </div>
          <span className="font-mono text-[11px] text-muted border border-line rounded-sm px-1.5 py-0.5 shrink-0">
            {vehicle.chassisCode}
          </span>
        </div>

        <dl className="mt-2.5 grid grid-cols-3 gap-x-2 gap-y-1 text-[11px] border-t border-line pt-2">
          <div>
            <dt className="text-muted">Engine</dt>
            <dd className="font-mono text-ink">{vehicle.engine}</dd>
          </div>
          <div>
            <dt className="text-muted">Trans</dt>
            <dd className="font-mono text-ink">{vehicle.transmission}</dd>
          </div>
          <div>
            <dt className="text-muted">Odometer</dt>
            <dd className="font-mono tabular text-ink">{vehicle.auctionSheet.odometerKm.toLocaleString()} km</dd>
          </div>
        </dl>

        <div className="mt-2.5 flex items-end justify-between border-t border-line pt-2.5">
          <div>
            <div className="text-[10px] uppercase tracking-wide2 text-muted">Current bid</div>
            <div className="font-mono tabular text-base font-700 text-ink">{formatJpy(vehicle.bidCurrentJpy)}</div>
          </div>
          <div className="text-right text-[10px] text-muted">
            {eligibleCount}/{vehicle.compliance.length} import routes open
          </div>
        </div>
      </div>
    </Link>
  );
}
