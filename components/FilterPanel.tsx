import React from 'react';
import { Filter, X, Brain, Cpu } from 'lucide-react';
import { STATUS_COLORS, FACILITY_TYPE_LABELS, OWNER_COLORS } from '../types';

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  filterStatus: string[];
  setFilterStatus: (v: string[]) => void;
  filterType: string[];
  setFilterType: (v: string[]) => void;
  filterOwner: string[];
  setFilterOwner: (v: string[]) => void;
  filterAIOnly: boolean;
  setFilterAIOnly: (v: boolean) => void;
  availableOwners: string[];
  totalCount: number;
  filteredCount: number;
  aiCount: number;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  isOpen,
  onClose,
  isDarkMode,
  filterStatus,
  setFilterStatus,
  filterType,
  setFilterType,
  filterOwner,
  setFilterOwner,
  filterAIOnly,
  setFilterAIOnly,
  availableOwners,
  totalCount,
  filteredCount,
  aiCount,
}) => {
  if (!isOpen) return null;

  const glassPanelStyle = isDarkMode
    ? "bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-2xl"
    : "bg-white/95 backdrop-blur-xl border border-slate-200/50 shadow-2xl";

  const statusOptions = [
    { value: 'operational', label: 'Operational' },
    { value: 'construction', label: 'Under Construction' },
    { value: 'planned', label: 'Planned' },
    { value: 'decommissioned', label: 'Decommissioned' },
  ];

  const typeOptions = [
    { value: 'hyperscale', label: 'Hyperscale' },
    { value: 'colocation', label: 'Colocation' },
    { value: 'enterprise', label: 'Enterprise' },
    { value: 'edge', label: 'Edge' },
    { value: 'government', label: 'Government' },
    { value: 'unknown', label: 'Unknown' },
  ];

  const toggleFilter = (current: string[], value: string, setter: (v: string[]) => void) => {
    if (current.includes(value)) {
      setter(current.filter(v => v !== value));
    } else {
      setter([...current, value]);
    }
  };

  const clearAll = () => {
    setFilterStatus([]);
    setFilterType([]);
    setFilterOwner([]);
    setFilterAIOnly(false);
  };

  const hasFilters = filterStatus.length > 0 || filterType.length > 0 || filterOwner.length > 0 || filterAIOnly;

  return (
    <div className={`fixed left-4 top-24 w-72 ${glassPanelStyle} rounded-2xl z-40 overflow-hidden animate-in slide-in-from-left duration-200`}>
      {/* Header */}
      <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between">
        <div className="flex items-center">
          <Filter size={16} className="mr-2 text-blue-500" />
          <span className="font-semibold text-slate-900 dark:text-white">Filters</span>
        </div>
        <div className="flex items-center space-x-2">
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-blue-500 hover:text-blue-600 font-medium"
            >
              Clear all
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={16} className="text-slate-500" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-5 max-h-[60vh] overflow-y-auto custom-scrollbar">
        {/* AI Infrastructure Filter */}
        <div>
          <button
            onClick={() => setFilterAIOnly(!filterAIOnly)}
            className={`w-full px-4 py-3 rounded-xl flex items-center justify-between transition-all ${
              filterAIOnly
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <div className="flex items-center">
              <Brain size={18} className="mr-2" />
              <span className="font-medium">AI Infrastructure Only</span>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              filterAIOnly ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-700'
            }`}>
              {aiCount} facilities
            </span>
          </button>
        </div>

        {/* Status Filter */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Status
          </h4>
          <div className="flex flex-wrap gap-2">
            {statusOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => toggleFilter(filterStatus, opt.value, setFilterStatus)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filterStatus.includes(opt.value)
                    ? 'text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
                style={filterStatus.includes(opt.value) ? { backgroundColor: STATUS_COLORS[opt.value] } : {}}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Type Filter */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Facility Type
          </h4>
          <div className="flex flex-wrap gap-2">
            {typeOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => toggleFilter(filterType, opt.value, setFilterType)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filterType.includes(opt.value)
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Owner Filter */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Owner / Operator
          </h4>
          <div className="flex flex-wrap gap-2">
            {availableOwners.slice(0, 15).map(owner => (
              <button
                key={owner}
                onClick={() => toggleFilter(filterOwner, owner, setFilterOwner)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center ${
                  filterOwner.includes(owner)
                    ? 'text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
                style={filterOwner.includes(owner) ? { backgroundColor: OWNER_COLORS[owner] || '#6366f1' } : {}}
              >
                {owner}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Showing <span className="font-bold text-blue-500">{filteredCount}</span> of {totalCount} data centers
        </p>
      </div>
    </div>
  );
};

export default FilterPanel;
