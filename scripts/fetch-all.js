/**
 * Fetch all data sources and merge into unified dataset
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

async function fetchAll() {
  console.log('='.repeat(60));
  console.log('GLOBAL DATA CENTER ATLAS - Data Collection');
  console.log('='.repeat(60));
  console.log('');

  const results = {
    epoch: [],
    osm: [],
    wikidata: [],
  };

  // Fetch from each source
  try {
    console.log('\n[1/3] Fetching from Epoch AI...');
    const epochModule = await import('./fetch-epoch.js');
  } catch (e) {
    console.error('Epoch fetch failed:', e.message);
  }

  try {
    console.log('\n[2/3] Fetching from OpenStreetMap...');
    const osmModule = await import('./fetch-osm.js');
  } catch (e) {
    console.error('OSM fetch failed:', e.message);
  }

  try {
    console.log('\n[3/3] Fetching from Wikidata...');
    const wikidataModule = await import('./fetch-wikidata.js');
  } catch (e) {
    console.error('Wikidata fetch failed:', e.message);
  }

  // Merge all datasets
  console.log('\n' + '='.repeat(60));
  console.log('Merging datasets...');

  const allDataCenters = [];
  const files = ['epoch_datacenters.json', 'osm_datacenters.json', 'wikidata_datacenters.json'];

  for (const file of files) {
    const filePath = path.join(DATA_DIR, file);
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      console.log(`  - ${file}: ${data.length} records`);
      allDataCenters.push(...data);
    }
  }

  console.log(`\nTotal before deduplication: ${allDataCenters.length}`);

  // Deduplicate by proximity (within ~1km)
  const deduplicated = deduplicateByLocation(allDataCenters);
  console.log(`Total after deduplication: ${deduplicated.length}`);

  // Sort by power capacity (largest first), then by name
  deduplicated.sort((a, b) => {
    if (b.total_power_mw && a.total_power_mw) {
      return b.total_power_mw - a.total_power_mw;
    }
    if (b.total_power_mw) return 1;
    if (a.total_power_mw) return -1;
    return a.name.localeCompare(b.name);
  });

  // Save merged dataset
  const outputPath = path.join(DATA_DIR, 'datacenters.json');
  fs.writeFileSync(outputPath, JSON.stringify(deduplicated, null, 2));
  console.log(`\nSaved merged dataset to ${outputPath}`);

  // Generate statistics
  printStats(deduplicated);
}

function deduplicateByLocation(dataCenters, thresholdKm = 1) {
  const result = [];
  const used = new Set();

  // Sort by confidence (higher first) then by data quality
  const sorted = [...dataCenters].sort((a, b) => {
    // Prefer entries with more data
    const scoreA = (a.confidence || 0.5) + (a.name ? 0.1 : 0) + (a.owner ? 0.1 : 0) + (a.total_power_mw ? 0.2 : 0);
    const scoreB = (b.confidence || 0.5) + (b.name ? 0.1 : 0) + (b.owner ? 0.1 : 0) + (b.total_power_mw ? 0.2 : 0);
    return scoreB - scoreA;
  });

  for (const dc of sorted) {
    const key = `${dc.latitude.toFixed(3)}_${dc.longitude.toFixed(3)}`;

    // Check if we already have a nearby entry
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
        if (!existing.image_url && dc.image_url) existing.image_url = dc.image_url;

        // Add alternate source
        if (!existing.alternate_sources) existing.alternate_sources = [];
        existing.alternate_sources.push(dc.source);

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
  const R = 6371; // Earth's radius in km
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
  console.log('\n' + '='.repeat(60));
  console.log('DATASET STATISTICS');
  console.log('='.repeat(60));

  // By source
  const bySource = {};
  dataCenters.forEach(dc => {
    bySource[dc.source] = (bySource[dc.source] || 0) + 1;
  });
  console.log('\nBy Source:');
  Object.entries(bySource).forEach(([source, count]) => {
    console.log(`  ${source}: ${count}`);
  });

  // By status
  const byStatus = {};
  dataCenters.forEach(dc => {
    byStatus[dc.status] = (byStatus[dc.status] || 0) + 1;
  });
  console.log('\nBy Status:');
  Object.entries(byStatus).forEach(([status, count]) => {
    console.log(`  ${status}: ${count}`);
  });

  // By facility type
  const byType = {};
  dataCenters.forEach(dc => {
    byType[dc.facility_type] = (byType[dc.facility_type] || 0) + 1;
  });
  console.log('\nBy Facility Type:');
  Object.entries(byType).forEach(([type, count]) => {
    console.log(`  ${type}: ${count}`);
  });

  // By country (top 10)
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

  // Power capacity stats
  const withPower = dataCenters.filter(dc => dc.total_power_mw);
  if (withPower.length > 0) {
    const totalPower = withPower.reduce((sum, dc) => sum + dc.total_power_mw, 0);
    const avgPower = totalPower / withPower.length;
    console.log(`\nPower Capacity:`);
    console.log(`  Facilities with power data: ${withPower.length}`);
    console.log(`  Total power: ${totalPower.toFixed(0)} MW`);
    console.log(`  Average power: ${avgPower.toFixed(1)} MW`);
  }
}

fetchAll().catch(console.error);
