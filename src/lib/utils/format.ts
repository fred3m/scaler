import type { UnitSystem } from '../types/index.js';

interface DisplayUnit {
  value: number;
  unit: string;
}

/** Auto-select the best unit for a given size in km */
export function bestUnit(size_km: number, system: UnitSystem): DisplayUnit {
  const abs = Math.abs(size_km);

  if (system === 'scientific') {
    return bestScientificUnit(abs, size_km);
  }
  if (system === 'imperial') {
    return bestImperialUnit(abs, size_km);
  }
  return bestMetricUnit(abs, size_km);
}

function bestMetricUnit(abs: number, size_km: number): DisplayUnit {
  if (abs < 1e-9) {
    // sub-nanometer, use nm
    return { value: size_km * 1e12, unit: 'nm' };
  }
  if (abs < 1e-6) {
    // nanometers to micrometers range
    return { value: size_km * 1e9, unit: 'μm' };
  }
  if (abs < 1e-5) {
    // millimeters
    return { value: size_km * 1e6, unit: 'mm' };
  }
  if (abs < 1e-3) {
    // centimeters
    return { value: size_km * 1e5, unit: 'cm' };
  }
  if (abs < 1) {
    // meters
    return { value: size_km * 1e3, unit: 'm' };
  }
  if (abs < 1e8) {
    return { value: size_km, unit: 'km' };
  }
  // fallback to scientific for very large metric
  return bestScientificUnit(abs, size_km);
}

function bestImperialUnit(abs: number, size_km: number): DisplayUnit {
  const KM_TO_IN = 1 / 0.0000254;
  const KM_TO_FT = 1 / 0.0003048;
  const KM_TO_MI = 1 / 1.60934;

  if (abs < 0.0000254) {
    // less than 1 inch — use fractions of inch or mm equivalent
    return { value: size_km * KM_TO_IN, unit: 'in' };
  }
  if (abs < 0.0003048) {
    // less than 1 foot — inches
    return { value: size_km * KM_TO_IN, unit: 'in' };
  }
  if (abs < 1.60934) {
    // less than 1 mile — feet
    return { value: size_km * KM_TO_FT, unit: 'ft' };
  }
  if (abs < 1e8) {
    return { value: size_km * KM_TO_MI, unit: 'mi' };
  }
  return bestScientificUnit(abs, size_km);
}

function bestScientificUnit(abs: number, size_km: number): DisplayUnit {
  const AU = 1.496e8;
  const LY = 9.461e12;
  const PC = 3.08568e13;
  const KPC = 3.08568e16;

  if (abs < AU * 0.01) {
    return { value: size_km, unit: 'km' };
  }
  if (abs < LY * 0.1) {
    return { value: size_km / AU, unit: 'AU' };
  }
  if (abs < KPC * 0.1) {
    return { value: size_km / LY, unit: 'ly' };
  }
  return { value: size_km / KPC, unit: 'kpc' };
}

/** Format a number for display with appropriate precision */
export function formatNumber(value: number): string {
  const abs = Math.abs(value);
  if (abs === 0) return '0';
  if (abs >= 1000) {
    return value.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }
  if (abs >= 100) {
    return value.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }
  if (abs >= 10) {
    return value.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }
  if (abs >= 1) {
    return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }
  if (abs >= 0.01) {
    return value.toLocaleString('en-US', { maximumFractionDigits: 3 });
  }
  // Very small numbers — use scientific notation
  return value.toExponential(2);
}

/** Format a size with auto-selected unit */
export function formatSize(size_km: number, system: UnitSystem): string {
  const { value, unit } = bestUnit(size_km, system);
  return `${formatNumber(value)} ${unit}`;
}

/** Format a scale factor for display */
export function formatScaleFactor(factor: number): string {
  if (factor === 0) return '0';
  if (factor >= 1) {
    return `1 : ${formatNumber(1 / factor)}`;
  }
  return `1 : ${formatNumber(1 / factor)}`;
}
