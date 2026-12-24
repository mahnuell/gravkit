// Free air gradient, in mGal per metre
export const FREE_AIR_GRADIENT = 0.3086;

// Bouguer slab factor (2 * pi * G), in mGal per metre for density in g/cm³
export const BOUGUER_FACTOR = 0.04193;

// Average density of crustal rock, in g/cm³
export const DEFAULT_DENSITY = 2.67;

// GRS80 values for the Somigliana normal gravity formula
export const GRS80 = {
  equatorGravity: 978032.67715, // mGal
  k: 0.001931851353,
  e2: 0.0066943800229, // eccentricity squared
};
