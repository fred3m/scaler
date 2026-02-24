import type { Unit, UnitSystem } from '../types/index.js';

// Conversion factors to km
const UM_TO_KM = 1e-9;
const MM_TO_KM = 1e-6;
const CM_TO_KM = 1e-5;
const M_TO_KM = 1e-3;
const IN_TO_KM = 0.0000254;
const FT_TO_KM = 0.0003048;
const YD_TO_KM = 0.0009144;
const MI_TO_KM = 1.60934;
const AU_TO_KM = 1.496e8;
const LY_TO_KM = 9.461e12;
const PC_TO_KM = 3.08568e13;
const KPC_TO_KM = 3.08568e16;
const MPC_TO_KM = 3.08568e19;

export const units: Unit[] = [
  // Metric
  { id: 'um', name: 'Micrometers', abbreviation: 'μm', toKm: UM_TO_KM, system: 'metric' },
  { id: 'mm', name: 'Millimeters', abbreviation: 'mm', toKm: MM_TO_KM, system: 'metric' },
  { id: 'cm', name: 'Centimeters', abbreviation: 'cm', toKm: CM_TO_KM, system: 'metric' },
  { id: 'm', name: 'Meters', abbreviation: 'm', toKm: M_TO_KM, system: 'metric' },
  { id: 'km', name: 'Kilometers', abbreviation: 'km', toKm: 1, system: 'metric' },

  // Imperial
  { id: 'in', name: 'Inches', abbreviation: 'in', toKm: IN_TO_KM, system: 'imperial' },
  { id: 'ft', name: 'Feet', abbreviation: 'ft', toKm: FT_TO_KM, system: 'imperial' },
  { id: 'yd', name: 'Yards', abbreviation: 'yd', toKm: YD_TO_KM, system: 'imperial' },
  { id: 'mi', name: 'Miles', abbreviation: 'mi', toKm: MI_TO_KM, system: 'imperial' },

  // Scientific
  { id: 'au', name: 'Astronomical Units', abbreviation: 'AU', toKm: AU_TO_KM, system: 'scientific' },
  { id: 'ly', name: 'Light-years', abbreviation: 'ly', toKm: LY_TO_KM, system: 'scientific' },
  { id: 'pc', name: 'Parsecs', abbreviation: 'pc', toKm: PC_TO_KM, system: 'scientific' },
  { id: 'kpc', name: 'Kiloparsecs', abbreviation: 'kpc', toKm: KPC_TO_KM, system: 'scientific' },
  { id: 'Mpc', name: 'Megaparsecs', abbreviation: 'Mpc', toKm: MPC_TO_KM, system: 'scientific' },
];

export function getUnit(id: string): Unit | undefined {
  return units.find(u => u.id === id);
}

export function getUnitsBySystem(system: UnitSystem): Unit[] {
  return units.filter(u => u.system === system);
}

export function convertToKm(value: number, unitId: string): number {
  const unit = getUnit(unitId);
  if (!unit) throw new Error(`Unknown unit: ${unitId}`);
  return value * unit.toKm;
}

export function convertFromKm(km: number, unitId: string): number {
  const unit = getUnit(unitId);
  if (!unit) throw new Error(`Unknown unit: ${unitId}`);
  return km / unit.toKm;
}
