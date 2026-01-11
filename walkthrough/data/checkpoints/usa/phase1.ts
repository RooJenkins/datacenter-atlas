/**
 * USA Phase 1: Strategic Planning & Site Selection
 * Combined checkpoints for federal and state regulatory requirements
 */

import { WalkthroughCheckpoint } from '../../../types/index';
import { USA_PHASE_1_CHECKPOINTS_PART1 } from './phase1_part1';
import { USA_PHASE_1_CHECKPOINTS_PART2 } from './phase1_part2';

export const USA_PHASE_1_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_1_CHECKPOINTS_PART1,
  ...USA_PHASE_1_CHECKPOINTS_PART2,
];
