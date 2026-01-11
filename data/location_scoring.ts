// Ideal Data Center Location Scoring System
// Combines energy costs, water availability, climate, and infrastructure factors

import { US_STATE_ENERGY, GLOBAL_ENERGY, StateEnergyData, CountryEnergyData } from './energy_data';
import { US_STATE_WATER, GLOBAL_WATER, WaterStressData } from './water_data';

export interface LocationScore {
  name: string;
  overall_score: number; // 0-100, higher is better
  energy_score: number;
  water_score: number;
  climate_score: number;
  infrastructure_score: number;
  grid_score: number; // Grid capacity/availability score (0-100)
  grid_stress: 'low' | 'moderate' | 'high' | 'critical';
  latitude: number;
  longitude: number;
  tier: 'excellent' | 'good' | 'moderate' | 'challenging' | 'difficult';
  key_advantages: string[];
  key_challenges: string[];
}

// State/Region centroid coordinates for mapping
export const REGION_COORDINATES: Record<string, { lat: number; lng: number }> = {
  // US States
  'Alabama': { lat: 32.806671, lng: -86.791130 },
  'Alaska': { lat: 61.370716, lng: -152.404419 },
  'Arizona': { lat: 33.729759, lng: -111.431221 },
  'Arkansas': { lat: 34.969704, lng: -92.373123 },
  'California': { lat: 36.116203, lng: -119.681564 },
  'Colorado': { lat: 39.059811, lng: -105.311104 },
  'Connecticut': { lat: 41.597782, lng: -72.755371 },
  'Delaware': { lat: 39.318523, lng: -75.507141 },
  'Florida': { lat: 27.766279, lng: -81.686783 },
  'Georgia': { lat: 33.040619, lng: -83.643074 },
  'Hawaii': { lat: 21.094318, lng: -157.498337 },
  'Idaho': { lat: 44.240459, lng: -114.478828 },
  'Illinois': { lat: 40.349457, lng: -88.986137 },
  'Indiana': { lat: 39.849426, lng: -86.258278 },
  'Iowa': { lat: 42.011539, lng: -93.210526 },
  'Kansas': { lat: 38.526600, lng: -96.726486 },
  'Kentucky': { lat: 37.668140, lng: -84.670067 },
  'Louisiana': { lat: 31.169546, lng: -91.867805 },
  'Maine': { lat: 44.693947, lng: -69.381927 },
  'Maryland': { lat: 39.063946, lng: -76.802101 },
  'Massachusetts': { lat: 42.230171, lng: -71.530106 },
  'Michigan': { lat: 43.326618, lng: -84.536095 },
  'Minnesota': { lat: 45.694454, lng: -93.900192 },
  'Mississippi': { lat: 32.741646, lng: -89.678696 },
  'Missouri': { lat: 38.456085, lng: -92.288368 },
  'Montana': { lat: 46.921925, lng: -110.454353 },
  'Nebraska': { lat: 41.125370, lng: -98.268082 },
  'Nevada': { lat: 38.313515, lng: -117.055374 },
  'New Hampshire': { lat: 43.452492, lng: -71.563896 },
  'New Jersey': { lat: 40.298904, lng: -74.521011 },
  'New Mexico': { lat: 34.840515, lng: -106.248482 },
  'New York': { lat: 42.165726, lng: -74.948051 },
  'North Carolina': { lat: 35.630066, lng: -79.806419 },
  'North Dakota': { lat: 47.528912, lng: -99.784012 },
  'Ohio': { lat: 40.388783, lng: -82.764915 },
  'Oklahoma': { lat: 35.565342, lng: -96.928917 },
  'Oregon': { lat: 44.572021, lng: -122.070938 },
  'Pennsylvania': { lat: 40.590752, lng: -77.209755 },
  'Rhode Island': { lat: 41.680893, lng: -71.511780 },
  'South Carolina': { lat: 33.856892, lng: -80.945007 },
  'South Dakota': { lat: 44.299782, lng: -99.438828 },
  'Tennessee': { lat: 35.747845, lng: -86.692345 },
  'Texas': { lat: 31.054487, lng: -97.563461 },
  'Utah': { lat: 40.150032, lng: -111.862434 },
  'Vermont': { lat: 44.045876, lng: -72.710686 },
  'Virginia': { lat: 37.769337, lng: -78.169968 },
  'Washington': { lat: 47.400902, lng: -121.490494 },
  'West Virginia': { lat: 38.491226, lng: -80.954453 },
  'Wisconsin': { lat: 44.268543, lng: -89.616508 },
  'Wyoming': { lat: 42.755966, lng: -107.302490 },
  // Countries
  'Canada': { lat: 56.130366, lng: -106.346771 },
  'Mexico': { lat: 23.634501, lng: -102.552784 },
  'Brazil': { lat: -14.235004, lng: -51.925280 },
  'Chile': { lat: -35.675147, lng: -71.542969 },
  'Argentina': { lat: -38.416097, lng: -63.616672 },
  'Colombia': { lat: 4.570868, lng: -74.297333 },
  'United Kingdom': { lat: 55.378051, lng: -3.435973 },
  'Germany': { lat: 51.165691, lng: 10.451526 },
  'France': { lat: 46.227638, lng: 2.213749 },
  'Netherlands': { lat: 52.132633, lng: 5.291266 },
  'Ireland': { lat: 53.142367, lng: -7.692054 },
  'Spain': { lat: 40.463667, lng: -3.749220 },
  'Italy': { lat: 41.871940, lng: 12.567380 },
  'Sweden': { lat: 60.128161, lng: 18.643501 },
  'Norway': { lat: 60.472024, lng: 8.468946 },
  'Finland': { lat: 61.924110, lng: 25.748151 },
  'Denmark': { lat: 56.263920, lng: 9.501785 },
  'Poland': { lat: 51.919438, lng: 19.145136 },
  'Switzerland': { lat: 46.818188, lng: 8.227512 },
  'Austria': { lat: 47.516231, lng: 14.550072 },
  'Belgium': { lat: 50.503887, lng: 4.469936 },
  'China': { lat: 35.861660, lng: 104.195397 },
  'Japan': { lat: 36.204824, lng: 138.252924 },
  'South Korea': { lat: 35.907757, lng: 127.766922 },
  'India': { lat: 20.593684, lng: 78.962880 },
  'Singapore': { lat: 1.352083, lng: 103.819836 },
  'Malaysia': { lat: 4.210484, lng: 101.975766 },
  'Indonesia': { lat: -0.789275, lng: 113.921327 },
  'Thailand': { lat: 15.870032, lng: 100.992541 },
  'Vietnam': { lat: 14.058324, lng: 108.277199 },
  'Australia': { lat: -25.274398, lng: 133.775136 },
  'New Zealand': { lat: -40.900557, lng: 174.885971 },
  'Saudi Arabia': { lat: 23.885942, lng: 45.079162 },
  'UAE': { lat: 23.424076, lng: 53.847818 },
  'Israel': { lat: 31.046051, lng: 34.851612 },
  'South Africa': { lat: -30.559482, lng: 22.937506 },
  'Egypt': { lat: 26.820553, lng: 30.802498 },
  'Morocco': { lat: 31.791702, lng: -7.092620 },
  'Kenya': { lat: -0.023559, lng: 37.906193 },
  'Nigeria': { lat: 9.081999, lng: 8.675277 },
  'Iceland': { lat: 64.963051, lng: -19.020835 },
};

// Climate favorability based on latitude (for cooling efficiency)
function getClimateScore(lat: number): number {
  const absLat = Math.abs(lat);
  // Best: 45-65° latitude (cool climates, low cooling costs)
  if (absLat >= 45 && absLat <= 65) return 95;
  if (absLat >= 40 && absLat < 45) return 85;
  if (absLat >= 35 && absLat < 40) return 70;
  if (absLat >= 30 && absLat < 35) return 55;
  if (absLat >= 25 && absLat < 30) return 40;
  if (absLat < 25) return 25; // Tropical - high cooling costs
  if (absLat > 65) return 75; // Arctic - infrastructure challenges
  return 50;
}

// Infrastructure score (approximation based on region development)
function getInfrastructureScore(region: string): number {
  // High infrastructure regions
  const tier1 = ['Virginia', 'Texas', 'California', 'Oregon', 'Washington', 'Ohio', 'Illinois',
                 'New Jersey', 'Georgia', 'North Carolina', 'United Kingdom', 'Germany',
                 'Netherlands', 'France', 'Ireland', 'Japan', 'Singapore', 'South Korea',
                 'Sweden', 'Finland', 'Norway', 'Denmark', 'Switzerland', 'Australia'];

  const tier2 = ['Arizona', 'Colorado', 'Nevada', 'Utah', 'Pennsylvania', 'New York',
                 'Massachusetts', 'Florida', 'Tennessee', 'Iowa', 'Nebraska', 'Indiana',
                 'Spain', 'Italy', 'Belgium', 'Austria', 'Poland', 'Canada', 'China',
                 'Malaysia', 'Thailand', 'New Zealand', 'UAE', 'Israel', 'Brazil'];

  const tier3 = ['Alabama', 'Arkansas', 'Kansas', 'Kentucky', 'Louisiana', 'Mississippi',
                 'Missouri', 'Montana', 'New Mexico', 'Oklahoma', 'South Carolina',
                 'South Dakota', 'West Virginia', 'Wyoming', 'Mexico', 'Chile',
                 'Argentina', 'Colombia', 'Vietnam', 'Indonesia', 'India', 'South Africa'];

  if (tier1.includes(region)) return 90;
  if (tier2.includes(region)) return 70;
  if (tier3.includes(region)) return 50;
  return 35; // Other regions
}

// Find energy data for a region
function findEnergyData(region: string): { rate: number; renewablePercent: number; gridStress: 'low' | 'moderate' | 'high' | 'critical' } | null {
  // Check US states
  const stateData = US_STATE_ENERGY.find(s => s.state === region);
  if (stateData) {
    return {
      rate: stateData.industrialRate / 100, // Convert cents to dollars
      renewablePercent: stateData.renewablePercent,
      gridStress: stateData.gridStress,
    };
  }

  // Check global
  const countryData = GLOBAL_ENERGY.find(c => c.country === region);
  if (countryData) {
    return {
      rate: countryData.industrialRate / 100, // Convert cents to dollars
      renewablePercent: countryData.renewablePercent,
      gridStress: countryData.gridStress,
    };
  }

  return null;
}

// Find water data for a region
function findWaterData(region: string): WaterStressData | null {
  return US_STATE_WATER[region] || GLOBAL_WATER[region] || null;
}

// Convert grid stress to numeric score
function getGridScore(gridStress: 'low' | 'moderate' | 'high' | 'critical'): number {
  switch (gridStress) {
    case 'low': return 95;      // Plenty of excess capacity
    case 'moderate': return 70; // Some available capacity
    case 'high': return 40;     // Limited capacity, queues likely
    case 'critical': return 15; // Near capacity, moratoriums possible
  }
}

// Calculate location score
function calculateLocationScore(
  region: string,
  coords: { lat: number; lng: number }
): LocationScore {
  const energyData = findEnergyData(region);
  const waterData = findWaterData(region);

  // Energy score: Based on industrial electricity price
  // Lower price = higher score
  let energyScore = 50;
  let gridStress: 'low' | 'moderate' | 'high' | 'critical' = 'moderate';
  let gridScore = 50;
  const advantages: string[] = [];
  const challenges: string[] = [];

  if (energyData) {
    const price = energyData.rate;
    if (price < 0.08) {
      energyScore = 95;
      advantages.push(`Very low electricity: ${(price * 100).toFixed(1)}¢/kWh`);
    } else if (price < 0.10) {
      energyScore = 85;
      advantages.push(`Low electricity: ${(price * 100).toFixed(1)}¢/kWh`);
    } else if (price < 0.13) {
      energyScore = 70;
    } else if (price < 0.18) {
      energyScore = 55;
      challenges.push(`Higher electricity: ${(price * 100).toFixed(1)}¢/kWh`);
    } else {
      energyScore = 40;
      challenges.push(`Expensive electricity: ${(price * 100).toFixed(1)}¢/kWh`);
    }

    // Bonus for high renewable percentage
    if (energyData.renewablePercent > 50) {
      energyScore = Math.min(100, energyScore + 10);
      advantages.push(`${energyData.renewablePercent}% renewable energy`);
    }

    // Capture grid stress
    gridStress = energyData.gridStress;
    gridScore = getGridScore(gridStress);

    // Add grid-related advantages/challenges
    if (gridStress === 'low') {
      advantages.push('Abundant grid capacity available');
    } else if (gridStress === 'critical') {
      energyScore = Math.max(0, energyScore - 20);
      challenges.push('Critical grid stress - moratoriums possible');
    } else if (gridStress === 'high') {
      energyScore = Math.max(0, energyScore - 10);
      challenges.push('High grid stress - interconnection queues');
    }
  }

  // Water score: Based on water stress level
  // Lower stress = higher score
  let waterScore = 50;
  if (waterData) {
    const stress = waterData.baseline_stress;
    if (stress < 1.0) {
      waterScore = 95;
      advantages.push('Abundant water resources');
    } else if (stress < 2.0) {
      waterScore = 80;
      advantages.push('Good water availability');
    } else if (stress < 3.0) {
      waterScore = 60;
    } else if (stress < 4.0) {
      waterScore = 40;
      challenges.push(`Water stress: ${waterData.stress_label}`);
    } else {
      waterScore = 20;
      challenges.push(`Severe water stress: ${waterData.stress_label}`);
    }

    // Adjust for cooling viability
    if (waterData.cooling_viability === 'excellent') {
      waterScore = Math.min(100, waterScore + 5);
    } else if (waterData.cooling_viability === 'poor') {
      waterScore = Math.max(0, waterScore - 10);
      challenges.push('Poor cooling conditions');
    }
  }

  // Climate score
  const climateScore = getClimateScore(coords.lat);
  if (climateScore >= 85) {
    advantages.push('Excellent natural cooling climate');
  } else if (climateScore <= 40) {
    challenges.push('High cooling costs due to climate');
  }

  // Infrastructure score
  const infrastructureScore = getInfrastructureScore(region);
  if (infrastructureScore >= 85) {
    advantages.push('Excellent data center infrastructure');
  } else if (infrastructureScore <= 40) {
    challenges.push('Limited existing infrastructure');
  }

  // Overall score (weighted average)
  const overall = (
    energyScore * 0.35 +      // Energy costs are critical
    waterScore * 0.25 +       // Water is essential for cooling
    climateScore * 0.20 +     // Climate affects cooling efficiency
    infrastructureScore * 0.20 // Infrastructure enables operations
  );

  // Determine tier
  let tier: LocationScore['tier'];
  if (overall >= 80) tier = 'excellent';
  else if (overall >= 65) tier = 'good';
  else if (overall >= 50) tier = 'moderate';
  else if (overall >= 35) tier = 'challenging';
  else tier = 'difficult';

  return {
    name: region,
    overall_score: Math.round(overall),
    energy_score: Math.round(energyScore),
    water_score: Math.round(waterScore),
    climate_score: Math.round(climateScore),
    infrastructure_score: Math.round(infrastructureScore),
    grid_score: Math.round(gridScore),
    grid_stress: gridStress,
    latitude: coords.lat,
    longitude: coords.lng,
    tier,
    key_advantages: advantages.slice(0, 3),
    key_challenges: challenges.slice(0, 3),
  };
}

// Generate all location scores
export function generateLocationScores(): LocationScore[] {
  const scores: LocationScore[] = [];

  // Generate scores for all regions with coordinates
  for (const [region, coords] of Object.entries(REGION_COORDINATES)) {
    scores.push(calculateLocationScore(region, coords));
  }

  return scores;
}

// Get score color for visualization
export function getScoreColor(score: number): string {
  if (score >= 80) return '#22c55e'; // Green - excellent
  if (score >= 65) return '#84cc16'; // Lime - good
  if (score >= 50) return '#eab308'; // Yellow - moderate
  if (score >= 35) return '#f97316'; // Orange - challenging
  return '#ef4444'; // Red - difficult
}

// Get tier label
export function getTierLabel(tier: LocationScore['tier']): string {
  switch (tier) {
    case 'excellent': return 'Excellent';
    case 'good': return 'Good';
    case 'moderate': return 'Moderate';
    case 'challenging': return 'Challenging';
    case 'difficult': return 'Difficult';
  }
}

// Pre-computed scores for quick access
export const LOCATION_SCORES = generateLocationScores();

// Get top locations by score
export function getTopLocations(limit: number = 10): LocationScore[] {
  return [...LOCATION_SCORES].sort((a, b) => b.overall_score - a.overall_score).slice(0, limit);
}

// Get locations by tier
export function getLocationsByTier(tier: LocationScore['tier']): LocationScore[] {
  return LOCATION_SCORES.filter(loc => loc.tier === tier);
}
