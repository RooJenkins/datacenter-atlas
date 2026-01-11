/**
 * Fetch data centers from OpenStreetMap via Overpass API
 * Tag: telecom=data_center
 * License: ODbL
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');

// Try different endpoints if one fails
const OVERPASS_ENDPOINTS = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
];
const OVERPASS_API = OVERPASS_ENDPOINTS[0];

// Overpass query for data centers
const QUERY = `
[out:json][timeout:120];
(
  node["telecom"="data_center"];
  way["telecom"="data_center"];
  relation["telecom"="data_center"];
  node["building"="data_center"];
  way["building"="data_center"];
  node["industrial"="data_center"];
  way["industrial"="data_center"];
);
out body center;
`;

async function fetchOSMData() {
  console.log('Fetching data centers from OpenStreetMap via Overpass API...');
  console.log('This may take a minute...');

  try {
    const response = await fetch(OVERPASS_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `data=${encodeURIComponent(QUERY)}`,
    });

    if (!response.ok) {
      throw new Error(`Overpass API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log(`Received ${data.elements.length} elements from OSM`);

    const dataCenters = data.elements
      .map((el, idx) => {
        // Get coordinates (center for ways/relations)
        let lat, lon;
        if (el.type === 'node') {
          lat = el.lat;
          lon = el.lon;
        } else if (el.center) {
          lat = el.center.lat;
          lon = el.center.lon;
        } else {
          return null;
        }

        const tags = el.tags || {};

        return {
          id: `osm_${el.type}_${el.id}`,
          name: tags.name || tags['name:en'] || `OSM Data Center ${el.id}`,
          latitude: lat,
          longitude: lon,
          address: formatAddress(tags),
          city: tags['addr:city'] || '',
          state_province: tags['addr:state'] || tags['addr:province'] || '',
          country: tags['addr:country'] || '',
          country_code: tags['addr:country'] || '',
          status: 'operational', // OSM typically only has existing facilities
          total_power_mw: null,
          facility_type: classifyFacilityType(tags),
          owner: tags.owner || tags.operator || '',
          operator: tags.operator || tags.owner || '',
          source: 'openstreetmap',
          source_url: `https://www.openstreetmap.org/${el.type}/${el.id}`,
          confidence: 0.7,
          osm_id: el.id,
          osm_type: el.type,
          osm_tags: tags,
        };
      })
      .filter(dc => dc !== null);

    console.log(`Parsed ${dataCenters.length} data centers`);

    // Save to file
    const outputPath = path.join(DATA_DIR, 'osm_datacenters.json');
    fs.writeFileSync(outputPath, JSON.stringify(dataCenters, null, 2));
    console.log(`Saved to ${outputPath}`);

    // Print some stats
    const countries = [...new Set(dataCenters.map(dc => dc.country).filter(Boolean))];
    console.log(`\nCountries represented: ${countries.length}`);

    const withNames = dataCenters.filter(dc => !dc.name.startsWith('OSM Data Center'));
    console.log(`Facilities with names: ${withNames.length}`);

    return dataCenters;

  } catch (error) {
    console.error('Error fetching OSM data:', error);
    throw error;
  }
}

function formatAddress(tags) {
  const parts = [];
  if (tags['addr:housenumber']) parts.push(tags['addr:housenumber']);
  if (tags['addr:street']) parts.push(tags['addr:street']);
  if (tags['addr:city']) parts.push(tags['addr:city']);
  if (tags['addr:postcode']) parts.push(tags['addr:postcode']);
  return parts.join(', ');
}

function classifyFacilityType(tags) {
  const name = (tags.name || '').toLowerCase();
  const operator = (tags.operator || '').toLowerCase();

  // Check for hyperscalers
  const hyperscalers = ['amazon', 'aws', 'google', 'microsoft', 'azure', 'meta', 'facebook', 'oracle', 'alibaba'];
  if (hyperscalers.some(h => name.includes(h) || operator.includes(h))) {
    return 'hyperscale';
  }

  // Check for colocation providers
  const colo = ['equinix', 'digital realty', 'cyrusone', 'qts', 'coresite', 'vantage', 'interxion'];
  if (colo.some(c => name.includes(c) || operator.includes(c))) {
    return 'colocation';
  }

  // Check for government
  if (tags.government || name.includes('government') || name.includes('federal')) {
    return 'government';
  }

  return 'unknown';
}

// Run if called directly
fetchOSMData().catch(console.error);
