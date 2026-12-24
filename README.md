# gravkit

Gravity survey corrections in JavaScript. Turn field gravimeter readings into free air and Bouguer anomalies, in Node or in the browser, with no dependencies.

**Status:** in development. All functions work and are tested, but the package is not on npm yet.

## Try it

Open the [gravity survey calculator](https://mahnuell.github.io/gravkit/), paste your stations and see the working for each one. It runs in the browser, on a phone too.

## Functions

* `driftCorrection` removes linear instrument drift using two base station readings
* `normalGravity` gives the expected gravity at a latitude (GRS80)
* `freeAirCorrection` corrects for height
* `bouguerCorrection` corrects for the rock slab between the station and the datum
* `bouguerAnomaly` combines the corrections for one station
* `processSurvey` runs everything on a list of stations

## Example

```js
import { processSurvey } from "gravkit";

const results = processSurvey(
  [{ name: "ST1", latitude: 6.5, height: 50, time: 2, reading: 2510.3 }],
  {
    density: 2.67,
    base: {
      absoluteGravity: 978100,
      start: { time: 0, reading: 2500.0 },
      end: { time: 4, reading: 2500.4 },
    },
  }
);

console.log(results[0].bouguerAnomaly); // about 21.09 mGal
```

The station above is invented for illustration. It is not field data.

## Units and conventions

* Gravity and readings: mGal. Convert instrument dial units first.
* Height: metres above the datum
* Latitude: decimal degrees
* Density: g/cm³ (default 2.67)
* Time: any unit, as long as it is the same throughout
* Both height corrections are returned as positive numbers for land stations above the datum. The free air correction is added and the Bouguer correction is subtracted.

## Limits

* Land stations above the datum only
* No terrain, tide or Earth curvature corrections yet
* Drift is assumed to be linear between the two base readings

## Development

Needs Node 18 or later. There is nothing to install.

```
npm test
npm run example
```

## License

MIT
