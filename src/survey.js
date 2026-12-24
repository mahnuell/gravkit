import { DEFAULT_DENSITY } from "./constants.js";
import { driftCorrection, bouguerAnomaly } from "./corrections.js";

/**
 * Process a whole survey.
 *
 * For each station:
 *   1. Remove drift from the reading.
 *   2. Find how far that is from the first base reading.
 *   3. Add the difference to the base station's absolute gravity.
 *      This is the observed gravity.
 *   4. Work out the Bouguer anomaly.
 *
 * Return a new list. Each item keeps the station's own fields and gains
 * observedGravity and bouguerAnomaly.
 *
 * @param {Array<{name: string, latitude: number, height: number, time: number, reading: number}>} stations
 * @param {{density?: number, base: {absoluteGravity: number, start: {time: number, reading: number}, end: {time: number, reading: number}}}} options
 */
export function processSurvey(stations, { density = DEFAULT_DENSITY, base }) {
  return stations.map((station) => {
    const corrected = driftCorrection(
      station.reading,
      station.time,
      base.start,
      base.end
    );
    const observedGravity =
      base.absoluteGravity + (corrected - base.start.reading);
    return {
      ...station,
      observedGravity,
      bouguerAnomaly: bouguerAnomaly({
        observed: observedGravity,
        latitude: station.latitude,
        height: station.height,
        density,
      }),
    };
  });
}
