export interface DataCenter {
  id: string;
  name: string;

  // Location
  latitude: number;
  longitude: number;
  address?: string;
  city?: string;
  state_province?: string;
  country: string;
  country_code?: string;

  // Status
  status: 'operational' | 'construction' | 'planned' | 'decommissioned';
  operational_date?: string | null;
  construction_start?: string;
  planned_completion?: string;

  // Specifications
  tier_level?: string;
  total_power_mw?: number | null;
  it_power_mw?: number;
  total_area_sqft?: number;

  // Classification
  facility_type: 'hyperscale' | 'colocation' | 'enterprise' | 'edge' | 'government' | 'unknown';
  is_carrier_neutral?: boolean;

  // Ownership
  owner?: string;
  operator?: string;

  // Sustainability
  pue?: number;
  wue?: number;  // Water Usage Effectiveness (L/kWh)
  renewable_percentage?: number;
  cooling_type?: string;
  water_usage_gallons_per_day?: number;  // Actual reported water usage

  // Data source tracking
  source: string;
  source_url?: string;
  confidence?: number;

  // Metadata
  created_at?: string;
  updated_at?: string;

  // Extended fields from Epoch AI
  users?: string;
  investors?: string;
  construction_companies?: string;
  energy_companies?: string;
  h100_equivalents?: number | null;
  capital_cost_billions?: number | null;

  // AI-specific fields
  is_ai_focused?: boolean;
  gpu_count?: number;
  gpu_type?: string;
  compute_pflops?: number;  // PetaFLOPS FP16

  // Wikidata fields
  wikidata_id?: string;
  image_url?: string | null;

  // Description
  description?: string;

  // Allow additional dynamic fields
  [key: string]: unknown;
}

export interface Organization {
  id: string;
  name: string;
  type: 'operator' | 'owner' | 'tenant' | 'developer' | 'investor';
  logo_url?: string;
  website?: string;
  is_hyperscaler: boolean;
  is_government: boolean;
  headquarters_country?: string;
  color?: string;
}

export interface FilterState {
  status: string[];
  facility_type: string[];
  owner: string[];
  country: string[];
  power_range: [number, number];
}

export interface CountryFeature {
  id: string;
  type: string;
  properties: {
    name: string;
  };
  geometry: any;
}

export type ViewMode = 'globe' | 'map';

export const STATUS_COLORS: Record<string, string> = {
  operational: '#22c55e',    // Green
  construction: '#f59e0b',   // Amber
  planned: '#3b82f6',        // Blue
  decommissioned: '#6b7280', // Gray
};

export const FACILITY_TYPE_LABELS: Record<string, string> = {
  hyperscale: 'Hyperscale',
  colocation: 'Colocation',
  enterprise: 'Enterprise',
  edge: 'Edge',
  government: 'Government',
  unknown: 'Unknown',
};

export const OWNER_COLORS: Record<string, string> = {
  'Amazon': '#ff9900',
  'AWS': '#ff9900',
  'Google': '#4285f4',
  'Microsoft': '#00a4ef',
  'Meta': '#0668e1',
  'Oracle': '#f80000',
  'Equinix': '#ed1c24',
  'Digital Realty': '#00629b',
  'CyrusOne': '#00b5e2',
  'QTS': '#003366',
  'CoreSite': '#0072ce',
  'Vantage': '#7c3aed',
};
