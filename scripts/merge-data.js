/**
 * Merge all data sources into unified dataset
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');

function mergeData() {
  console.log('Merging data center datasets...\n');

  const allDataCenters = [];
  const files = [
    'epoch_datacenters.json',
    'wikidata_datacenters.json',
    'osm_datacenters.json',
    'manual_datacenters.json',
  ];

  for (const file of files) {
    const filePath = path.join(DATA_DIR, file);
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      console.log(`  ${file}: ${data.length} records`);
      allDataCenters.push(...data);
    } else {
      console.log(`  ${file}: not found, skipping`);
    }
  }

  console.log(`\nTotal before deduplication: ${allDataCenters.length}`);

  // AI-focused companies and users
  const AI_OWNERS = ['xAI', 'CoreWeave', 'Lambda Labs', 'Crusoe Energy', 'Applied Digital', 'Cerebras', 'Inflection'];
  const AI_USERS = ['OpenAI', 'Anthropic', 'DeepMind', 'Google DeepMind', 'xAI', 'Stability AI', 'Mistral', 'Cohere'];

  // Clean owner names and detect AI facilities
  allDataCenters.forEach(dc => {
    if (dc.owner) {
      dc.owner = dc.owner.replace(/#confident|#likely|#speculative/g, '').trim();
    }
    if (dc.operator) {
      dc.operator = dc.operator.replace(/#confident|#likely|#speculative/g, '').trim();
    }
    // Fix country for Epoch data
    if (dc.address && dc.address.includes('China')) {
      dc.country = 'China';
      dc.country_code = 'CN';
    }
    if (dc.address && dc.address.includes('United Arab Emirates')) {
      dc.country = 'United Arab Emirates';
      dc.country_code = 'AE';
    }

    // Detect AI-focused facilities
    const hasAICompute = dc.h100_equivalents && dc.h100_equivalents > 0;
    const hasAIOwner = AI_OWNERS.some(o => dc.owner?.includes(o) || dc.operator?.includes(o));
    const hasAIUser = AI_USERS.some(u => dc.users?.includes(u));
    const hasAIInName = /\b(AI|GPU|Colossus|Stargate|DeepMind)\b/i.test(dc.name);

    dc.is_ai_focused = hasAICompute || hasAIOwner || hasAIUser || hasAIInName;

    // Calculate compute capacity (H100 = ~2 PFLOPS FP16)
    if (dc.h100_equivalents) {
      dc.compute_pflops = Math.round(dc.h100_equivalents * 2);
    }
  });

  // Deduplicate by proximity
  const deduplicated = deduplicateByLocation(allDataCenters, 0.5);
  console.log(`Total after deduplication: ${deduplicated.length}`);

  // Sort by power capacity (largest first)
  deduplicated.sort((a, b) => {
    if (b.total_power_mw && a.total_power_mw) {
      return b.total_power_mw - a.total_power_mw;
    }
    if (b.total_power_mw) return 1;
    if (a.total_power_mw) return -1;
    return a.name.localeCompare(b.name);
  });

  // Assign sequential IDs
  deduplicated.forEach((dc, idx) => {
    dc.id = `dc_${String(idx + 1).padStart(5, '0')}`;
  });

  // Save merged dataset
  const outputPath = path.join(DATA_DIR, 'datacenters.json');
  fs.writeFileSync(outputPath, JSON.stringify(deduplicated, null, 2));
  console.log(`\nSaved to ${outputPath}`);

  // Generate TypeScript export for frontend
  const tsOutput = `// Auto-generated data center dataset
// Generated: ${new Date().toISOString()}
// Total: ${deduplicated.length} data centers

import { DataCenter } from '../types';

export const DATA_CENTERS: DataCenter[] = ${JSON.stringify(deduplicated, null, 2)};

export default DATA_CENTERS;
`;

  const tsPath = path.join(__dirname, '..', 'data', 'datacenters.ts');
  fs.writeFileSync(tsPath, tsOutput);
  console.log(`Saved TypeScript export to ${tsPath}`);

  printStats(deduplicated);
}

function deduplicateByLocation(dataCenters, thresholdKm = 1) {
  const result = [];

  // Sort by confidence (higher first)
  const sorted = [...dataCenters].sort((a, b) => {
    const scoreA = (a.confidence || 0.5) + (a.total_power_mw ? 0.2 : 0);
    const scoreB = (b.confidence || 0.5) + (b.total_power_mw ? 0.2 : 0);
    return scoreB - scoreA;
  });

  for (const dc of sorted) {
    let isDuplicate = false;
    for (const existing of result) {
      const distance = haversineDistance(
        dc.latitude, dc.longitude,
        existing.latitude, existing.longitude
      );
      if (distance < thresholdKm) {
        // Merge data from duplicate into existing
        if (!existing.owner && dc.owner) existing.owner = dc.owner;
        if (!existing.operator && dc.operator) existing.operator = dc.operator;
        if (!existing.total_power_mw && dc.total_power_mw) existing.total_power_mw = dc.total_power_mw;
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      result.push({ ...dc });
    }
  }

  return result;
}

function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) {
  return deg * (Math.PI / 180);
}

function printStats(dataCenters) {
  console.log('\n' + '='.repeat(50));
  console.log('DATASET STATISTICS');
  console.log('='.repeat(50));

  const byStatus = {};
  dataCenters.forEach(dc => {
    byStatus[dc.status] = (byStatus[dc.status] || 0) + 1;
  });
  console.log('\nBy Status:');
  Object.entries(byStatus).forEach(([status, count]) => {
    console.log(`  ${status}: ${count}`);
  });

  const byType = {};
  dataCenters.forEach(dc => {
    byType[dc.facility_type] = (byType[dc.facility_type] || 0) + 1;
  });
  console.log('\nBy Facility Type:');
  Object.entries(byType).forEach(([type, count]) => {
    console.log(`  ${type}: ${count}`);
  });

  const byCountry = {};
  dataCenters.forEach(dc => {
    const country = dc.country || 'Unknown';
    byCountry[country] = (byCountry[country] || 0) + 1;
  });
  const topCountries = Object.entries(byCountry)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  console.log('\nTop 10 Countries:');
  topCountries.forEach(([country, count]) => {
    console.log(`  ${country}: ${count}`);
  });

  const withPower = dataCenters.filter(dc => dc.total_power_mw);
  if (withPower.length > 0) {
    const totalPower = withPower.reduce((sum, dc) => sum + dc.total_power_mw, 0);
    console.log(`\nPower Capacity:`);
    console.log(`  Facilities with data: ${withPower.length}`);
    console.log(`  Total: ${totalPower.toFixed(0)} MW`);
  }

  // AI-specific stats
  const aiFocused = dataCenters.filter(dc => dc.is_ai_focused);
  const withH100 = dataCenters.filter(dc => dc.h100_equivalents);
  if (aiFocused.length > 0) {
    const totalH100Eq = withH100.reduce((sum, dc) => sum + (dc.h100_equivalents || 0), 0);
    const totalPflops = withH100.reduce((sum, dc) => sum + (dc.compute_pflops || 0), 0);
    console.log(`\nAI Infrastructure:`);
    console.log(`  AI-focused facilities: ${aiFocused.length}`);
    console.log(`  Facilities with GPU data: ${withH100.length}`);
    console.log(`  Total H100-equivalents: ${Math.floor(totalH100Eq).toLocaleString()}`);
    console.log(`  Total compute: ${(totalPflops / 1000).toFixed(1)} ExaFLOPS (FP16)`);
  }
}

mergeData();
