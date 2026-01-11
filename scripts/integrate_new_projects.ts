/**
 * Integration Script for Construction/Proposed/Funded Projects
 *
 * Merges research data from:
 * - US construction projects
 * - International construction projects
 * - Proposed mega projects
 * - Funded AI infrastructure projects
 * - Government/sovereign cloud projects
 *
 * Run with: npx tsx scripts/integrate_new_projects.ts
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface DataCenter {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  city?: string;
  state_province?: string;
  country: string;
  country_code?: string;
  status: 'operational' | 'construction' | 'planned' | 'decommissioned';
  total_power_mw?: number | null;
  facility_type: string;
  owner?: string;
  operator?: string;
  pue?: number;
  wue?: number;
  water_usage_gallons_per_day?: number;
  renewable_percentage?: number;
  cooling_type?: string;
  tier_level?: string;
  source: string;
  source_url?: string;
  confidence?: number;
  description?: string;
  is_ai_focused?: boolean;
  gpu_count?: number;
  gpu_type?: string;
  compute_pflops?: number;
  capital_cost_billions?: number;
  construction_start?: string;
  planned_completion?: string;
  [key: string]: unknown;
}

// Status normalization map
const STATUS_MAP: Record<string, DataCenter['status']> = {
  'operational': 'operational',
  'construction': 'construction',
  'under construction': 'construction',
  'under_construction': 'construction',
  'operational_expanding': 'operational',
  'expanding': 'operational',
  'planned': 'planned',
  'announced': 'planned',
  'approved': 'planned',
  'decommissioned': 'decommissioned'
};

// Facility type normalization
const FACILITY_TYPE_MAP: Record<string, string> = {
  'hyperscale': 'hyperscale',
  'colocation': 'colocation',
  'enterprise': 'enterprise',
  'edge': 'edge',
  'government': 'government',
  'AI-focused': 'hyperscale',
  'AI supercomputer': 'hyperscale',
  'HPC colocation': 'colocation',
  'research supercomputer': 'enterprise',
  'research testbed': 'enterprise',
  'AI accelerator': 'enterprise',
  'AI training cluster': 'hyperscale',
  'cloud platform': 'colocation',
  'hyperscale + power': 'hyperscale',
  'power generation': 'enterprise',
  'nuclear_power_datacenter': 'hyperscale',
  'hybrid': 'colocation',
  'unknown': 'unknown'
};

function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function normalizeStatus(status: string): DataCenter['status'] {
  const normalized = STATUS_MAP[status?.toLowerCase()];
  return normalized || 'planned';
}

function normalizeFacilityType(type: string): string {
  return FACILITY_TYPE_MAP[type] || 'unknown';
}

function normalizeDataCenter(dc: any): Partial<DataCenter> {
  return {
    name: dc.name,
    latitude: dc.latitude,
    longitude: dc.longitude,
    city: dc.city || '',
    state_province: dc.state_province || dc.state || '',
    country: dc.country || 'United States',
    country_code: dc.country_code || (dc.country === 'United States' ? 'US' : ''),
    status: normalizeStatus(dc.status),
    total_power_mw: dc.total_power_mw || null,
    facility_type: normalizeFacilityType(dc.facility_type),
    owner: dc.owner || '',
    operator: dc.operator || dc.owner || '',
    pue: dc.pue,
    wue: dc.wue,
    renewable_percentage: dc.renewable_percentage,
    cooling_type: dc.cooling_type,
    source: dc.source || 'research_2025',
    confidence: dc.confidence || 0.85,
    description: dc.description || '',
    is_ai_focused: dc.is_ai_focused || false,
    gpu_count: dc.gpu_count,
    gpu_type: dc.gpu_type,
    capital_cost_billions: dc.capital_cost_billions,
    construction_start: dc.construction_start,
    planned_completion: dc.planned_completion
  };
}

function isDuplicate(newDC: Partial<DataCenter>, existingDCs: DataCenter[]): DataCenter | null {
  const newName = (newDC.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  for (const existing of existingDCs) {
    const existingName = existing.name.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Check by name similarity - more thorough matching
    if (newName && existingName) {
      // Exact match
      if (newName === existingName) return existing;

      // One contains the other
      if (newName.includes(existingName) || existingName.includes(newName)) {
        // Verify it's not a false positive by checking location
        if (newDC.latitude && newDC.longitude && existing.latitude && existing.longitude) {
          const distance = haversineDistance(
            newDC.latitude, newDC.longitude,
            existing.latitude, existing.longitude
          );
          if (distance < 100) return existing; // Within 100km = same facility
        } else {
          return existing;
        }
      }

      // Check for similar project names (e.g., "Meta Louisiana" matches "Meta Louisiana AI Data Center")
      const newWords = newName.match(/[a-z]+/g) || [];
      const existingWords = existingName.match(/[a-z]+/g) || [];
      const commonWords = newWords.filter(w => existingWords.includes(w) && w.length > 3);
      if (commonWords.length >= 2) {
        // Check location proximity
        if (newDC.latitude && newDC.longitude && existing.latitude && existing.longitude) {
          const distance = haversineDistance(
            newDC.latitude, newDC.longitude,
            existing.latitude, existing.longitude
          );
          if (distance < 50) return existing;
        }
      }
    }

    // Check by location proximity (within 10km) and same owner
    if (newDC.latitude && newDC.longitude && existing.latitude && existing.longitude) {
      const distance = haversineDistance(
        newDC.latitude, newDC.longitude,
        existing.latitude, existing.longitude
      );
      if (distance < 10) {
        const newOwner = (newDC.owner || '').toLowerCase().split(/[^a-z]/)[0];
        const existingOwner = (existing.owner || '').toLowerCase().split(/[^a-z]/)[0];
        if (newOwner && existingOwner && newOwner === existingOwner) {
          return existing;
        }
      }
    }
  }
  return null;
}

function loadJsonFile(filepath: string): any[] {
  try {
    const content = fs.readFileSync(filepath, 'utf-8');
    return JSON.parse(content);
  } catch (e) {
    console.log(`Could not load ${filepath}: ${e}`);
    return [];
  }
}

async function main() {
  const dataDir = path.join(__dirname, '..', 'data');
  const rootDir = path.join(__dirname, '..');

  // Load existing datacenters
  const existingPath = path.join(dataDir, 'datacenters.ts');
  const existingContent = fs.readFileSync(existingPath, 'utf-8');

  // Extract the array from the TypeScript file
  const match = existingContent.match(/export const DATA_CENTERS: DataCenter\[\] = (\[[\s\S]*\]);/);
  if (!match) {
    console.error('Could not parse existing datacenters.ts');
    return;
  }

  let existingDCs: DataCenter[];
  try {
    existingDCs = eval(match[1]);
  } catch (e) {
    console.error('Could not evaluate existing data:', e);
    return;
  }

  console.log(`\n=== Data Center Integration ===`);
  console.log(`Loaded ${existingDCs.length} existing data centers\n`);

  // Load all research files
  const researchFiles = [
    { name: 'US Construction Projects', path: path.join(dataDir, 'us_construction_projects_2024_2025.json') },
    { name: 'International Construction', path: path.join(rootDir, 'international_data_centers_under_construction.json') },
    { name: 'Proposed Mega Projects', path: path.join(rootDir, 'proposed_mega_datacenters_2025.json') },
    { name: 'Funded AI Infrastructure', path: path.join(rootDir, 'funded_ai_infrastructure_projects.json') },
    { name: 'Government/Sovereign Cloud', path: path.join(rootDir, 'government_sovereign_cloud_datacenters.json') }
  ];

  const allDCs = [...existingDCs];
  let totalAdded = 0;
  let totalUpdated = 0;
  let totalSkipped = 0;

  for (const file of researchFiles) {
    const data = loadJsonFile(file.path);
    console.log(`\n--- Processing: ${file.name} (${data.length} entries) ---`);

    let added = 0;
    let updated = 0;
    let skipped = 0;

    for (const entry of data) {
      // Skip entries without coordinates
      if (!entry.latitude || !entry.longitude || entry.latitude === null || entry.longitude === null) {
        console.log(`  Skipped (no coords): ${entry.name}`);
        skipped++;
        continue;
      }

      const normalized = normalizeDataCenter(entry);
      const duplicate = isDuplicate(normalized, allDCs);

      if (duplicate) {
        // Update existing entry with new data (don't overwrite existing values)
        const idx = allDCs.findIndex(dc => dc.id === duplicate.id);
        if (idx >= 0) {
          const existing = allDCs[idx];
          let wasUpdated = false;

          // Update fields that are missing or have better data
          if (!existing.description && normalized.description) {
            existing.description = normalized.description;
            wasUpdated = true;
          }
          if (!existing.capital_cost_billions && normalized.capital_cost_billions) {
            existing.capital_cost_billions = normalized.capital_cost_billions;
            wasUpdated = true;
          }
          if (!existing.is_ai_focused && normalized.is_ai_focused) {
            existing.is_ai_focused = normalized.is_ai_focused;
            wasUpdated = true;
          }
          if (!existing.gpu_count && normalized.gpu_count) {
            existing.gpu_count = normalized.gpu_count;
            wasUpdated = true;
          }
          if (!existing.gpu_type && normalized.gpu_type) {
            existing.gpu_type = normalized.gpu_type;
            wasUpdated = true;
          }
          if (!existing.renewable_percentage && normalized.renewable_percentage) {
            existing.renewable_percentage = normalized.renewable_percentage;
            wasUpdated = true;
          }
          if (!existing.total_power_mw && normalized.total_power_mw) {
            existing.total_power_mw = normalized.total_power_mw;
            wasUpdated = true;
          }

          if (wasUpdated) {
            updated++;
          } else {
            skipped++;
          }
        }
      } else {
        // Add as new data center
        const newId = `dc_${String(allDCs.length + 1).padStart(5, '0')}`;
        allDCs.push({
          id: newId,
          ...normalized,
          source: file.name.toLowerCase().replace(/\s+/g, '_')
        } as DataCenter);
        added++;
        console.log(`  Added: ${normalized.name}`);
      }
    }

    console.log(`  Results: ${added} added, ${updated} updated, ${skipped} skipped`);
    totalAdded += added;
    totalUpdated += updated;
    totalSkipped += skipped;
  }

  console.log(`\n=== Integration Complete ===`);
  console.log(`Total added: ${totalAdded}`);
  console.log(`Total updated: ${totalUpdated}`);
  console.log(`Total skipped: ${totalSkipped}`);
  console.log(`Final count: ${allDCs.length} data centers\n`);

  // Generate summary statistics
  const summary = {
    total: allDCs.length,
    byStatus: {
      operational: allDCs.filter(dc => dc.status === 'operational').length,
      construction: allDCs.filter(dc => dc.status === 'construction').length,
      planned: allDCs.filter(dc => dc.status === 'planned').length,
      decommissioned: allDCs.filter(dc => dc.status === 'decommissioned').length
    },
    aiFocused: allDCs.filter(dc => dc.is_ai_focused).length,
    withPUE: allDCs.filter(dc => dc.pue).length,
    withWUE: allDCs.filter(dc => dc.wue).length,
    withRenewable: allDCs.filter(dc => dc.renewable_percentage).length,
    totalPowerMW: allDCs.reduce((sum, dc) => sum + (dc.total_power_mw || 0), 0),
    totalCapitalB: allDCs.reduce((sum, dc) => sum + (dc.capital_cost_billions || 0), 0)
  };

  console.log('=== Summary Statistics ===');
  console.log(`By Status:`, summary.byStatus);
  console.log(`AI-Focused: ${summary.aiFocused}`);
  console.log(`With PUE data: ${summary.withPUE}`);
  console.log(`With WUE data: ${summary.withWUE}`);
  console.log(`With Renewable %: ${summary.withRenewable}`);
  console.log(`Total Power: ${(summary.totalPowerMW / 1000).toFixed(1)} GW`);
  console.log(`Total Capital Investment: $${summary.totalCapitalB.toFixed(1)}B\n`);

  // Write the updated datacenters file
  const output = `// Auto-generated data center dataset
// Generated: ${new Date().toISOString()}
// Total: ${allDCs.length} data centers
// Includes: operational facilities, construction projects, proposed projects, funded AI infrastructure, government/sovereign cloud

import { DataCenter } from '../types';

export const DATA_CENTERS: DataCenter[] = ${JSON.stringify(allDCs, null, 2)};
`;

  fs.writeFileSync(existingPath, output);
  console.log(`Written ${allDCs.length} data centers to datacenters.ts`);
}

main().catch(console.error);
