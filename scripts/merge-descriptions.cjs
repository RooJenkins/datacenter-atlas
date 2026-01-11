const fs = require('fs');
const path = require('path');

// Load all batch description files
const batchFiles = [
  'batch1_descriptions.json',
  'batch2_descriptions.json',
  'batch3_descriptions.json',
  'batch4_descriptions.json',
  'batch5_descriptions.json',
  'batch6_descriptions.json',
];

const dataDir = path.join(__dirname, '..');
let allDescriptions = {};
let totalLoaded = 0;

// Load each batch file
batchFiles.forEach(file => {
  const filePath = path.join(dataDir, file);
  if (fs.existsSync(filePath)) {
    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const count = Object.keys(data).length;
      console.log(`Loaded ${count} descriptions from ${file}`);
      allDescriptions = { ...allDescriptions, ...data };
      totalLoaded += count;
    } catch (err) {
      console.error(`Error loading ${file}:`, err.message);
    }
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log(`\nTotal descriptions loaded: ${totalLoaded}`);

// Load the source data files and update them
const sourceFiles = [
  { path: 'data/epoch_datacenters.json', name: 'epoch' },
  { path: 'data/manual_datacenters.json', name: 'manual' },
  { path: 'data/wikidata_datacenters.json', name: 'wikidata' },
];

let totalUpdated = 0;
let notFound = [];
let usedDescriptions = new Set();

// Normalize a name for matching
function normalize(name) {
  return name
    .toLowerCase()
    .replace(/\s*data\s*center\s*/gi, ' ')
    .replace(/\s*-\s*\d+\s*mw\s*-\s*/gi, ' ')
    .replace(/\s*-\s*[^-]+\s*-\s*[^-]+$/gi, '') // Remove trailing "- Owner - Country" pattern
    .replace(/\s+/g, ' ')
    .trim();
}

// Find a matching description for a data center name
function findDescription(dcName) {
  // 1. Exact match
  if (allDescriptions[dcName]) {
    return { key: dcName, desc: allDescriptions[dcName] };
  }

  // 2. Normalized match
  const normalizedDC = normalize(dcName);
  for (const [key, desc] of Object.entries(allDescriptions)) {
    const normalizedKey = normalize(key);
    if (normalizedDC === normalizedKey) {
      return { key, desc };
    }
  }

  // 3. Substring/contains match
  for (const [key, desc] of Object.entries(allDescriptions)) {
    const normalizedKey = normalize(key);
    // Check if one contains the other
    if (normalizedDC.includes(normalizedKey) || normalizedKey.includes(normalizedDC)) {
      return { key, desc };
    }
  }

  // 4. Key word matching (for cases like "Meta Clonee" vs "Meta Clonee Data Center")
  for (const [key, desc] of Object.entries(allDescriptions)) {
    const dcWords = dcName.toLowerCase().split(/\s+/);
    const keyWords = key.toLowerCase().split(/\s+/).filter(w => !['data', 'center', 'dc'].includes(w));
    // If all key words are in the dc name
    if (keyWords.length >= 2 && keyWords.every(w => dcWords.includes(w))) {
      return { key, desc };
    }
  }

  return null;
}

sourceFiles.forEach(({ path: relPath, name }) => {
  const filePath = path.join(dataDir, relPath);
  if (!fs.existsSync(filePath)) {
    console.log(`Source file not found: ${relPath}`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let updated = 0;

  data.forEach(dc => {
    if (dc.description) return; // Already has description

    const match = findDescription(dc.name);
    if (match) {
      dc.description = match.desc;
      usedDescriptions.add(match.key);
      updated++;
    }
  });

  if (updated > 0) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`Updated ${updated} descriptions in ${name}`);
    totalUpdated += updated;
  }
});

// Track which descriptions weren't matched
Object.keys(allDescriptions).forEach(name => {
  if (!usedDescriptions.has(name)) {
    notFound.push(name);
  }
});

console.log(`\n========================================`);
console.log(`Total descriptions updated: ${totalUpdated}`);
console.log(`========================================`);

if (notFound.length > 0) {
  console.log(`\nDescriptions without matching data centers (${notFound.length}):`);
  notFound.slice(0, 10).forEach(name => console.log(`  - ${name}`));
  if (notFound.length > 10) console.log(`  ... and ${notFound.length - 10} more`);
}

console.log('\nRun merge-data.js to regenerate the combined data file.');
