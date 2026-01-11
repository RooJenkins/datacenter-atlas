/**
 * Checkpoint Content Data
 *
 * Exports all checkpoint content organized by phase.
 * Each phase file contains detailed content for all checkpoints in that phase.
 *
 * Region-specific content:
 * - Generic (default): General best practices, international standards
 * - USA: Federal laws, state regulations, specific permit requirements
 * - (Future: EU, UK, APAC, etc.)
 */

// Generic phase imports (international best practices)
import { PHASE_1_CHECKPOINTS } from './phase1';
import { PHASE_2_CHECKPOINTS } from './phase2';
import { PHASE_3_CHECKPOINTS } from './phase3';
import { PHASE_4_CHECKPOINTS } from './phase4';
import { PHASE_5_CHECKPOINTS } from './phase5';
import { phase6Checkpoints as PHASE_6_CHECKPOINTS } from './phase6';
import { PHASE_7_CHECKPOINTS } from './phase7';
import type { WalkthroughCheckpoint, WalkthroughRegion } from '../../types/index';

// USA-specific imports
import {
  USA_ALL_CHECKPOINTS,
  getUSAPhaseCheckpoints,
  getUSACheckpointByNumber,
  USA_DATA_CENTER_STATES,
  USA_FEDERAL_AGENCIES,
} from './usa/index';

// Re-export all phases
export {
  PHASE_1_CHECKPOINTS,
  PHASE_2_CHECKPOINTS,
  PHASE_3_CHECKPOINTS,
  PHASE_4_CHECKPOINTS,
  PHASE_5_CHECKPOINTS,
  PHASE_6_CHECKPOINTS,
  PHASE_7_CHECKPOINTS,
};

/**
 * All checkpoints combined
 */
export const ALL_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...PHASE_1_CHECKPOINTS,
  ...PHASE_2_CHECKPOINTS,
  ...PHASE_3_CHECKPOINTS,
  ...PHASE_4_CHECKPOINTS,
  ...PHASE_5_CHECKPOINTS,
  ...PHASE_6_CHECKPOINTS,
  ...PHASE_7_CHECKPOINTS,
];

/**
 * Get checkpoint content by ID
 */
export function getCheckpointContent(checkpointId: string): WalkthroughCheckpoint | undefined {
  return ALL_CHECKPOINTS.find(cp => cp.id === checkpointId);
}

/**
 * Get all checkpoints for a phase
 */
export function getPhaseCheckpoints(phaseNumber: number): WalkthroughCheckpoint[] {
  switch (phaseNumber) {
    case 1:
      return PHASE_1_CHECKPOINTS;
    case 2:
      return PHASE_2_CHECKPOINTS;
    case 3:
      return PHASE_3_CHECKPOINTS;
    case 4:
      return PHASE_4_CHECKPOINTS;
    case 5:
      return PHASE_5_CHECKPOINTS;
    case 6:
      return PHASE_6_CHECKPOINTS;
    case 7:
      return PHASE_7_CHECKPOINTS;
    default:
      return [];
  }
}

/**
 * Check if checkpoint content is available
 */
export function hasCheckpointContent(checkpointId: string): boolean {
  return getCheckpointContent(checkpointId) !== undefined;
}

/**
 * Get checkpoint by phase and checkpoint number
 */
export function getCheckpointByNumber(phaseNumber: number, checkpointNumber: number): WalkthroughCheckpoint | undefined {
  const phaseCheckpoints = getPhaseCheckpoints(phaseNumber);
  return phaseCheckpoints.find(cp => cp.checkpoint === checkpointNumber);
}

// ============================================================================
// REGION-SPECIFIC CONTENT
// ============================================================================

/**
 * Get all checkpoints for a specific region
 */
export function getRegionCheckpoints(region: WalkthroughRegion): WalkthroughCheckpoint[] {
  switch (region) {
    case 'USA':
      return USA_ALL_CHECKPOINTS;
    // Future regions:
    // case 'EU': return EU_ALL_CHECKPOINTS;
    // case 'UK': return UK_ALL_CHECKPOINTS;
    default:
      return ALL_CHECKPOINTS; // Fall back to generic
  }
}

/**
 * Get checkpoints for a phase in a specific region
 */
export function getRegionPhaseCheckpoints(
  region: WalkthroughRegion,
  phaseNumber: number
): WalkthroughCheckpoint[] {
  switch (region) {
    case 'USA':
      return getUSAPhaseCheckpoints(phaseNumber);
    default:
      return getPhaseCheckpoints(phaseNumber);
  }
}

/**
 * Get a specific checkpoint by phase and number for a region
 */
export function getRegionCheckpointByNumber(
  region: WalkthroughRegion,
  phaseNumber: number,
  checkpointNumber: number
): WalkthroughCheckpoint | undefined {
  switch (region) {
    case 'USA':
      return getUSACheckpointByNumber(phaseNumber, checkpointNumber);
    default:
      return getCheckpointByNumber(phaseNumber, checkpointNumber);
  }
}

// Export USA-specific data for direct access
export { USA_ALL_CHECKPOINTS, USA_DATA_CENTER_STATES, USA_FEDERAL_AGENCIES };

// Supported regions (for UI dropdown)
export const SUPPORTED_REGIONS: { code: WalkthroughRegion; name: string; available: boolean }[] = [
  { code: 'USA', name: 'United States', available: true },
  { code: 'EU', name: 'European Union', available: false },
  { code: 'UK', name: 'United Kingdom', available: false },
  { code: 'APAC', name: 'Asia-Pacific', available: false },
  { code: 'LATAM', name: 'Latin America', available: false },
  { code: 'MEA', name: 'Middle East & Africa', available: false },
  { code: 'generic', name: 'Generic (International)', available: true },
];
