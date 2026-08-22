import { CostBreakdown } from "./types";
import { JPY_USD_RATE } from "./mock-data";

// Flat-rate assumptions used for estimation only — actual invoice figures
// are confirmed by the assigned broker after auction win.
const JAPAN_INLAND_FREIGHT_USD = 180;
const BROKER_COMMISSION_RATE = 0.045; // of USD bid equivalent
const BROKER_COMMISSION_MIN_USD = 450;
const OCEAN_FREIGHT_RORO_USD = 1450;
const CUSTOMS_DUTY_RATE = 0.025; // US passenger vehicle duty estimate

export function calculateLandedCost(maxBidJpy: number): CostBreakdown {
  const usdEquivalent = maxBidJpy * JPY_USD_RATE;
  const brokerCommissionUsd = Math.max(usdEquivalent * BROKER_COMMISSION_RATE, BROKER_COMMISSION_MIN_USD);
  const customsDutyEstimateUsd = usdEquivalent * CUSTOMS_DUTY_RATE;
  const totalLandedUsd =
    usdEquivalent +
    JAPAN_INLAND_FREIGHT_USD +
    brokerCommissionUsd +
    OCEAN_FREIGHT_RORO_USD +
    customsDutyEstimateUsd;

  return {
    maxBidJpy,
    jpyUsdRate: JPY_USD_RATE,
    usdEquivalent,
    japanInlandFreightUsd: JAPAN_INLAND_FREIGHT_USD,
    brokerCommissionUsd,
    oceanFreightUsd: OCEAN_FREIGHT_RORO_USD,
    customsDutyEstimateUsd,
    totalLandedUsd,
  };
}
