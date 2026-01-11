import React, { useMemo } from 'react';
import { LOCATION_SCORES, getScoreColor, getTierLabel, LocationScore } from '../data/location_scoring';
import { Zap, Droplets, Thermometer, Building2, MapPin, TrendingUp, TrendingDown, AlertTriangle, Cpu, Activity } from 'lucide-react';

interface ResourceOverlayProps {
  isDarkMode: boolean;
  activeOverlay: 'none' | 'energy' | 'water' | 'grid' | 'ideal';
  selectedRegion: LocationScore | null;
  onSelectRegion: (region: LocationScore | null) => void;
}

const ResourceOverlay: React.FC<ResourceOverlayProps> = ({
  isDarkMode,
  activeOverlay,
  selectedRegion,
  onSelectRegion,
}) => {
  const glassPanelStyle = isDarkMode
    ? "bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 shadow-2xl"
    : "bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-2xl";

  // Get sorted locations for different views
  const topLocations = useMemo(() => {
    return [...LOCATION_SCORES]
      .sort((a, b) => b.overall_score - a.overall_score)
      .slice(0, 10);
  }, []);

  const challengingLocations = useMemo(() => {
    return [...LOCATION_SCORES]
      .filter(loc => loc.tier === 'challenging' || loc.tier === 'difficult')
      .sort((a, b) => a.overall_score - b.overall_score)
      .slice(0, 5);
  }, []);

  if (activeOverlay === 'none') return null;

  return (
    <>
      {/* Legend Panel */}
      <div className={`absolute bottom-6 right-6 z-30 ${glassPanelStyle} rounded-xl p-4 max-w-xs`}>
        {activeOverlay === 'energy' && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Zap size={16} className="text-amber-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Electricity Prices</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Industrial rates (cents/kWh)</p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{"<8¢"}</span>
                </div>
                <span className="text-xs text-green-600 font-medium">Excellent</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-lime-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">8-10¢</span>
                </div>
                <span className="text-xs text-lime-600 font-medium">Good</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">10-13¢</span>
                </div>
                <span className="text-xs text-yellow-600 font-medium">Moderate</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-orange-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">13-18¢</span>
                </div>
                <span className="text-xs text-orange-600 font-medium">High</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{">18¢"}</span>
                </div>
                <span className="text-xs text-red-600 font-medium">Expensive</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700">
              Click a state or country for details
            </p>
          </div>
        )}

        {activeOverlay === 'water' && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Droplets size={16} className="text-blue-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Water Stress</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Baseline water stress index</p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{"<1.0"}</span>
                </div>
                <span className="text-xs text-green-600 font-medium">Low</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-lime-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">1.0-2.0</span>
                </div>
                <span className="text-xs text-lime-600 font-medium">Low-Medium</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">2.0-3.0</span>
                </div>
                <span className="text-xs text-yellow-600 font-medium">Medium</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-orange-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">3.0-4.0</span>
                </div>
                <span className="text-xs text-orange-600 font-medium">High</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{">4.0"}</span>
                </div>
                <span className="text-xs text-red-600 font-medium">Extreme</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700">
              Click a state or country for details
            </p>
          </div>
        )}

        {activeOverlay === 'grid' && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Activity size={16} className="text-emerald-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Grid Capacity</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Excess electricity availability</p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">Low stress</span>
                </div>
                <span className="text-xs text-green-600 font-medium">Abundant</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-lime-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">Moderate</span>
                </div>
                <span className="text-xs text-lime-600 font-medium">Available</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-orange-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">High stress</span>
                </div>
                <span className="text-xs text-orange-600 font-medium">Limited</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">Critical</span>
                </div>
                <span className="text-xs text-red-600 font-medium">Moratoriums</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-green-600">Green:</span> Fast interconnection, excess capacity
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-red-600">Red:</span> Long queues, potential moratoriums
              </p>
            </div>
          </div>
        )}

        {activeOverlay === 'ideal' && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <MapPin size={16} className="text-purple-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Location Suitability</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Composite score (energy + water + climate + infrastructure)</p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">80-100</span>
                </div>
                <span className="text-xs text-green-600 font-medium">Excellent</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-lime-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">65-79</span>
                </div>
                <span className="text-xs text-lime-600 font-medium">Good</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">50-64</span>
                </div>
                <span className="text-xs text-yellow-600 font-medium">Moderate</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-orange-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">35-49</span>
                </div>
                <span className="text-xs text-orange-600 font-medium">Challenging</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{"<35"}</span>
                </div>
                <span className="text-xs text-red-600 font-medium">Difficult</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700">
              Click a state or country for details
            </p>
          </div>
        )}
      </div>

      {/* Top/Bottom Locations Panel - Only show for ideal overlay */}
      {activeOverlay === 'ideal' && (
        <div className={`absolute left-4 top-44 z-30 ${glassPanelStyle} rounded-xl overflow-hidden max-w-sm`}>
          <div className="p-3 border-b border-slate-200/50 dark:border-slate-700/50">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center">
              <TrendingUp size={14} className="mr-2 text-green-500" />
              Top Locations
            </h3>
          </div>
          <div className="max-h-48 overflow-y-auto custom-scrollbar">
            {topLocations.map((loc, i) => (
              <button
                key={loc.name}
                onClick={() => onSelectRegion(selectedRegion?.name === loc.name ? null : loc)}
                className={`w-full px-3 py-2 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                  selectedRegion?.name === loc.name ? 'bg-blue-50 dark:bg-blue-900/30' : ''
                }`}
              >
                <div className="flex items-center">
                  <span className="text-xs font-bold text-slate-400 w-5">{i + 1}</span>
                  <span className="text-sm text-slate-700 dark:text-slate-300">{loc.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getScoreColor(loc.overall_score) }}
                  />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                    {loc.overall_score}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Challenging Locations */}
          <div className="p-3 border-t border-slate-200/50 dark:border-slate-700/50">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center">
              <AlertTriangle size={14} className="mr-2 text-amber-500" />
              Challenging Areas
            </h3>
          </div>
          <div className="max-h-32 overflow-y-auto custom-scrollbar">
            {challengingLocations.map((loc) => (
              <button
                key={loc.name}
                onClick={() => onSelectRegion(selectedRegion?.name === loc.name ? null : loc)}
                className={`w-full px-3 py-2 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                  selectedRegion?.name === loc.name ? 'bg-blue-50 dark:bg-blue-900/30' : ''
                }`}
              >
                <span className="text-sm text-slate-700 dark:text-slate-300">{loc.name}</span>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getScoreColor(loc.overall_score) }}
                  />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                    {loc.overall_score}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Region Detail */}
      {selectedRegion && (
        <div className={`absolute left-4 bottom-24 z-40 ${glassPanelStyle} rounded-xl p-4 w-80 animate-in slide-in-from-left duration-200`}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">{selectedRegion.name}</h3>
              <span
                className="text-xs font-bold uppercase px-2 py-0.5 rounded-full text-white mt-1 inline-block"
                style={{ backgroundColor: getScoreColor(selectedRegion.overall_score) }}
              >
                {getTierLabel(selectedRegion.tier)}
              </span>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{selectedRegion.overall_score}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Overall Score</p>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-2">
              <div className="flex items-center text-amber-600 dark:text-amber-400 mb-1">
                <Zap size={12} className="mr-1" />
                <span className="text-xs font-medium">Energy</span>
              </div>
              <p className="text-lg font-bold text-amber-700 dark:text-amber-300">{selectedRegion.energy_score}</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2">
              <div className="flex items-center text-blue-600 dark:text-blue-400 mb-1">
                <Droplets size={12} className="mr-1" />
                <span className="text-xs font-medium">Water</span>
              </div>
              <p className="text-lg font-bold text-blue-700 dark:text-blue-300">{selectedRegion.water_score}</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-2">
              <div className="flex items-center text-emerald-600 dark:text-emerald-400 mb-1">
                <Activity size={12} className="mr-1" />
                <span className="text-xs font-medium">Grid</span>
              </div>
              <div className="flex items-center">
                <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{selectedRegion.grid_score}</p>
                <span className="ml-1.5 text-xs px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-800/50 text-emerald-700 dark:text-emerald-300 capitalize">
                  {selectedRegion.grid_stress}
                </span>
              </div>
            </div>
            <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-2">
              <div className="flex items-center text-cyan-600 dark:text-cyan-400 mb-1">
                <Thermometer size={12} className="mr-1" />
                <span className="text-xs font-medium">Climate</span>
              </div>
              <p className="text-lg font-bold text-cyan-700 dark:text-cyan-300">{selectedRegion.climate_score}</p>
            </div>
            <div className="col-span-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg p-2">
              <div className="flex items-center text-purple-600 dark:text-purple-400 mb-1">
                <Building2 size={12} className="mr-1" />
                <span className="text-xs font-medium">Infrastructure</span>
              </div>
              <p className="text-lg font-bold text-purple-700 dark:text-purple-300">{selectedRegion.infrastructure_score}</p>
            </div>
          </div>

          {/* Advantages & Challenges */}
          {selectedRegion.key_advantages.length > 0 && (
            <div className="mb-3">
              <h4 className="text-xs font-bold uppercase text-green-600 dark:text-green-400 mb-1 flex items-center">
                <TrendingUp size={10} className="mr-1" />
                Advantages
              </h4>
              <ul className="space-y-1">
                {selectedRegion.key_advantages.map((adv, i) => (
                  <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start">
                    <span className="text-green-500 mr-1">+</span>
                    {adv}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {selectedRegion.key_challenges.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase text-amber-600 dark:text-amber-400 mb-1 flex items-center">
                <TrendingDown size={10} className="mr-1" />
                Challenges
              </h4>
              <ul className="space-y-1">
                {selectedRegion.key_challenges.map((ch, i) => (
                  <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start">
                    <span className="text-amber-500 mr-1">-</span>
                    {ch}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ResourceOverlay;
