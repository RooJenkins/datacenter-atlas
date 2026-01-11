# Data Center Project Walkthrough System - Implementation Plan

## Executive Summary

Adapting the ftd-claude solar energy walkthrough system for data center development projects. This system will guide users through the complete lifecycle of building a data center—from initial site selection through operations and go-live.

---

## Part 1: Learning from ftd-claude

### What Makes ftd-claude Effective

1. **Hierarchical Navigation**: Country → Technology → Phase → Checkpoint
   - Breaks down a 24-48 month project into digestible chunks
   - Clear progression path with visual indicators

2. **15-Section Content Framework Per Checkpoint**:
   - Overview (500-800 words)
   - Key Objectives (6-10 actionable goals)
   - Required Documents (5-8 deliverables with templates)
   - Legal References (with official gazette citations)
   - Risk Assessment (likelihood/impact matrix)
   - Detailed Content (2,000-3,000 word markdown guide)
   - Step-by-Step Process (6-10 numbered steps)
   - Key Contacts (relevant organizations)
   - Estimated Costs (ranges with breakdowns)
   - Timeline (min/typical/max with factors)
   - Practical Tips (8-12 expert insights)
   - Common Mistakes (6-10 pitfalls)
   - FAQs (5-8 Q&A pairs)
   - Templates (downloadable documents)

3. **Multi-Tab Interface**:
   - Guide | Steps | Legal | Risks | Resources
   - Each tab serves a different user need/learning style
   - Progressive disclosure of complexity

4. **Progress Tracking**:
   - Status per checkpoint: Not Started → In Progress → Complete → Blocked
   - Visual progress indicators
   - Database persistence for user projects

5. **Interactive Elements**:
   - Glossary with 100+ terms
   - AI chat integration for Q&A
   - Clickable cross-references

---

## Part 2: Data Center Development Lifecycle

### Proposed 7-Phase Model (36-60 months typical)

Unlike solar projects which focus heavily on planning/permitting, data center projects have more emphasis on power infrastructure, cooling engineering, and operational readiness.

```
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 1: MARKET ANALYSIS & SITE SELECTION (3-6 months)        │
│  ├── 1.1 Market Demand Assessment                               │
│  ├── 1.2 Site Identification & Screening                        │
│  ├── 1.3 Power Availability Analysis                            │
│  ├── 1.4 Network Connectivity Assessment                        │
│  └── 1.5 Preliminary Financial Modeling                         │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 2: SITE CONTROL & DUE DILIGENCE (3-6 months)            │
│  ├── 2.1 Land Acquisition Strategy                              │
│  ├── 2.2 Environmental Due Diligence (Phase I/II ESA)          │
│  ├── 2.3 Geotechnical & Civil Studies                          │
│  ├── 2.4 Title, Survey & Easements                              │
│  └── 2.5 Zoning & Land Use Entitlements                         │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 3: DESIGN & ENGINEERING (6-12 months)                   │
│  ├── 3.1 Facility Master Planning                               │
│  ├── 3.2 Electrical Infrastructure Design                       │
│  ├── 3.3 Mechanical/Cooling System Design                       │
│  ├── 3.4 Structural & Civil Engineering                         │
│  ├── 3.5 Security & Life Safety Design                          │
│  └── 3.6 Sustainability & Efficiency Optimization               │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 4: PERMITTING & APPROVALS (6-18 months)                 │
│  ├── 4.1 Building Permit Applications                           │
│  ├── 4.2 Environmental Permits (Air, Water, Waste)             │
│  ├── 4.3 Utility Interconnection Agreements                     │
│  ├── 4.4 Fire Marshal & Life Safety Approvals                   │
│  └── 4.5 Special Use Permits & Variances                        │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 5: POWER & CONNECTIVITY INFRASTRUCTURE (6-24 months)    │
│  ├── 5.1 Utility Capacity & Substation Planning                 │
│  ├── 5.2 On-Site Power Generation (Backup/Primary)             │
│  ├── 5.3 Renewable Energy & PPA Procurement                     │
│  ├── 5.4 Fiber & Network Infrastructure                         │
│  └── 5.5 Energy Storage & Grid Services                         │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 6: CONSTRUCTION & COMMISSIONING (12-24 months)          │
│  ├── 6.1 Contractor Selection & Procurement                     │
│  ├── 6.2 Site Preparation & Civil Works                         │
│  ├── 6.3 Building Shell & Core Construction                     │
│  ├── 6.4 MEP Installation & Fit-Out                             │
│  ├── 6.5 Testing, Commissioning & Certification                 │
│  └── 6.6 Punch List & Substantial Completion                    │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 7: OPERATIONS & GO-LIVE (3-6 months)                    │
│  ├── 7.1 Operations Team & Training                             │
│  ├── 7.2 DCIM & Monitoring Systems                              │
│  ├── 7.3 Security & Compliance Certification                    │
│  ├── 7.4 Customer Onboarding & SLAs                             │
│  └── 7.5 Ongoing Optimization & Expansion Planning              │
└─────────────────────────────────────────────────────────────────┘

Total Checkpoints: 36 (vs. 26 for solar)
Typical Duration: 36-60 months
```

---

## Part 3: Content Framework for Data Center Checkpoints

### Example: Checkpoint 3.3 - Mechanical/Cooling System Design

```typescript
interface DataCenterCheckpoint {
  id: 'us-hyperscale-3-3',
  phase: 3,
  checkpoint: 3,
  title: 'Mechanical/Cooling System Design',

  // 1. Overview (500-800 words)
  overview: `
    Cooling system design is one of the most critical decisions in data center
    development, directly impacting capital costs, operating expenses,
    sustainability metrics, and facility reliability. This checkpoint covers
    the selection and engineering of cooling technologies ranging from
    traditional CRAC/CRAH systems to advanced liquid cooling solutions...
  `,

  // 2. Key Objectives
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

  // 3. Required Documents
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

  // 4. Technical Standards & References (equivalent to Legal References)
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

  // 5. Risk Assessment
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

  // 6. Detailed Content (2,000-3,000 words in markdown)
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

  // 7. Step-by-Step Process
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

  // 8. Key Contacts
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

  // 9. Estimated Costs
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

  // 10. Timeline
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

  // 11. Practical Tips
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

  // 12. Common Mistakes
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

  // 13. FAQs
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
}
```

---

## Part 4: Adaptation Differences (Solar vs Data Center)

| Aspect | Solar (ftd-claude) | Data Center |
|--------|-------------------|-------------|
| **Primary Complexity** | Regulatory/Planning | Engineering/Construction |
| **Phases** | 7 phases, 26 checkpoints | 7 phases, 36 checkpoints |
| **Duration** | 24-48 months | 36-60 months |
| **Legal Focus** | UK Planning Act, EIA Regs | Building codes, zoning, environmental |
| **Technical Focus** | Grid connection, PPA | Power, cooling, connectivity |
| **Key Documents** | Planning applications | Engineering drawings |
| **Certification** | Grid Code Compliance | Uptime Institute Tier |
| **Stakeholders** | LPA, Grid Operator, Community | Utility, Contractors, Tenants |
| **Financial Model** | Project finance, LCOE | Build-to-suit, lease rates, IRR |

### Content Adaptations Needed

1. **Technical Standards** replace Legal References
   - ASHRAE TC 9.9 (thermal guidelines)
   - Uptime Institute Tier Standards
   - TIA-942 (telecom infrastructure)
   - NFPA 75/76 (fire protection)
   - IEEE standards (electrical)

2. **Geographic Scope**
   - Start with US (most active market)
   - Expand to EU, APAC later
   - Regional variations in permitting, utility processes

3. **Facility Type Variations**
   - Hyperscale (custom, single-tenant)
   - Colocation (multi-tenant, flexible)
   - Enterprise (corporate-owned)
   - Edge (small, distributed)

4. **Power Focus**
   - Utility negotiations are complex and lengthy
   - Substation construction often on critical path
   - Renewable procurement increasingly required
   - Backup generation requirements

5. **Cooling Prominence**
   - AI/GPU driving cooling innovation
   - Liquid cooling becoming mainstream
   - Water usage increasingly regulated
   - PUE/WUE as key metrics

---

## Part 5: Implementation Roadmap

### Phase A: Content Development (8-12 weeks)

1. **Week 1-2**: Finalize 7-phase, 36-checkpoint structure
   - Validate with industry experts
   - Define checkpoint dependencies
   - Map to typical project timeline

2. **Week 3-6**: Develop Phase 1-3 content (18 checkpoints)
   - Site selection & feasibility
   - Due diligence
   - Design & engineering

3. **Week 7-10**: Develop Phase 4-5 content (10 checkpoints)
   - Permitting & approvals
   - Power & connectivity

4. **Week 11-12**: Develop Phase 6-7 content (8 checkpoints)
   - Construction & commissioning
   - Operations & go-live

### Phase B: Platform Development (6-8 weeks)

1. **Week 1-2**: Clone/adapt ftd-claude codebase
   - Update types for data center schema
   - Modify constants for new phases/checkpoints
   - Update navigation structure

2. **Week 3-4**: Build checkpoint content pages
   - Adapt 5-tab interface
   - Add data center-specific visualizations
   - Implement technical standards section

3. **Week 5-6**: Integrate with existing Data Center Atlas
   - Link from facility details to relevant checkpoints
   - Use location data to suggest regional considerations
   - Connect to location scoring for site selection

4. **Week 7-8**: Add interactive features
   - Glossary with data center terminology (100+ terms)
   - Progress tracking for user projects
   - AI chat integration

### Phase C: Enhancement (Ongoing)

1. **Regional Content**: EU regulations, APAC considerations
2. **Facility Type Variants**: Customize content for hyperscale vs colo vs edge
3. **Templates**: Downloadable RFP templates, checklists, financial models
4. **Case Studies**: Real project examples with lessons learned
5. **Expert Interviews**: Video/audio content from practitioners

---

## Part 6: Integration with Existing Data Center Atlas

### Synergies

1. **Site Selection Support**
   - Atlas shows existing facilities and market density
   - Walkthrough guides selection criteria and process
   - Location scoring informs Phase 1 checkpoints

2. **Market Intelligence**
   - Atlas data on power capacity by region
   - Walkthrough explains how to assess power availability
   - Cross-reference with utility data

3. **Competitive Analysis**
   - Atlas shows competitor locations
   - Walkthrough explains market positioning strategy
   - Identify white space opportunities

### Proposed UI Integration

```
┌─────────────────────────────────────────────────────────────┐
│  DATA CENTER ATLAS (existing)                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Globe Map with 204 facilities                      │   │
│  │  - Click facility → Detail Panel                    │   │
│  │  - Overlay layers (energy, water, ideal sites)     │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  NEW: PROJECT BUILDER (walkthrough)                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  "Build Your Own Data Center"                       │   │
│  │  [Start New Project] → Select region, facility type │   │
│  │  Progress through 7 phases, 36 checkpoints         │   │
│  │  Track status, documents, decisions                │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  CONNECTIONS:                                               │
│  • Atlas "Ideal Sites" overlay → Walkthrough Phase 1       │
│  • Facility detail panel → "How was this built?" link      │
│  • Search by region → Suggested checkpoints for that area  │
└─────────────────────────────────────────────────────────────┘
```

---

## Part 7: Glossary Terms (Initial Set)

**Infrastructure**
- PUE (Power Usage Effectiveness)
- WUE (Water Usage Effectiveness)
- UPS (Uninterruptible Power Supply)
- PDU (Power Distribution Unit)
- CRAH/CRAC
- CDU (Coolant Distribution Unit)
- ATS (Automatic Transfer Switch)
- DCIM (Data Center Infrastructure Management)

**Cooling**
- Hot Aisle/Cold Aisle
- Raised Floor
- In-Row Cooling
- Economizer (Airside/Waterside)
- Direct-to-Chip Cooling
- Immersion Cooling
- CFD (Computational Fluid Dynamics)

**Power**
- Utility Feed
- Substation
- Medium Voltage
- Generator
- Fuel Storage
- N+1/2N Redundancy

**Certification**
- Uptime Institute Tier I-IV
- TIA-942
- LEED
- ISO 27001
- SOC 2

**Commercial**
- Colocation
- Wholesale
- Retail
- Build-to-Suit
- Shell & Core
- Turn-Key
- CapEx/OpEx

---

## Part 8: Success Metrics

1. **Content Quality**
   - Expert review of each checkpoint
   - Industry practitioner feedback
   - Accuracy of cost/timeline estimates

2. **User Engagement**
   - Checkpoint completion rates
   - Time spent per section
   - Document downloads

3. **Business Value**
   - Projects created
   - Progress through phases
   - Return users

---

## Conclusion

The ftd-claude walkthrough system provides an excellent blueprint for guiding users through complex, multi-year infrastructure projects. Adapting it for data center development requires:

1. **Restructuring phases** around power, cooling, and construction rather than planning/permitting
2. **Technical standards** instead of legal references
3. **Engineering depth** in detailed content
4. **Integration** with the existing Data Center Atlas for market intelligence
5. **Flexible content** supporting different facility types and geographies

The 7-phase, 36-checkpoint model proposed here covers the full lifecycle from site selection through operations, with each checkpoint containing the comprehensive 15-section content framework that makes ftd-claude effective.

Next step: Begin content development for Phase 1 (Market Analysis & Site Selection) to validate the approach before building the full platform.
