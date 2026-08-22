export type OverallGrade = "S" | "6" | "5" | "4.5" | "4" | "3.5" | "3" | "R";
export type SubGrade = "A" | "B" | "C";
export type Transmission = "MT" | "AT";

export interface DamageMark {
  code: string; // e.g. "A2", "U1", "W3"
  category: "scratch" | "dent" | "repaint" | "corrosion";
  location: string; // e.g. "Front bumper, driver side"
  x: number; // 0-100, position on body diagram
  y: number; // 0-100
}

export interface AuctionSheet {
  auctionHouse: "USS Tokyo" | "USS Nagoya" | "TAA Kanto" | "JU Gifu" | "USS Yokohama";
  lotNumber: string;
  auctionDate: string;
  overallGrade: OverallGrade;
  exteriorGrade: SubGrade;
  interiorGrade: SubGrade;
  odometerKm: number;
  odometerVerified: boolean;
  damage: DamageMark[];
  inspectorNotesJa: string;
  inspectorNotesEn: string[];
}

export interface ComplianceStatus {
  country: "United States" | "Canada" | "Australia";
  rule: string; // e.g. "25-Year Rule"
  eligible: boolean;
  eligibleDate: string; // "March 2027" or "Eligible now"
}

export interface Vehicle {
  id: string;
  chassisCode: string;
  make: string;
  model: string;
  trim: string;
  year: number;
  transmission: Transmission;
  engine: string;
  displacementCc: number;
  horsepowerPs: number;
  colorJa: string;
  colorEn: string;
  bidCurrentJpy: number;
  buyNowJpy: number | null;
  auctionCloseAt: string; // ISO
  location: string;
  heroImage: string;
  gallery: string[];
  auctionSheet: AuctionSheet;
  compliance: ComplianceStatus[];
  featured?: boolean;
}

export interface CostBreakdown {
  maxBidJpy: number;
  jpyUsdRate: number;
  usdEquivalent: number;
  japanInlandFreightUsd: number;
  brokerCommissionUsd: number;
  oceanFreightUsd: number;
  customsDutyEstimateUsd: number;
  totalLandedUsd: number;
}

export interface BidStatus {
  vehicleId: string;
  status: "active" | "won" | "outbid" | "closed";
  maxBidJpy: number;
  currentLeaderJpy: number;
  auctionCloseAt: string;
}

export interface ShipmentStage {
  label: string;
  date: string | null;
  complete: boolean;
}

export interface Shipment {
  vehicleId: string;
  vessel: string;
  billOfLading: string;
  originPort: string;
  destinationPort: string;
  stages: ShipmentStage[];
}

export interface DocumentRecord {
  vehicleId: string;
  name: string;
  type: "Export Certificate" | "Bill of Lading" | "Auction Invoice" | "Deregistration Certificate";
  issuedDate: string;
  fileSize: string;
}
