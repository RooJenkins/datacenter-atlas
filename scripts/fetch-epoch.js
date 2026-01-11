/**
 * Fetch data centers from Epoch AI's Frontier Data Centers dataset
 * Source: https://epoch.ai/data/data-centers
 * License: CC-BY
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');

// Epoch AI dataset URL (main CSV)
const EPOCH_CSV_URL = 'https://epoch.ai/data/data_centers/data_centers.csv';

async function fetchEpochData() {
  console.log('Fetching Epoch AI Frontier Data Centers dataset...');

  try {
    const response = await fetch(EPOCH_CSV_URL);

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
    }

    const csvText = await response.text();
    console.log(`Downloaded ${csvText.length} bytes`);

    // Parse CSV
    const lines = csvText.split('\n');
    const headers = parseCSVLine(lines[0]);
    console.log('Headers:', headers);

    const dataCenters = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const values = parseCSVLine(line);
      const row = {};
      headers.forEach((h, idx) => {
        row[h] = values[idx] || '';
      });

      // Convert to our schema (Epoch AI column names)
      // Note: Epoch uses positive longitudes, need to convert for Western hemisphere
      let lat = parseFloat(row['Latitude']) || null;
      let lng = parseFloat(row['Longitude']) || null;

      // Fix Western hemisphere longitudes (US locations should be negative)
      const address = row['Address'] || '';
      if (lng && lng > 0 && (address.includes('United States') || address.includes('TX') || address.includes('OH') || address.includes('IN') || address.includes('TN') || address.includes('GA') || address.includes('WI') || address.includes('OK') || address.includes('NE') || address.includes('LA') || address.includes('Mississippi'))) {
        lng = -lng;
      }

      const dc = {
        id: `epoch_${i}`,
        name: row['Title'] || row['Project'] || row['Handle'] || `Epoch DC ${i}`,
        latitude: lat,
        longitude: lng,
        address: row['Address'] || '',
        city: '',
        state_province: '',
        country: 'United States', // Epoch focuses on US data centers
        country_code: 'US',
        status: 'operational', // Epoch tracks existing facilities
        total_power_mw: parseFloat(row['Current power (MW)']) || null,
        facility_type: 'hyperscale',
        owner: row['Owner'] || '',
        operator: row['Owner'] || '',
        users: row['Users'] || '',
        investors: row['Investors'] || '',
        construction_companies: row['Construction companies'] || '',
        energy_companies: row['Energy companies'] || '',
        h100_equivalents: parseFloat(row['Current H100 equivalents']) || null,
        capital_cost_billions: parseFloat(row['Current total capital cost (2025 USD billions)']) || null,
        source: 'epoch_ai',
        source_url: 'https://epoch.ai/data/data-centers',
        confidence: 0.85,
      };

      // Only include entries with valid coordinates
      if (dc.latitude && dc.longitude) {
        dataCenters.push(dc);
      }
    }

    console.log(`Parsed ${dataCenters.length} data centers with valid coordinates`);

    // Save to file
    const outputPath = path.join(DATA_DIR, 'epoch_datacenters.json');
    fs.writeFileSync(outputPath, JSON.stringify(dataCenters, null, 2));
    console.log(`Saved to ${outputPath}`);

    return dataCenters;

  } catch (error) {
    console.error('Error fetching Epoch data:', error);
    throw error;
  }
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());

  return result;
}

function mapStatus(status) {
  const s = status.toLowerCase();
  if (s.includes('operational') || s.includes('online') || s.includes('active')) {
    return 'operational';
  }
  if (s.includes('construction') || s.includes('building')) {
    return 'construction';
  }
  if (s.includes('planned') || s.includes('announced') || s.includes('proposed')) {
    return 'planned';
  }
  return 'operational'; // Default
}

// Run if called directly
fetchEpochData().catch(console.error);
