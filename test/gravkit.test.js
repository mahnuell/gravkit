import test from "node:test";
import assert from "node:assert/strict";
import {
  freeAirCorrection,
  bouguerCorrection,
  normalGravity,
  driftCorrection,
  bouguerAnomaly,
  processSurvey,
} from "../src/index.js";

function close(actual, expected, tolerance = 0.001) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected about ${expected}, got ${actual}`
  );
}

const start = { time: 0, reading: 2500.0 };
const end = { time: 4, reading: 2500.4 };

test("free air correction", () => {
  close(freeAirCorrection(50), 15.43);
  close(freeAirCorrection(0), 0);
});

test("Bouguer correction", () => {
  close(bouguerCorrection(50, 2.67), 5.5977);
  close(bouguerCorrection(50), 5.5977); // default density
  close(bouguerCorrection(100, 2.0), 8.386);
});

test("normal gravity", () => {
  close(normalGravity(0), 978032.677, 0.01); // equator
  close(normalGravity(90), 983218.637, 0.01); // pole
  close(normalGravity(6.5), 978098.846, 0.01);
  close(normalGravity(6.5), normalGravity(0 - 6.5)); // same north and south
});

test("drift correction", () => {
  close(driftCorrection(2510.3, 2, start, end), 2510.1);
  close(driftCorrection(2500.0, 0, start, end), 2500.0);
  close(driftCorrection(2500.4, 4, start, end), 2500.0);
  // the first base reading does not have to be at time zero
  close(
    driftCorrection(2510.3, 12, { time: 10, reading: 2500 }, { time: 14, reading: 2500.4 }),
    2510.1
  );
});

test("Bouguer anomaly", () => {
  close(bouguerAnomaly({ observed: 978110.1, latitude: 6.5, height: 50 }), 21.087, 0.01);
});

test("process a survey", () => {
  const stations = [
    { name: "ST1", latitude: 6.5, height: 50, time: 2, reading: 2510.3 },
  ];
  const results = processSurvey(stations, {
    base: { absoluteGravity: 978100, start, end },
  });
  assert.equal(results.length, 1);
  assert.equal(results[0].name, "ST1");
  close(results[0].observedGravity, 978110.1);
  close(results[0].bouguerAnomaly, 21.087, 0.01);
});

test("drift correction rejects base readings taken at the same time", () => {
  assert.throws(() => driftCorrection(2510, 1, start, { time: 0, reading: 2501 }), RangeError);
});
