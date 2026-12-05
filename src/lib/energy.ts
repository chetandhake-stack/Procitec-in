export function energyKwh(powerKw: number, hours: number): number | null {
  if (![powerKw, hours].every((value) => Number.isFinite(value) && value >= 0)) return null;
  const energy = powerKw * hours;
  return Number.isFinite(energy) ? energy : null;
}

export function shiftEnergy(start: number, end: number, hours: number, units?: number) {
  if (![start, end, hours].every(Number.isFinite) || start < 0 || end < start || hours <= 0) return null;
  if (units !== undefined && (!Number.isFinite(units) || units <= 0)) return null;

  const kwh = end - start;
  const kw = kwh / hours;
  const perUnit = units === undefined ? undefined : kwh / units;
  if (!Number.isFinite(kw) || (perUnit !== undefined && !Number.isFinite(perUnit))) return null;

  return { kwh, kw, perUnit };
}

export function peakDemand(readings: string, minutes: number) {
  if (!Number.isFinite(minutes) || minutes <= 0) return null;

  const lines = readings.trim().split(/\r?\n/);
  let peakKwh = -1;
  let intervals: number[] = [];

  for (const [index, line] of lines.entries()) {
    const entry = line.trim();
    if (!/^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(entry)) return null;
    const kwh = Number(entry);
    if (!Number.isFinite(kwh)) return null;
    if (kwh > peakKwh) {
      peakKwh = kwh;
      intervals = [];
    }
    if (kwh === peakKwh) intervals.push(index + 1);
  }

  const kw = peakKwh / (minutes / 60);
  return Number.isFinite(kw) ? { kw, intervals } : null;
}

export function compressedAirLeakCost(flow: number, specificPower: number, hours: number, rate: number) {
  const kwh = energyKwh(flow * specificPower, hours);
  if (kwh === null || flow < 0 || specificPower <= 0 || hours > 8760 || !Number.isFinite(rate) || rate < 0) {
    return null;
  }

  const cost = kwh * rate;
  return Number.isFinite(cost) ? { kwh, cost } : null;
}
