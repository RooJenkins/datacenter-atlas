/**
 * Water Usage Enrichment Data
 * Source: Research from sustainability reports, regulatory filings, and investigative journalism (2023-2025)
 */

export interface WaterEnrichment {
  namePattern: string;  // Pattern to match facility name
  water_usage_gallons_per_day?: number;
  wue?: number;  // Water Usage Effectiveness (L/kWh)
  water_source?: string;
  water_recycling_percent?: number;
  cooling_type?: string;
  notes?: string;
}

export const WATER_ENRICHMENT_DATA: WaterEnrichment[] = [
  {
    namePattern: "xAI Colossus",
    water_usage_gallons_per_day: 381000,
    wue: 1.8,
    water_source: "municipal_aquifer",
    water_recycling_percent: 0,
    cooling_type: "evaporative cooling with gas turbines",
    notes: "Peak usage Aug-Sept 2025. Recycling plant planned for late 2026 (13M gal/day from wastewater). Initial projections were 1M+ gal/day but actual usage significantly lower."
  },
  {
    namePattern: "Google The Dalles",
    water_usage_gallons_per_day: 828000,
    wue: 0.25,
    water_source: "municipal",
    water_recycling_percent: 5,
    cooling_type: "evaporative cooling",
    notes: "302.4M gallons annually in 2023 = 29% of city's total water consumption. Columbia River source."
  },
  {
    namePattern: "Google Council Bluffs",
    water_usage_gallons_per_day: 2700000,
    wue: 0.22,
    water_source: "municipal",
    water_recycling_percent: 5,
    cooling_type: "evaporative cooling",
    notes: "1.3 billion gallons in 2024 (highest of all Google DCs). All potable water. Google paid to expand water treatment plant to 10M gal/day capacity."
  },
  {
    namePattern: "Meta Prineville",
    water_usage_gallons_per_day: 500000,
    wue: 0.22,
    water_source: "municipal",
    water_recycling_percent: 0,
    cooling_type: "outside air economization with evaporative cooling",
    notes: "First building achieved 0.22 L/kWh in 2012. Company-wide Meta WUE now 0.18. 100% outside air economization."
  },
  {
    namePattern: "Meta Altoona",
    water_usage_gallons_per_day: 1000000,
    wue: 0.20,
    water_source: "aquifer_jordan",
    water_recycling_percent: 0,
    cooling_type: "evaporative cooling",
    notes: "Can use up to 1M gal/day = 20% of Altoona's production capacity, 8% of city total."
  },
  {
    namePattern: "Microsoft Goodyear",
    water_usage_gallons_per_day: 1200000,
    wue: 0.30,
    water_source: "municipal",
    water_recycling_percent: 30,
    cooling_type: "hybrid air/evaporative cooling",
    notes: "City approved 1.2M gal/day at full build-out. Buildings 4-5 required to use air cooling. Buildings 1-3 can water-cool with 2x recirculation."
  },
  {
    namePattern: "Microsoft Quincy",
    water_usage_gallons_per_day: 50000,
    wue: 0.30,
    water_source: "recycled",
    water_recycling_percent: 97,
    cooling_type: "zero-water evaporative design",
    notes: "Quincy Water Reuse Utility reduces potable water use by 97%. Provides 1.5M cubic meters annually to community drinking water needs."
  },
  {
    namePattern: "Microsoft Fairwater Atlanta",
    water_usage_gallons_per_day: 10000,
    wue: 0.05,
    water_source: "sealed loop",
    water_recycling_percent: 100,
    cooling_type: "sealed non-evaporative liquid cooling",
    notes: "Over 90% operates on a sealed, non-evaporative liquid cooling loop consuming almost zero water, with 172 twenty-foot fans."
  },
  {
    namePattern: "AWS Virginia",
    water_usage_gallons_per_day: 360000,
    wue: 0.15,
    water_source: "municipal_groundwater",
    water_recycling_percent: 20,
    cooling_type: "evaporative cooling with recycled water",
    notes: "2009 AWS estimate: 15MW DC = 360k gal/day. AWS uses recycled water at 20 DCs including Virginia."
  },
  {
    namePattern: "AWS Louisa County",
    water_usage_gallons_per_day: 875000,
    wue: 0.15,
    water_source: "reservoir",
    water_recycling_percent: 15,
    cooling_type: "evaporative cooling",
    notes: "Northeast Creek Reservoir safe yield 3.2M gal/day. AWS global WUE 0.15 L/kWh."
  },
  {
    namePattern: "Google Douglas County",
    water_usage_gallons_per_day: 400000,
    wue: 0.24,
    water_source: "recycled_wastewater",
    water_recycling_percent: 95,
    cooling_type: "evaporative cooling with recycled water",
    notes: "1.3M sq ft facility. Uses treated effluent from local wastewater treatment plant."
  },
  {
    namePattern: "Google Pflugerville",
    water_usage_gallons_per_day: 27,
    wue: 0.0,
    water_source: "none",
    water_recycling_percent: 0,
    cooling_type: "air-cooled",
    notes: "10,000 gallons in 2024 (lowest of all Google DCs). Air-cooled facility demonstrating zero-water approach."
  },
  {
    namePattern: "Google Hamina",
    water_usage_gallons_per_day: 300000,
    wue: 0.20,
    water_source: "seawater",
    water_recycling_percent: 100,
    cooling_type: "seawater cooling tunnel",
    notes: "Former paper mill converted to DC. Uses seawater cooling tunnel. Repurposed existing infrastructure."
  },
  {
    namePattern: "Google Pryor",
    water_usage_gallons_per_day: 450000,
    wue: 0.22,
    water_source: "municipal",
    water_recycling_percent: 10,
    cooling_type: "evaporative cooling with solar PPA",
    notes: "Google's second-largest globally. 724 MW solar from Leeward Energy, with 372 MW located within a mile."
  },
  {
    namePattern: "Google New Albany",
    water_usage_gallons_per_day: 600000,
    wue: 0.23,
    water_source: "municipal",
    water_recycling_percent: 5,
    cooling_type: "evaporative cooling",
    notes: "Major Midwest hub. 500-megawatt community-based energy portfolio with EDP Renewables."
  },
  {
    namePattern: "Meta Lulea",
    water_usage_gallons_per_day: 5000,
    wue: 0.02,
    water_source: "hydro river",
    water_recycling_percent: 100,
    cooling_type: "free air cooling with hydro backup",
    notes: "Arctic location enables 100% free cooling most of year. Almost zero water usage. 100% renewable hydropower."
  },
  {
    namePattern: "Meta Fort Worth",
    water_usage_gallons_per_day: 750000,
    wue: 0.19,
    water_source: "municipal",
    water_recycling_percent: 0,
    cooling_type: "evaporative cooling",
    notes: "Texas facility with standard evaporative cooling. Company-wide WUE 0.18 L/kWh."
  },
  {
    namePattern: "Switch TAHOE RENO",
    water_usage_gallons_per_day: 100000,
    wue: 0.10,
    water_source: "municipal",
    water_recycling_percent: 80,
    cooling_type: "advanced air cooling with minimal evaporative",
    notes: "Operates on 100% renewable energy at 4.9 cents per kWh. First to achieve perfect Greenpeace sustainability score."
  },
  {
    namePattern: "Switch Las Vegas",
    water_usage_gallons_per_day: 150000,
    wue: 0.12,
    water_source: "municipal",
    water_recycling_percent: 75,
    cooling_type: "proprietary cooling with water recycling",
    notes: "Desert location but highly efficient water use through advanced recycling."
  }
];

/**
 * Industry benchmarks for water usage
 */
export const WATER_BENCHMARKS = {
  industryAverageWUE: 1.8,  // L/kWh
  hyperscaleLeaderWUE: 0.15,  // AWS, Google, Meta
  traditionalDCWUE: 2.5,  // Older facilities

  // Gallons per day per MW
  perMW_traditional: 650,
  perMW_efficient: 300,
  perMW_airCooled: 50,
  perMW_liquidCooled: 100,

  // Company-wide averages (2024)
  aws_global_wue: 0.15,
  google_global_wue: 0.22,
  meta_global_wue: 0.18,
  microsoft_global_wue: 0.30,
  equinix_global_wue: 1.4,
};

/**
 * Match facility name to enrichment data
 */
export function findWaterEnrichment(facilityName: string): WaterEnrichment | undefined {
  const lowerName = facilityName.toLowerCase();
  return WATER_ENRICHMENT_DATA.find(e =>
    lowerName.includes(e.namePattern.toLowerCase())
  );
}

/**
 * Estimate water usage based on power and cooling type
 */
export function estimateWaterUsage(
  powerMW: number,
  coolingType?: string,
  wue: number = WATER_BENCHMARKS.industryAverageWUE
): number {
  // Convert WUE (L/kWh) to gallons/day
  const kWhPerDay = powerMW * 24 * 1000;
  const litersPerDay = kWhPerDay * wue;
  const gallonsPerDay = litersPerDay / 3.785;
  return Math.round(gallonsPerDay);
}
