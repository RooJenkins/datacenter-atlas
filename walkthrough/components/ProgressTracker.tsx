import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  AlertCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  CheckSquare,
  XCircle,
  Play,
  Ban,
} from 'lucide-react';
import { CheckpointStatus } from '../types';
import { WalkthroughPhase, getCheckpointById } from '../constants';

interface ProgressTrackerProps {
  progress: Record<string, CheckpointStatus>;
  phases: WalkthroughPhase[];
  onStatusChange: (checkpointId: string, status: CheckpointStatus) => void;
  isDarkMode: boolean;
}

interface PhaseProgress {
  phase: WalkthroughPhase;
  completed: number;
  total: number;
  inProgress: number;
  blocked: number;
  notStarted: number;
  percentage: number;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  progress,
  phases,
  onStatusChange,
  isDarkMode,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<string | null>(null);

  // Calculate overall progress and phase breakdowns
  const progressData = useMemo(() => {
    let totalCheckpoints = 0;
    let completedCheckpoints = 0;
    let inProgressCheckpoints = 0;
    let blockedCheckpoints = 0;
    let notStartedCheckpoints = 0;
    let currentCheckpoint: string | null = null;

    const phaseProgressList: PhaseProgress[] = phases.map((phase) => {
      let phaseCompleted = 0;
      let phaseInProgress = 0;
      let phaseBlocked = 0;
      let phaseNotStarted = 0;
      const phaseTotal = phase.checkpoints.length;

      phase.checkpoints.forEach((checkpointId) => {
        const status = progress[checkpointId] || 'not_started';
        totalCheckpoints++;

        if (status === 'complete') {
          completedCheckpoints++;
          phaseCompleted++;
        } else if (status === 'in_progress') {
          inProgressCheckpoints++;
          phaseInProgress++;
          if (!currentCheckpoint) {
            currentCheckpoint = checkpointId;
          }
        } else if (status === 'blocked') {
          blockedCheckpoints++;
          phaseBlocked++;
        } else {
          notStartedCheckpoints++;
          phaseNotStarted++;
        }
      });

      return {
        phase,
        completed: phaseCompleted,
        total: phaseTotal,
        inProgress: phaseInProgress,
        blocked: phaseBlocked,
        notStarted: phaseNotStarted,
        percentage: (phaseCompleted / phaseTotal) * 100,
      };
    });

    const overallPercentage = (completedCheckpoints / totalCheckpoints) * 100;

    return {
      overallPercentage,
      totalCheckpoints,
      completedCheckpoints,
      inProgressCheckpoints,
      blockedCheckpoints,
      notStartedCheckpoints,
      currentCheckpoint,
      phaseProgressList,
    };
  }, [progress, phases]);

  // Get status icon
  const getStatusIcon = (status: CheckpointStatus, size: number = 20) => {
    const iconProps = { size };

    switch (status) {
      case 'complete':
        return <CheckCircle2 {...iconProps} className="text-green-500" />;
      case 'in_progress':
        return <Clock {...iconProps} className="text-blue-500" />;
      case 'blocked':
        return <AlertCircle {...iconProps} className="text-yellow-500" />;
      default:
        return <Circle {...iconProps} className="text-gray-400" />;
    }
  };

  // Get status color class
  const getStatusColor = (status: CheckpointStatus): string => {
    switch (status) {
      case 'complete':
        return 'bg-green-500';
      case 'in_progress':
        return 'bg-blue-500';
      case 'blocked':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-300';
    }
  };

  // Handle quick status change
  const handleQuickStatusChange = (checkpointId: string, status: CheckpointStatus) => {
    onStatusChange(checkpointId, status);
    setSelectedCheckpoint(null);
  };

  const currentCheckpointData = progressData.currentCheckpoint
    ? getCheckpointById(progressData.currentCheckpoint)
    : null;

  return (
    <div
      className={`rounded-lg shadow-lg ${
        isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      } overflow-hidden transition-all duration-300`}
    >
      {/* Header with Overall Progress */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Progress Tracker</h2>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>

        {/* Circular Progress Ring */}
        <div className="flex items-center justify-center mb-6">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={isDarkMode ? '#374151' : '#E5E7EB'}
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${progressData.overallPercentage * 2.827} 282.7`}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <div className="text-3xl font-bold">{Math.round(progressData.overallPercentage)}%</div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Complete
              </div>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div
            className={`p-3 rounded-lg ${
              isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <CheckSquare size={16} className="text-green-500" />
              <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Completed
              </span>
            </div>
            <div className="text-xl font-bold">
              {progressData.completedCheckpoints}/{progressData.totalCheckpoints}
            </div>
          </div>

          <div
            className={`p-3 rounded-lg ${
              isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Play size={16} className="text-blue-500" />
              <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Remaining
              </span>
            </div>
            <div className="text-xl font-bold">
              {progressData.totalCheckpoints - progressData.completedCheckpoints}
            </div>
          </div>
        </div>

        {/* Current Checkpoint */}
        {currentCheckpointData && (
          <div
            className={`p-4 rounded-lg border-2 ${
              isDarkMode
                ? 'bg-blue-900/20 border-blue-500/50'
                : 'bg-blue-50 border-blue-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <Clock size={20} className="text-blue-500 mt-0.5" />
              <div className="flex-1">
                <div className={`text-xs font-medium mb-1 ${
                  isDarkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  Currently On
                </div>
                <div className="font-semibold">{currentCheckpointData.title}</div>
                <div className={`text-sm mt-1 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Phase {currentCheckpointData.phaseId.split('-')[1]} - Checkpoint{' '}
                  {currentCheckpointData.number}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blocked Checkpoints Warning */}
        {progressData.blockedCheckpoints > 0 && (
          <div
            className={`mt-4 p-4 rounded-lg border-2 ${
              isDarkMode
                ? 'bg-yellow-900/20 border-yellow-500/50'
                : 'bg-yellow-50 border-yellow-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className="text-yellow-500" />
              <div>
                <div className="font-semibold text-yellow-600 dark:text-yellow-500">
                  {progressData.blockedCheckpoints} Blocked Checkpoint
                  {progressData.blockedCheckpoints > 1 ? 's' : ''}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Requires attention to proceed
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Expanded Phase Breakdown */}
      {isExpanded && (
        <div
          className={`border-t ${
            isDarkMode ? 'border-gray-700' : 'border-gray-200'
          } p-6 space-y-4`}
        >
          <h3 className="text-lg font-bold mb-4">Phase Breakdown</h3>

          {progressData.phaseProgressList.map((phaseProgress) => (
            <div
              key={phaseProgress.phase.id}
              className={`p-4 rounded-lg ${
                isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}
            >
              {/* Phase Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="font-semibold text-sm mb-1">
                    Phase {phaseProgress.phase.number}: {phaseProgress.phase.title}
                  </div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {phaseProgress.completed} of {phaseProgress.total} checkpoints completed
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">
                    {Math.round(phaseProgress.percentage)}%
                  </div>
                </div>
              </div>

              {/* Phase Progress Bar */}
              <div className={`h-2 rounded-full overflow-hidden ${
                isDarkMode ? 'bg-gray-600' : 'bg-gray-200'
              }`}>
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
                  style={{ width: `${phaseProgress.percentage}%` }}
                />
              </div>

              {/* Checkpoint Status Indicators */}
              <div className="flex gap-4 mt-3 text-xs">
                {phaseProgress.completed > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>{phaseProgress.completed} Complete</span>
                  </div>
                )}
                {phaseProgress.inProgress > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>{phaseProgress.inProgress} In Progress</span>
                  </div>
                )}
                {phaseProgress.blocked > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    <span>{phaseProgress.blocked} Blocked</span>
                  </div>
                )}
                {phaseProgress.notStarted > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-gray-400" />
                    <span>{phaseProgress.notStarted} Not Started</span>
                  </div>
                )}
              </div>

              {/* Checkpoint List */}
              <div className="mt-4 space-y-2">
                {phaseProgress.phase.checkpoints.map((checkpointId) => {
                  const checkpoint = getCheckpointById(checkpointId);
                  const status = progress[checkpointId] || 'not_started';
                  const isSelected = selectedCheckpoint === checkpointId;

                  if (!checkpoint) return null;

                  return (
                    <div
                      key={checkpointId}
                      className={`p-3 rounded-lg border ${
                        isDarkMode
                          ? 'bg-gray-800 border-gray-600'
                          : 'bg-white border-gray-200'
                      } transition-all`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          {getStatusIcon(status, 18)}
                          <div className="flex-1">
                            <div className="text-sm font-medium">{checkpoint.title}</div>
                            <div className={`text-xs ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}>
                              Checkpoint {checkpoint.number}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            setSelectedCheckpoint(isSelected ? null : checkpointId)
                          }
                          className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                            isDarkMode
                              ? 'bg-gray-700 hover:bg-gray-600'
                              : 'bg-gray-100 hover:bg-gray-200'
                          }`}
                        >
                          {isSelected ? 'Close' : 'Update'}
                        </button>
                      </div>

                      {/* Quick Status Buttons */}
                      {isSelected && (
                        <div className="mt-3 pt-3 border-t border-gray-300 dark:border-gray-600">
                          <div className="text-xs font-medium mb-2 text-gray-500 dark:text-gray-400">
                            Quick Actions:
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            <button
                              onClick={() =>
                                handleQuickStatusChange(checkpointId, 'not_started')
                              }
                              className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                                status === 'not_started'
                                  ? 'bg-gray-500 text-white'
                                  : isDarkMode
                                  ? 'bg-gray-700 hover:bg-gray-600'
                                  : 'bg-gray-100 hover:bg-gray-200'
                              }`}
                            >
                              <Circle size={14} />
                              Not Started
                            </button>

                            <button
                              onClick={() =>
                                handleQuickStatusChange(checkpointId, 'in_progress')
                              }
                              className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                                status === 'in_progress'
                                  ? 'bg-blue-500 text-white'
                                  : isDarkMode
                                  ? 'bg-gray-700 hover:bg-gray-600'
                                  : 'bg-gray-100 hover:bg-gray-200'
                              }`}
                            >
                              <Clock size={14} />
                              In Progress
                            </button>

                            <button
                              onClick={() =>
                                handleQuickStatusChange(checkpointId, 'complete')
                              }
                              className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                                status === 'complete'
                                  ? 'bg-green-500 text-white'
                                  : isDarkMode
                                  ? 'bg-gray-700 hover:bg-gray-600'
                                  : 'bg-gray-100 hover:bg-gray-200'
                              }`}
                            >
                              <CheckCircle2 size={14} />
                              Complete
                            </button>

                            <button
                              onClick={() =>
                                handleQuickStatusChange(checkpointId, 'blocked')
                              }
                              className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                                status === 'blocked'
                                  ? 'bg-yellow-500 text-white'
                                  : isDarkMode
                                  ? 'bg-gray-700 hover:bg-gray-600'
                                  : 'bg-gray-100 hover:bg-gray-200'
                              }`}
                            >
                              <AlertCircle size={14} />
                              Blocked
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
