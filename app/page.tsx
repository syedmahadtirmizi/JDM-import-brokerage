import Link from "next/link";
import FilterPanel from "@/components/FilterPanel";
import AuctionTicker from "@/components/AuctionTicker";
import VehicleCard from "@/components/VehicleCard";
import { vehicles } from "@/lib/mock-data";

const CATEGORIES = [
  { label: "Skyline", chassis: "BNR34" },
  { label: "Supra", chassis: "JZA80" },
  { label: "RX-7", chassis: "FD3S" },
  { label: "Land Cruiser", chassis: "HZJ79" },
  { label: "Kei Trucks", chassis: "DA16T" },
];

const PROCESS = [
  { step: "Source", body: "Tell us the chassis code, grade, and budget. We watch USS, TAA, and JU listings and flag matching lots before they close." },
  { step: "Bid", body: "Set a max bid in JPY. Our floor team places proxy bids at auction and confirms the result the same day." },
  { step: "Handle", body: "We manage export certification, deregistration, and inland transport to the departure port on your behalf." },
  { step: "Ship", body: "RoRo or container booking, port-to-port tracking, and customs paperwork prepared ahead of arrival." },
];

const DELIVERIES = [
  { chassis: "GC8", model: "Subaru Impreza WRX STI", city: "Vancouver, CA", weeks: "6 weeks" },
  { chassis: "JZX100", model: "Toyota Chaser Tourer V", city: "Melbourne, AU", weeks: "8 weeks" },
  { chassis: "AE86", model: "Toyota Corolla Levin", city: "Portland, US", weeks: "7 weeks" },
];

export default function HomePage() {
  const featured = vehicles.filter((v) => v.featured);

  return (
    <main>
      {/* Asymmetric search-first hero */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
          <div className="grid lg:grid-cols-[380px_1fr] gap-6">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wide3 text-signal mb-2">
                Licensed export broker · Japan
              </p>
              <h1 className="font-head text-3xl md:text-4xl font-700 leading-[1.05] text-ink mb-3">
                Bid directly into Japan&apos;s auction houses. We handle the rest.
              </h1>
              <p className="text-sm text-muted mb-5 max-w-md">
                Kaiun places proxy bids at USS, TAA, and JU on your behalf, translates the
                inspection sheet line by line, and moves the car from auction floor to your
                port of choice.
              </p>
              <FilterPanel />
            </div>

            <div className="flex flex-col gap-4">
              <AuctionTicker />
              <div className="grid sm:grid-cols-2 gap-4 flex-1">
                {featured.slice(0, 2).map((v) => (
                  <VehicleCard key={v.id} vehicle={v} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category quicklinks */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c.chassis}
                href="/vehicles"
                className="flex items-center gap-2 border border-line rounded-sm px-3 py-1.5 text-sm hover:border-ink/40 transition-colors"
              >
                <span className="font-600">{c.label}</span>
                <span className="font-mono text-[11px] text-muted">{c.chassis}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured lots */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-head text-2xl font-700 text-ink">Closing this week</h2>
          <Link href="/vehicles" className="text-sm text-signal hover:underline">
            View all lots →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {vehicles.slice(0, 4).map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>

      {/* 4-step process */}
      <section className="bg-steel border-y border-lineDark">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
          <h2 className="font-head text-2xl font-700 text-paper mb-6">How the import works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS.map((p, i) => (
              <div key={p.step} className="border border-lineDark bg-steel2 rounded-md p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-amber text-sm">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-head text-lg font-600 text-paper">{p.step}</span>
                </div>
                <p className="text-sm text-paper/70 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent landed deliveries */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-10">
        <h2 className="font-head text-2xl font-700 text-ink mb-4">Recently landed</h2>
        <div className="border border-line rounded-md divide-y divide-line bg-white">
          {DELIVERIES.map((d) => (
            <div key={d.chassis} className="flex items-center justify-between px-4 py-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] border border-line rounded-sm px-1.5 py-0.5 text-muted">
                  {d.chassis}
                </span>
                <span className="font-600 text-ink">{d.model}</span>
              </div>
              <div className="flex items-center gap-4 text-muted">
                <span>{d.city}</span>
                <span className="font-mono text-[11px]">Door-to-port in {d.weeks}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
