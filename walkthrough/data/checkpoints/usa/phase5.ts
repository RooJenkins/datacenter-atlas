/**
 * USA Phase 5: Power Infrastructure & Utilities
 * Combined checkpoints for federal and state regulatory requirements
 */

import { WalkthroughCheckpoint } from '../../../types/index';
import { USA_PHASE_5_CHECKPOINTS_PART1 } from './phase5_part1';
import { USA_PHASE_5_CHECKPOINTS_PART2 } from './phase5_part2';

export const USA_PHASE_5_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_5_CHECKPOINTS_PART1,
  ...USA_PHASE_5_CHECKPOINTS_PART2,
];
