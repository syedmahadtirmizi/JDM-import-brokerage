# Kaiun — JDM Auction Import Brokerage

Production-style Next.js (App Router) + Tailwind CSS front end for a Japanese
car auction brokerage. Broker-only model: no owned inventory, connects buyers
to USS / TAA / JU auctions and handles bidding, translation, and import.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

No environment variables or backend are required — everything runs on the
mock data in `lib/mock-data.ts`.

## Structure

```
app/
  layout.tsx              Root layout, font loading, header
  page.tsx                Home — search-first hero, category links, process, deliveries
  globals.css             Design tokens, stamp motif, ticker keyframes
  vehicles/
    page.tsx               Vehicle directory (grid + filters)
    [id]/page.tsx           Vehicle detail page (VDP)
  dashboard/
    page.tsx                Buyer dashboard (bids, documents, shipment tracker)
components/
  SiteHeader.tsx           Dark slate nav
  FilterPanel.tsx          Chassis / grade / location search filters
  AuctionTicker.tsx        Live-lot marquee for the home hero
  VehicleCard.tsx          Dense listing card (spec-forward, not photo-forward)
  GradeStamp.tsx           Signature ink-stamp badge (grade + sub-grade)
  ComplianceBadge.tsx      Import eligibility per country
  AuctionSheetReader.tsx   Interactive body diagram + damage codes + JA/EN notes
  LandedCostCalculator.tsx Sticky slider-driven cost breakdown
lib/
  types.ts                 Shared TypeScript types
  mock-data.ts             8 realistic JDM vehicles with full auction sheets
  landed-cost.ts           Cost calculation logic (freight, commission, duty)
```

## Design system

- **Palette:** Ink `#14181F`, Steel `#1B222C`, Paper `#F5F6F7`, Signal Red
  `#C6402B`, Grade Amber `#C98A2C`, Verified Green `#3F7A5C`. No gradients,
  no glassmorphism, no purple/pink glow.
- **Type:** Barlow Condensed (headings), Inter (body), JetBrains Mono
  (chassis codes, prices, VINs — tabular figures throughout).
- **Signature element:** the `.stamp` class — grade badges and compliance
  marks rendered as literal rotated ink stamps, echoing real Japanese
  auction sheets. Reused on cards, the VDP, and inside the auction sheet
  reader itself.

## Extending toward production

This ships with realistic mock data and no backend. To take it further:

- Replace `lib/mock-data.ts` with a real data source (auction API / DB).
- Wire `FilterPanel` selects to actual query params and server-side filtering.
- Add auth for the Buyer Dashboard (currently unauthenticated mock data).
- Replace the placeholder `/vehicles/*.jpg` image blocks with a real photo
  CDN — `next.config.js` already allows all HTTPS remote image hosts.
- `"Place proxy bid"` and document download buttons are currently inert;
  wire to real bidding/document endpoints.
