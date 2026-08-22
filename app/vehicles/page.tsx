import FilterPanel from "@/components/FilterPanel";
import VehicleCard from "@/components/VehicleCard";
import { vehicles } from "@/lib/mock-data";

export default function VehicleDirectoryPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-6">
      <div className="mb-5">
        <h1 className="font-head text-2xl font-700 text-ink">Vehicle directory</h1>
        <p className="text-sm text-muted">
          {vehicles.length} lots from USS, TAA, and JU · Updated continuously through auction close
        </p>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-5">
        <aside className="lg:sticky lg:top-20 h-fit">
          <FilterPanel compact />
        </aside>

        <div>
          <div className="flex items-center justify-between mb-3 text-sm">
            <span className="text-muted">Showing {vehicles.length} of {vehicles.length} lots</span>
            <select className="border border-line rounded-sm px-2 py-1.5 bg-white text-ink text-sm" defaultValue="closing-soon">
              <option value="closing-soon">Closing soonest</option>
              <option value="price-asc">Current bid: low to high</option>
              <option value="price-desc">Current bid: high to low</option>
              <option value="grade">Highest grade</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {vehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
