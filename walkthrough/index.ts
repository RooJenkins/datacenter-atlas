/**
 * Data Center Walkthrough System
 *
 * A comprehensive 7-phase, 36-checkpoint guide to building a data center,
 * from market analysis through operations and go-live.
 */

// Main page component
export { default as WalkthroughPage } from './WalkthroughPage';

// Types
export * from './types';
export type { WalkthroughPhase, CheckpointMetadata } from './constants';

// Constants and helpers
export {
  WALKTHROUGH_PHASES,
  CHECKPOINT_METADATA,
  getPhaseById,
  getCheckpointById,
  getCheckpointsByPhase,
  getPhaseNumberFromCheckpointId,
} from './constants';

// Components
export { default as WalkthroughNav } from './components/WalkthroughNav';
export { default as CheckpointContent } from './components/CheckpointContent';
export { ProgressTracker } from './components/ProgressTracker';
export { Glossary } from './components/Glossary';

// Data
export { glossaryTerms, glossaryCategories } from './data/glossary';
