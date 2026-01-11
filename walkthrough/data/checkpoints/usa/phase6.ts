/**
 * USA Phase 6: Construction & Commissioning
 * Combined checkpoints for federal and state regulatory requirements
 */

import { WalkthroughCheckpoint } from '../../../types/index';
import { USA_PHASE_6_CHECKPOINTS_PART1 } from './phase6_part1';
import { USA_PHASE_6_CHECKPOINTS_PART2 } from './phase6_part2';

export const USA_PHASE_6_CHECKPOINTS: WalkthroughCheckpoint[] = [
  ...USA_PHASE_6_CHECKPOINTS_PART1,
  ...USA_PHASE_6_CHECKPOINTS_PART2,
];
