import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Building2,
  FileSearch,
  Pencil,
  FileCheck,
  Zap,
  HardHat,
  Settings,
  Circle,
  CheckCircle2,
  Clock,
  AlertCircle,
  Menu,
  X,
} from 'lucide-react';

// Import types
import { CheckpointStatus } from '../types';

interface WalkthroughNavProps {
  currentPhase: number;
  currentCheckpoint: number;
  onSelectCheckpoint: (phaseId: number, checkpointId: number) => void;
  progress: Record<string, CheckpointStatus>;
  isDarkMode: boolean;
}

interface Phase {
  id: number;
  title: string;
  duration: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  checkpoints: Checkpoint[];
}

interface Checkpoint {
  id: number;
  title: string;
}

// Phase and checkpoint structure based on WALKTHROUGH_PLAN.md
const PHASES: Phase[] = [
  {
    id: 1,
    title: 'Market Analysis & Site Selection',
    duration: '3-6 months',
    icon: Building2,
    checkpoints: [
      { id: 1, title: 'Market Demand Assessment' },
      { id: 2, title: 'Site Identification & Screening' },
      { id: 3, title: 'Power Availability Analysis' },
      { id: 4, title: 'Network Connectivity Assessment' },
      { id: 5, title: 'Preliminary Financial Modeling' },
    ],
  },
  {
    id: 2,
    title: 'Site Control & Due Diligence',
    duration: '3-6 months',
    icon: FileSearch,
    checkpoints: [
      { id: 1, title: 'Land Acquisition Strategy' },
      { id: 2, title: 'Environmental Due Diligence (Phase I/II ESA)' },
      { id: 3, title: 'Geotechnical & Civil Studies' },
      { id: 4, title: 'Title, Survey & Easements' },
      { id: 5, title: 'Zoning & Land Use Entitlements' },
    ],
  },
  {
    id: 3,
    title: 'Design & Engineering',
    duration: '6-12 months',
    icon: Pencil,
    checkpoints: [
      { id: 1, title: 'Facility Master Planning' },
      { id: 2, title: 'Electrical Infrastructure Design' },
      { id: 3, title: 'Mechanical/Cooling System Design' },
      { id: 4, title: 'Structural & Civil Engineering' },
      { id: 5, title: 'Security & Life Safety Design' },
      { id: 6, title: 'Sustainability & Efficiency Optimization' },
    ],
  },
  {
    id: 4,
    title: 'Permitting & Approvals',
    duration: '6-18 months',
    icon: FileCheck,
    checkpoints: [
      { id: 1, title: 'Building Permit Applications' },
      { id: 2, title: 'Environmental Permits (Air, Water, Waste)' },
      { id: 3, title: 'Utility Interconnection Agreements' },
      { id: 4, title: 'Fire Marshal & Life Safety Approvals' },
      { id: 5, title: 'Special Use Permits & Variances' },
    ],
  },
  {
    id: 5,
    title: 'Power & Connectivity Infrastructure',
    duration: '6-24 months',
    icon: Zap,
    checkpoints: [
      { id: 1, title: 'Utility Capacity & Substation Planning' },
      { id: 2, title: 'On-Site Power Generation (Backup/Primary)' },
      { id: 3, title: 'Renewable Energy & PPA Procurement' },
      { id: 4, title: 'Fiber & Network Infrastructure' },
      { id: 5, title: 'Energy Storage & Grid Services' },
    ],
  },
  {
    id: 6,
    title: 'Construction & Commissioning',
    duration: '12-24 months',
    icon: HardHat,
    checkpoints: [
      { id: 1, title: 'Contractor Selection & Procurement' },
      { id: 2, title: 'Site Preparation & Civil Works' },
      { id: 3, title: 'Building Shell & Core Construction' },
      { id: 4, title: 'MEP Installation & Fit-Out' },
      { id: 5, title: 'Testing, Commissioning & Certification' },
      { id: 6, title: 'Punch List & Substantial Completion' },
    ],
  },
  {
    id: 7,
    title: 'Operations & Go-Live',
    duration: '3-6 months',
    icon: Settings,
    checkpoints: [
      { id: 1, title: 'Operations Team & Training' },
      { id: 2, title: 'DCIM & Monitoring Systems' },
      { id: 3, title: 'Security & Compliance Certification' },
      { id: 4, title: 'Customer Onboarding & SLAs' },
      { id: 5, title: 'Ongoing Optimization & Expansion Planning' },
    ],
  },
];

const WalkthroughNav: React.FC<WalkthroughNavProps> = ({
  currentPhase,
  currentCheckpoint,
  onSelectCheckpoint,
  progress,
  isDarkMode,
}) => {
  const [expandedPhases, setExpandedPhases] = useState<Set<number>>(new Set([currentPhase]));
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const glassPanelStyle = isDarkMode
    ? 'bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl'
    : 'bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-2xl';

  const togglePhase = (phaseId: number) => {
    const newExpanded = new Set(expandedPhases);
    if (newExpanded.has(phaseId)) {
      newExpanded.delete(phaseId);
    } else {
      newExpanded.add(phaseId);
    }
    setExpandedPhases(newExpanded);
  };

  // Calculate progress per phase
  const phaseProgress = useMemo(() => {
    const progressMap: Record<number, { complete: number; total: number; percentage: number }> = {};

    PHASES.forEach(phase => {
      let complete = 0;
      const total = phase.checkpoints.length;

      phase.checkpoints.forEach(checkpoint => {
        const key = `${phase.id}-${checkpoint.id}`;
        if (progress[key] === 'complete') {
          complete++;
        }
      });

      progressMap[phase.id] = {
        complete,
        total,
        percentage: Math.round((complete / total) * 100),
      };
    });

    return progressMap;
  }, [progress]);

  // Get status icon
  const getStatusIcon = (status: CheckpointStatus) => {
    switch (status) {
      case 'complete':
        return <CheckCircle2 size={16} className="text-green-500" />;
      case 'in_progress':
        return <Clock size={16} className="text-blue-500" />;
      case 'blocked':
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return <Circle size={16} className="text-slate-400 dark:text-slate-600" />;
    }
  };

  // Get checkpoint status
  const getCheckpointStatus = (phaseId: number, checkpointId: number): CheckpointStatus => {
    const key = `${phaseId}-${checkpointId}`;
    return progress[key] || 'not_started';
  };

  const navContent = (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg text-slate-900 dark:text-white">
            Project Walkthrough
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            7 Phases • 36 Checkpoints
          </p>
        </div>
        {isMobileOpen && (
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={20} className="text-slate-500" />
          </button>
        )}
      </div>

      {/* Phases List */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3">
        {PHASES.map(phase => {
          const PhaseIcon = phase.icon;
          const isExpanded = expandedPhases.has(phase.id);
          const isCurrentPhase = phase.id === currentPhase;
          const phaseStats = phaseProgress[phase.id];

          return (
            <div key={phase.id} className="space-y-2">
              {/* Phase Header */}
              <button
                onClick={() => togglePhase(phase.id)}
                className={`w-full p-3 rounded-xl transition-all ${
                  isCurrentPhase
                    ? 'bg-blue-500/10 dark:bg-blue-500/20 border border-blue-500/30'
                    : 'bg-slate-100/50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1 text-left">
                    <div
                      className={`p-2 rounded-lg ${
                        isCurrentPhase
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <PhaseIcon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span
                          className={`text-xs font-bold ${
                            isCurrentPhase
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-slate-500 dark:text-slate-500'
                          }`}
                        >
                          PHASE {phase.id}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-600">•</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {phase.duration}
                        </span>
                      </div>
                      <h3
                        className={`text-sm font-semibold mt-1 ${
                          isCurrentPhase
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {phase.title}
                      </h3>

                      {/* Progress Bar */}
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-500 dark:text-slate-400">
                            {phaseStats.complete} of {phaseStats.total} complete
                          </span>
                          <span className="font-bold text-slate-600 dark:text-slate-300">
                            {phaseStats.percentage}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                            style={{ width: `${phaseStats.percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="ml-2">
                    {isExpanded ? (
                      <ChevronDown size={20} className="text-slate-400" />
                    ) : (
                      <ChevronRight size={20} className="text-slate-400" />
                    )}
                  </div>
                </div>
              </button>

              {/* Checkpoints List */}
              {isExpanded && (
                <div className="ml-6 space-y-1 animate-in slide-in-from-top duration-200">
                  {phase.checkpoints.map(checkpoint => {
                    const status = getCheckpointStatus(phase.id, checkpoint.id);
                    const isCurrentCheckpoint =
                      phase.id === currentPhase && checkpoint.id === currentCheckpoint;

                    return (
                      <button
                        key={checkpoint.id}
                        onClick={() => onSelectCheckpoint(phase.id, checkpoint.id)}
                        className={`w-full p-3 rounded-lg flex items-start space-x-3 transition-all text-left ${
                          isCurrentCheckpoint
                            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                            : status === 'complete'
                            ? 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30'
                            : status === 'in_progress'
                            ? 'bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30'
                            : status === 'blocked'
                            ? 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          {isCurrentCheckpoint ? (
                            <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-blue-500" />
                            </div>
                          ) : (
                            getStatusIcon(status)
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <span
                              className={`text-xs font-bold ${
                                isCurrentCheckpoint
                                  ? 'text-white/80'
                                  : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {phase.id}.{checkpoint.id}
                            </span>
                          </div>
                          <p
                            className={`text-sm font-medium mt-0.5 ${
                              isCurrentCheckpoint
                                ? 'text-white'
                                : status === 'complete'
                                ? 'text-green-700 dark:text-green-300'
                                : status === 'in_progress'
                                ? 'text-blue-700 dark:text-blue-300'
                                : status === 'blocked'
                                ? 'text-red-700 dark:text-red-300'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {checkpoint.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className={`lg:hidden fixed top-24 left-4 z-40 ${glassPanelStyle} p-3 rounded-full`}
      >
        <Menu size={20} className="text-slate-600 dark:text-slate-400" />
      </button>

      {/* Desktop Sidebar */}
      <div className={`hidden lg:block fixed left-6 top-24 bottom-6 w-80 ${glassPanelStyle} rounded-2xl z-30 overflow-hidden`}>
        {navContent}
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <>
          {/* Backdrop */}
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40 animate-in fade-in duration-200"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Drawer */}
          <div className={`lg:hidden fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] ${glassPanelStyle} z-50 animate-in slide-in-from-left duration-300`}>
            {navContent}
          </div>
        </>
      )}
    </>
  );
};

export default WalkthroughNav;
