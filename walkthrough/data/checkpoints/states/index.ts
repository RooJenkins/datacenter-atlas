/**
 * State-Specific Data Center Walkthrough Index
 *
 * This module exports all 50 US state-specific walkthroughs, each containing
 * detailed guidance on state laws, regulations, politics, incentives, and
 * nuances for data center development.
 */

import { WalkthroughCheckpoint, USState, USRegion, US_STATE_NAMES, US_STATES_BY_REGION } from '../../../types/index';

// Import state walkthroughs by region
// Northeast
import { MAINE_CHECKPOINTS } from './northeast/maine';
import { NEW_HAMPSHIRE_CHECKPOINTS } from './northeast/new_hampshire';
import { VERMONT_CHECKPOINTS } from './northeast/vermont';
import { MASSACHUSETTS_CHECKPOINTS } from './northeast/massachusetts';
import { RHODE_ISLAND_CHECKPOINTS } from './northeast/rhode_island';
import { CONNECTICUT_CHECKPOINTS } from './northeast/connecticut';
import { NEW_YORK_CHECKPOINTS } from './northeast/new_york';
import { NEW_JERSEY_CHECKPOINTS } from './northeast/new_jersey';
import { PENNSYLVANIA_CHECKPOINTS } from './northeast/pennsylvania';

// Southeast
import { DELAWARE_CHECKPOINTS } from './southeast/delaware';
import { MARYLAND_CHECKPOINTS } from './southeast/maryland';
import { VIRGINIA_CHECKPOINTS } from './southeast/virginia';
import { WEST_VIRGINIA_CHECKPOINTS } from './southeast/west_virginia';
import { NORTH_CAROLINA_CHECKPOINTS } from './southeast/north_carolina';
import { SOUTH_CAROLINA_CHECKPOINTS } from './southeast/south_carolina';
import { GEORGIA_CHECKPOINTS } from './southeast/georgia';
import { FLORIDA_CHECKPOINTS } from './southeast/florida';
import { KENTUCKY_CHECKPOINTS } from './southeast/kentucky';
import { TENNESSEE_CHECKPOINTS } from './southeast/tennessee';
import { ALABAMA_CHECKPOINTS } from './southeast/alabama';
import { MISSISSIPPI_CHECKPOINTS } from './southeast/mississippi';
import { LOUISIANA_CHECKPOINTS } from './southeast/louisiana';
import { ARKANSAS_CHECKPOINTS } from './southeast/arkansas';

// Midwest
import { OHIO_CHECKPOINTS } from './midwest/ohio';
import { INDIANA_CHECKPOINTS } from './midwest/indiana';
import { ILLINOIS_CHECKPOINTS } from './midwest/illinois';
import { MICHIGAN_CHECKPOINTS } from './midwest/michigan';
import { WISCONSIN_CHECKPOINTS } from './midwest/wisconsin';
import { MINNESOTA_CHECKPOINTS } from './midwest/minnesota';
import { IOWA_CHECKPOINTS } from './midwest/iowa';
import { MISSOURI_CHECKPOINTS } from './midwest/missouri';
import { NORTH_DAKOTA_CHECKPOINTS } from './midwest/north_dakota';
import { SOUTH_DAKOTA_CHECKPOINTS } from './midwest/south_dakota';
import { NEBRASKA_CHECKPOINTS } from './midwest/nebraska';
import { KANSAS_CHECKPOINTS } from './midwest/kansas';

// Southwest
import { TEXAS_CHECKPOINTS } from './southwest/texas';
import { OKLAHOMA_CHECKPOINTS } from './southwest/oklahoma';
import { NEW_MEXICO_CHECKPOINTS } from './southwest/new_mexico';
import { ARIZONA_CHECKPOINTS } from './southwest/arizona';

// Mountain
import { COLORADO_CHECKPOINTS } from './mountain/colorado';
import { UTAH_CHECKPOINTS } from './mountain/utah';
import { NEVADA_CHECKPOINTS } from './mountain/nevada';
import { WYOMING_CHECKPOINTS } from './mountain/wyoming';
import { MONTANA_CHECKPOINTS } from './mountain/montana';
import { IDAHO_CHECKPOINTS } from './mountain/idaho';

// Pacific
import { WASHINGTON_CHECKPOINTS } from './pacific/washington';
import { OREGON_CHECKPOINTS } from './pacific/oregon';
import { CALIFORNIA_CHECKPOINTS } from './pacific/california';
import { ALASKA_CHECKPOINTS } from './pacific/alaska';
import { HAWAII_CHECKPOINTS } from './pacific/hawaii';

// Map of state to checkpoints
export const STATE_CHECKPOINTS: Record<USState, WalkthroughCheckpoint[]> = {
  // Northeast
  maine: MAINE_CHECKPOINTS,
  new_hampshire: NEW_HAMPSHIRE_CHECKPOINTS,
  vermont: VERMONT_CHECKPOINTS,
  massachusetts: MASSACHUSETTS_CHECKPOINTS,
  rhode_island: RHODE_ISLAND_CHECKPOINTS,
  connecticut: CONNECTICUT_CHECKPOINTS,
  new_york: NEW_YORK_CHECKPOINTS,
  new_jersey: NEW_JERSEY_CHECKPOINTS,
  pennsylvania: PENNSYLVANIA_CHECKPOINTS,

  // Southeast
  delaware: DELAWARE_CHECKPOINTS,
  maryland: MARYLAND_CHECKPOINTS,
  virginia: VIRGINIA_CHECKPOINTS,
  west_virginia: WEST_VIRGINIA_CHECKPOINTS,
  north_carolina: NORTH_CAROLINA_CHECKPOINTS,
  south_carolina: SOUTH_CAROLINA_CHECKPOINTS,
  georgia: GEORGIA_CHECKPOINTS,
  florida: FLORIDA_CHECKPOINTS,
  kentucky: KENTUCKY_CHECKPOINTS,
  tennessee: TENNESSEE_CHECKPOINTS,
  alabama: ALABAMA_CHECKPOINTS,
  mississippi: MISSISSIPPI_CHECKPOINTS,
  louisiana: LOUISIANA_CHECKPOINTS,
  arkansas: ARKANSAS_CHECKPOINTS,

  // Midwest
  ohio: OHIO_CHECKPOINTS,
  indiana: INDIANA_CHECKPOINTS,
  illinois: ILLINOIS_CHECKPOINTS,
  michigan: MICHIGAN_CHECKPOINTS,
  wisconsin: WISCONSIN_CHECKPOINTS,
  minnesota: MINNESOTA_CHECKPOINTS,
  iowa: IOWA_CHECKPOINTS,
  missouri: MISSOURI_CHECKPOINTS,
  north_dakota: NORTH_DAKOTA_CHECKPOINTS,
  south_dakota: SOUTH_DAKOTA_CHECKPOINTS,
  nebraska: NEBRASKA_CHECKPOINTS,
  kansas: KANSAS_CHECKPOINTS,

  // Southwest
  texas: TEXAS_CHECKPOINTS,
  oklahoma: OKLAHOMA_CHECKPOINTS,
  new_mexico: NEW_MEXICO_CHECKPOINTS,
  arizona: ARIZONA_CHECKPOINTS,

  // Mountain
  colorado: COLORADO_CHECKPOINTS,
  utah: UTAH_CHECKPOINTS,
  nevada: NEVADA_CHECKPOINTS,
  wyoming: WYOMING_CHECKPOINTS,
  montana: MONTANA_CHECKPOINTS,
  idaho: IDAHO_CHECKPOINTS,

  // Pacific
  washington: WASHINGTON_CHECKPOINTS,
  oregon: OREGON_CHECKPOINTS,
  california: CALIFORNIA_CHECKPOINTS,
  alaska: ALASKA_CHECKPOINTS,
  hawaii: HAWAII_CHECKPOINTS,
};

// Get checkpoints for a specific state
export function getStateCheckpoints(state: USState): WalkthroughCheckpoint[] {
  return STATE_CHECKPOINTS[state] || [];
}

// Get all states in a region
export function getStatesInRegion(region: USRegion): USState[] {
  return US_STATES_BY_REGION[region];
}

// Get state display name
export function getStateDisplayName(state: USState): string {
  return US_STATE_NAMES[state];
}

// Get region for a state
export function getStateRegion(state: USState): USRegion | null {
  for (const [region, states] of Object.entries(US_STATES_BY_REGION)) {
    if (states.includes(state)) {
      return region as USRegion;
    }
  }
  return null;
}

// Region display names
export const REGION_DISPLAY_NAMES: Record<USRegion, string> = {
  northeast: 'Northeast',
  southeast: 'Southeast',
  midwest: 'Midwest',
  southwest: 'Southwest',
  mountain: 'Mountain West',
  pacific: 'Pacific',
};
