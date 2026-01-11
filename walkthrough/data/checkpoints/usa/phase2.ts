/**
 * USA Phase 2: Land Acquisition & Due Diligence
 * Combined checkpoints for federal and state regulatory requirements
 */

import { WalkthroughCheckpoint } from '../../../types/index';
import { USA_PHASE_2_CHECKPOINTS_PART1 } from './phase2_part1';
import { USA_PHASE_2_CHECKPOINTS_PART2 } from './phase2_part2';

export const USA_PHASE_2_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_2_CHECKPOINTS_PART1,
  ...USA_PHASE_2_CHECKPOINTS_PART2,
];
