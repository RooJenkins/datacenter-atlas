/**
 * Sustainability Enrichment Data
 * Source: Corporate sustainability reports, industry research (2024-2025)
 */

export interface SustainabilityEnrichment {
  namePattern: string;
  owner?: string;
  pue?: number;
  wue?: number;
  renewable_percentage?: number;
  cooling_type?: string;
  water_usage_gallons_per_day?: number;
  tier_level?: string;
}

// Hyperscaler sustainability data from research
export const HYPERSCALER_SUSTAINABILITY: SustainabilityEnrichment[] = [
  // AWS Facilities
  {
    namePattern: "AWS",
    owner: "Amazon",
    pue: 1.15,
    wue: 0.15,
    renewable_percentage: 100,
    cooling_type: "evaporative cooling with recycled water"
  },
  {
    namePattern: "AWS US-West-2 Oregon",
    pue: 1.05,
    wue: 0.12,
    renewable_percentage: 100,
    cooling_type: "evaporative with 96% water reuse for irrigation"
  },
  {
    namePattern: "AWS Virginia",
    pue: 1.10,
    wue: 0.15,
    renewable_percentage: 100,
    water_usage_gallons_per_day: 360000,
    cooling_type: "evaporative cooling with recycled water"
  },
  {
    namePattern: "AWS Ireland",
    pue: 1.04,
    wue: 0.10,
    renewable_percentage: 100,
    cooling_type: "free air cooling"
  },
  {
    namePattern: "Anthropic-Amazon New Carlisle",
    pue: 1.08,
    wue: 0.12,
    renewable_percentage: 100,
    cooling_type: "advanced liquid cooling for Trainium2 chips"
  },

  // Google Facilities
  {
    namePattern: "Google",
    owner: "Google",
    pue: 1.09,
    wue: 0.22,
    renewable_percentage: 100,
    cooling_type: "AI-optimized cooling"
  },
  {
    namePattern: "Google Council Bluffs",
    pue: 1.08,
    wue: 0.22,
    water_usage_gallons_per_day: 2700000,
    renewable_percentage: 100,
    cooling_type: "evaporative cooling"
  },
  {
    namePattern: "Google The Dalles",
    pue: 1.08,
    wue: 0.25,
    water_usage_gallons_per_day: 828000,
    renewable_percentage: 100,
    cooling_type: "evaporative cooling from Columbia River"
  },
  {
    namePattern: "Google Pryor",
    pue: 1.09,
    wue: 0.22,
    water_usage_gallons_per_day: 450000,
    renewable_percentage: 100,
    cooling_type: "evaporative with 724MW solar PPA"
  },
  {
    namePattern: "Google New Albany",
    pue: 1.10,
    wue: 0.23,
    water_usage_gallons_per_day: 600000,
    renewable_percentage: 100,
    cooling_type: "evaporative cooling"
  },
  {
    namePattern: "Google Hamina",
    pue: 1.08,
    wue: 0.20,
    water_usage_gallons_per_day: 300000,
    renewable_percentage: 98,
    cooling_type: "seawater cooling tunnel"
  },

  // Microsoft Facilities
  {
    namePattern: "Microsoft",
    owner: "Microsoft",
    pue: 1.12,
    wue: 0.30,
    renewable_percentage: 100,
    cooling_type: "hybrid cooling"
  },
  {
    namePattern: "Microsoft Quincy",
    pue: 1.10,
    wue: 0.30,
    water_usage_gallons_per_day: 50000,
    renewable_percentage: 66,
    cooling_type: "97% recycled water system"
  },
  {
    namePattern: "Microsoft Fairwater Atlanta",
    pue: 1.05,
    wue: 0.05,
    water_usage_gallons_per_day: 10000,
    renewable_percentage: 100,
    cooling_type: "sealed non-evaporative liquid cooling with 172 twenty-foot fans"
  },
  {
    namePattern: "Microsoft Goodyear",
    pue: 1.15,
    wue: 0.30,
    water_usage_gallons_per_day: 1200000,
    renewable_percentage: 100,
    cooling_type: "hybrid air/evaporative, newer buildings air-cooled only"
  },
  {
    namePattern: "Microsoft Dublin",
    pue: 1.08,
    wue: 0.20,
    renewable_percentage: 100,
    cooling_type: "free air cooling"
  },

  // Meta Facilities
  {
    namePattern: "Meta",
    owner: "Meta",
    pue: 1.08,
    wue: 0.18,
    renewable_percentage: 100,
    cooling_type: "outside air economization"
  },
  {
    namePattern: "Meta Prineville",
    pue: 1.08,
    wue: 0.22,
    water_usage_gallons_per_day: 500000,
    renewable_percentage: 100,
    cooling_type: "outside air economization with evaporative cooling"
  },
  {
    namePattern: "Meta Lulea",
    pue: 1.07,
    wue: 0.02,
    water_usage_gallons_per_day: 5000,
    renewable_percentage: 100,
    cooling_type: "free air cooling - Arctic location"
  },
  {
    namePattern: "Meta Fort Worth",
    pue: 1.09,
    wue: 0.19,
    water_usage_gallons_per_day: 750000,
    renewable_percentage: 100,
    cooling_type: "75% water reduction vs standard designs"
  },
  {
    namePattern: "Meta Altoona",
    pue: 1.08,
    wue: 0.20,
    water_usage_gallons_per_day: 1000000,
    renewable_percentage: 100,
    cooling_type: "evaporative cooling"
  },
  {
    namePattern: "Meta Hyperion",
    pue: 1.06,
    wue: 0.15,
    renewable_percentage: 100,
    cooling_type: "dry-cooling technology for AI workloads"
  },

  // Oracle Facilities
  {
    namePattern: "Oracle",
    owner: "Oracle",
    pue: 1.25,
    wue: 0.40,
    renewable_percentage: 100,
    cooling_type: "partner with Aligned for waterless cooling"
  },

  // xAI Facilities
  {
    namePattern: "xAI Colossus",
    owner: "xAI",
    pue: 1.30,
    wue: 1.80,
    water_usage_gallons_per_day: 381000,
    renewable_percentage: 0,
    cooling_type: "evaporative cooling with 35 on-site gas turbines"
  },

  // Alibaba
  {
    namePattern: "Alibaba Zhangbei",
    owner: "Alibaba",
    pue: 1.20,
    wue: 0.30,
    renewable_percentage: 80,
    cooling_type: "natural cooling with wind and solar power"
  }
];

// Colocation provider sustainability data
export const COLOCATION_SUSTAINABILITY: SustainabilityEnrichment[] = [
  // Equinix
  {
    namePattern: "Equinix",
    owner: "Equinix",
    pue: 1.39,
    renewable_percentage: 96,
    cooling_type: "chilled water systems",
    tier_level: "Tier III"
  },
  {
    namePattern: "Equinix SV",
    pue: 1.17,
    renewable_percentage: 100,
    cooling_type: "Bloom fuel cells with ultra-low design"
  },

  // Digital Realty
  {
    namePattern: "Digital Realty",
    owner: "Digital Realty",
    pue: 1.35,
    renewable_percentage: 75,
    cooling_type: "chilled water",
    tier_level: "Tier III"
  },

  // CyrusOne
  {
    namePattern: "CyrusOne",
    owner: "CyrusOne",
    pue: 1.48,
    wue: 1.89,
    renewable_percentage: 100,
    cooling_type: "water-free air-cooled chillers"
  },

  // QTS
  {
    namePattern: "QTS",
    owner: "QTS",
    pue: 1.40,
    renewable_percentage: 50,
    cooling_type: "chilled water with solar panels",
    tier_level: "Tier III"
  },

  // CoreSite
  {
    namePattern: "CoreSite",
    owner: "CoreSite",
    pue: 1.39,
    renewable_percentage: 60,
    cooling_type: "chilled water with liquid cooling options",
    tier_level: "Tier III"
  },

  // Switch
  {
    namePattern: "Switch",
    owner: "Switch",
    pue: 1.20,
    wue: 0.10,
    renewable_percentage: 100,
    cooling_type: "advanced air cooling with minimal evaporative",
    tier_level: "Tier IV"
  },
  {
    namePattern: "Switch TAHOE RENO",
    pue: 1.20,
    wue: 0.10,
    water_usage_gallons_per_day: 100000,
    renewable_percentage: 100,
    cooling_type: "world's largest behind-the-meter solar+storage",
    tier_level: "Tier IV"
  },
  {
    namePattern: "Switch Las Vegas",
    pue: 1.18,
    wue: 0.12,
    water_usage_gallons_per_day: 150000,
    renewable_percentage: 100,
    cooling_type: "proprietary cooling with water recycling",
    tier_level: "Tier IV Gold"
  },

  // Vantage
  {
    namePattern: "Vantage",
    owner: "Vantage",
    pue: 1.20,
    renewable_percentage: 100,
    cooling_type: "gray water cooling system",
    tier_level: "Tier III"
  }
];

/**
 * Find sustainability data for a facility
 */
export function findSustainabilityData(
  facilityName: string,
  owner?: string
): SustainabilityEnrichment | undefined {
  const lowerName = facilityName.toLowerCase();
  const lowerOwner = owner?.toLowerCase();

  // First try exact match
  let match = [...HYPERSCALER_SUSTAINABILITY, ...COLOCATION_SUSTAINABILITY].find(e => {
    const patternLower = e.namePattern.toLowerCase();
    return lowerName.includes(patternLower) || patternLower.includes(lowerName);
  });

  // If no match, try by owner
  if (!match && lowerOwner) {
    match = [...HYPERSCALER_SUSTAINABILITY, ...COLOCATION_SUSTAINABILITY].find(e => {
      return e.owner?.toLowerCase() === lowerOwner;
    });
  }

  return match;
}
