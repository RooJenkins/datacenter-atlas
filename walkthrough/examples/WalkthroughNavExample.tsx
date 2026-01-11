import React, { useState } from 'react';
import WalkthroughNav from '../components/WalkthroughNav';
import { CheckpointStatus } from '../types';

/**
 * Example usage of the WalkthroughNav component
 *
 * This demonstrates how to integrate the navigation component
 * with your application state and handle checkpoint selection.
 */
const WalkthroughNavExample: React.FC = () => {
  // Track current position
  const [currentPhase, setCurrentPhase] = useState(1);
  const [currentCheckpoint, setCurrentCheckpoint] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Track progress for all checkpoints
  // Format: "phaseId-checkpointId": status
  const [progress, setProgress] = useState<Record<string, CheckpointStatus>>({
    // Phase 1: Market Analysis & Site Selection
    '1-1': 'complete',
    '1-2': 'complete',
    '1-3': 'in_progress',
    '1-4': 'not_started',
    '1-5': 'not_started',

    // Phase 2: Site Control & Due Diligence
    '2-1': 'not_started',
    '2-2': 'not_started',
    '2-3': 'not_started',
    '2-4': 'not_started',
    '2-5': 'not_started',

    // Phase 3: Design & Engineering
    '3-1': 'not_started',
    '3-2': 'not_started',
    '3-3': 'not_started',
    '3-4': 'not_started',
    '3-5': 'not_started',
    '3-6': 'not_started',

    // Add more phases as needed...
  });

  // Handle checkpoint selection
  const handleSelectCheckpoint = (phaseId: number, checkpointId: number) => {
    console.log(`Selected Phase ${phaseId}, Checkpoint ${checkpointId}`);
    setCurrentPhase(phaseId);
    setCurrentCheckpoint(checkpointId);

    // You could also load checkpoint content here
    // loadCheckpointContent(phaseId, checkpointId);
  };

  // Helper function to update checkpoint status
  const updateCheckpointStatus = (
    phaseId: number,
    checkpointId: number,
    status: CheckpointStatus
  ) => {
    const key = `${phaseId}-${checkpointId}`;
    setProgress(prev => ({
      ...prev,
      [key]: status,
    }));
  };

  // Example: Mark current checkpoint as in progress
  const markInProgress = () => {
    updateCheckpointStatus(currentPhase, currentCheckpoint, 'in_progress');
  };

  // Example: Mark current checkpoint as complete and move to next
  const markCompleteAndNext = () => {
    // Mark current as complete
    updateCheckpointStatus(currentPhase, currentCheckpoint, 'complete');

    // Move to next checkpoint (simplified logic)
    const nextCheckpoint = currentCheckpoint + 1;
    // In a real app, you'd check if this is the last checkpoint in the phase
    setCurrentCheckpoint(nextCheckpoint);
    updateCheckpointStatus(currentPhase, nextCheckpoint, 'in_progress');
  };

  // Example: Mark current checkpoint as blocked
  const markBlocked = () => {
    updateCheckpointStatus(currentPhase, currentCheckpoint, 'blocked');
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      {/* Navigation Component */}
      <WalkthroughNav
        currentPhase={currentPhase}
        currentCheckpoint={currentCheckpoint}
        onSelectCheckpoint={handleSelectCheckpoint}
        progress={progress}
        isDarkMode={isDarkMode}
      />

      {/* Main Content Area */}
      <div className="lg:ml-[360px] p-6">
        {/* Header with dark mode toggle */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Data Center Development Walkthrough
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Phase {currentPhase}, Checkpoint {currentCheckpoint}
            </p>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
          >
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        {/* Example content card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-xl border border-slate-200 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Checkpoint Content
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            This is where your checkpoint content would appear. The WalkthroughNav component
            on the left allows users to navigate through all 7 phases and 36 checkpoints.
          </p>

          {/* Example action buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={markInProgress}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Mark In Progress
            </button>
            <button
              onClick={markCompleteAndNext}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Complete & Next
            </button>
            <button
              onClick={markBlocked}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Mark Blocked
            </button>
          </div>

          {/* Progress summary */}
          <div className="mt-8 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              Overall Progress
            </h3>
            <div className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
              <div>
                Complete:{' '}
                {Object.values(progress).filter(s => s === 'complete').length} checkpoints
              </div>
              <div>
                In Progress:{' '}
                {Object.values(progress).filter(s => s === 'in_progress').length} checkpoints
              </div>
              <div>
                Blocked:{' '}
                {Object.values(progress).filter(s => s === 'blocked').length} checkpoints
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalkthroughNavExample;
