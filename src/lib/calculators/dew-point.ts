/**
 * Dew point and window-condensation math for the winter condensation guide.
 *
 * FORMULA
 * -------
 * Magnus form with the Alduchov & Eskridge (1996) coefficients
 * (a = 17.625, b = 243.04 °C), which they fit against modern vapour-pressure
 * data. Lawrence (2005, BAMS 86:225) reports a saturation-vapour-pressure
 * error under 0.4% from -40 °C to 50 °C with these values.
 *
 *   gamma = ln(RH/100) + a·T / (b + T)
 *   Td    = b·gamma / (a - gamma)
 *
 * Verified in tests/dew-point.test.ts against hand-worked values and the
 * Buck (1981) saturation-vapour-pressure equation, independently inverted;
 * the two agree within 0.02 °C over indoor conditions.
 *
 * Below 0 °C the result is the dew point over water. On glass that cold the
 * moisture shows up as frost; the "will it condense" answer is the same.
 *
 * RECOMMENDED WINTER HUMIDITY
 * ---------------------------
 * The outdoor-temperature table is the one window manufacturers publish
 * from FGIA guidance (Alside Window Condensation Guide, 2026 edition;
 * Kolbe's 2024 guide publishes a one-step-stricter version), for a 70 °F
 * indoor temperature.
 */

export const MAGNUS_A = 17.625;
export const MAGNUS_B = 243.04; // °C

export function fToC(f: number): number {
  return ((f - 32) * 5) / 9;
}

export function cToF(c: number): number {
  return (c * 9) / 5 + 32;
}

/** Dew point in °C from air temperature (°C) and relative humidity (%). */
export function dewPointC(tempC: number, rhPercent: number): number {
  if (!Number.isFinite(tempC) || !Number.isFinite(rhPercent)) return NaN;
  if (rhPercent <= 0 || rhPercent > 100) return NaN;
  const gamma = Math.log(rhPercent / 100) + (MAGNUS_A * tempC) / (MAGNUS_B + tempC);
  return (MAGNUS_B * gamma) / (MAGNUS_A - gamma);
}

/** Dew point in °F from air temperature (°F) and relative humidity (%). */
export function dewPointF(tempF: number, rhPercent: number): number {
  return cToF(dewPointC(fToC(tempF), rhPercent));
}

/** Relative humidity (%) from air temperature and dew point, both °C. */
export function relativeHumidity(tempC: number, dewC: number): number {
  return (
    100 *
    (Math.exp((MAGNUS_A * dewC) / (MAGNUS_B + dewC)) /
      Math.exp((MAGNUS_A * tempC) / (MAGNUS_B + tempC)))
  );
}

/**
 * Maximum recommended indoor RH (%) for a given outdoor temperature (°F),
 * at about 70 °F indoors. Returns null above 40 °F, where the table does not
 * apply; general guidance (EPA) is then 30–50%.
 */
export function maxRecommendedIndoorRh(outdoorF: number): number | null {
  if (!Number.isFinite(outdoorF)) return null;
  if (outdoorF > 40) return null;
  if (outdoorF >= 20) return 40;
  if (outdoorF >= 10) return 35;
  if (outdoorF >= 0) return 30;
  if (outdoorF >= -10) return 25;
  if (outdoorF >= -20) return 20;
  return 15;
}

export type GlassVerdict = "condensing" | "borderline" | "clear";

/**
 * Compare a measured glass surface temperature with the room's dew point.
 * Both in the same unit. Margin is glass minus dew point.
 *
 * "borderline" covers the first 3 °F (≈1.7 °C) above the dew point: the
 * edge of an insulated glass unit and the bottom rail run colder than the
 * centre of the glass, so a centre reading just above the dew point still
 * leaves the edges wet.
 */
export function glassVerdict(
  glassTemp: number,
  dewPoint: number,
  unit: "F" | "C"
): { verdict: GlassVerdict; margin: number } {
  const margin = glassTemp - dewPoint;
  const band = unit === "F" ? 3 : 1.7;
  const verdict: GlassVerdict = margin <= 0 ? "condensing" : margin <= band ? "borderline" : "clear";
  return { verdict, margin };
}
