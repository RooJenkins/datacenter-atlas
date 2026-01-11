/**
 * Data Center Enrichment Script
 *
 * This script merges research data from multiple sources into the main datacenters.ts file.
 * It adds sustainability data (PUE, WUE, water usage, cooling type) and new facilities.
 *
 * Run with: npx tsx scripts/enrich_datacenters.ts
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
  facility_type: 'hyperscale' | 'colocation' | 'enterprise' | 'edge' | 'government' | 'unknown';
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
  [key: string]: unknown;
}

// Water enrichment data
const WATER_ENRICHMENT: Record<string, Partial<DataCenter>> = {
  "xAI Colossus": {
    water_usage_gallons_per_day: 381000,
    wue: 1.8,
    cooling_type: "evaporative cooling with gas turbines"
  },
  "Google The Dalles": {
    water_usage_gallons_per_day: 828000,
    wue: 0.25,
    cooling_type: "evaporative cooling"
  },
  "Google Council Bluffs": {
    water_usage_gallons_per_day: 2700000,
    wue: 0.22,
    cooling_type: "evaporative cooling"
  },
  "Meta Prineville": {
    water_usage_gallons_per_day: 500000,
    wue: 0.22,
    cooling_type: "outside air economization with evaporative cooling"
  },
  "Meta Altoona": {
    water_usage_gallons_per_day: 1000000,
    wue: 0.20,
    cooling_type: "evaporative cooling"
  },
  "Microsoft Goodyear": {
    water_usage_gallons_per_day: 1200000,
    wue: 0.30,
    cooling_type: "hybrid air/evaporative cooling"
  },
  "Microsoft Quincy": {
    water_usage_gallons_per_day: 50000,
    wue: 0.30,
    cooling_type: "97% recycled water system"
  },
  "Microsoft Fairwater": {
    water_usage_gallons_per_day: 10000,
    wue: 0.05,
    cooling_type: "sealed non-evaporative liquid cooling"
  },
  "Google Hamina": {
    water_usage_gallons_per_day: 300000,
    wue: 0.20,
    cooling_type: "seawater cooling tunnel"
  },
  "Google Pryor": {
    water_usage_gallons_per_day: 450000,
    wue: 0.22,
    pue: 1.09
  },
  "Google New Albany": {
    water_usage_gallons_per_day: 600000,
    wue: 0.23,
    pue: 1.10
  },
  "Meta Lulea": {
    water_usage_gallons_per_day: 5000,
    wue: 0.02,
    cooling_type: "free air cooling - Arctic"
  },
  "Switch TAHOE RENO": {
    water_usage_gallons_per_day: 100000,
    wue: 0.10,
    pue: 1.20,
    renewable_percentage: 100
  },
  "Switch Las Vegas": {
    water_usage_gallons_per_day: 150000,
    wue: 0.12,
    pue: 1.18,
    renewable_percentage: 100
  }
};

// Sustainability enrichment by owner
const OWNER_SUSTAINABILITY: Record<string, Partial<DataCenter>> = {
  "Amazon": { pue: 1.15, wue: 0.15, renewable_percentage: 100 },
  "AWS": { pue: 1.15, wue: 0.15, renewable_percentage: 100 },
  "Google": { pue: 1.09, wue: 0.22, renewable_percentage: 100 },
  "Google Cloud": { pue: 1.09, wue: 0.22, renewable_percentage: 100 },
  "Microsoft": { pue: 1.12, wue: 0.30, renewable_percentage: 100 },
  "Meta": { pue: 1.08, wue: 0.18, renewable_percentage: 100 },
  "Oracle": { pue: 1.25, renewable_percentage: 100 },
  "Equinix": { pue: 1.39, renewable_percentage: 96 },
  "Digital Realty": { pue: 1.35, renewable_percentage: 75 },
  "CyrusOne": { pue: 1.48, wue: 1.89 },
  "QTS": { pue: 1.40, renewable_percentage: 50 },
  "CoreSite": { pue: 1.39, renewable_percentage: 60 },
  "Switch": { pue: 1.20, wue: 0.10, renewable_percentage: 100 },
  "Vantage": { pue: 1.20, renewable_percentage: 100 }
};

function loadJsonFile(filepath: string): any[] {
  try {
    const content = fs.readFileSync(filepath, 'utf-8');
    return JSON.parse(content);
  } catch (e) {
    console.log(`Could not load ${filepath}: ${e}`);
    return [];
  }
}

function enrichDataCenter(dc: DataCenter): DataCenter {
  const enriched = { ...dc };

  // Apply water enrichment by name pattern
  for (const [pattern, data] of Object.entries(WATER_ENRICHMENT)) {
    if (dc.name.toLowerCase().includes(pattern.toLowerCase())) {
      Object.assign(enriched, {
        ...data,
        // Don't overwrite existing values
        pue: enriched.pue ?? data.pue,
        wue: enriched.wue ?? data.wue,
        water_usage_gallons_per_day: enriched.water_usage_gallons_per_day ?? data.water_usage_gallons_per_day,
        cooling_type: enriched.cooling_type ?? data.cooling_type,
        renewable_percentage: enriched.renewable_percentage ?? data.renewable_percentage
      });
      break;
    }
  }

  // Apply owner sustainability defaults if not already set
  const owner = dc.owner?.replace(/ #.*$/, '').trim(); // Remove confidence markers
  if (owner && OWNER_SUSTAINABILITY[owner]) {
    const ownerData = OWNER_SUSTAINABILITY[owner];
    enriched.pue = enriched.pue ?? ownerData.pue;
    enriched.wue = enriched.wue ?? ownerData.wue;
    enriched.renewable_percentage = enriched.renewable_percentage ?? ownerData.renewable_percentage;
  }

  return enriched;
}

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

function isDuplicate(newDC: Partial<DataCenter>, existingDCs: DataCenter[]): DataCenter | null {
  for (const existing of existingDCs) {
    // Check by name similarity
    const newName = newDC.name?.toLowerCase().replace(/[^a-z0-9]/g, '') || '';
    const existingName = existing.name.toLowerCase().replace(/[^a-z0-9]/g, '');

    if (newName && existingName && (newName.includes(existingName) || existingName.includes(newName))) {
      return existing;
    }

    // Check by location proximity (within 5km)
    if (newDC.latitude && newDC.longitude && existing.latitude && existing.longitude) {
      const distance = haversineDistance(
        newDC.latitude, newDC.longitude,
        existing.latitude, existing.longitude
      );
      if (distance < 5) {
        // Same location - check if same owner
        const newOwner = newDC.owner?.toLowerCase().replace(/ #.*$/, '').trim() || '';
        const existingOwner = existing.owner?.toLowerCase().replace(/ #.*$/, '').trim() || '';
        if (newOwner && existingOwner && newOwner === existingOwner) {
          return existing;
        }
      }
    }
  }
  return null;
}

async function main() {
  const dataDir = path.join(__dirname, '..', 'data');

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

  console.log(`Loaded ${existingDCs.length} existing data centers`);

  // Enrich existing data centers
  const enrichedExisting = existingDCs.map(enrichDataCenter);
  console.log('Enriched existing data centers with sustainability data');

  // Load new data from research files
  const aiData = loadJsonFile(path.join(dataDir, 'ai_gpu_facilities_research.json'));
  const intlData = loadJsonFile(path.join(dataDir, 'international_datacenters_research.json'));

  console.log(`Loaded ${aiData.length} AI facilities and ${intlData.length} international facilities`);

  // Merge new data
  let newCount = 0;
  let updateCount = 0;
  const allDCs = [...enrichedExisting];

  for (const newDC of [...aiData, ...intlData]) {
    const duplicate = isDuplicate(newDC, allDCs);

    if (duplicate) {
      // Update existing with new data (don't overwrite existing values)
      const idx = allDCs.findIndex(dc => dc.id === duplicate.id);
      if (idx >= 0) {
        allDCs[idx] = {
          ...allDCs[idx],
          pue: allDCs[idx].pue ?? newDC.pue,
          wue: allDCs[idx].wue ?? newDC.wue,
          water_usage_gallons_per_day: allDCs[idx].water_usage_gallons_per_day ?? newDC.water_usage_gallons_per_day,
          renewable_percentage: allDCs[idx].renewable_percentage ?? newDC.renewable_percentage,
          cooling_type: allDCs[idx].cooling_type ?? newDC.cooling_type,
          tier_level: allDCs[idx].tier_level ?? newDC.tier_level,
          is_ai_focused: allDCs[idx].is_ai_focused ?? newDC.is_ai_focused,
          gpu_count: allDCs[idx].gpu_count ?? newDC.gpu_count,
          gpu_type: allDCs[idx].gpu_type ?? newDC.gpu_type,
          compute_pflops: allDCs[idx].compute_pflops ?? newDC.compute_pflops,
          capital_cost_billions: allDCs[idx].capital_cost_billions ?? newDC.capital_cost_billions
        };
        updateCount++;
      }
    } else {
      // Add as new data center
      const newId = `dc_${String(allDCs.length + 1).padStart(5, '0')}`;
      allDCs.push({
        id: newId,
        name: newDC.name,
        latitude: newDC.latitude,
        longitude: newDC.longitude,
        city: newDC.city || '',
        state_province: newDC.state_province || '',
        country: newDC.country || 'Unknown',
        country_code: newDC.country_code || '',
        status: newDC.status || 'operational',
        total_power_mw: newDC.total_power_mw || null,
        facility_type: newDC.facility_type || 'unknown',
        owner: newDC.owner || '',
        operator: newDC.operator || newDC.owner || '',
        pue: newDC.pue,
        wue: newDC.wue,
        water_usage_gallons_per_day: newDC.water_usage_gallons_per_day,
        renewable_percentage: newDC.renewable_percentage,
        cooling_type: newDC.cooling_type,
        tier_level: newDC.tier_level,
        source: newDC.source || 'research',
        confidence: newDC.confidence || 0.8,
        description: newDC.description || '',
        is_ai_focused: newDC.is_ai_focused,
        gpu_count: newDC.gpu_count,
        gpu_type: newDC.gpu_type,
        compute_pflops: newDC.compute_pflops,
        capital_cost_billions: newDC.capital_cost_billions
      } as DataCenter);
      newCount++;
    }
  }

  console.log(`Updated ${updateCount} existing facilities`);
  console.log(`Added ${newCount} new facilities`);
  console.log(`Total: ${allDCs.length} data centers`);

  // Generate new TypeScript file
  const output = `// Auto-generated data center dataset
// Generated: ${new Date().toISOString()}
// Total: ${allDCs.length} data centers
// Enriched with sustainability data from research

import { DataCenter } from '../types';

export const DATA_CENTERS: DataCenter[] = ${JSON.stringify(allDCs, null, 2)};
`;

  const outputPath = path.join(dataDir, 'datacenters_enriched.ts');
  fs.writeFileSync(outputPath, output);
  console.log(`\nWrote enriched data to ${outputPath}`);

  // Generate summary
  const summary = {
    total: allDCs.length,
    withPUE: allDCs.filter(dc => dc.pue).length,
    withWUE: allDCs.filter(dc => dc.wue).length,
    withWaterUsage: allDCs.filter(dc => dc.water_usage_gallons_per_day).length,
    withRenewable: allDCs.filter(dc => dc.renewable_percentage).length,
    withCooling: allDCs.filter(dc => dc.cooling_type).length,
    aiFocused: allDCs.filter(dc => dc.is_ai_focused).length,
    byStatus: {
      operational: allDCs.filter(dc => dc.status === 'operational').length,
      construction: allDCs.filter(dc => dc.status === 'construction').length,
      planned: allDCs.filter(dc => dc.status === 'planned').length
    },
    byCountry: {} as Record<string, number>
  };

  for (const dc of allDCs) {
    summary.byCountry[dc.country] = (summary.byCountry[dc.country] || 0) + 1;
  }

  console.log('\n=== Enrichment Summary ===');
  console.log(`Total facilities: ${summary.total}`);
  console.log(`With PUE data: ${summary.withPUE}`);
  console.log(`With WUE data: ${summary.withWUE}`);
  console.log(`With water usage: ${summary.withWaterUsage}`);
  console.log(`With renewable %: ${summary.withRenewable}`);
  console.log(`With cooling type: ${summary.withCooling}`);
  console.log(`AI-focused: ${summary.aiFocused}`);
  console.log(`\nBy Status:`, summary.byStatus);
  console.log(`\nTop Countries:`, Object.entries(summary.byCountry)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([country, count]) => `${country}: ${count}`)
    .join(', '));
}

main().catch(console.error);
