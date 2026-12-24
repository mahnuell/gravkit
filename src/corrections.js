import {
  FREE_AIR_GRADIENT,
  BOUGUER_FACTOR,
  DEFAULT_DENSITY,
  GRS80,
} from "./constants.js";

/**
 * Free air correction in mGal. Positive above the datum.
 * Gravity gets weaker with height at a steady rate.
 * @param {number} height metres above the datum
 * @returns {number}
 */
export function freeAirCorrection(height) {
  return FREE_AIR_GRADIENT * height;
}

/**
 * Bouguer slab correction in mGal. Positive above the datum.
 * A thicker or denser slab pulls harder.
 * @param {number} height metres above the datum
 * @param {number} density g/cm³
 * @returns {number}
 */
export function bouguerCorrection(height, density = DEFAULT_DENSITY) {
  return BOUGUER_FACTOR * density * height;
}

/**
 * Normal gravity in mGal on the GRS80 ellipsoid.
 * Uses the Somigliana formula:
 *   top    = 1 + k * sin²(latitude)
 *   bottom = square root of (1 minus e2 * sin²(latitude))
 *   answer = equatorGravity * top / bottom
 * Some textbooks use the 1967 formula, which differs by about 1 mGal.
 * @param {number} latitude decimal degrees
 * @returns {number}
 */
export function normalGravity(latitude) {
  const radians = (latitude * Math.PI) / 180;
  const sinSquared = Math.sin(radians) ** 2;
  const top = 1 + GRS80.k * sinSquared;
  const bottom = Math.sqrt(1 - GRS80.e2 * sinSquared);
  return (GRS80.equatorGravity * top) / bottom;
}

/**
 * Remove linear instrument drift from one reading.
 * Drift per unit time comes from the two base readings, and is multiplied
 * by the time passed since the first one.
 * @param {number} reading mGal
 * @param {number} time when the reading was taken
 * @param {{time: number, reading: number}} baseStart
 * @param {{time: number, reading: number}} baseEnd
 * @returns {number} corrected reading in mGal
 */
export function driftCorrection(reading, time, baseStart, baseEnd) {
  const elapsed = baseEnd.time - baseStart.time;
  if (elapsed === 0) {
    throw new RangeError("The two base readings must have different times");
  }
  const driftRate = (baseEnd.reading - baseStart.reading) / elapsed;
  return reading - driftRate * (time - baseStart.time);
}

/**
 * Simple Bouguer anomaly in mGal for one station.
 * Observed gravity, minus normal gravity, plus the free air correction,
 * minus the Bouguer correction.
 * @param {{observed: number, latitude: number, height: number, density?: number}} station
 * @returns {number}
 */
export function bouguerAnomaly({
  observed,
  latitude,
  height,
  density = DEFAULT_DENSITY,
}) {
  return (
    observed -
    normalGravity(latitude) +
    freeAirCorrection(height) -
    bouguerCorrection(height, density)
  );
}
