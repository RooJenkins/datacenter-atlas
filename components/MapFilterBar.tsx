import React, { useState } from 'react';
import { Activity, Zap, Building2, Users, Brain, ChevronRight } from 'lucide-react';
import { STATUS_COLORS, OWNER_COLORS } from '../types';

interface MapFilterBarProps {
  isDarkMode: boolean;
  filterStatus: string[];
  setFilterStatus: (v: string[]) => void;
  filterType: string[];
  setFilterType: (v: string[]) => void;
  filterOwner: string[];
  setFilterOwner: (v: string[]) => void;
  filterCapacity: string[];
  setFilterCapacity: (v: string[]) => void;
  filterAIOnly: boolean;
  setFilterAIOnly: (v: boolean) => void;
  availableOwners: string[];
}

type FilterCategory = 'status' | 'capacity' | 'type' | 'owner' | null;

const MapFilterBar: React.FC<MapFilterBarProps> = ({
  isDarkMode,
  filterStatus,
  setFilterStatus,
  filterType,
  setFilterType,
  filterOwner,
  setFilterOwner,
  filterCapacity,
  setFilterCapacity,
  filterAIOnly,
  setFilterAIOnly,
  availableOwners,
}) => {
  const [expandedCategory, setExpandedCategory] = useState<FilterCategory>(null);

  const glassPanelStyle = isDarkMode
    ? "bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 shadow-2xl"
    : "bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-2xl";

  const statusOptions = [
    { value: 'operational', label: 'Operational', color: STATUS_COLORS.operational },
    { value: 'construction', label: 'Construction', color: STATUS_COLORS.construction },
    { value: 'planned', label: 'Planned', color: STATUS_COLORS.planned },
    { value: 'decommissioned', label: 'Decommissioned', color: STATUS_COLORS.decommissioned },
  ];

  const capacityOptions = [
    { value: 'small', label: '<50 MW', color: '#94a3b8' },
    { value: 'medium', label: '50-200 MW', color: '#60a5fa' },
    { value: 'large', label: '200-500 MW', color: '#a78bfa' },
    { value: 'mega', label: '500+ MW', color: '#f472b6' },
  ];

  const typeOptions = [
    { value: 'hyperscale', label: 'Hyperscale', color: '#8b5cf6' },
    { value: 'colocation', label: 'Colocation', color: '#06b6d4' },
    { value: 'enterprise', label: 'Enterprise', color: '#10b981' },
    { value: 'edge', label: 'Edge', color: '#f59e0b' },
    { value: 'government', label: 'Government', color: '#6366f1' },
  ];

  const topOwners = availableOwners.slice(0, 8);

  const toggleFilter = (current: string[], value: string, setter: (v: string[]) => void) => {
    if (current.includes(value)) {
      setter(current.filter(v => v !== value));
    } else {
      setter([...current, value]);
    }
  };

  const toggleCategory = (category: FilterCategory) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const getActiveCount = (category: FilterCategory): number => {
    switch (category) {
      case 'status': return filterStatus.length;
      case 'capacity': return filterCapacity.length;
      case 'type': return filterType.length;
      case 'owner': return filterOwner.length;
      default: return 0;
    }
  };

  const categories = [
    { id: 'status' as FilterCategory, label: 'Status', icon: Activity, options: statusOptions, current: filterStatus, setter: setFilterStatus },
    { id: 'capacity' as FilterCategory, label: 'Capacity', icon: Zap, options: capacityOptions, current: filterCapacity, setter: setFilterCapacity },
    { id: 'type' as FilterCategory, label: 'Type', icon: Building2, options: typeOptions, current: filterType, setter: setFilterType },
    { id: 'owner' as FilterCategory, label: 'Owner', icon: Users, options: topOwners.map(o => ({ value: o, label: o, color: OWNER_COLORS[o] || '#6366f1' })), current: filterOwner, setter: setFilterOwner },
  ];

  return (
    <div className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex flex-col space-y-2">
      {/* AI Only Toggle */}
      <button
        onClick={() => setFilterAIOnly(!filterAIOnly)}
        className={`${glassPanelStyle} px-4 py-2.5 rounded-full flex items-center space-x-2 transition-all ${
          filterAIOnly
            ? 'ring-2 ring-purple-500 bg-gradient-to-r from-purple-500/20 to-pink-500/20'
            : 'hover:bg-slate-100/50 dark:hover:bg-slate-800/50'
        }`}
      >
        <Brain size={16} className={filterAIOnly ? 'text-purple-500' : 'text-slate-500 dark:text-slate-400'} />
        <span className={`text-sm font-medium ${filterAIOnly ? 'text-purple-500' : 'text-slate-600 dark:text-slate-400'}`}>
          AI Only
        </span>
      </button>

      {/* Category Pills */}
      {categories.map((cat) => {
        const isExpanded = expandedCategory === cat.id;
        const activeCount = getActiveCount(cat.id);
        const Icon = cat.icon;

        return (
          <div key={cat.id} className="relative">
            {/* Main Category Pill */}
            <button
              onClick={() => toggleCategory(cat.id)}
              className={`${glassPanelStyle} px-4 py-2.5 rounded-full flex items-center space-x-2 transition-all ${
                activeCount > 0 || isExpanded
                  ? 'ring-2 ring-blue-500'
                  : 'hover:bg-slate-100/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Icon size={16} className={activeCount > 0 ? 'text-blue-500' : 'text-slate-500 dark:text-slate-400'} />
              <span className={`text-sm font-medium ${activeCount > 0 ? 'text-blue-500' : 'text-slate-600 dark:text-slate-400'}`}>
                {cat.label}
              </span>
              {activeCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold">
                  {activeCount}
                </span>
              )}
              <ChevronRight
                size={14}
                className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
              />
            </button>

            {/* Expanded Sub-options */}
            {isExpanded && (
              <div className="absolute left-full ml-2 top-0 flex flex-wrap gap-1.5 max-w-[280px] animate-in slide-in-from-left-2 duration-150">
                {cat.options.map((opt) => {
                  const isActive = cat.current.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => toggleFilter(cat.current, opt.value, cat.setter)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                        isActive
                          ? 'text-white shadow-lg'
                          : `${glassPanelStyle} text-slate-600 dark:text-slate-400 hover:scale-105`
                      }`}
                      style={isActive ? { backgroundColor: opt.color } : {}}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MapFilterBar;
