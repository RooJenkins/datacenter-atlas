/**
 * Fetch data centers from Wikidata via SPARQL
 * Q671224 = data center
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');

const WIKIDATA_SPARQL = 'https://query.wikidata.org/sparql';

// SPARQL query for data centers
const QUERY = `
SELECT DISTINCT ?item ?itemLabel ?coord ?countryLabel ?operatorLabel ?ownerLabel ?inception ?image WHERE {
  ?item wdt:P31/wdt:P279* wd:Q671224.  # instance of data center (or subclass)
  OPTIONAL { ?item wdt:P625 ?coord. }   # coordinates
  OPTIONAL { ?item wdt:P17 ?country. }  # country
  OPTIONAL { ?item wdt:P137 ?operator. } # operator
  OPTIONAL { ?item wdt:P127 ?owner. }    # owned by
  OPTIONAL { ?item wdt:P571 ?inception. } # inception date
  OPTIONAL { ?item wdt:P18 ?image. }     # image
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
LIMIT 2000
`;

async function fetchWikidataData() {
  console.log('Fetching data centers from Wikidata via SPARQL...');

  try {
    const url = `${WIKIDATA_SPARQL}?query=${encodeURIComponent(QUERY)}`;

    const response = await fetch(url, {
      headers: {
        'Accept': 'application/sparql-results+json',
        'User-Agent': 'DataCenterAtlas/1.0 (https://github.com/datacenter-atlas)',
      },
    });

    if (!response.ok) {
      throw new Error(`Wikidata SPARQL error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log(`Received ${data.results.bindings.length} results from Wikidata`);

    const dataCenters = data.results.bindings
      .map((binding, idx) => {
        const qid = binding.item?.value?.split('/').pop() || '';

        // Parse coordinates (format: "Point(lon lat)")
        let lat = null, lon = null;
        if (binding.coord?.value) {
          const match = binding.coord.value.match(/Point\(([^ ]+) ([^)]+)\)/);
          if (match) {
            lon = parseFloat(match[1]);
            lat = parseFloat(match[2]);
          }
        }

        // Parse inception date
        let inceptionYear = null;
        if (binding.inception?.value) {
          const match = binding.inception.value.match(/(\d{4})/);
          if (match) inceptionYear = match[1];
        }

        return {
          id: `wikidata_${qid}`,
          name: binding.itemLabel?.value || `Wikidata DC ${qid}`,
          latitude: lat,
          longitude: lon,
          country: binding.countryLabel?.value || '',
          status: 'operational',
          facility_type: 'unknown',
          owner: binding.ownerLabel?.value || '',
          operator: binding.operatorLabel?.value || '',
          operational_date: inceptionYear,
          source: 'wikidata',
          source_url: binding.item?.value || '',
          wikidata_id: qid,
          image_url: binding.image?.value || null,
          confidence: 0.9, // Wikidata is generally well-curated
        };
      })
      .filter(dc => dc.latitude && dc.longitude); // Only include with coordinates

    console.log(`Parsed ${dataCenters.length} data centers with coordinates`);

    // Deduplicate by name
    const seen = new Set();
    const unique = dataCenters.filter(dc => {
      const key = `${dc.name}_${dc.latitude?.toFixed(2)}_${dc.longitude?.toFixed(2)}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    console.log(`${unique.length} unique data centers after deduplication`);

    // Save to file
    const outputPath = path.join(DATA_DIR, 'wikidata_datacenters.json');
    fs.writeFileSync(outputPath, JSON.stringify(unique, null, 2));
    console.log(`Saved to ${outputPath}`);

    return unique;

  } catch (error) {
    console.error('Error fetching Wikidata:', error);
    throw error;
  }
}

// Run if called directly
fetchWikidataData().catch(console.error);
