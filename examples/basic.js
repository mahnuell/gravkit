// Invented stations, for illustration only. Run with: npm run example
import { processSurvey } from "../src/index.js";

const stations = [
  { name: "ST1", latitude: 6.5, height: 50, time: 2, reading: 2510.3 },
  { name: "ST2", latitude: 6.51, height: 55, time: 3, reading: 2508.9 },
];

const base = {
  absoluteGravity: 978100,
  start: { time: 0, reading: 2500.0 },
  end: { time: 4, reading: 2500.4 },
};

console.table(processSurvey(stations, { density: 2.67, base }));
