const fs = require('fs');
const path = require('path');

// Owner mappings for data centers without owner information
const ownerMappings = {
  // US Data Centers
  '375 Pearl Street': { owner: 'Sabey Data Centers', operator: 'Sabey Data Centers', facility_type: 'colocation' },
  'Bryant Building': { owner: 'Digital Realty', operator: 'Digital Realty', facility_type: 'colocation' },
  'Computational Center for Nanotechnology Innovations': { owner: 'Rensselaer Polytechnic Institute', operator: 'IBM', facility_type: 'enterprise' },
  'Goodnight': { owner: 'SAS Institute', operator: 'SAS Institute', facility_type: 'enterprise' },
  'Massachusetts Green High Performance Computing Center': { owner: 'MGHPCC Consortium', operator: 'MGHPCC', facility_type: 'enterprise' },
  'Maui High Performance Computing Center': { owner: 'US Air Force', operator: 'University of Hawaii', facility_type: 'government' },
  'NCAR-Wyoming Supercomputing Center': { owner: 'NCAR/NSF', operator: 'NCAR', facility_type: 'government' },
  'Pittsburgh Supercomputing Center': { owner: 'Carnegie Mellon/University of Pittsburgh', operator: 'PSC', facility_type: 'enterprise' },
  'San Diego Supercomputer Center': { owner: 'UC San Diego', operator: 'SDSC', facility_type: 'enterprise' },
  'Utah Data Center': { owner: 'NSA', operator: 'NSA', facility_type: 'government' },

  // Netherlands
  'Bunker Kloetinge': { owner: 'DataBunker', operator: 'DataBunker', facility_type: 'colocation' },
  'Computer Uitwijk Centrum': { owner: 'CUC', operator: 'CUC', facility_type: 'colocation' },

  // Germany
  'Communication, Information, Media Centre of the University of Konstanz': { owner: 'University of Konstanz', operator: 'University of Konstanz', facility_type: 'enterprise' },
  'datacenter Lübbenau': { owner: 'e.discom', operator: 'e.discom', facility_type: 'colocation' },
  'Deutsches Rechenzentrum': { owner: 'GMD', operator: 'GMD', facility_type: 'enterprise' },
  'German Climate Computing Centre': { owner: 'DKRZ', operator: 'DKRZ', facility_type: 'enterprise' },
  'High Performance Computing Center, Stuttgart': { owner: 'University of Stuttgart', operator: 'HLRS', facility_type: 'enterprise' },
  'IBM-Haus': { owner: 'IBM', operator: 'IBM', facility_type: 'enterprise' },
  'Lehmann Center Data Center': { owner: 'Hetzner', operator: 'Hetzner', facility_type: 'colocation' },
  'Leibniz Supercomputing Centre': { owner: 'Bavarian Academy of Sciences', operator: 'LRZ', facility_type: 'enterprise' },
  'Leibniz Universität IT Services': { owner: 'Leibniz University Hannover', operator: 'LUIS', facility_type: 'enterprise' },
  'Q126617156': { owner: 'Unknown German Operator', operator: 'Unknown', facility_type: 'unknown' },
  'Q44521152': { owner: 'Unknown German Operator', operator: 'Unknown', facility_type: 'unknown' },
  'Q880247': { owner: 'Unknown German Operator', operator: 'Unknown', facility_type: 'unknown' },
  'Rechenzentrum Potsdam': { owner: 'University of Potsdam', operator: 'ZIM', facility_type: 'enterprise' },
  'Regional Computing Centre of Erlangen': { owner: 'FAU Erlangen-Nürnberg', operator: 'RRZE', facility_type: 'enterprise' },
  'Scientific Computing Center': { owner: 'Karlsruhe Institute of Technology', operator: 'SCC', facility_type: 'enterprise' },
  'Zentrales EDV-Gebäude': { owner: 'Unknown German Operator', operator: 'Unknown', facility_type: 'enterprise' },

  // UK
  'Cultybraggan nuclear bunker': { owner: 'DataVita', operator: 'DataVita', facility_type: 'colocation' },
  'East India Dock House, Former Financial Times Print Works': { owner: 'Ark Data Centres', operator: 'Ark Data Centres', facility_type: 'colocation' },
  'EPCC': { owner: 'University of Edinburgh', operator: 'EPCC', facility_type: 'enterprise' },
  'Hartree Centre': { owner: 'STFC', operator: 'Hartree Centre', facility_type: 'government' },

  // France
  'ex U-Boot-Bunker Martha': { owner: 'Celeste', operator: 'Celeste', facility_type: 'colocation' },
  'OPCORE DC2': { owner: 'OPCORE', operator: 'OPCORE', facility_type: 'colocation' },
  'OPCORE DC3': { owner: 'OPCORE', operator: 'OPCORE', facility_type: 'colocation' },
  'OPCORE DC5': { owner: 'OPCORE', operator: 'OPCORE', facility_type: 'colocation' },
  'Scaleway DC4': { owner: 'Scaleway', operator: 'Scaleway', facility_type: 'colocation' },

  // Austria
  'earthDATAsafe': { owner: 'earthDATAsafe', operator: 'earthDATAsafe', facility_type: 'colocation' },

  // Ireland
  'Irish Centre for High-End Computing': { owner: 'NUI Galway', operator: 'ICHEC', facility_type: 'enterprise' },

  // Switzerland
  'Swiss Fort Knox': { owner: 'Mount10', operator: 'Mount10', facility_type: 'colocation' },

  // China
  'National Astronomical Data Center': { owner: 'Chinese Academy of Sciences', operator: 'NADC', facility_type: 'government' },
  'National Supercomputing Center in Changsha': { owner: 'NSCC', operator: 'NSCC Changsha', facility_type: 'government' },
  'National Supercomputing Center in Guangzhou (NSCC-GZ)': { owner: 'NSCC', operator: 'NSCC Guangzhou', facility_type: 'government' },
  'National Supercomputing Center in Jinan': { owner: 'NSCC', operator: 'NSCC Jinan', facility_type: 'government' },
  'National Supercomputing Center in Shenzhen': { owner: 'NSCC', operator: 'NSCC Shenzhen', facility_type: 'government' },
  'National Supercomputing Center of Tianjin': { owner: 'NSCC', operator: 'NSCC Tianjin', facility_type: 'government' },
  'Telegraph Building': { owner: 'China Telecom', operator: 'China Telecom', facility_type: 'colocation' },

  // Japan
  'NTT Telepark Dojima': { owner: 'NTT', operator: 'NTT Communications', facility_type: 'colocation' },

  // Malaysia
  'Google Data Center, Elmina Business Park': { owner: 'Google Cloud', operator: 'Google Cloud', facility_type: 'hyperscale' },

  // New Zealand
  'Mayoral Drive Exchange': { owner: 'Spark NZ', operator: 'Spark NZ', facility_type: 'colocation' },

  // Suriname
  'Datasur': { owner: 'Telesur', operator: 'Telesur', facility_type: 'colocation' },

  // Iceland
  'Q16424746': { owner: 'Verne Global', operator: 'Verne Global', facility_type: 'colocation' },

  // Czech Republic
  'Q52110660': { owner: 'Unknown Czech Operator', operator: 'Unknown', facility_type: 'unknown' },
};

// Load the data
const dataPath = path.join(__dirname, '../data/datacenters.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

let updated = 0;
let notFound = [];

// Update data centers
data.forEach(dc => {
  if (!dc.owner || dc.owner === '' || dc.owner === 'Unknown') {
    const mapping = ownerMappings[dc.name];
    if (mapping) {
      dc.owner = mapping.owner;
      dc.operator = mapping.operator;
      if (mapping.facility_type && dc.facility_type === 'unknown') {
        dc.facility_type = mapping.facility_type;
      }
      updated++;
      console.log(`Updated: ${dc.name} -> ${mapping.owner}`);
    } else {
      notFound.push(dc.name);
    }
  }
});

// Save updated data
fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

console.log(`\nUpdated ${updated} data centers`);
if (notFound.length > 0) {
  console.log(`\nCould not find mappings for ${notFound.length} data centers:`);
  notFound.forEach(name => console.log(`  - ${name}`));
}
