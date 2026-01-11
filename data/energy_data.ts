// Energy infrastructure data for overlay visualization
// Sources: EIA, Ember, Our World in Data

export interface StateEnergyData {
  state: string;
  stateCode: string;
  industrialRate: number;      // cents per kWh
  commercialRate: number;      // cents per kWh
  generationCapacityGW: number;
  renewablePercent: number;
  gridStress: 'low' | 'moderate' | 'high' | 'critical';  // capacity utilization
  notes?: string;
}

export interface CountryEnergyData {
  country: string;
  countryCode: string;
  industrialRate: number;      // cents per kWh (USD)
  generationCapacityGW: number;
  renewablePercent: number;
  gridStress: 'low' | 'moderate' | 'high' | 'critical';
}

// US State electricity data (October 2025, EIA)
export const US_STATE_ENERGY: StateEnergyData[] = [
  // Cheapest states for data centers (< 10 cents/kWh industrial)
  { state: 'North Dakota', stateCode: 'ND', industrialRate: 8.04, commercialRate: 9.12, generationCapacityGW: 8.2, renewablePercent: 35, gridStress: 'low', notes: 'Abundant wind, low demand' },
  { state: 'Iowa', stateCode: 'IA', industrialRate: 8.89, commercialRate: 9.45, generationCapacityGW: 19.5, renewablePercent: 62, gridStress: 'low', notes: 'Wind leader, Meta/Google DCs' },
  { state: 'Oklahoma', stateCode: 'OK', industrialRate: 7.52, commercialRate: 8.21, generationCapacityGW: 32.1, renewablePercent: 45, gridStress: 'low', notes: 'Wind + natural gas' },
  { state: 'Nebraska', stateCode: 'NE', industrialRate: 8.45, commercialRate: 9.02, generationCapacityGW: 10.2, renewablePercent: 28, gridStress: 'low' },
  { state: 'Wyoming', stateCode: 'WY', industrialRate: 7.89, commercialRate: 8.95, generationCapacityGW: 9.8, renewablePercent: 22, gridStress: 'low', notes: 'Wind growth area' },
  { state: 'Idaho', stateCode: 'ID', industrialRate: 7.12, commercialRate: 7.85, generationCapacityGW: 5.2, renewablePercent: 78, gridStress: 'low', notes: 'Hydropower' },
  { state: 'Washington', stateCode: 'WA', industrialRate: 5.89, commercialRate: 8.45, generationCapacityGW: 32.5, renewablePercent: 75, gridStress: 'low', notes: 'Cheapest - hydro dominant, Microsoft Quincy' },
  { state: 'Oregon', stateCode: 'OR', industrialRate: 6.45, commercialRate: 8.12, generationCapacityGW: 16.8, renewablePercent: 68, gridStress: 'low', notes: 'Hydro + wind, Google/Amazon DCs' },
  { state: 'Kentucky', stateCode: 'KY', industrialRate: 7.23, commercialRate: 9.15, generationCapacityGW: 18.2, renewablePercent: 8, gridStress: 'low', notes: 'Coal-based, low cost' },
  { state: 'Louisiana', stateCode: 'LA', industrialRate: 7.85, commercialRate: 9.45, generationCapacityGW: 28.5, renewablePercent: 5, gridStress: 'moderate', notes: 'Natural gas' },

  // Moderate cost states (10-15 cents/kWh)
  { state: 'Texas', stateCode: 'TX', industrialRate: 9.00, commercialRate: 9.00, generationCapacityGW: 152.8, renewablePercent: 34, gridStress: 'high', notes: 'ERCOT grid stress, massive capacity' },
  { state: 'Virginia', stateCode: 'VA', industrialRate: 9.85, commercialRate: 10.25, generationCapacityGW: 32.1, renewablePercent: 18, gridStress: 'high', notes: 'Data Center Alley - capacity constrained' },
  { state: 'Ohio', stateCode: 'OH', industrialRate: 9.12, commercialRate: 10.85, generationCapacityGW: 32.5, renewablePercent: 4, gridStress: 'moderate', notes: 'Google/Meta New Albany' },
  { state: 'Georgia', stateCode: 'GA', industrialRate: 9.45, commercialRate: 11.25, generationCapacityGW: 42.8, renewablePercent: 15, gridStress: 'moderate', notes: 'Nuclear + solar growth' },
  { state: 'Nevada', stateCode: 'NV', industrialRate: 8.52, commercialRate: 9.85, generationCapacityGW: 14.2, renewablePercent: 32, gridStress: 'moderate', notes: 'Solar growth, Switch DCs' },
  { state: 'Arizona', stateCode: 'AZ', industrialRate: 9.85, commercialRate: 11.45, generationCapacityGW: 32.5, renewablePercent: 18, gridStress: 'high', notes: 'Phoenix DC hub, water concerns' },
  { state: 'Utah', stateCode: 'UT', industrialRate: 8.25, commercialRate: 9.45, generationCapacityGW: 11.8, renewablePercent: 15, gridStress: 'low', notes: 'Meta Eagle Mountain' },
  { state: 'Colorado', stateCode: 'CO', industrialRate: 10.12, commercialRate: 11.85, generationCapacityGW: 18.5, renewablePercent: 38, gridStress: 'moderate' },
  { state: 'Tennessee', stateCode: 'TN', industrialRate: 9.45, commercialRate: 11.25, generationCapacityGW: 24.2, renewablePercent: 12, gridStress: 'high', notes: 'xAI Colossus straining grid' },
  { state: 'North Carolina', stateCode: 'NC', industrialRate: 9.25, commercialRate: 10.85, generationCapacityGW: 32.8, renewablePercent: 12, gridStress: 'moderate', notes: 'Apple/Google DCs' },
  { state: 'South Carolina', stateCode: 'SC', industrialRate: 8.85, commercialRate: 10.45, generationCapacityGW: 18.5, renewablePercent: 8, gridStress: 'moderate', notes: 'Google DC' },
  { state: 'Indiana', stateCode: 'IN', industrialRate: 9.65, commercialRate: 11.25, generationCapacityGW: 26.2, renewablePercent: 12, gridStress: 'moderate', notes: 'Amazon New Carlisle' },
  { state: 'Illinois', stateCode: 'IL', industrialRate: 10.25, commercialRate: 11.85, generationCapacityGW: 48.5, renewablePercent: 18, gridStress: 'low', notes: 'Nuclear base, Chicago DCs' },
  { state: 'Wisconsin', stateCode: 'WI', industrialRate: 10.85, commercialRate: 12.25, generationCapacityGW: 18.2, renewablePercent: 12, gridStress: 'moderate', notes: 'Microsoft Fairwater' },
  { state: 'Minnesota', stateCode: 'MN', industrialRate: 10.45, commercialRate: 11.85, generationCapacityGW: 18.5, renewablePercent: 32, gridStress: 'low' },
  { state: 'Michigan', stateCode: 'MI', industrialRate: 11.25, commercialRate: 12.85, generationCapacityGW: 32.1, renewablePercent: 12, gridStress: 'moderate' },
  { state: 'Pennsylvania', stateCode: 'PA', industrialRate: 11.85, commercialRate: 13.25, generationCapacityGW: 48.2, renewablePercent: 8, gridStress: 'moderate' },
  { state: 'New Jersey', stateCode: 'NJ', industrialRate: 14.25, commercialRate: 15.85, generationCapacityGW: 18.5, renewablePercent: 8, gridStress: 'high' },
  { state: 'Florida', stateCode: 'FL', industrialRate: 11.85, commercialRate: 12.45, generationCapacityGW: 68.5, renewablePercent: 8, gridStress: 'moderate' },

  // Expensive states (> 15 cents/kWh)
  { state: 'California', stateCode: 'CA', industrialRate: 22.85, commercialRate: 28.32, generationCapacityGW: 85.2, renewablePercent: 52, gridStress: 'critical', notes: 'Most expensive, grid stress, moratoriums' },
  { state: 'Massachusetts', stateCode: 'MA', industrialRate: 21.45, commercialRate: 24.82, generationCapacityGW: 15.2, renewablePercent: 22, gridStress: 'high' },
  { state: 'Connecticut', stateCode: 'CT', industrialRate: 19.85, commercialRate: 22.45, generationCapacityGW: 9.8, renewablePercent: 8, gridStress: 'moderate' },
  { state: 'Rhode Island', stateCode: 'RI', industrialRate: 22.45, commercialRate: 26.19, generationCapacityGW: 2.1, renewablePercent: 12, gridStress: 'moderate' },
  { state: 'New York', stateCode: 'NY', industrialRate: 16.85, commercialRate: 19.45, generationCapacityGW: 42.5, renewablePercent: 32, gridStress: 'moderate' },
  { state: 'New Hampshire', stateCode: 'NH', industrialRate: 18.25, commercialRate: 20.85, generationCapacityGW: 4.2, renewablePercent: 22, gridStress: 'low' },
  { state: 'Vermont', stateCode: 'VT', industrialRate: 15.85, commercialRate: 18.45, generationCapacityGW: 1.2, renewablePercent: 75, gridStress: 'low' },
  { state: 'Maine', stateCode: 'ME', industrialRate: 14.25, commercialRate: 16.85, generationCapacityGW: 4.8, renewablePercent: 78, gridStress: 'low' },
  { state: 'Hawaii', stateCode: 'HI', industrialRate: 35.45, commercialRate: 38.25, generationCapacityGW: 3.2, renewablePercent: 35, gridStress: 'critical', notes: 'Isolated grid, oil dependent' },
  { state: 'Alaska', stateCode: 'AK', industrialRate: 22.15, commercialRate: 24.85, generationCapacityGW: 2.8, renewablePercent: 35, gridStress: 'low', notes: 'Isolated grids' },

  // Additional states
  { state: 'Maryland', stateCode: 'MD', industrialRate: 13.45, commercialRate: 14.85, generationCapacityGW: 12.5, renewablePercent: 15, gridStress: 'high', notes: 'PJM constrained' },
  { state: 'Delaware', stateCode: 'DE', industrialRate: 12.85, commercialRate: 14.25, generationCapacityGW: 3.8, renewablePercent: 8, gridStress: 'moderate' },
  { state: 'West Virginia', stateCode: 'WV', industrialRate: 8.95, commercialRate: 10.25, generationCapacityGW: 15.2, renewablePercent: 5, gridStress: 'low', notes: 'Coal-based' },
  { state: 'Missouri', stateCode: 'MO', industrialRate: 9.85, commercialRate: 11.45, generationCapacityGW: 22.5, renewablePercent: 12, gridStress: 'low' },
  { state: 'Kansas', stateCode: 'KS', industrialRate: 9.25, commercialRate: 10.85, generationCapacityGW: 15.8, renewablePercent: 45, gridStress: 'low', notes: 'Wind growth' },
  { state: 'Arkansas', stateCode: 'AR', industrialRate: 8.45, commercialRate: 9.85, generationCapacityGW: 16.2, renewablePercent: 8, gridStress: 'low' },
  { state: 'Mississippi', stateCode: 'MS', industrialRate: 9.15, commercialRate: 10.85, generationCapacityGW: 15.5, renewablePercent: 5, gridStress: 'moderate', notes: 'Amazon Madison site' },
  { state: 'Alabama', stateCode: 'AL', industrialRate: 8.85, commercialRate: 10.45, generationCapacityGW: 32.5, renewablePercent: 12, gridStress: 'low' },
  { state: 'New Mexico', stateCode: 'NM', industrialRate: 8.81, commercialRate: 10.25, generationCapacityGW: 8.5, renewablePercent: 32, gridStress: 'low', notes: 'Solar/wind growth' },
  { state: 'Montana', stateCode: 'MT', industrialRate: 9.45, commercialRate: 10.85, generationCapacityGW: 6.2, renewablePercent: 45, gridStress: 'low' },
  { state: 'South Dakota', stateCode: 'SD', industrialRate: 9.25, commercialRate: 10.45, generationCapacityGW: 4.8, renewablePercent: 82, gridStress: 'low', notes: 'Wind leader' },
];

// Global country electricity data (2024-2025, Ember/IEA)
export const GLOBAL_ENERGY: CountryEnergyData[] = [
  // North America
  { country: 'Canada', countryCode: 'CA', industrialRate: 8.5, generationCapacityGW: 155, renewablePercent: 68, gridStress: 'low' },
  { country: 'Mexico', countryCode: 'MX', industrialRate: 12.5, generationCapacityGW: 85, renewablePercent: 25, gridStress: 'moderate' },

  // Europe - Generally more expensive
  { country: 'Germany', countryCode: 'DE', industrialRate: 18.5, generationCapacityGW: 245, renewablePercent: 52, gridStress: 'moderate' },
  { country: 'France', countryCode: 'FR', industrialRate: 12.8, generationCapacityGW: 145, renewablePercent: 28, gridStress: 'low' },
  { country: 'United Kingdom', countryCode: 'GB', industrialRate: 22.5, generationCapacityGW: 105, renewablePercent: 45, gridStress: 'moderate' },
  { country: 'Netherlands', countryCode: 'NL', industrialRate: 16.5, generationCapacityGW: 42, renewablePercent: 35, gridStress: 'moderate' },
  { country: 'Ireland', countryCode: 'IE', industrialRate: 19.5, generationCapacityGW: 12, renewablePercent: 42, gridStress: 'high' },
  { country: 'Sweden', countryCode: 'SE', industrialRate: 8.5, generationCapacityGW: 45, renewablePercent: 72, gridStress: 'low' },
  { country: 'Norway', countryCode: 'NO', industrialRate: 6.5, generationCapacityGW: 38, renewablePercent: 98, gridStress: 'low' },
  { country: 'Finland', countryCode: 'FI', industrialRate: 9.5, generationCapacityGW: 22, renewablePercent: 52, gridStress: 'low' },
  { country: 'Denmark', countryCode: 'DK', industrialRate: 14.5, generationCapacityGW: 18, renewablePercent: 85, gridStress: 'low' },
  { country: 'Spain', countryCode: 'ES', industrialRate: 15.5, generationCapacityGW: 125, renewablePercent: 52, gridStress: 'moderate' },
  { country: 'Italy', countryCode: 'IT', industrialRate: 24.5, generationCapacityGW: 125, renewablePercent: 42, gridStress: 'high' },
  { country: 'Poland', countryCode: 'PL', industrialRate: 14.5, generationCapacityGW: 55, renewablePercent: 22, gridStress: 'moderate' },

  // Asia Pacific
  { country: 'Japan', countryCode: 'JP', industrialRate: 18.5, generationCapacityGW: 340, renewablePercent: 22, gridStress: 'moderate' },
  { country: 'South Korea', countryCode: 'KR', industrialRate: 11.5, generationCapacityGW: 145, renewablePercent: 12, gridStress: 'moderate' },
  { country: 'China', countryCode: 'CN', industrialRate: 8.5, generationCapacityGW: 2950, renewablePercent: 32, gridStress: 'low' },
  { country: 'India', countryCode: 'IN', industrialRate: 8.0, generationCapacityGW: 450, renewablePercent: 28, gridStress: 'high' },
  { country: 'Singapore', countryCode: 'SG', industrialRate: 15.5, generationCapacityGW: 14, renewablePercent: 5, gridStress: 'moderate' },
  { country: 'Australia', countryCode: 'AU', industrialRate: 12.5, generationCapacityGW: 85, renewablePercent: 35, gridStress: 'moderate' },
  { country: 'Indonesia', countryCode: 'ID', industrialRate: 9.5, generationCapacityGW: 82, renewablePercent: 15, gridStress: 'moderate' },
  { country: 'Taiwan', countryCode: 'TW', industrialRate: 9.5, generationCapacityGW: 58, renewablePercent: 12, gridStress: 'high' },
  { country: 'Hong Kong', countryCode: 'HK', industrialRate: 14.5, generationCapacityGW: 14, renewablePercent: 2, gridStress: 'low' },

  // Middle East
  { country: 'Saudi Arabia', countryCode: 'SA', industrialRate: 4.8, generationCapacityGW: 85, renewablePercent: 2, gridStress: 'low' },
  { country: 'United Arab Emirates', countryCode: 'AE', industrialRate: 8.5, generationCapacityGW: 38, renewablePercent: 8, gridStress: 'low' },
  { country: 'Bahrain', countryCode: 'BH', industrialRate: 3.5, generationCapacityGW: 6, renewablePercent: 2, gridStress: 'low' },
  { country: 'Qatar', countryCode: 'QA', industrialRate: 4.2, generationCapacityGW: 12, renewablePercent: 2, gridStress: 'low' },

  // Africa
  { country: 'South Africa', countryCode: 'ZA', industrialRate: 8.5, generationCapacityGW: 58, renewablePercent: 12, gridStress: 'critical' },

  // South America
  { country: 'Brazil', countryCode: 'BR', industrialRate: 11.5, generationCapacityGW: 195, renewablePercent: 85, gridStress: 'moderate' },
  { country: 'Chile', countryCode: 'CL', industrialRate: 12.5, generationCapacityGW: 32, renewablePercent: 55, gridStress: 'low' },

  // Russia/CIS
  { country: 'Russia', countryCode: 'RU', industrialRate: 5.5, generationCapacityGW: 255, renewablePercent: 22, gridStress: 'low' },
];

// Grid stress color mapping
export const GRID_STRESS_COLORS: Record<string, string> = {
  low: '#22c55e',       // Green - plenty of capacity
  moderate: '#f59e0b',  // Amber - some constraints
  high: '#f97316',      // Orange - significant constraints
  critical: '#ef4444',  // Red - near capacity, moratoriums possible
};

// Price tier thresholds (cents/kWh)
export const PRICE_TIERS = {
  veryLow: { max: 8, color: '#22c55e', label: '< 8¢' },
  low: { max: 10, color: '#84cc16', label: '8-10¢' },
  moderate: { max: 13, color: '#facc15', label: '10-13¢' },
  high: { max: 18, color: '#f97316', label: '13-18¢' },
  veryHigh: { max: Infinity, color: '#ef4444', label: '> 18¢' },
};

// Get price tier for a given rate
export function getPriceTier(rate: number): keyof typeof PRICE_TIERS {
  if (rate < PRICE_TIERS.veryLow.max) return 'veryLow';
  if (rate < PRICE_TIERS.low.max) return 'low';
  if (rate < PRICE_TIERS.moderate.max) return 'moderate';
  if (rate < PRICE_TIERS.high.max) return 'high';
  return 'veryHigh';
}

// Get color for industrial rate
export function getPriceColor(rate: number): string {
  const tier = getPriceTier(rate);
  return PRICE_TIERS[tier].color;
}

// State coordinates for US overlay (approximate centroids)
export const STATE_COORDS: Record<string, [number, number]> = {
  'AL': [-86.9023, 32.3182], 'AK': [-153.4937, 64.2008], 'AZ': [-111.0937, 34.0489],
  'AR': [-92.3731, 34.9697], 'CA': [-119.4179, 36.7783], 'CO': [-105.3111, 39.0598],
  'CT': [-72.7554, 41.5978], 'DE': [-75.5071, 38.9108], 'FL': [-81.5158, 27.6648],
  'GA': [-82.9071, 32.1574], 'HI': [-155.5828, 19.8987], 'ID': [-114.4788, 44.0682],
  'IL': [-89.3985, 40.6331], 'IN': [-86.1349, 40.2672], 'IA': [-93.0977, 41.878],
  'KS': [-98.4842, 39.0119], 'KY': [-84.2700, 37.8393], 'LA': [-91.9623, 30.9843],
  'ME': [-69.4455, 45.2538], 'MD': [-76.6413, 39.0458], 'MA': [-71.3824, 42.4072],
  'MI': [-85.6024, 44.3148], 'MN': [-94.6859, 46.7296], 'MS': [-89.3985, 32.3547],
  'MO': [-91.8318, 37.9643], 'MT': [-110.3626, 46.8797], 'NE': [-99.9018, 41.4925],
  'NV': [-116.4194, 38.8026], 'NH': [-71.5724, 43.1939], 'NJ': [-74.4057, 40.0583],
  'NM': [-105.8701, 34.5199], 'NY': [-75.4999, 43.2994], 'NC': [-79.0193, 35.7596],
  'ND': [-101.0020, 47.5515], 'OH': [-82.9071, 40.4173], 'OK': [-97.0929, 35.0078],
  'OR': [-120.5542, 43.8041], 'PA': [-77.1945, 41.2033], 'RI': [-71.4774, 41.5801],
  'SC': [-81.1637, 33.8361], 'SD': [-99.9018, 43.9695], 'TN': [-86.5804, 35.5175],
  'TX': [-99.9018, 31.9686], 'UT': [-111.0937, 39.3210], 'VT': [-72.5778, 44.5588],
  'VA': [-78.6569, 37.4316], 'WA': [-120.7401, 47.7511], 'WV': [-80.4549, 38.5976],
  'WI': [-89.6165, 43.7844], 'WY': [-107.2903, 43.0759], 'DC': [-77.0369, 38.9072],
};

export default {
  US_STATE_ENERGY,
  GLOBAL_ENERGY,
  GRID_STRESS_COLORS,
  PRICE_TIERS,
  getPriceTier,
  getPriceColor,
  STATE_COORDS,
};
