import { BETHANY_BEACH_AREA_MUNICIPALITIES, Municipality } from './bethanyBeachAreaMunicipalities';

// Re-export Municipality type
export type { Municipality };

// Bethany Beach Area municipalities (replacing statewide coverage)
export const ALL_BETHANY_AREA_MUNICIPALITIES = {
  'Bethany Beach Area': BETHANY_BEACH_AREA_MUNICIPALITIES
};

// Flattened list of all Bethany Beach area municipalities
export const DELAWARE_MUNICIPALITIES_LIST = [
  ...BETHANY_BEACH_AREA_MUNICIPALITIES
];

// Helper function to get municipality by slug
export const getMunicipalityBySlug = (slug: string): Municipality | undefined => {
  return DELAWARE_MUNICIPALITIES_LIST.find(municipality => municipality.slug === slug);
};

// Helper function to get municipalities by area
export const getMunicipalitiesByArea = (areaName: 'Bethany Beach Area'): Municipality[] => {
  return ALL_BETHANY_AREA_MUNICIPALITIES[areaName];
};