import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data');

// Load new international datacenters
const newIntl = JSON.parse(fs.readFileSync(path.join(dataDir, 'new_international_datacenters.json'), 'utf-8'));

// Load current datacenters.ts content
const content = fs.readFileSync(path.join(dataDir, 'datacenters.ts'), 'utf-8');
const match = content.match(/export const DATA_CENTERS: DataCenter\[\] = (\[[\s\S]*\]);/);
if (!match) {
  console.error('Could not parse datacenters.ts');
  process.exit(1);
}

let existing: any[];
try {
  existing = eval(match[1]);
} catch (e) {
  console.error('Could not eval:', e);
  process.exit(1);
}

console.log('Existing:', existing.length);
console.log('New international:', newIntl.length);

// Check for duplicates by name
let added = 0;
for (const dc of newIntl) {
  const dcNameLower = dc.name.toLowerCase();
  const exists = existing.some((e: any) => {
    const existingLower = e.name.toLowerCase();
    // Check if names overlap significantly
    return existingLower.includes(dcNameLower.split(' ').slice(0, 2).join(' ')) ||
           dcNameLower.includes(existingLower.split(' ').slice(0, 2).join(' '));
  });

  if (!exists) {
    // Fix status if needed
    if (dc.status === 'under_construction') dc.status = 'construction';
    dc.id = 'dc_' + String(existing.length + 1).padStart(5, '0');
    existing.push(dc);
    added++;
    console.log('Added:', dc.name);
  } else {
    console.log('Skipped (exists):', dc.name);
  }
}

console.log('\nTotal added:', added);
console.log('New total:', existing.length);

// Write back
const output = '// Auto-generated data center dataset\n' +
  '// Generated: ' + new Date().toISOString() + '\n' +
  '// Total: ' + existing.length + ' data centers\n' +
  '// Enriched with sustainability data from research\n\n' +
  "import { DataCenter } from '../types';\n\n" +
  'export const DATA_CENTERS: DataCenter[] = ' + JSON.stringify(existing, null, 2) + ';\n';

fs.writeFileSync(path.join(dataDir, 'datacenters.ts'), output);
console.log('Written to datacenters.ts');
