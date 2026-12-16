// The ADU cost calculator's prices, as in the original WordPress plugin (adu-sf-calculator):
// round(BASE of the plan nearest in size x 1.4 x (1 + county markup / 100)), a typical range of +-8%,
// and a monthly payment of 0.7% of the total. Foundation and soils testing are not included (the client's rule).
// The model and project pages quote the same numbers (lib/buyerPages.js), so change prices here only.
import type { County, Estimate, SizePreset } from '@/types/calculator';

/** Building cost of each plan size before overhead, in dollars (the client's spreadsheet) */
export const BASE_PRICE: Readonly<Record<number, number>> = {
  328: 101305, 462: 115055, 500: 119100, 588: 128115, 692: 135820, 704: 137642,
  736: 140925, 738: 153390, 748: 159560, 1035: 193980, 1183: 203750,
};
const PLAN_SIZES = Object.keys(BASE_PRICE).map(Number);
/** Overhead and profit on top of the base price */
export const OP_FACTOR = 1.4;
export const RANGE = 0.08;
export const MONTHLY_RATE = 0.007;

export const MIN_SIZE = 300;
export const MAX_SIZE = 1200;
export const STEP = 50;
export const START_SIZE = 600;

export const PRESETS: readonly SizePreset[] = [
  { label: 'Studio', size: 350 },
  { label: '1 Bed', size: 600 },
  { label: '2 Bed', size: 750 },
  { label: '3 Bed', size: 1200 },
];

/** In the order of the original list. Nevada (Reno) is 8% below Sacramento */
export const COUNTIES: readonly County[] = [
  { name: 'Alameda', markup: 30 }, { name: 'Amador', markup: 5 }, { name: 'Butte', markup: 10 },
  { name: 'Calaveras', markup: 7 }, { name: 'Colusa', markup: 5 }, { name: 'Contra Costa', markup: 18 },
  { name: 'Jackson', markup: 5 }, { name: 'El Dorado', markup: 0 }, { name: 'Glenn', markup: 10 },
  { name: 'Marin', markup: 80 }, { name: 'Napa', markup: 25 }, { name: 'Nevada County', markup: 15 },
  { name: 'Placer', markup: 12 }, { name: 'Sacramento', markup: 0 }, { name: 'San Francisco', markup: 150 },
  { name: 'San Joaquin', markup: 5 }, { name: 'San Mateo', markup: 65 }, { name: 'Santa Clara', markup: 45 },
  { name: 'Solano', markup: 10 }, { name: 'Sonoma', markup: 45 }, { name: 'Stanislaus', markup: 15 },
  { name: 'Sutter', markup: 0 }, { name: 'Yolo', markup: 0 }, { name: 'Washoe', markup: -8 },
  { name: 'Carson City', markup: -8 }, { name: 'Storey', markup: -8 }, { name: 'Douglas', markup: -8 },
  { name: 'Lyon', markup: -8 },
];

/** The markup of a county by name; throws on a name the list does not have */
export function markupOf(county: string): number {
  const found = COUNTIES.find((c) => c.name === county);
  if (!found) throw new Error(`calculator: no county "${county}"`);
  return found.markup;
}

function basePrice(size: number): number {
  const nearest = PLAN_SIZES.reduce((best, x) => (Math.abs(size - x) < Math.abs(size - best) ? x : best));
  return BASE_PRICE[nearest]!;
}

/** The estimate for a size in sq ft and a county markup in percent */
export function estimate(size: number, markup = 0): Estimate {
  const total = Math.round(basePrice(size) * OP_FACTOR * (1 + markup / 100));
  return {
    total,
    low: Math.round(total * (1 - RANGE)),
    high: Math.round(total * (1 + RANGE)),
    monthly: Math.round(total * MONTHLY_RATE),
  };
}

/** A size from the slider or the buttons, on the 50 sq ft grid and within 300 to 1,200 */
export function snapSize(raw: number): number {
  const snapped = Math.round((raw - MIN_SIZE) / STEP) * STEP + MIN_SIZE;
  return Math.min(MAX_SIZE, Math.max(MIN_SIZE, snapped));
}

/** Where a size sits on the slider, in percent */
export const sliderPercent = (size: number): number => ((Math.min(MAX_SIZE, Math.max(MIN_SIZE, size)) - MIN_SIZE) / (MAX_SIZE - MIN_SIZE)) * 100;

export const usd = (n: number): string => n.toLocaleString('en-US');
