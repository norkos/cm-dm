import { Unit } from "./types";

// Base unit: meters
// All conversions are relative to meters
export const UNIT_TO_METERS: Record<Unit, number> = {
  mm: 0.001,
  cm: 0.01,
  dm: 0.1,
  m: 1,
  km: 1000,
};

/**
 * Convert a value from one unit to another
 */
export function convert(value: number, fromUnit: Unit, toUnit: Unit): number {
  if (fromUnit === toUnit) return value;
  
  // Convert to meters first, then to target unit
  const valueInMeters = value * UNIT_TO_METERS[fromUnit];
  const result = valueInMeters / UNIT_TO_METERS[toUnit];
  
  return result;
}

/**
 * Format a number for display
 * - Integers: no decimals
 * - Decimals: max 3 places
 * - Trim trailing zeros
 */
export function formatNumber(value: number): string {
  // Round to avoid floating point issues
  const rounded = Math.round(value * 1000) / 1000;
  
  // If it's an integer, return without decimals
  if (rounded % 1 === 0) {
    return rounded.toString();
  }
  
  // Otherwise, format with up to 3 decimal places and trim trailing zeros
  return rounded.toFixed(3).replace(/\.?0+$/, '');
}
