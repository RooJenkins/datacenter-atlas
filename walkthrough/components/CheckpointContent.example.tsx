import React from 'react';
import CheckpointContent from './CheckpointContent';
import type { WalkthroughCheckpoint, CheckpointStatus } from '../types';

// Example checkpoint data based on the WALKTHROUGH_PLAN.md
const exampleCheckpoint: WalkthroughCheckpoint = {
  id: 'us-hyperscale-3-3',
  phaseId: 'phase-3',
  checkpointNumber: '3.3',
  title: 'Mechanical/Cooling System Design',
  order: 3,

  overview: `
    Cooling system design is one of the most critical decisions in data center
    development, directly impacting capital costs, operating expenses,
    sustainability metrics, and facility reliability. This checkpoint covers
    the selection and engineering of cooling technologies ranging from
    traditional CRAC/CRAH systems to advanced liquid cooling solutions.
    Understanding the trade-offs between different approaches—air vs liquid,
    evaporative vs dry cooling, centralized vs distributed—is essential for
    creating an efficient, reliable, and scalable data center.
  `,

  objectives: [
    'Determine optimal cooling architecture based on IT load density',
    'Evaluate air vs liquid cooling strategies for AI/GPU workloads',
    'Design for target PUE (Power Usage Effectiveness)',
    'Ensure N+1 or 2N redundancy per tier requirements',
    'Integrate free cooling/economizer strategies',
    'Plan for future density increases (40kW+ per rack)',
    'Address water usage and WUE targets',
    'Coordinate with electrical/structural engineers',
  ],

  requiredDocuments: [
    {
      name: 'Cooling System Design Basis Document',
      description: 'Defines design criteria, redundancy, climate data, load assumptions',
      required: true,
    },
    {
      name: 'Computational Fluid Dynamics (CFD) Analysis',
      description: 'Thermal modeling of airflow and hot spots',
      required: true,
    },
    {
      name: 'Equipment Specifications',
      description: 'CRAH/CRAC units, chillers, cooling towers, CDUs',
      required: true,
    },
    {
      name: 'Piping & Instrumentation Diagrams (P&IDs)',
      description: 'Chilled water, condenser water, coolant loops',
      required: true,
    },
    {
      name: 'Controls Sequence of Operations',
      description: 'BMS/EPMS integration, setpoints, alarms',
      required: true,
    },
    {
      name: 'Water Usage Impact Assessment',
      description: 'WUE calculations, makeup water requirements',
      required: false,
    },
  ],

  technicalStandards: [
    {
      title: 'ASHRAE TC 9.9 Thermal Guidelines',
      version: '5th Edition (2021)',
      reference: 'Recommended envelope: 18-27°C, 8-60% RH',
      summary: 'Defines allowable environmental ranges for IT equipment',
      url: 'https://tc0909.ashraetcs.org/documents.php',
    },
    {
      title: 'Uptime Institute Tier Standard',
      version: 'Tier III/IV Requirements',
      reference: 'Concurrently maintainable cooling',
      summary: 'Defines redundancy requirements for tier certification',
    },
    {
      title: 'The Green Grid PUE/WUE Metrics',
      version: 'Current',
      reference: 'PUE = Total Facility Power / IT Equipment Power',
      summary: 'Industry standard efficiency metrics',
    },
  ],

  risks: [
    {
      title: 'Undersized Cooling Capacity',
      description: 'AI workloads may exceed design assumptions (40-80kW/rack)',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Design for 1.5x current density projections',
        'Include stub-outs for future cooling expansion',
        'Consider modular/scalable cooling solutions',
      ],
    },
    {
      title: 'Water Scarcity in Arid Regions',
      description: 'Evaporative cooling may face regulatory/supply constraints',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Evaluate closed-loop dry coolers',
        'Consider air-cooled chillers with efficiency trade-off',
        'Implement water recycling systems',
      ],
    },
    {
      title: 'Liquid Cooling Integration Complexity',
      description: 'Direct-to-chip or immersion cooling requires specialized design',
      likelihood: 'low',
      impact: 'medium',
      mitigations: [
        'Partner with experienced liquid cooling vendors',
        'Plan containment and leak detection systems',
        'Train maintenance staff on new technologies',
      ],
    },
  ],

  detailedContent: `
## Cooling Architecture Options

### Traditional Air Cooling
- **CRAC (Computer Room Air Conditioning)**: DX-based, self-contained
- **CRAH (Computer Room Air Handler)**: Chilled water, higher efficiency
- **Hot Aisle/Cold Aisle Containment**: Prevents air mixing, improves efficiency

### Advanced Air Cooling
- **In-Row Cooling**: Closer to heat source, reduces fan energy
- **Rear Door Heat Exchangers**: Captures heat at rack level
- **Overhead Cooling**: Chimney-style exhaust systems

### Liquid Cooling (Essential for AI/HPC)
- **Direct-to-Chip (D2C)**: Cold plates on CPUs/GPUs, 40-80% heat removal
- **Immersion Cooling**: Single-phase or two-phase, 100% heat capture
- **Rear Door Liquid**: Hybrid approach, air intake + liquid exhaust

## Design Considerations by Facility Type

### Hyperscale (>100MW)
- Custom cooling designs optimized for specific hardware
- Economizer-first approach (>8,000 hours/year free cooling)
- Massive chiller plants (10,000+ ton capacity)
- Advanced control systems with ML optimization

### Colocation (Multi-Tenant)
- Flexible designs supporting various customer densities
- Metering infrastructure for tenant billing
- Standardized cooling modules for scalability
- Mixed air/liquid cooling to serve diverse workloads

### AI/HPC Facilities
- Liquid cooling mandatory for GPU clusters (NVIDIA GB200: 1,200W/chip)
- 60-100kW+ per rack densities
- Dedicated CDU (Coolant Distribution Unit) infrastructure
- Heat reuse opportunities (district heating, industrial processes)

## Efficiency Optimization

### PUE Targets by Climate
| Climate Zone | Traditional | Best-in-Class |
|--------------|-------------|---------------|
| Cold (Nordic) | 1.15-1.25 | 1.03-1.08 |
| Temperate | 1.25-1.40 | 1.10-1.20 |
| Hot/Humid | 1.40-1.60 | 1.20-1.35 |
| Hot/Arid | 1.30-1.50 | 1.15-1.25 |

### Free Cooling Strategies
- **Airside Economizer**: Direct outside air when conditions permit
- **Waterside Economizer**: Cooling tower bypass of chillers
- **Indirect Evaporative**: IDEC units for hot/dry climates
- **Geothermal**: Ground-source heat exchange where feasible
  `,

  stepByStep: [
    {
      step: 1,
      title: 'Define Cooling Design Basis',
      description: 'Establish IT load projections, density targets, redundancy tier, climate data',
      duration: '2-3 weeks',
      deliverables: ['Design Basis Document'],
    },
    {
      step: 2,
      title: 'Evaluate Cooling Technologies',
      description: 'Compare air vs liquid, traditional vs advanced based on workload mix',
      duration: '2-4 weeks',
      tips: ['Visit reference facilities', 'Request vendor case studies'],
    },
    {
      step: 3,
      title: 'Develop Preliminary Cooling Architecture',
      description: 'Create block diagrams showing major equipment and distribution',
      duration: '3-4 weeks',
      deliverables: ['Preliminary cooling one-line diagram'],
    },
    {
      step: 4,
      title: 'Perform CFD Modeling',
      description: 'Validate airflow patterns, identify hot spots, optimize layout',
      duration: '4-6 weeks',
      responsibilities: ['MEP Engineer', 'CFD Specialist'],
    },
    {
      step: 5,
      title: 'Size Major Equipment',
      description: 'Chillers, cooling towers, CRAHs, CDUs based on load + redundancy',
      duration: '2-3 weeks',
      deliverables: ['Equipment schedule with capacities'],
    },
    {
      step: 6,
      title: 'Develop Detailed Engineering Drawings',
      description: 'P&IDs, equipment layouts, piping routing, controls diagrams',
      duration: '8-12 weeks',
      deliverables: ['100% mechanical drawings for permitting'],
    },
    {
      step: 7,
      title: 'Coordinate with Other Disciplines',
      description: 'Electrical load coordination, structural support, architectural penetrations',
      duration: 'Ongoing',
      tips: ['Weekly coordination meetings', 'Clash detection in BIM'],
    },
    {
      step: 8,
      title: 'Finalize Equipment Procurement Specs',
      description: 'Prepare bid packages for major cooling equipment',
      duration: '2-3 weeks',
      deliverables: ['Equipment specifications for bidding'],
    },
  ],

  keyContacts: [
    {
      role: 'MEP Engineering Firm',
      organization: 'HDR, Jacobs, Affiliated Engineers',
      purpose: 'Cooling system design and engineering',
    },
    {
      role: 'CFD Consultant',
      organization: 'Future Facilities, Cadence, Ansys',
      purpose: 'Thermal modeling and simulation',
    },
    {
      role: 'Cooling Equipment Vendors',
      organization: 'Vertiv, Schneider, Stulz, Munters',
      purpose: 'CRAH/chiller equipment supply',
    },
    {
      role: 'Liquid Cooling Specialists',
      organization: 'GRC, LiquidCool Solutions, Asetek',
      purpose: 'Immersion and D2C cooling systems',
    },
  ],

  estimatedCosts: {
    total: '$15-50M for 10MW facility',
    breakdown: [
      { item: 'Chillers (N+1)', cost: '$4-8M' },
      { item: 'Cooling Towers', cost: '$2-4M' },
      { item: 'CRAHs (20-40 units)', cost: '$2-4M' },
      { item: 'Piping & Valves', cost: '$3-6M' },
      { item: 'Controls & BMS', cost: '$1-2M' },
      { item: 'Liquid Cooling Infrastructure', cost: '$3-10M (if required)' },
    ],
    notes: 'Costs vary significantly by climate zone, density, and cooling technology',
  },

  timeline: {
    total: '4-6 months',
    phases: [
      { phase: 'Design Basis', duration: '2-3 weeks' },
      { phase: 'Schematic Design', duration: '4-6 weeks' },
      { phase: 'Design Development', duration: '6-8 weeks' },
      { phase: 'Construction Documents', duration: '8-12 weeks' },
    ],
    factors: [
      'Complexity of liquid cooling requirements',
      'Number of design iterations for CFD optimization',
      'Coordination with other building systems',
    ],
  },

  practicalTips: [
    'Design for 2x your current density projections—AI is driving rapid increases',
    'Include liquid cooling infrastructure stub-outs even if using air cooling initially',
    'Consider heat reuse opportunities early—harder to add later',
    'Engage equipment vendors during design for realistic lead time estimates',
    'Visit operating facilities with similar technology before finalizing design',
    'Plan for maintenance access—cooling equipment needs regular service',
    'Model multiple failure scenarios in CFD, not just steady-state',
    'Consider acoustic impacts on neighbors for rooftop equipment',
    'Water-cooled systems have better efficiency but higher water usage—know your constraints',
    'Modular/prefabricated cooling can accelerate deployment by 3-6 months',
  ],

  commonMistakes: [
    'Underestimating AI/GPU cooling requirements (40kW+ per rack is common now)',
    'Not providing sufficient clearance for maintenance and equipment replacement',
    'Ignoring local water regulations until late in design',
    'Designing to average load instead of peak load with safety margin',
    'Insufficient redundancy in piping and valves (single points of failure)',
    'Not coordinating raised floor heights with cooling requirements',
    'Overlooking the energy cost of pumping in liquid cooling systems',
    'Assuming all racks will have the same density',
  ],

  faqs: [
    {
      question: 'What PUE should I target for a new data center?',
      answer: 'For new builds, target 1.2-1.3 in temperate climates, 1.1-1.2 in cold climates. Hyperscalers achieve sub-1.1 with custom designs and extensive free cooling.',
    },
    {
      question: 'When should I use liquid cooling vs air cooling?',
      answer: 'Liquid cooling becomes necessary above 25-30kW per rack. For AI/GPU clusters (40-100kW/rack), liquid cooling is essential. Many facilities use hybrid approaches.',
    },
    {
      question: 'How do I choose between evaporative and dry cooling?',
      answer: 'Evaporative cooling is more efficient but uses significant water. In water-stressed regions, dry cooling or hybrid systems may be required despite higher energy use.',
    },
    {
      question: 'What is the lead time for major cooling equipment?',
      answer: 'Chillers: 6-12 months. Cooling towers: 4-8 months. CRAHs: 4-6 months. Custom equipment for hyperscale: 12-18 months. Plan procurement early.',
    },
  ],
};

// Example usage component
const CheckpointContentExample: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = React.useState(true);

  const handleStatusChange = (status: CheckpointStatus) => {
    console.log('Checkpoint status changed to:', status);
    // In a real app, this would save to database/state management
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="p-4 bg-gray-800 border-b border-gray-700">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Toggle Dark Mode
        </button>
      </div>
      <div className="flex-1">
        <CheckpointContent
          checkpoint={exampleCheckpoint}
          onStatusChange={handleStatusChange}
          isDarkMode={isDarkMode}
        />
      </div>
    </div>
  );
};

export default CheckpointContentExample;
