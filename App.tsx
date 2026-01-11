import React, { useState, useMemo, useEffect, lazy, Suspense } from 'react';
import GlobeMap from './components/GlobeMap';
import DataCenterPanel from './components/DataCenterPanel';
import FilterPanel from './components/FilterPanel';
import MapFilterBar from './components/MapFilterBar';
import ResourceOverlay from './components/ResourceOverlay';
import { DATA_CENTERS } from './data/datacenters';
import { DataCenter, STATUS_COLORS } from './types';
import { LocationScore } from './data/location_scoring';
import { Sun, Moon, Filter, Server, Zap, Globe, Database, X, Brain, Cpu, Droplets, MapPin, Layers, BookOpen, ArrowLeft } from 'lucide-react';

// Lazy load the walkthrough page for better initial load time
const WalkthroughPage = lazy(() => import('./walkthrough/WalkthroughPage'));
const StateProfileViewer = lazy(() => import('./walkthrough/StateProfileViewer'));

type AppView = 'atlas' | 'walkthrough' | 'stateProfiles';

const App: React.FC = () => {
  // View state - atlas or walkthrough
  const [currentView, setCurrentView] = useState<AppView>('atlas');

  const [selectedDataCenter, setSelectedDataCenter] = useState<DataCenter | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Filters
  const [filterStatus, setFilterStatus] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<string[]>([]);
  const [filterOwner, setFilterOwner] = useState<string[]>([]);
  const [filterCapacity, setFilterCapacity] = useState<string[]>([]);
  const [filterAIOnly, setFilterAIOnly] = useState(false);

  // Helper to get capacity category
  const getCapacityCategory = (powerMw: number | null | undefined): string => {
    if (!powerMw) return 'small';
    if (powerMw < 50) return 'small';
    if (powerMw < 200) return 'medium';
    if (powerMw < 500) return 'large';
    return 'mega';
  };

  // Resource overlay
  const [activeOverlay, setActiveOverlay] = useState<'none' | 'energy' | 'water' | 'grid' | 'ideal'>('none');
  const [selectedRegion, setSelectedRegion] = useState<LocationScore | null>(null);

  // Apply dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Get unique owners
  const availableOwners = useMemo(() => {
    const owners = new Set<string>();
    DATA_CENTERS.forEach(dc => {
      if (dc.owner) owners.add(dc.owner);
    });
    return Array.from(owners).sort();
  }, []);

  // Count AI facilities
  const aiCount = useMemo(() => {
    return DATA_CENTERS.filter(dc => dc.is_ai_focused).length;
  }, []);

  // Filter data centers
  const filteredDCs = useMemo(() => {
    return DATA_CENTERS.filter(dc => {
      if (filterAIOnly && !dc.is_ai_focused) return false;
      if (filterStatus.length > 0 && !filterStatus.includes(dc.status)) return false;
      if (filterType.length > 0 && !filterType.includes(dc.facility_type)) return false;
      if (filterOwner.length > 0 && !filterOwner.includes(dc.owner || '')) return false;
      if (filterCapacity.length > 0 && !filterCapacity.includes(getCapacityCategory(dc.total_power_mw))) return false;
      return true;
    });
  }, [filterStatus, filterType, filterOwner, filterCapacity, filterAIOnly]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalPower = filteredDCs.reduce((sum, dc) => sum + (dc.total_power_mw || 0), 0);
    const totalH100Eq = filteredDCs.reduce((sum, dc) => sum + (dc.h100_equivalents || 0), 0);
    const byStatus = filteredDCs.reduce((acc, dc) => {
      acc[dc.status] = (acc[dc.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return { totalPower, totalH100Eq, byStatus, count: filteredDCs.length };
  }, [filteredDCs]);

  const glassPanelStyle = isDarkMode
    ? "bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl"
    : "bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-2xl";

  const hasFilters = filterStatus.length > 0 || filterType.length > 0 || filterOwner.length > 0 || filterCapacity.length > 0 || filterAIOnly;

  // Loading fallback for walkthrough
  const LoadingFallback = () => (
    <div className={`fixed inset-0 w-full h-full ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'} flex items-center justify-center`}>
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className={`text-lg ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Loading Project Builder...</p>
      </div>
    </div>
  );

  // Render walkthrough view
  if (currentView === 'walkthrough') {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <WalkthroughPage
          onBackToAtlas={() => setCurrentView('atlas')}
          isDarkMode={isDarkMode}
        />
      </Suspense>
    );
  }

  // Render state profiles view
  if (currentView === 'stateProfiles') {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <StateProfileViewer
          onBack={() => setCurrentView('atlas')}
          isDarkMode={isDarkMode}
        />
      </Suspense>
    );
  }

  // Render atlas view
  return (
    <div className={`fixed inset-0 w-full h-full ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'} overflow-hidden`}>
      {/* Globe */}
      <GlobeMap
        dataCenters={DATA_CENTERS}
        selectedDataCenter={selectedDataCenter}
        onSelectDataCenter={setSelectedDataCenter}
        isDarkMode={isDarkMode}
        filterStatus={filterStatus}
        filterType={filterType}
        filterOwner={filterOwner}
        filterCapacity={filterCapacity}
        filterAIOnly={filterAIOnly}
        activeOverlay={activeOverlay}
        onSelectRegion={setSelectedRegion}
        selectedRegion={selectedRegion}
      />

      {/* Header */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-30">
        <div className={`${glassPanelStyle} p-2 pr-5 rounded-full flex items-center space-x-3`}>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <Database size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg md:text-xl text-slate-900 dark:text-white">
              Data Center Atlas
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Global Infrastructure Map
            </p>
          </div>
          <div className="pl-3 border-l border-slate-200/50 dark:border-slate-700/50 flex items-center space-x-2">
            <button
              onClick={() => setCurrentView('walkthrough')}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium hover:from-purple-600 hover:to-indigo-600 transition-all shadow-lg shadow-purple-500/25"
            >
              <BookOpen size={16} />
              <span className="hidden md:inline">Project Builder</span>
            </button>
            <button
              onClick={() => setCurrentView('stateProfiles')}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg shadow-emerald-500/25"
            >
              <MapPin size={16} />
              <span className="hidden md:inline">State Profiles</span>
            </button>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDarkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-slate-600" />}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6 z-30 flex items-center space-x-3">
        <div className={`${glassPanelStyle} px-4 py-2 rounded-full flex items-center space-x-4`}>
          <div className="flex items-center space-x-2">
            <Server size={16} className="text-blue-500" />
            <span className="text-sm font-bold text-slate-900 dark:text-white">{stats.count}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">facilities</span>
          </div>
          <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
          <div className="flex items-center space-x-2">
            <Zap size={16} className="text-amber-500" />
            <span className="text-sm font-bold text-slate-900 dark:text-white">{Math.round(stats.totalPower).toLocaleString()}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">MW</span>
          </div>
          {stats.totalH100Eq > 0 && (
            <>
              <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
              <div className="flex items-center space-x-2">
                <Cpu size={16} className="text-purple-500" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">{(stats.totalH100Eq / 1000000).toFixed(1)}M</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">H100-eq</span>
              </div>
            </>
          )}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`${glassPanelStyle} p-3 rounded-full transition-all ${showFilters || hasFilters ? 'ring-2 ring-blue-500' : ''}`}
        >
          <Filter size={18} className={hasFilters ? 'text-blue-500' : 'text-slate-600 dark:text-slate-400'} />
        </button>
      </div>

      {/* Resource Overlay Toggle */}
      <div className="absolute top-20 right-4 md:top-24 md:right-6 z-30">
        <div className={`${glassPanelStyle} p-2 rounded-xl flex flex-col space-y-1`}>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 mb-1">Layers</p>
          <button
            onClick={() => {
              setActiveOverlay(activeOverlay === 'energy' ? 'none' : 'energy');
              setSelectedRegion(null);
            }}
            className={`px-3 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              activeOverlay === 'energy'
                ? 'bg-amber-500 text-white'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Zap size={14} />
            <span className="text-xs font-medium">Energy</span>
          </button>
          <button
            onClick={() => {
              setActiveOverlay(activeOverlay === 'water' ? 'none' : 'water');
              setSelectedRegion(null);
            }}
            className={`px-3 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              activeOverlay === 'water'
                ? 'bg-blue-500 text-white'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Droplets size={14} />
            <span className="text-xs font-medium">Water</span>
          </button>
          <button
            onClick={() => {
              setActiveOverlay(activeOverlay === 'grid' ? 'none' : 'grid');
              setSelectedRegion(null);
            }}
            className={`px-3 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              activeOverlay === 'grid'
                ? 'bg-emerald-500 text-white'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Cpu size={14} />
            <span className="text-xs font-medium">Grid</span>
          </button>
          <button
            onClick={() => {
              setActiveOverlay(activeOverlay === 'ideal' ? 'none' : 'ideal');
              setSelectedRegion(null);
            }}
            className={`px-3 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              activeOverlay === 'ideal'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <MapPin size={14} />
            <span className="text-xs font-medium">Ideal Sites</span>
          </button>
        </div>
      </div>

      {/* Map Filter Bar (Left Side) */}
      <MapFilterBar
        isDarkMode={isDarkMode}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        filterType={filterType}
        setFilterType={setFilterType}
        filterOwner={filterOwner}
        setFilterOwner={setFilterOwner}
        filterCapacity={filterCapacity}
        setFilterCapacity={setFilterCapacity}
        filterAIOnly={filterAIOnly}
        setFilterAIOnly={setFilterAIOnly}
        availableOwners={availableOwners}
      />

      {/* Filter Panel (Legacy - hidden by default) */}
      <FilterPanel
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        isDarkMode={isDarkMode}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        filterType={filterType}
        setFilterType={setFilterType}
        filterOwner={filterOwner}
        setFilterOwner={setFilterOwner}
        filterAIOnly={filterAIOnly}
        setFilterAIOnly={setFilterAIOnly}
        availableOwners={availableOwners}
        totalCount={DATA_CENTERS.length}
        filteredCount={filteredDCs.length}
        aiCount={aiCount}
      />

      {/* Legend */}
      <div className="absolute bottom-6 left-6 z-30">
        <div className={`${glassPanelStyle} p-3 rounded-xl`}>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Status</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(STATUS_COLORS).map(([status, color]) => (
              <div key={status} className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">{status}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            Circle size indicates power capacity (MW)
          </p>
        </div>
      </div>

      {/* Active Filters Indicator */}
      {hasFilters && !showFilters && (
        <div className="absolute top-24 left-6 z-30">
          <div className={`${glassPanelStyle} px-3 py-2 rounded-full flex items-center space-x-2`}>
            {filterAIOnly && (
              <span className="flex items-center text-xs text-purple-500 font-medium">
                <Brain size={12} className="mr-1" />
                AI Only
              </span>
            )}
            {(filterStatus.length + filterType.length + filterOwner.length + filterCapacity.length > 0) && (
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {filterStatus.length + filterType.length + filterOwner.length + filterCapacity.length} filters
              </span>
            )}
            <button
              onClick={() => {
                setFilterStatus([]);
                setFilterType([]);
                setFilterOwner([]);
                setFilterCapacity([]);
                setFilterAIOnly(false);
              }}
              className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <X size={12} className="text-slate-500" />
            </button>
          </div>
        </div>
      )}

      {/* Resource Overlay */}
      <ResourceOverlay
        isDarkMode={isDarkMode}
        activeOverlay={activeOverlay}
        selectedRegion={selectedRegion}
        onSelectRegion={setSelectedRegion}
      />

      {/* Data Center Detail Panel */}
      {selectedDataCenter && (
        <DataCenterPanel
          dataCenter={selectedDataCenter}
          onClose={() => setSelectedDataCenter(null)}
          isDarkMode={isDarkMode}
        />
      )}
    </div>
  );
};

export default App;
