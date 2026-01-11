/**
 * USA Phase 4: Permitting & Approvals
 * Combined checkpoints for federal and state regulatory requirements
 */

import { WalkthroughCheckpoint } from '../../../types/index';
import { USA_PHASE_4_CHECKPOINTS_PART1 } from './phase4_part1';
import { USA_PHASE_4_CHECKPOINTS_PART2 } from './phase4_part2';

export const USA_PHASE_4_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_4_CHECKPOINTS_PART1,
  ...USA_PHASE_4_CHECKPOINTS_PART2,
];
