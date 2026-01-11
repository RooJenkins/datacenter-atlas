import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { WORLD_ATLAS_URL, US_STATES_URL, STATE_FIPS_TO_NAME, STATE_FIPS_TO_ABBREV, COUNTRY_ID_TO_NAME, COUNTRY_SHORT_NAMES, LABEL_OVERRIDES } from '../constants';
import { DataCenter, STATUS_COLORS } from '../types';
import { LOCATION_SCORES, getScoreColor, LocationScore } from '../data/location_scoring';

interface GlobeMapProps {
  dataCenters: DataCenter[];
  selectedDataCenter: DataCenter | null;
  onSelectDataCenter: (dc: DataCenter | null) => void;
  isDarkMode: boolean;
  filterStatus: string[];
  filterType: string[];
  filterOwner: string[];
  filterCapacity: string[];
  filterAIOnly: boolean;
  activeOverlay: 'none' | 'energy' | 'water' | 'grid' | 'ideal';
  onSelectRegion?: (region: LocationScore | null) => void;
  selectedRegion?: LocationScore | null;
}

// Helper to get capacity category
const getCapacityCategory = (powerMw: number | null | undefined): string => {
  if (!powerMw) return 'small';
  if (powerMw < 50) return 'small';
  if (powerMw < 200) return 'medium';
  if (powerMw < 500) return 'large';
  return 'mega';
};

// Create a lookup map for location scores by name
const locationScoreMap = new Map<string, LocationScore>();
LOCATION_SCORES.forEach(loc => locationScoreMap.set(loc.name, loc));

// Get overlay color based on score type
function getOverlayFillColor(score: LocationScore | undefined, overlayType: string): string | null {
  if (!score) return null;

  switch (overlayType) {
    case 'energy':
      // Green = low cost (high score), Red = high cost (low score)
      if (score.energy_score >= 85) return '#22c55e';
      if (score.energy_score >= 70) return '#84cc16';
      if (score.energy_score >= 55) return '#eab308';
      if (score.energy_score >= 40) return '#f97316';
      return '#ef4444';
    case 'water':
      // Green = low stress (high score), Red = high stress (low score)
      if (score.water_score >= 80) return '#22c55e';
      if (score.water_score >= 60) return '#84cc16';
      if (score.water_score >= 40) return '#eab308';
      if (score.water_score >= 20) return '#f97316';
      return '#ef4444';
    case 'grid':
      // Green = excess capacity (low stress), Red = constrained (critical stress)
      if (score.grid_score >= 90) return '#22c55e';  // Low stress - lots of capacity
      if (score.grid_score >= 65) return '#84cc16';  // Moderate - some capacity
      if (score.grid_score >= 35) return '#f97316';  // High stress - limited capacity
      return '#ef4444';  // Critical - near moratorium
    case 'ideal':
      return getScoreColor(score.overall_score);
    default:
      return null;
  }
}

const GlobeMap: React.FC<GlobeMapProps> = ({
  dataCenters,
  selectedDataCenter,
  onSelectDataCenter,
  isDarkMode,
  filterStatus,
  filterType,
  filterOwner,
  filterCapacity,
  filterAIOnly,
  activeOverlay,
  onSelectRegion,
  selectedRegion,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [worldData, setWorldData] = useState<any>(null);
  const [statesData, setStatesData] = useState<any>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 800,
    height: typeof window !== 'undefined' ? window.innerHeight : 600,
  });

  // Animation refs
  const rotationRef = useRef<[number, number, number]>([-95, -35, 0]); // Start centered on US
  const scaleRef = useRef<number>(1);
  const isDarkModeRef = useRef(isDarkMode);

  useEffect(() => {
    isDarkModeRef.current = isDarkMode;
  }, [isDarkMode]);

  // Load world map and US states
  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      try {
        setStatus('loading');

        // Load both datasets in parallel
        const [worldResponse, statesResponse] = await Promise.all([
          fetch(WORLD_ATLAS_URL),
          fetch(US_STATES_URL),
        ]);

        if (!worldResponse.ok) throw new Error('Failed to fetch world atlas');
        if (!statesResponse.ok) throw new Error('Failed to fetch US states');

        const [worldJson, statesJson] = await Promise.all([
          worldResponse.json(),
          statesResponse.json(),
        ]);

        if (!mounted) return;

        const featureFn = (topojson as any).feature || (topojson as any).default?.feature;
        if (!featureFn) throw new Error('TopoJSON feature function not found');

        const countries = featureFn(worldJson, worldJson.objects.countries);
        const states = featureFn(statesJson, statesJson.objects.states);

        setWorldData(countries);
        setStatesData(states);
        setStatus('ready');
      } catch (err) {
        console.error('Map Load Error:', err);
        if (mounted) setStatus('error');
      }
    };
    loadData();
    return () => { mounted = false; };
  }, []);

  // Handle resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        if (width > 0 && height > 0) {
          setDimensions({ width, height });
        }
      }
    };
    updateDimensions();
    const ro = new ResizeObserver(updateDimensions);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // Filter data centers
  const filteredDCs = dataCenters.filter(dc => {
    if (filterAIOnly && !dc.is_ai_focused) return false;
    if (filterStatus.length > 0 && !filterStatus.includes(dc.status)) return false;
    if (filterType.length > 0 && !filterType.includes(dc.facility_type)) return false;
    if (filterOwner.length > 0 && !filterOwner.includes(dc.owner || '')) return false;
    if (filterCapacity.length > 0 && !filterCapacity.includes(getCapacityCategory(dc.total_power_mw))) return false;
    return true;
  });

  // Render globe
  useEffect(() => {
    if (status !== 'ready' || !worldData || !statesData || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const { width, height } = dimensions;
    const radius = Math.min(width, height) / 2 - 20;

    // Projection
    const projection = d3.geoOrthographic()
      .scale(radius * scaleRef.current)
      .translate([width / 2, height / 2])
      .rotate(rotationRef.current)
      .clipAngle(90);

    const path = d3.geoPath().projection(projection);

    // Defs for filters
    const defs = svg.append('defs');

    // Glow filter
    const filter = defs.append('filter').attr('id', 'glow');
    filter.append('feGaussianBlur').attr('stdDeviation', '3').attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Create clip path for the globe
    const clipId = 'globe-clip-' + Math.random().toString(36).substr(2, 9);
    defs.append('clipPath')
      .attr('id', clipId)
      .append('circle')
      .attr('cx', width / 2)
      .attr('cy', height / 2)
      .attr('r', radius * scaleRef.current);

    // Globe sphere (ocean)
    const sphere = { type: 'Sphere' } as d3.GeoPermissibleObjects;
    svg.append('path')
      .datum(sphere)
      .attr('d', path as any)
      .attr('fill', isDarkModeRef.current ? '#0f172a' : '#e0f2fe')
      .attr('stroke', isDarkModeRef.current ? '#334155' : '#bae6fd')
      .attr('stroke-width', 1)
      .attr('class', 'globe-sphere');

    // Graticule
    const graticule = d3.geoGraticule().step([15, 15]);
    svg.append('path')
      .datum(graticule())
      .attr('d', path as any)
      .attr('fill', 'none')
      .attr('stroke', isDarkModeRef.current ? '#1e3a5f' : '#bfdbfe')
      .attr('stroke-width', 0.3)
      .attr('stroke-opacity', 0.3)
      .attr('class', 'graticule')
      .attr('clip-path', `url(#${clipId})`);

    // Default country fill
    const defaultCountryFill = isDarkModeRef.current ? '#1e293b' : '#f1f5f9';
    const defaultCountryStroke = isDarkModeRef.current ? '#475569' : '#cbd5e1';

    // Countries group
    const countriesGroup = svg.append('g')
      .attr('class', 'countries')
      .attr('clip-path', `url(#${clipId})`);

    // Render countries with overlay colors if active
    countriesGroup.selectAll('path.country')
      .data(worldData.features)
      .enter()
      .append('path')
      .attr('class', 'country')
      .attr('d', path as any)
      .attr('fill', (d: any) => {
        if (activeOverlay === 'none') return defaultCountryFill;

        // Get country name from ID
        const countryId = String(d.id);
        const countryName = COUNTRY_ID_TO_NAME[countryId];

        // Skip US - we'll render states separately
        if (countryName === 'United States of America') return defaultCountryFill;

        if (countryName) {
          const score = locationScoreMap.get(countryName);
          const color = getOverlayFillColor(score, activeOverlay);
          if (color) return color;
        }
        return defaultCountryFill;
      })
      .attr('fill-opacity', (d: any) => {
        if (activeOverlay === 'none') return 1;
        const countryId = String(d.id);
        const countryName = COUNTRY_ID_TO_NAME[countryId];
        if (countryName === 'United States of America') return 1;
        if (countryName && locationScoreMap.has(countryName)) {
          return selectedRegion?.name === countryName ? 0.9 : 0.7;
        }
        return 0.3;
      })
      .attr('stroke', (d: any) => {
        if (activeOverlay !== 'none') {
          const countryId = String(d.id);
          const countryName = COUNTRY_ID_TO_NAME[countryId];
          if (selectedRegion?.name === countryName) return '#fff';
        }
        return defaultCountryStroke;
      })
      .attr('stroke-width', (d: any) => {
        if (activeOverlay !== 'none') {
          const countryId = String(d.id);
          const countryName = COUNTRY_ID_TO_NAME[countryId];
          if (selectedRegion?.name === countryName) return 2;
        }
        return 0.5;
      })
      .style('cursor', (d: any) => {
        if (activeOverlay === 'none') return 'default';
        const countryId = String(d.id);
        const countryName = COUNTRY_ID_TO_NAME[countryId];
        if (countryName && locationScoreMap.has(countryName) && countryName !== 'United States of America') {
          return 'pointer';
        }
        return 'default';
      })
      .on('click', (event: any, d: any) => {
        if (activeOverlay === 'none') return;
        const countryId = String(d.id);
        const countryName = COUNTRY_ID_TO_NAME[countryId];
        if (countryName && countryName !== 'United States of America') {
          const score = locationScoreMap.get(countryName);
          if (score && onSelectRegion) {
            event.stopPropagation();
            onSelectRegion(selectedRegion?.name === countryName ? null : score);
          }
        }
      });

    // US States group (rendered on top of countries)
    const statesGroup = svg.append('g')
      .attr('class', 'us-states')
      .attr('clip-path', `url(#${clipId})`);

    // Render US states with overlay colors
    statesGroup.selectAll('path.state')
      .data(statesData.features)
      .enter()
      .append('path')
      .attr('class', 'state')
      .attr('d', path as any)
      .attr('fill', (d: any) => {
        if (activeOverlay === 'none') return defaultCountryFill;

        // Get state name from FIPS code
        const stateId = String(d.id).padStart(2, '0');
        const stateName = STATE_FIPS_TO_NAME[stateId];

        if (stateName) {
          const score = locationScoreMap.get(stateName);
          const color = getOverlayFillColor(score, activeOverlay);
          if (color) return color;
        }
        return defaultCountryFill;
      })
      .attr('fill-opacity', (d: any) => {
        if (activeOverlay === 'none') return 1;
        const stateId = String(d.id).padStart(2, '0');
        const stateName = STATE_FIPS_TO_NAME[stateId];
        if (stateName && locationScoreMap.has(stateName)) {
          return selectedRegion?.name === stateName ? 0.9 : 0.7;
        }
        return 0.3;
      })
      .attr('stroke', (d: any) => {
        if (activeOverlay !== 'none') {
          const stateId = String(d.id).padStart(2, '0');
          const stateName = STATE_FIPS_TO_NAME[stateId];
          if (selectedRegion?.name === stateName) return '#fff';
        }
        return isDarkModeRef.current ? '#64748b' : '#94a3b8';
      })
      .attr('stroke-width', (d: any) => {
        if (activeOverlay !== 'none') {
          const stateId = String(d.id).padStart(2, '0');
          const stateName = STATE_FIPS_TO_NAME[stateId];
          if (selectedRegion?.name === stateName) return 2;
        }
        return 0.3;
      })
      .style('cursor', activeOverlay !== 'none' ? 'pointer' : 'default')
      .on('click', (event: any, d: any) => {
        if (activeOverlay === 'none') return;
        const stateId = String(d.id).padStart(2, '0');
        const stateName = STATE_FIPS_TO_NAME[stateId];
        if (stateName) {
          const score = locationScoreMap.get(stateName);
          if (score && onSelectRegion) {
            event.stopPropagation();
            onSelectRegion(selectedRegion?.name === stateName ? null : score);
          }
        }
      });

    // Labels group (rendered above states/countries but below data centers)
    const labelsGroup = svg.append('g')
      .attr('class', 'labels')
      .attr('clip-path', `url(#${clipId})`);

    // Helper to check if a point is visible on the globe
    const isPointVisible = (coords: [number, number]) => {
      const rotationCenter = projection.rotate();
      const distance = d3.geoDistance(coords, [-rotationCenter[0], -rotationCenter[1]]);
      return distance < Math.PI / 2;
    };

    // Helper to get label position with optional override
    const getLabelPosition = (feature: any, nameKey: string): [number, number] | null => {
      // Check for manual override
      if (LABEL_OVERRIDES[nameKey]) {
        return LABEL_OVERRIDES[nameKey];
      }
      // Calculate centroid
      const centroid = d3.geoCentroid(feature);
      if (centroid && !isNaN(centroid[0]) && !isNaN(centroid[1])) {
        return centroid;
      }
      return null;
    };

    // Render country labels (skip US since we show state labels)
    worldData.features.forEach((feature: any) => {
      const countryId = String(feature.id);
      const countryName = COUNTRY_ID_TO_NAME[countryId];

      if (!countryName || countryName === 'United States of America') return;

      const coords = getLabelPosition(feature, countryName);
      if (!coords) return;

      const displayName = COUNTRY_SHORT_NAMES[countryName] || countryName;

      labelsGroup.append('text')
        .attr('class', 'country-label')
        .attr('data-coords', coords.join(','))
        .attr('data-country', countryName)
        .attr('x', projection(coords)?.[0] || 0)
        .attr('y', projection(coords)?.[1] || 0)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', '10px')
        .attr('font-weight', '500')
        .attr('fill', isDarkModeRef.current ? '#e2e8f0' : '#1e293b')
        .attr('stroke', isDarkModeRef.current ? '#0f172a' : '#fff')
        .attr('stroke-width', '2px')
        .attr('paint-order', 'stroke')
        .attr('pointer-events', 'none')
        .attr('opacity', isPointVisible(coords) ? 0.9 : 0)
        .text(displayName);
    });

    // Render state labels
    statesData.features.forEach((feature: any) => {
      const stateId = String(feature.id).padStart(2, '0');
      const stateName = STATE_FIPS_TO_NAME[stateId];
      const stateAbbrev = STATE_FIPS_TO_ABBREV[stateId];

      if (!stateName || !stateAbbrev) return;

      const coords = getLabelPosition(feature, stateName);
      if (!coords) return;

      labelsGroup.append('text')
        .attr('class', 'state-label')
        .attr('data-coords', coords.join(','))
        .attr('data-state', stateName)
        .attr('x', projection(coords)?.[0] || 0)
        .attr('y', projection(coords)?.[1] || 0)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', '8px')
        .attr('font-weight', '600')
        .attr('fill', isDarkModeRef.current ? '#f1f5f9' : '#0f172a')
        .attr('stroke', isDarkModeRef.current ? '#1e293b' : '#fff')
        .attr('stroke-width', '2px')
        .attr('paint-order', 'stroke')
        .attr('pointer-events', 'none')
        .attr('opacity', isPointVisible(coords) ? 0.9 : 0)
        .text(stateAbbrev);
    });

    // Data center markers (on top of everything)
    const dcGroup = svg.append('g').attr('class', 'data-centers');

    // Size scale based on power
    const powerExtent = d3.extent(filteredDCs, d => d.total_power_mw || 10) as [number, number];
    const sizeScale = d3.scaleSqrt()
      .domain([0, powerExtent[1] || 100])
      .range([4, 18]);

    // Filter to visible DCs (front hemisphere)
    const visibleDCs = filteredDCs.filter(dc => {
      const coords: [number, number] = [dc.longitude, dc.latitude];
      const rotationCenter = projection.rotate();
      const distance = d3.geoDistance(coords, [-rotationCenter[0], -rotationCenter[1]]);
      return distance < Math.PI / 2;
    });

    // Sort by size so smaller ones render on top
    visibleDCs.sort((a, b) => (b.total_power_mw || 10) - (a.total_power_mw || 10));

    dcGroup.selectAll('.dc-marker')
      .data(visibleDCs)
      .enter()
      .append('circle')
      .attr('class', 'dc-marker')
      .attr('cx', d => projection([d.longitude, d.latitude])?.[0] || 0)
      .attr('cy', d => projection([d.longitude, d.latitude])?.[1] || 0)
      .attr('r', d => sizeScale(d.total_power_mw || 10))
      .attr('fill', d => STATUS_COLORS[d.status] || '#3b82f6')
      .attr('fill-opacity', 0.85)
      .attr('stroke', '#fff')
      .attr('stroke-width', d => selectedDataCenter?.id === d.id ? 3 : 1.5)
      .attr('filter', d => selectedDataCenter?.id === d.id ? 'url(#glow)' : '')
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        event.stopPropagation();
        onSelectDataCenter(d);
      })
      .on('mouseenter', function(event, d) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr('r', sizeScale(d.total_power_mw || 10) * 1.3)
          .attr('stroke-width', 2);
      })
      .on('mouseleave', function(event, d) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr('r', sizeScale(d.total_power_mw || 10))
          .attr('stroke-width', selectedDataCenter?.id === d.id ? 3 : 1.5);
      });

    // Helper to update all globe elements on rotation/zoom
    const updateGlobe = () => {
      svg.select('.globe-sphere').attr('d', path(sphere) as string);
      svg.select('.graticule').attr('d', path(graticule()) as string);
      svg.selectAll('.country').attr('d', path as any);
      svg.selectAll('.state').attr('d', path as any);

      // Update label positions and visibility
      svg.selectAll('.country-label, .state-label').each(function() {
        const label = d3.select(this);
        const coordsStr = label.attr('data-coords');
        if (!coordsStr) return;

        const [lng, lat] = coordsStr.split(',').map(Number);
        const coords: [number, number] = [lng, lat];
        const projected = projection(coords);

        if (projected) {
          label
            .attr('x', projected[0])
            .attr('y', projected[1])
            .attr('opacity', isPointVisible(coords) ? 0.9 : 0);
        }
      });

      svg.selectAll('.dc-marker')
        .attr('cx', (d: any) => projection([d.longitude, d.latitude])?.[0] || 0)
        .attr('cy', (d: any) => projection([d.longitude, d.latitude])?.[1] || 0)
        .attr('opacity', (d: any) => {
          const coords: [number, number] = [d.longitude, d.latitude];
          const rotationCenter = projection.rotate();
          const distance = d3.geoDistance(coords, [-rotationCenter[0], -rotationCenter[1]]);
          return distance < Math.PI / 2 ? 1 : 0;
        });
    };

    // Drag behavior for rotation
    const drag = d3.drag<SVGSVGElement, unknown>()
      .on('drag', (event) => {
        const [lambda, phi, gamma] = rotationRef.current;
        const k = 75 / (radius * scaleRef.current);
        rotationRef.current = [
          lambda + event.dx * k,
          Math.max(-90, Math.min(90, phi - event.dy * k)),
          gamma
        ];
        projection.rotate(rotationRef.current);
        updateGlobe();
      });

    svg.call(drag as any);

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 4])
      .on('zoom', (event) => {
        scaleRef.current = event.transform.k;
        projection.scale(radius * scaleRef.current);
        svg.select(`#${clipId} circle`).attr('r', radius * scaleRef.current);
        updateGlobe();
      });

    svg.call(zoom as any);

    return () => {
      // Cleanup if needed
    };
  }, [worldData, statesData, status, dimensions, filteredDCs, selectedDataCenter, isDarkMode, activeOverlay, selectedRegion]);

  if (status === 'loading') {
    return (
      <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Loading global data center atlas...</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <p className="text-red-500">Failed to load map data. Please refresh.</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full"
        onClick={() => {
          onSelectDataCenter(null);
          if (onSelectRegion) onSelectRegion(null);
        }}
      />
    </div>
  );
};

export default GlobeMap;
