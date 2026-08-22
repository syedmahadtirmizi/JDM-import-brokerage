const CHASSIS_CODES = ["BNR34", "JZA80", "FD3S", "EK9", "S15", "HZJ79", "JW5", "DA16T"];
const GRADES = ["4.5+", "4+", "3.5+", "3+", "Any"];
const LOCATIONS = ["USS Tokyo", "USS Nagoya", "USS Yokohama", "TAA Kanto", "JU Gifu"];

export default function FilterPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`bg-white border border-line rounded-md ${compact ? "p-4" : "p-5"}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-head text-lg font-600 text-ink">Search auctions</h2>
        <span className="text-[10px] font-mono text-muted uppercase tracking-wide2">
          8,412 active lots
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="chassis" className="block text-[11px] uppercase tracking-wide2 text-muted mb-1.5">
            Chassis code
          </label>
          <select
            id="chassis"
            className="w-full border border-line rounded-sm px-2.5 py-2 text-sm font-mono bg-white text-ink"
            defaultValue=""
          >
            <option value="">Any chassis code</option>
            {CHASSIS_CODES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="trans" className="block text-[11px] uppercase tracking-wide2 text-muted mb-1.5">
              Transmission
            </label>
            <select id="trans" className="w-full border border-line rounded-sm px-2.5 py-2 text-sm bg-white text-ink" defaultValue="">
              <option value="">MT or AT</option>
              <option value="MT">MT only</option>
              <option value="AT">AT only</option>
            </select>
          </div>
          <div>
            <label htmlFor="grade" className="block text-[11px] uppercase tracking-wide2 text-muted mb-1.5">
              Min. grade
            </label>
            <select id="grade" className="w-full border border-line rounded-sm px-2.5 py-2 text-sm bg-white text-ink" defaultValue="Any">
              {GRADES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="location" className="block text-[11px] uppercase tracking-wide2 text-muted mb-1.5">
            Auction location
          </label>
          <select id="location" className="w-full border border-line rounded-sm px-2.5 py-2 text-sm bg-white text-ink" defaultValue="">
            <option value="">All auction houses</option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="w-full bg-signal hover:bg-signalDark text-white font-600 text-sm py-2.5 rounded-sm transition-colors"
        >
          Search live lots
        </button>
      </div>
    </div>
  );
}
