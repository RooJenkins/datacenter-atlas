import React from 'react';
import { DataCenter, STATUS_COLORS, FACILITY_TYPE_LABELS, OWNER_COLORS } from '../types';
import { X, MapPin, Zap, Building2, Users, Server, ExternalLink, Calendar, Cpu, Brain, FileText, Droplets, Leaf } from 'lucide-react';

interface DataCenterPanelProps {
  dataCenter: DataCenter;
  onClose: () => void;
  isDarkMode: boolean;
}

const DataCenterPanel: React.FC<DataCenterPanelProps> = ({ dataCenter, onClose, isDarkMode }) => {
  const statusColor = STATUS_COLORS[dataCenter.status] || '#3b82f6';
  const ownerColor = OWNER_COLORS[dataCenter.owner || ''] || '#6366f1';

  // Estimate water usage based on power consumption
  // Typical WUE for evaporative cooling: 1.8 L/kWh
  // Formula: Power (MW) * 24 hours * 1000 (kW/MW) * WUE (L/kWh) / 3.785 (L/gallon)
  const estimateWaterUsage = (powerMW: number, wue: number = 1.8): number => {
    const kWhPerDay = powerMW * 24 * 1000;
    const litersPerDay = kWhPerDay * wue;
    const gallonsPerDay = litersPerDay / 3.785;
    return Math.round(gallonsPerDay);
  };

  const waterUsage = dataCenter.water_usage_gallons_per_day
    || (dataCenter.total_power_mw ? estimateWaterUsage(dataCenter.total_power_mw, dataCenter.wue) : null);

  const isWaterEstimated = !dataCenter.water_usage_gallons_per_day && waterUsage !== null;

  const glassPanelStyle = isDarkMode
    ? "bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 shadow-2xl"
    : "bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-2xl";

  return (
    <div className={`fixed right-0 top-0 h-full w-full md:w-[480px] ${glassPanelStyle} z-50 overflow-hidden flex flex-col animate-in slide-in-from-right duration-300`}>
      {/* Header */}
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-4">
            <div className="flex items-center space-x-2 mb-2 flex-wrap gap-1">
              <span
                className="px-2 py-0.5 text-xs font-bold uppercase rounded-full text-white"
                style={{ backgroundColor: statusColor }}
              >
                {dataCenter.status}
              </span>
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                {FACILITY_TYPE_LABELS[dataCenter.facility_type] || dataCenter.facility_type}
              </span>
              {dataCenter.is_ai_focused && (
                <span className="px-2 py-0.5 text-xs font-bold uppercase rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center">
                  <Brain size={10} className="mr-1" />
                  AI
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {dataCenter.name}
            </h2>
            {dataCenter.owner && (
              <div className="flex items-center mt-2">
                <div
                  className="w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: ownerColor }}
                />
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {dataCenter.owner}
                </span>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={20} className="text-slate-500" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {/* Location */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center">
            <MapPin size={14} className="mr-2" />
            Location
          </h3>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-2">
            {dataCenter.address && (
              <p className="text-sm text-slate-700 dark:text-slate-300">{dataCenter.address}</p>
            )}
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {[dataCenter.city, dataCenter.state_province, dataCenter.country].filter(Boolean).join(', ')}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 font-mono">
              {dataCenter.latitude.toFixed(4)}, {dataCenter.longitude.toFixed(4)}
            </p>
          </div>
        </div>

        {/* Specifications */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center">
            <Server size={14} className="mr-2" />
            Specifications
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {dataCenter.total_power_mw && (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl p-4 border border-amber-100 dark:border-amber-800/30">
                <div className="flex items-center text-amber-600 dark:text-amber-400 mb-1">
                  <Zap size={16} className="mr-1" />
                  <span className="text-xs font-medium uppercase">Power</span>
                </div>
                <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
                  {dataCenter.total_power_mw.toLocaleString()} <span className="text-sm font-normal">MW</span>
                </p>
              </div>
            )}
            {dataCenter.tier_level && (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800/30">
                <div className="flex items-center text-blue-600 dark:text-blue-400 mb-1">
                  <Building2 size={16} className="mr-1" />
                  <span className="text-xs font-medium uppercase">Tier</span>
                </div>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{dataCenter.tier_level}</p>
              </div>
            )}
            {dataCenter.total_area_sqft && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 border border-green-100 dark:border-green-800/30">
                <div className="text-xs font-medium uppercase text-green-600 dark:text-green-400 mb-1">Area</div>
                <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                  {dataCenter.total_area_sqft.toLocaleString()} <span className="text-sm font-normal">sq ft</span>
                </p>
              </div>
            )}
            {dataCenter.h100_equivalents && (
              <div className="bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 rounded-xl p-4 border border-purple-100 dark:border-purple-800/30">
                <div className="flex items-center text-purple-600 dark:text-purple-400 mb-1">
                  <Cpu size={16} className="mr-1" />
                  <span className="text-xs font-medium uppercase">AI Compute</span>
                </div>
                <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                  {Math.round(dataCenter.h100_equivalents / 1000)}K <span className="text-sm font-normal">H100 eq.</span>
                </p>
                {dataCenter.compute_pflops && (
                  <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">
                    {(dataCenter.compute_pflops / 1000).toFixed(1)} ExaFLOPS FP16
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sustainability & Water Usage */}
        {(waterUsage || dataCenter.pue || dataCenter.renewable_percentage || dataCenter.cooling_type) && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center">
              <Leaf size={14} className="mr-2" />
              Sustainability
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {waterUsage && (
                <div className="col-span-2 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-4 border border-cyan-100 dark:border-cyan-800/30">
                  <div className="flex items-center text-cyan-600 dark:text-cyan-400 mb-1">
                    <Droplets size={16} className="mr-1" />
                    <span className="text-xs font-medium uppercase">Water Usage</span>
                    {isWaterEstimated && (
                      <span className="ml-2 text-[10px] bg-cyan-200 dark:bg-cyan-800 px-1.5 py-0.5 rounded">EST</span>
                    )}
                  </div>
                  <p className="text-2xl font-bold text-cyan-700 dark:text-cyan-300">
                    {waterUsage >= 1000000
                      ? `${(waterUsage / 1000000).toFixed(1)}M`
                      : waterUsage >= 1000
                      ? `${(waterUsage / 1000).toFixed(0)}K`
                      : waterUsage.toLocaleString()
                    }
                    <span className="text-sm font-normal"> gal/day</span>
                  </p>
                  <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-1">
                    {((waterUsage * 365) / 1000000).toFixed(1)}M gallons/year
                    {isWaterEstimated && ' (based on typical evaporative cooling)'}
                  </p>
                </div>
              )}
              {dataCenter.pue && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 border border-green-100 dark:border-green-800/30">
                  <div className="text-xs font-medium uppercase text-green-600 dark:text-green-400 mb-1">PUE</div>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">{dataCenter.pue.toFixed(2)}</p>
                  <p className="text-xs text-green-600 dark:text-green-400">Power Usage Effectiveness</p>
                </div>
              )}
              {dataCenter.renewable_percentage !== undefined && (
                <div className="bg-gradient-to-br from-lime-50 to-green-50 dark:from-lime-900/20 dark:to-green-900/20 rounded-xl p-4 border border-lime-100 dark:border-lime-800/30">
                  <div className="text-xs font-medium uppercase text-lime-600 dark:text-lime-400 mb-1">Renewable</div>
                  <p className="text-2xl font-bold text-lime-700 dark:text-lime-300">{dataCenter.renewable_percentage}%</p>
                  <p className="text-xs text-lime-600 dark:text-lime-400">Clean energy</p>
                </div>
              )}
              {dataCenter.cooling_type && (
                <div className="col-span-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                  <span className="text-xs text-slate-500 dark:text-slate-500 uppercase">Cooling Type</span>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{dataCenter.cooling_type}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Ownership & Operations */}
        {(dataCenter.operator || (dataCenter as any).users) && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center">
              <Users size={14} className="mr-2" />
              Operations
            </h3>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-3">
              {dataCenter.operator && dataCenter.operator !== dataCenter.owner && (
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-500 uppercase">Operator</span>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{dataCenter.operator}</p>
                </div>
              )}
              {(dataCenter as any).users && (
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-500 uppercase">Users / Tenants</span>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{(dataCenter as any).users}</p>
                </div>
              )}
              {(dataCenter as any).investors && (
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-500 uppercase">Investors</span>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{(dataCenter as any).investors}</p>
                </div>
              )}
              {(dataCenter as any).energy_companies && (
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-500 uppercase">Energy Provider</span>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{(dataCenter as any).energy_companies}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Capital Cost */}
        {(dataCenter as any).capital_cost_billions && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center">
              <Calendar size={14} className="mr-2" />
              Investment
            </h3>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/30">
              <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">
                ${(dataCenter as any).capital_cost_billions.toFixed(1)}B
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Estimated capital investment (2025 USD)</p>
            </div>
          </div>
        )}

        {/* Description / Overview */}
        {dataCenter.description && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center">
              <FileText size={14} className="mr-2" />
              Overview
            </h3>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800/30">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                {dataCenter.description}
              </p>
            </div>
          </div>
        )}

        {/* Data Source */}
        <div className="pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-500">
            <span>Source: {dataCenter.source}</span>
            {dataCenter.source_url && (
              <a
                href={dataCenter.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center hover:text-blue-500 transition-colors"
              >
                View source <ExternalLink size={12} className="ml-1" />
              </a>
            )}
          </div>
          {dataCenter.confidence && (
            <div className="mt-2">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-500 dark:text-slate-500">Data confidence</span>
                <span className="font-medium text-slate-600 dark:text-slate-400">{Math.round(dataCenter.confidence * 100)}%</span>
              </div>
              <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${dataCenter.confidence * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataCenterPanel;
