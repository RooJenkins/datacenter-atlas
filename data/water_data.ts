// Water stress and availability data for data center planning
// Sources: World Resources Institute Aqueduct, EPA, USGS

export interface WaterStressData {
  name: string;
  baseline_stress: number; // 0-5 scale (0=low, 5=extremely high)
  stress_label: string;
  annual_rainfall_mm: number;
  groundwater_availability: 'abundant' | 'moderate' | 'limited' | 'scarce';
  drought_risk: 'low' | 'medium' | 'high' | 'extreme';
  water_cost_per_kgal?: number; // Industrial water cost USD per 1000 gallons
  cooling_viability: 'excellent' | 'good' | 'moderate' | 'poor';
}

// US State Water Stress Data
export const US_STATE_WATER: Record<string, WaterStressData> = {
  'Alabama': { name: 'Alabama', baseline_stress: 1.2, stress_label: 'Low', annual_rainfall_mm: 1400, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.80, cooling_viability: 'excellent' },
  'Alaska': { name: 'Alaska', baseline_stress: 0.3, stress_label: 'Low', annual_rainfall_mm: 800, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 4.20, cooling_viability: 'excellent' },
  'Arizona': { name: 'Arizona', baseline_stress: 4.8, stress_label: 'Extremely High', annual_rainfall_mm: 330, groundwater_availability: 'scarce', drought_risk: 'extreme', water_cost_per_kgal: 5.50, cooling_viability: 'poor' },
  'Arkansas': { name: 'Arkansas', baseline_stress: 1.8, stress_label: 'Low-Medium', annual_rainfall_mm: 1270, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.40, cooling_viability: 'good' },
  'California': { name: 'California', baseline_stress: 4.2, stress_label: 'Very High', annual_rainfall_mm: 570, groundwater_availability: 'limited', drought_risk: 'high', water_cost_per_kgal: 6.80, cooling_viability: 'poor' },
  'Colorado': { name: 'Colorado', baseline_stress: 3.8, stress_label: 'High', annual_rainfall_mm: 400, groundwater_availability: 'limited', drought_risk: 'high', water_cost_per_kgal: 4.90, cooling_viability: 'moderate' },
  'Connecticut': { name: 'Connecticut', baseline_stress: 1.5, stress_label: 'Low', annual_rainfall_mm: 1200, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 5.20, cooling_viability: 'excellent' },
  'Delaware': { name: 'Delaware', baseline_stress: 1.8, stress_label: 'Low-Medium', annual_rainfall_mm: 1150, groundwater_availability: 'moderate', drought_risk: 'low', water_cost_per_kgal: 4.10, cooling_viability: 'good' },
  'Florida': { name: 'Florida', baseline_stress: 2.5, stress_label: 'Medium', annual_rainfall_mm: 1400, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 3.40, cooling_viability: 'good' },
  'Georgia': { name: 'Georgia', baseline_stress: 2.2, stress_label: 'Medium', annual_rainfall_mm: 1270, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 3.10, cooling_viability: 'good' },
  'Hawaii': { name: 'Hawaii', baseline_stress: 1.2, stress_label: 'Low', annual_rainfall_mm: 1800, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 7.50, cooling_viability: 'excellent' },
  'Idaho': { name: 'Idaho', baseline_stress: 2.8, stress_label: 'Medium', annual_rainfall_mm: 460, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.90, cooling_viability: 'good' },
  'Illinois': { name: 'Illinois', baseline_stress: 1.5, stress_label: 'Low', annual_rainfall_mm: 1000, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.20, cooling_viability: 'excellent' },
  'Indiana': { name: 'Indiana', baseline_stress: 1.4, stress_label: 'Low', annual_rainfall_mm: 1050, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.80, cooling_viability: 'excellent' },
  'Iowa': { name: 'Iowa', baseline_stress: 1.6, stress_label: 'Low', annual_rainfall_mm: 860, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.50, cooling_viability: 'excellent' },
  'Kansas': { name: 'Kansas', baseline_stress: 3.2, stress_label: 'High', annual_rainfall_mm: 700, groundwater_availability: 'limited', drought_risk: 'high', water_cost_per_kgal: 3.10, cooling_viability: 'moderate' },
  'Kentucky': { name: 'Kentucky', baseline_stress: 1.3, stress_label: 'Low', annual_rainfall_mm: 1200, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.70, cooling_viability: 'excellent' },
  'Louisiana': { name: 'Louisiana', baseline_stress: 1.1, stress_label: 'Low', annual_rainfall_mm: 1550, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.30, cooling_viability: 'excellent' },
  'Maine': { name: 'Maine', baseline_stress: 0.6, stress_label: 'Low', annual_rainfall_mm: 1100, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.80, cooling_viability: 'excellent' },
  'Maryland': { name: 'Maryland', baseline_stress: 1.9, stress_label: 'Low-Medium', annual_rainfall_mm: 1100, groundwater_availability: 'moderate', drought_risk: 'low', water_cost_per_kgal: 4.50, cooling_viability: 'good' },
  'Massachusetts': { name: 'Massachusetts', baseline_stress: 1.7, stress_label: 'Low', annual_rainfall_mm: 1180, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 5.80, cooling_viability: 'excellent' },
  'Michigan': { name: 'Michigan', baseline_stress: 0.8, stress_label: 'Low', annual_rainfall_mm: 850, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.40, cooling_viability: 'excellent' },
  'Minnesota': { name: 'Minnesota', baseline_stress: 1.0, stress_label: 'Low', annual_rainfall_mm: 700, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.90, cooling_viability: 'excellent' },
  'Mississippi': { name: 'Mississippi', baseline_stress: 1.3, stress_label: 'Low', annual_rainfall_mm: 1400, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.40, cooling_viability: 'excellent' },
  'Missouri': { name: 'Missouri', baseline_stress: 1.7, stress_label: 'Low', annual_rainfall_mm: 1070, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.80, cooling_viability: 'good' },
  'Montana': { name: 'Montana', baseline_stress: 2.0, stress_label: 'Low-Medium', annual_rainfall_mm: 380, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.60, cooling_viability: 'good' },
  'Nebraska': { name: 'Nebraska', baseline_stress: 2.5, stress_label: 'Medium', annual_rainfall_mm: 600, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.40, cooling_viability: 'good' },
  'Nevada': { name: 'Nevada', baseline_stress: 4.9, stress_label: 'Extremely High', annual_rainfall_mm: 240, groundwater_availability: 'scarce', drought_risk: 'extreme', water_cost_per_kgal: 5.80, cooling_viability: 'poor' },
  'New Hampshire': { name: 'New Hampshire', baseline_stress: 0.9, stress_label: 'Low', annual_rainfall_mm: 1150, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 4.20, cooling_viability: 'excellent' },
  'New Jersey': { name: 'New Jersey', baseline_stress: 2.2, stress_label: 'Medium', annual_rainfall_mm: 1200, groundwater_availability: 'moderate', drought_risk: 'low', water_cost_per_kgal: 5.60, cooling_viability: 'good' },
  'New Mexico': { name: 'New Mexico', baseline_stress: 4.5, stress_label: 'Very High', annual_rainfall_mm: 350, groundwater_availability: 'scarce', drought_risk: 'extreme', water_cost_per_kgal: 4.80, cooling_viability: 'poor' },
  'New York': { name: 'New York', baseline_stress: 1.4, stress_label: 'Low', annual_rainfall_mm: 1100, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 5.40, cooling_viability: 'excellent' },
  'North Carolina': { name: 'North Carolina', baseline_stress: 1.8, stress_label: 'Low-Medium', annual_rainfall_mm: 1200, groundwater_availability: 'moderate', drought_risk: 'low', water_cost_per_kgal: 3.20, cooling_viability: 'good' },
  'North Dakota': { name: 'North Dakota', baseline_stress: 1.5, stress_label: 'Low', annual_rainfall_mm: 450, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.20, cooling_viability: 'good' },
  'Ohio': { name: 'Ohio', baseline_stress: 1.3, stress_label: 'Low', annual_rainfall_mm: 1000, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.50, cooling_viability: 'excellent' },
  'Oklahoma': { name: 'Oklahoma', baseline_stress: 2.8, stress_label: 'Medium', annual_rainfall_mm: 900, groundwater_availability: 'limited', drought_risk: 'high', water_cost_per_kgal: 2.90, cooling_viability: 'moderate' },
  'Oregon': { name: 'Oregon', baseline_stress: 1.6, stress_label: 'Low', annual_rainfall_mm: 700, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.10, cooling_viability: 'excellent' },
  'Pennsylvania': { name: 'Pennsylvania', baseline_stress: 1.2, stress_label: 'Low', annual_rainfall_mm: 1100, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 4.10, cooling_viability: 'excellent' },
  'Rhode Island': { name: 'Rhode Island', baseline_stress: 1.4, stress_label: 'Low', annual_rainfall_mm: 1250, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 5.30, cooling_viability: 'excellent' },
  'South Carolina': { name: 'South Carolina', baseline_stress: 1.9, stress_label: 'Low-Medium', annual_rainfall_mm: 1200, groundwater_availability: 'moderate', drought_risk: 'low', water_cost_per_kgal: 2.90, cooling_viability: 'good' },
  'South Dakota': { name: 'South Dakota', baseline_stress: 1.8, stress_label: 'Low-Medium', annual_rainfall_mm: 500, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.40, cooling_viability: 'good' },
  'Tennessee': { name: 'Tennessee', baseline_stress: 1.4, stress_label: 'Low', annual_rainfall_mm: 1350, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.60, cooling_viability: 'excellent' },
  'Texas': { name: 'Texas', baseline_stress: 3.5, stress_label: 'High', annual_rainfall_mm: 750, groundwater_availability: 'limited', drought_risk: 'high', water_cost_per_kgal: 3.40, cooling_viability: 'moderate' },
  'Utah': { name: 'Utah', baseline_stress: 4.3, stress_label: 'Very High', annual_rainfall_mm: 330, groundwater_availability: 'scarce', drought_risk: 'extreme', water_cost_per_kgal: 4.20, cooling_viability: 'poor' },
  'Vermont': { name: 'Vermont', baseline_stress: 0.7, stress_label: 'Low', annual_rainfall_mm: 1050, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.90, cooling_viability: 'excellent' },
  'Virginia': { name: 'Virginia', baseline_stress: 1.6, stress_label: 'Low', annual_rainfall_mm: 1120, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.40, cooling_viability: 'excellent' },
  'Washington': { name: 'Washington', baseline_stress: 1.4, stress_label: 'Low', annual_rainfall_mm: 950, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.00, cooling_viability: 'excellent' },
  'West Virginia': { name: 'West Virginia', baseline_stress: 1.0, stress_label: 'Low', annual_rainfall_mm: 1150, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 3.20, cooling_viability: 'excellent' },
  'Wisconsin': { name: 'Wisconsin', baseline_stress: 0.9, stress_label: 'Low', annual_rainfall_mm: 850, groundwater_availability: 'abundant', drought_risk: 'low', water_cost_per_kgal: 2.70, cooling_viability: 'excellent' },
  'Wyoming': { name: 'Wyoming', baseline_stress: 2.4, stress_label: 'Medium', annual_rainfall_mm: 350, groundwater_availability: 'moderate', drought_risk: 'medium', water_cost_per_kgal: 2.80, cooling_viability: 'good' },
};

// Global Country Water Stress Data
export const GLOBAL_WATER: Record<string, WaterStressData> = {
  'Canada': { name: 'Canada', baseline_stress: 0.8, stress_label: 'Low', annual_rainfall_mm: 600, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Mexico': { name: 'Mexico', baseline_stress: 3.2, stress_label: 'High', annual_rainfall_mm: 750, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'moderate' },
  'Brazil': { name: 'Brazil', baseline_stress: 1.5, stress_label: 'Low', annual_rainfall_mm: 1750, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Chile': { name: 'Chile', baseline_stress: 3.8, stress_label: 'High', annual_rainfall_mm: 700, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'moderate' },
  'Argentina': { name: 'Argentina', baseline_stress: 2.2, stress_label: 'Medium', annual_rainfall_mm: 590, groundwater_availability: 'moderate', drought_risk: 'medium', cooling_viability: 'good' },
  'Colombia': { name: 'Colombia', baseline_stress: 1.2, stress_label: 'Low', annual_rainfall_mm: 3000, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'United Kingdom': { name: 'United Kingdom', baseline_stress: 1.8, stress_label: 'Low-Medium', annual_rainfall_mm: 1220, groundwater_availability: 'moderate', drought_risk: 'low', cooling_viability: 'excellent' },
  'Germany': { name: 'Germany', baseline_stress: 1.6, stress_label: 'Low', annual_rainfall_mm: 800, groundwater_availability: 'moderate', drought_risk: 'low', cooling_viability: 'excellent' },
  'France': { name: 'France', baseline_stress: 2.0, stress_label: 'Low-Medium', annual_rainfall_mm: 900, groundwater_availability: 'moderate', drought_risk: 'medium', cooling_viability: 'good' },
  'Netherlands': { name: 'Netherlands', baseline_stress: 1.4, stress_label: 'Low', annual_rainfall_mm: 850, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Ireland': { name: 'Ireland', baseline_stress: 0.6, stress_label: 'Low', annual_rainfall_mm: 1200, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Spain': { name: 'Spain', baseline_stress: 3.5, stress_label: 'High', annual_rainfall_mm: 650, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'moderate' },
  'Italy': { name: 'Italy', baseline_stress: 2.8, stress_label: 'Medium', annual_rainfall_mm: 830, groundwater_availability: 'moderate', drought_risk: 'medium', cooling_viability: 'good' },
  'Sweden': { name: 'Sweden', baseline_stress: 0.5, stress_label: 'Low', annual_rainfall_mm: 600, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Norway': { name: 'Norway', baseline_stress: 0.3, stress_label: 'Low', annual_rainfall_mm: 1400, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Finland': { name: 'Finland', baseline_stress: 0.4, stress_label: 'Low', annual_rainfall_mm: 600, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Denmark': { name: 'Denmark', baseline_stress: 1.2, stress_label: 'Low', annual_rainfall_mm: 700, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Poland': { name: 'Poland', baseline_stress: 1.9, stress_label: 'Low-Medium', annual_rainfall_mm: 600, groundwater_availability: 'moderate', drought_risk: 'low', cooling_viability: 'good' },
  'Switzerland': { name: 'Switzerland', baseline_stress: 0.7, stress_label: 'Low', annual_rainfall_mm: 1500, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Austria': { name: 'Austria', baseline_stress: 0.9, stress_label: 'Low', annual_rainfall_mm: 1100, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Belgium': { name: 'Belgium', baseline_stress: 2.1, stress_label: 'Medium', annual_rainfall_mm: 850, groundwater_availability: 'moderate', drought_risk: 'low', cooling_viability: 'good' },
  'China': { name: 'China', baseline_stress: 3.0, stress_label: 'High', annual_rainfall_mm: 650, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'moderate' },
  'Japan': { name: 'Japan', baseline_stress: 1.8, stress_label: 'Low-Medium', annual_rainfall_mm: 1700, groundwater_availability: 'moderate', drought_risk: 'medium', cooling_viability: 'good' },
  'South Korea': { name: 'South Korea', baseline_stress: 2.4, stress_label: 'Medium', annual_rainfall_mm: 1300, groundwater_availability: 'moderate', drought_risk: 'medium', cooling_viability: 'good' },
  'India': { name: 'India', baseline_stress: 4.2, stress_label: 'Very High', annual_rainfall_mm: 1180, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'poor' },
  'Singapore': { name: 'Singapore', baseline_stress: 3.8, stress_label: 'High', annual_rainfall_mm: 2400, groundwater_availability: 'scarce', drought_risk: 'low', cooling_viability: 'moderate' },
  'Malaysia': { name: 'Malaysia', baseline_stress: 1.0, stress_label: 'Low', annual_rainfall_mm: 2900, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Indonesia': { name: 'Indonesia', baseline_stress: 1.2, stress_label: 'Low', annual_rainfall_mm: 2700, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Thailand': { name: 'Thailand', baseline_stress: 2.0, stress_label: 'Low-Medium', annual_rainfall_mm: 1600, groundwater_availability: 'moderate', drought_risk: 'medium', cooling_viability: 'good' },
  'Vietnam': { name: 'Vietnam', baseline_stress: 1.6, stress_label: 'Low', annual_rainfall_mm: 1800, groundwater_availability: 'moderate', drought_risk: 'low', cooling_viability: 'good' },
  'Australia': { name: 'Australia', baseline_stress: 3.5, stress_label: 'High', annual_rainfall_mm: 470, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'moderate' },
  'New Zealand': { name: 'New Zealand', baseline_stress: 0.8, stress_label: 'Low', annual_rainfall_mm: 1400, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
  'Saudi Arabia': { name: 'Saudi Arabia', baseline_stress: 5.0, stress_label: 'Extremely High', annual_rainfall_mm: 100, groundwater_availability: 'scarce', drought_risk: 'extreme', cooling_viability: 'poor' },
  'UAE': { name: 'UAE', baseline_stress: 5.0, stress_label: 'Extremely High', annual_rainfall_mm: 80, groundwater_availability: 'scarce', drought_risk: 'extreme', cooling_viability: 'poor' },
  'Israel': { name: 'Israel', baseline_stress: 4.5, stress_label: 'Very High', annual_rainfall_mm: 450, groundwater_availability: 'scarce', drought_risk: 'high', cooling_viability: 'poor' },
  'South Africa': { name: 'South Africa', baseline_stress: 3.8, stress_label: 'High', annual_rainfall_mm: 500, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'moderate' },
  'Egypt': { name: 'Egypt', baseline_stress: 4.8, stress_label: 'Extremely High', annual_rainfall_mm: 50, groundwater_availability: 'scarce', drought_risk: 'extreme', cooling_viability: 'poor' },
  'Morocco': { name: 'Morocco', baseline_stress: 4.0, stress_label: 'Very High', annual_rainfall_mm: 350, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'poor' },
  'Kenya': { name: 'Kenya', baseline_stress: 3.2, stress_label: 'High', annual_rainfall_mm: 630, groundwater_availability: 'limited', drought_risk: 'high', cooling_viability: 'moderate' },
  'Nigeria': { name: 'Nigeria', baseline_stress: 2.2, stress_label: 'Medium', annual_rainfall_mm: 1150, groundwater_availability: 'moderate', drought_risk: 'medium', cooling_viability: 'good' },
  'Iceland': { name: 'Iceland', baseline_stress: 0.2, stress_label: 'Low', annual_rainfall_mm: 1200, groundwater_availability: 'abundant', drought_risk: 'low', cooling_viability: 'excellent' },
};

// Get water stress color (green = low stress, red = high stress)
export function getWaterStressColor(stress: number): string {
  if (stress < 1.0) return '#22c55e'; // Green - low
  if (stress < 2.0) return '#84cc16'; // Lime - low-medium
  if (stress < 3.0) return '#eab308'; // Yellow - medium
  if (stress < 4.0) return '#f97316'; // Orange - high
  return '#ef4444'; // Red - very high/extreme
}

// Get water stress tier label
export function getWaterStressTier(stress: number): string {
  if (stress < 1.0) return 'Low';
  if (stress < 2.0) return 'Low-Medium';
  if (stress < 3.0) return 'Medium';
  if (stress < 4.0) return 'High';
  if (stress < 4.5) return 'Very High';
  return 'Extremely High';
}

// Get cooling viability color
export function getCoolingViabilityColor(viability: string): string {
  switch (viability) {
    case 'excellent': return '#22c55e';
    case 'good': return '#84cc16';
    case 'moderate': return '#eab308';
    case 'poor': return '#ef4444';
    default: return '#6b7280';
  }
}

// Average water usage per MW for data centers (gallons/day)
// Modern efficient: 200-400 gal/day/MW
// Traditional: 500-800 gal/day/MW
// Air-cooled: minimal
export const DC_WATER_USAGE = {
  traditional: 650, // gallons per day per MW
  efficient: 300,
  air_cooled: 50,
  liquid_cooled: 100, // recirculating
};
