import Link from "next/link";

const NAV = [
  { href: "/vehicles", label: "Vehicle Directory" },
  { href: "/dashboard", label: "Buyer Dashboard" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-ink border-b border-lineDark">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-head text-xl font-700 tracking-wide2 text-paper">
              KAIUN
            </span>
            <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-wide3 text-muted">
              Import Brokerage
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-paper/80 hover:text-paper transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-verified">
              <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden />
              USS / TAA / JU LIVE
            </span>
            <Link
              href="/vehicles"
              className="bg-signal hover:bg-signalDark text-white text-sm font-600 px-3.5 py-1.5 rounded-sm transition-colors"
            >
              Search auctions
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
