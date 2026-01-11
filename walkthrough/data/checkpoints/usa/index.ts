/**
 * USA-specific checkpoint content
 * Contains federal laws, state regulations, permits, and compliance requirements
 * for data center development in the United States
 */

import { WalkthroughCheckpoint } from '../../../types/index';

// Phase imports - will be populated by agents
import { USA_PHASE_1_CHECKPOINTS } from './phase1';
import { USA_PHASE_2_CHECKPOINTS } from './phase2';
import { USA_PHASE_3_CHECKPOINTS } from './phase3';
import { USA_PHASE_4_CHECKPOINTS } from './phase4';
import { USA_PHASE_5_CHECKPOINTS } from './phase5';
import { USA_PHASE_6_CHECKPOINTS } from './phase6';
import { USA_PHASE_7_CHECKPOINTS } from './phase7';

// Export all USA checkpoints
export const USA_ALL_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_1_CHECKPOINTS,
  ...USA_PHASE_2_CHECKPOINTS,
  ...USA_PHASE_3_CHECKPOINTS,
  ...USA_PHASE_4_CHECKPOINTS,
  ...USA_PHASE_5_CHECKPOINTS,
  ...USA_PHASE_6_CHECKPOINTS,
  ...USA_PHASE_7_CHECKPOINTS,
];

// Export individual phases
export {
  USA_PHASE_1_CHECKPOINTS,
  USA_PHASE_2_CHECKPOINTS,
  USA_PHASE_3_CHECKPOINTS,
  USA_PHASE_4_CHECKPOINTS,
  USA_PHASE_5_CHECKPOINTS,
  USA_PHASE_6_CHECKPOINTS,
  USA_PHASE_7_CHECKPOINTS,
};

// Helper functions
export function getUSAPhaseCheckpoints(phaseNumber: number): WalkthroughCheckpoint[] {
  switch (phaseNumber) {
    case 1: return USA_PHASE_1_CHECKPOINTS;
    case 2: return USA_PHASE_2_CHECKPOINTS;
    case 3: return USA_PHASE_3_CHECKPOINTS;
    case 4: return USA_PHASE_4_CHECKPOINTS;
    case 5: return USA_PHASE_5_CHECKPOINTS;
    case 6: return USA_PHASE_6_CHECKPOINTS;
    case 7: return USA_PHASE_7_CHECKPOINTS;
    default: return [];
  }
}

export function getUSACheckpointByNumber(
  phaseNumber: number,
  checkpointNumber: number
): WalkthroughCheckpoint | undefined {
  const phaseCheckpoints = getUSAPhaseCheckpoints(phaseNumber);
  return phaseCheckpoints.find(cp => cp.checkpoint === checkpointNumber);
}

// Key US states for data centers with their codes
export const USA_DATA_CENTER_STATES = {
  virginia: { code: 'VA', name: 'Virginia', region: 'East Coast', majorMarket: 'Northern Virginia' },
  texas: { code: 'TX', name: 'Texas', region: 'South', majorMarket: 'Dallas-Fort Worth, Austin, San Antonio' },
  arizona: { code: 'AZ', name: 'Arizona', region: 'Southwest', majorMarket: 'Phoenix Metro' },
  oregon: { code: 'OR', name: 'Oregon', region: 'Pacific Northwest', majorMarket: 'Hillsboro, The Dalles' },
  nevada: { code: 'NV', name: 'Nevada', region: 'West', majorMarket: 'Reno, Las Vegas' },
  california: { code: 'CA', name: 'California', region: 'West Coast', majorMarket: 'Silicon Valley, Los Angeles' },
  georgia: { code: 'GA', name: 'Georgia', region: 'Southeast', majorMarket: 'Atlanta Metro' },
  ohio: { code: 'OH', name: 'Ohio', region: 'Midwest', majorMarket: 'Columbus, Cleveland' },
  illinois: { code: 'IL', name: 'Illinois', region: 'Midwest', majorMarket: 'Chicago' },
  new_york: { code: 'NY', name: 'New York', region: 'Northeast', majorMarket: 'NYC Metro, Buffalo' },
  washington: { code: 'WA', name: 'Washington', region: 'Pacific Northwest', majorMarket: 'Quincy, Seattle' },
  north_carolina: { code: 'NC', name: 'North Carolina', region: 'Southeast', majorMarket: 'Charlotte, Raleigh' },
} as const;

// Federal agencies relevant to data center development
export const USA_FEDERAL_AGENCIES = {
  EPA: { name: 'Environmental Protection Agency', url: 'https://www.epa.gov' },
  DOE: { name: 'Department of Energy', url: 'https://www.energy.gov' },
  FERC: { name: 'Federal Energy Regulatory Commission', url: 'https://www.ferc.gov' },
  FCC: { name: 'Federal Communications Commission', url: 'https://www.fcc.gov' },
  OSHA: { name: 'Occupational Safety and Health Administration', url: 'https://www.osha.gov' },
  USACE: { name: 'US Army Corps of Engineers', url: 'https://www.usace.army.mil' },
  FAA: { name: 'Federal Aviation Administration', url: 'https://www.faa.gov' },
  FEMA: { name: 'Federal Emergency Management Agency', url: 'https://www.fema.gov' },
  GSA: { name: 'General Services Administration', url: 'https://www.gsa.gov' },
  NIST: { name: 'National Institute of Standards and Technology', url: 'https://www.nist.gov' },
} as const;
