/**
 * USA Phase 3: Design & Engineering
 * Combined checkpoints for federal and state regulatory requirements
 */

import { WalkthroughCheckpoint } from '../../../types/index';
import { USA_PHASE_3_CHECKPOINTS_PART1 } from './phase3_part1';
import { USA_PHASE_3_CHECKPOINTS_PART2 } from './phase3_part2';

export const USA_PHASE_3_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_3_CHECKPOINTS_PART1,
  ...USA_PHASE_3_CHECKPOINTS_PART2,
];
