/**
 * USA Phase 7: Operations & Optimization
 * Combined checkpoints for federal and state regulatory requirements
 */

import { WalkthroughCheckpoint } from '../../../types/index';
import { USA_PHASE_7_CHECKPOINTS_PART1 } from './phase7_part1';
import { USA_PHASE_7_CHECKPOINTS_PART2 } from './phase7_part2';

export const USA_PHASE_7_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_7_CHECKPOINTS_PART1,
  ...USA_PHASE_7_CHECKPOINTS_PART2,
];
