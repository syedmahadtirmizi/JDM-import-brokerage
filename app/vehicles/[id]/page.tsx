import { notFound } from "next/navigation";
import Link from "next/link";
import { getVehicle, vehicles, formatJpy } from "@/lib/mock-data";
import { GradeStamp } from "@/components/GradeStamp";
import ComplianceBadge from "@/components/ComplianceBadge";
import AuctionSheetReader from "@/components/AuctionSheetReader";
import LandedCostCalculator from "@/components/LandedCostCalculator";

export function generateStaticParams() {
  return vehicles.map((v) => ({ id: v.id }));
}

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = getVehicle(params.id);
  if (!vehicle) notFound();

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-6">
      <nav className="text-xs text-muted mb-3">
        <Link href="/vehicles" className="hover:text-ink">Vehicle directory</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{vehicle.chassisCode}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-head text-3xl font-700 text-ink">
              {vehicle.make} {vehicle.model}
            </h1>
            <span className="font-mono text-xs border border-line rounded-sm px-1.5 py-0.5 text-muted">
              {vehicle.chassisCode}
            </span>
          </div>
          <p className="text-sm text-muted">
            {vehicle.trim} · {vehicle.year} · {vehicle.colorEn} ({vehicle.colorJa}) · {vehicle.location}
          </p>
        </div>
        <GradeStamp grade={vehicle.auctionSheet.overallGrade} />
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="space-y-6">
          {/* Photo viewer */}
          <div className="bg-paper2 border border-line rounded-md aspect-[16/9] flex items-center justify-center">
            <span className="font-mono text-sm text-muted">
              {vehicle.chassisCode} — high-resolution photo set ({vehicle.gallery.length} images)
            </span>
          </div>

          {/* Technical spec sheet */}
          <div className="bg-white border border-line rounded-md p-4">
            <h2 className="font-head text-lg font-600 text-ink mb-3">Technical specification</h2>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Engine</dt>
                <dd className="font-mono">{vehicle.engine}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Displacement</dt>
                <dd className="font-mono tabular">{vehicle.displacementCc.toLocaleString()} cc</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Output</dt>
                <dd className="font-mono tabular">{vehicle.horsepowerPs} PS</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Transmission</dt>
                <dd className="font-mono">{vehicle.transmission === "MT" ? "Manual" : "Automatic"}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Odometer</dt>
                <dd className="font-mono tabular">{vehicle.auctionSheet.odometerKm.toLocaleString()} km</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Color</dt>
                <dd>{vehicle.colorEn}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Auction house</dt>
                <dd>{vehicle.auctionSheet.auctionHouse}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide2 text-muted">Lot number</dt>
                <dd className="font-mono">{vehicle.auctionSheet.lotNumber}</dd>
              </div>
            </dl>
          </div>

          {/* Interactive auction sheet */}
          <AuctionSheetReader sheet={vehicle.auctionSheet} />

          {/* Compliance */}
          <div className="bg-white border border-line rounded-md p-4">
            <h2 className="font-head text-lg font-600 text-ink mb-3">Import eligibility</h2>
            <div className="space-y-2">
              {vehicle.compliance.map((c) => (
                <ComplianceBadge key={c.country} status={c} />
              ))}
            </div>
          </div>
        </div>

        {/* Sticky calculator + bid panel */}
        <div>
          <LandedCostCalculator
            currentBidJpy={vehicle.bidCurrentJpy}
            buyNowJpy={vehicle.buyNowJpy}
          />
          {vehicle.buyNowJpy && (
            <p className="text-xs text-muted mt-2 text-center">
              Buy now available at {formatJpy(vehicle.buyNowJpy)}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
