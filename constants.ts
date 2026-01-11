export const WORLD_ATLAS_URL = 'https://unpkg.com/world-atlas@2/countries-110m.json';
export const US_STATES_URL = 'https://unpkg.com/us-atlas@3/states-10m.json';

export const LABEL_OVERRIDES: Record<string, [number, number]> = {
  'United States of America': [-98.5795, 39.8283],
  'Russia': [105.3188, 61.5240],
  'Canada': [-106.3468, 56.1304],
  'France': [2.2137, 46.2276],
  'Norway': [8.4689, 60.4720],
  'United Kingdom': [-1.1743, 52.3555],
};

export const COUNTRY_ALIASES: Record<string, string> = {
  'USA': 'United States of America',
  'US': 'United States of America',
  'United States': 'United States of America',
  'UK': 'United Kingdom',
  'Britain': 'United Kingdom',
  'Great Britain': 'United Kingdom',
  'Holland': 'Netherlands',
  'UAE': 'United Arab Emirates',
};

// Major data center hubs
export const DC_HOTSPOTS: Array<{ name: string; coords: [number, number]; description: string }> = [
  { name: 'Northern Virginia', coords: [-77.4, 39.0], description: 'Largest data center market globally' },
  { name: 'Dallas-Fort Worth', coords: [-96.8, 32.8], description: 'Major hyperscale hub' },
  { name: 'Phoenix', coords: [-112.1, 33.4], description: 'Fast-growing market' },
  { name: 'Silicon Valley', coords: [-121.9, 37.4], description: 'Tech industry hub' },
  { name: 'Amsterdam', coords: [4.9, 52.4], description: 'European connectivity hub' },
  { name: 'Frankfurt', coords: [8.7, 50.1], description: 'European financial hub' },
  { name: 'London', coords: [-0.1, 51.5], description: 'Major European market' },
  { name: 'Singapore', coords: [103.8, 1.4], description: 'Asia-Pacific hub' },
  { name: 'Tokyo', coords: [139.7, 35.7], description: 'Japanese market center' },
  { name: 'Sydney', coords: [151.2, -33.9], description: 'Australian hub' },
];

// Hyperscaler information
export const HYPERSCALERS = [
  { name: 'Amazon Web Services', short: 'AWS', color: '#ff9900' },
  { name: 'Microsoft Azure', short: 'Azure', color: '#00a4ef' },
  { name: 'Google Cloud', short: 'GCP', color: '#4285f4' },
  { name: 'Meta', short: 'Meta', color: '#0668e1' },
  { name: 'Oracle', short: 'Oracle', color: '#f80000' },
  { name: 'Alibaba Cloud', short: 'Alibaba', color: '#ff6a00' },
  { name: 'IBM Cloud', short: 'IBM', color: '#054ada' },
];

// US State FIPS codes to names
export const STATE_FIPS_TO_NAME: Record<string, string> = {
  '01': 'Alabama', '02': 'Alaska', '04': 'Arizona', '05': 'Arkansas', '06': 'California',
  '08': 'Colorado', '09': 'Connecticut', '10': 'Delaware', '11': 'District of Columbia',
  '12': 'Florida', '13': 'Georgia', '15': 'Hawaii', '16': 'Idaho', '17': 'Illinois',
  '18': 'Indiana', '19': 'Iowa', '20': 'Kansas', '21': 'Kentucky', '22': 'Louisiana',
  '23': 'Maine', '24': 'Maryland', '25': 'Massachusetts', '26': 'Michigan', '27': 'Minnesota',
  '28': 'Mississippi', '29': 'Missouri', '30': 'Montana', '31': 'Nebraska', '32': 'Nevada',
  '33': 'New Hampshire', '34': 'New Jersey', '35': 'New Mexico', '36': 'New York',
  '37': 'North Carolina', '38': 'North Dakota', '39': 'Ohio', '40': 'Oklahoma', '41': 'Oregon',
  '42': 'Pennsylvania', '44': 'Rhode Island', '45': 'South Carolina', '46': 'South Dakota',
  '47': 'Tennessee', '48': 'Texas', '49': 'Utah', '50': 'Vermont', '51': 'Virginia',
  '53': 'Washington', '54': 'West Virginia', '55': 'Wisconsin', '56': 'Wyoming',
  '72': 'Puerto Rico',
};

// US State abbreviations
export const STATE_FIPS_TO_ABBREV: Record<string, string> = {
  '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA',
  '08': 'CO', '09': 'CT', '10': 'DE', '11': 'DC',
  '12': 'FL', '13': 'GA', '15': 'HI', '16': 'ID', '17': 'IL',
  '18': 'IN', '19': 'IA', '20': 'KS', '21': 'KY', '22': 'LA',
  '23': 'ME', '24': 'MD', '25': 'MA', '26': 'MI', '27': 'MN',
  '28': 'MS', '29': 'MO', '30': 'MT', '31': 'NE', '32': 'NV',
  '33': 'NH', '34': 'NJ', '35': 'NM', '36': 'NY',
  '37': 'NC', '38': 'ND', '39': 'OH', '40': 'OK', '41': 'OR',
  '42': 'PA', '44': 'RI', '45': 'SC', '46': 'SD',
  '47': 'TN', '48': 'TX', '49': 'UT', '50': 'VT', '51': 'VA',
  '53': 'WA', '54': 'WV', '55': 'WI', '56': 'WY',
  '72': 'PR',
};

// Country short names for labels
export const COUNTRY_SHORT_NAMES: Record<string, string> = {
  'United States of America': 'USA',
  'United Kingdom': 'UK',
  'United Arab Emirates': 'UAE',
  'South Korea': 'S. Korea',
  'New Zealand': 'NZ',
  'Saudi Arabia': 'Saudi',
  'South Africa': 'S. Africa',
};

// Country ID to name mapping (Natural Earth / World Atlas country IDs)
export const COUNTRY_ID_TO_NAME: Record<string, string> = {
  '840': 'United States of America',
  '124': 'Canada',
  '484': 'Mexico',
  '76': 'Brazil',
  '152': 'Chile',
  '32': 'Argentina',
  '170': 'Colombia',
  '826': 'United Kingdom',
  '276': 'Germany',
  '250': 'France',
  '528': 'Netherlands',
  '372': 'Ireland',
  '724': 'Spain',
  '380': 'Italy',
  '752': 'Sweden',
  '578': 'Norway',
  '246': 'Finland',
  '208': 'Denmark',
  '616': 'Poland',
  '756': 'Switzerland',
  '40': 'Austria',
  '56': 'Belgium',
  '156': 'China',
  '392': 'Japan',
  '410': 'South Korea',
  '356': 'India',
  '702': 'Singapore',
  '458': 'Malaysia',
  '360': 'Indonesia',
  '764': 'Thailand',
  '704': 'Vietnam',
  '36': 'Australia',
  '554': 'New Zealand',
  '682': 'Saudi Arabia',
  '784': 'UAE',
  '376': 'Israel',
  '710': 'South Africa',
  '818': 'Egypt',
  '504': 'Morocco',
  '404': 'Kenya',
  '566': 'Nigeria',
  '352': 'Iceland',
  '643': 'Russia',
  '158': 'Taiwan',
  '344': 'Hong Kong',
  '48': 'Bahrain',
  '634': 'Qatar',
};

// Reverse mapping: country name to ID
export const COUNTRY_NAME_TO_ID: Record<string, string> = Object.fromEntries(
  Object.entries(COUNTRY_ID_TO_NAME).map(([id, name]) => [name, id])
);
