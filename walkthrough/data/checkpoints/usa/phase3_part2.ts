/**
 * USA-Specific Phase 3 Checkpoints - Part 2 (Checkpoints 3.4, 3.5, 3.6)
 * Structural & Civil Engineering, Security & Life Safety, Sustainability
 */

import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_3_CHECKPOINTS_PART2: WalkthroughCheckpoint[] = [
  // Checkpoint 3.4: Structural & Civil Engineering
  {
    id: 'usa-dc-3-4',
    phase: 3,
    checkpoint: 4,
    title: 'Structural & Civil Engineering',
    estimatedDuration: '8-12 weeks',
    region: 'USA',
    overview: `Structural and civil engineering for US data centers must comply with the International Building Code (IBC) as adopted by each state, ASCE 7 for load requirements, and ACI 318 for concrete design. Seismic design is critical in high-risk zones (California, Washington, Alaska) where Seismic Design Categories D, E, or F apply. Floor loading for data centers typically requires 250-350 PSF live load capacity for server rooms, far exceeding standard commercial construction. Stormwater management must comply with EPA NPDES requirements and local MS4 programs. Foundation design varies based on geotechnical conditions, with options including spread footings, mat foundations, or deep pile systems. State-specific seismic requirements in California (CBC) exceed IBC minimums.`,
    objectives: [
      'Complete structural design compliant with IBC and state amendments',
      'Ensure floor systems meet 250-350 PSF live load requirements for IT equipment',
      'Design foundations appropriate for site geotechnical conditions',
      'Meet seismic design requirements per ASCE 7 and state-specific codes',
      'Design stormwater management systems per NPDES and local requirements',
      'Coordinate civil design with utility connections and site access'
    ],
    requiredDocuments: [
      { name: 'Structural Design Drawings', description: 'Complete structural plans including foundations, framing, and floor systems per IBC/ASCE 7', required: true },
      { name: 'Geotechnical Report', description: 'Subsurface investigation and foundation recommendations per local requirements', required: true },
      { name: 'Stormwater Management Plan', description: 'SWPPP and detention/retention design per EPA NPDES and local MS4', required: true },
      { name: 'Seismic Analysis Report', description: 'Seismic design documentation for SDC C or higher, required in most jurisdictions', required: true }
    ],
    technicalStandards: [
      { title: 'International Building Code (IBC)', version: '2021', reference: 'IBC Chapter 16-23', summary: 'Primary structural code adopted by most US jurisdictions with state amendments. Defines load requirements, seismic design, and material standards.' },
      { title: 'ASCE 7 - Minimum Design Loads', version: 'ASCE 7-22', reference: 'ASCE/SEI 7-22', summary: 'Defines seismic design categories, wind loads, snow loads, and flood loads. Referenced by IBC for load calculations.' },
      { title: 'ACI 318 - Concrete Code', version: 'ACI 318-19', reference: 'ACI 318-19', summary: 'Building code requirements for structural concrete including reinforcement, mix design, and seismic detailing.' }
    ],
    risks: [
      { title: 'Seismic Design Inadequacy', description: 'Underestimating seismic requirements in high-risk zones can require costly redesign', likelihood: 'medium', impact: 'critical', mitigations: ['Engage local structural engineer familiar with jurisdiction', 'Confirm seismic design category early', 'Review state amendments to IBC'] },
      { title: 'Floor Loading Capacity Issues', description: 'Standard commercial construction (100 PSF) is inadequate for data center loads (250-350 PSF)', likelihood: 'medium', impact: 'high', mitigations: ['Specify data center floor loads in design criteria', 'Consider raised floor vs slab-on-grade loading', 'Plan for future high-density deployments'] },
      { title: 'Stormwater Compliance Delays', description: 'NPDES permit issues can delay construction start', likelihood: 'medium', impact: 'medium', mitigations: ['Submit SWPPP early', 'Coordinate with local MS4 authority', 'Design for zero-increase runoff where required'] }
    ],
    detailedContent: `## US Structural Code Framework

The International Building Code (IBC) serves as the basis for structural design in most US jurisdictions, though states may adopt different editions and amendments. California uses the California Building Code (CBC) which includes more stringent seismic provisions.

### Seismic Design Categories (ASCE 7)
- **SDC A-B**: Low seismic risk (most of central/eastern US)
- **SDC C**: Moderate seismic risk (portions of intermountain west)
- **SDC D**: High seismic risk (Pacific coast, portions of intermountain west)
- **SDC E-F**: Very high seismic risk (near major fault zones in California)

### Floor Loading Requirements
Data center floors must support:
- Server racks: 250-350 PSF live load
- UPS/battery rooms: 400-500 PSF
- Generator rooms: Point loads per equipment weight
- Raised floor systems: Additional dead load consideration

### Stormwater Requirements
- **NPDES CGP**: Required for sites disturbing 1+ acres
- **SWPPP**: Stormwater Pollution Prevention Plan required before grading
- **MS4**: Municipal Separate Storm Sewer System coordination
- **Post-construction**: Many jurisdictions require water quality treatment

### State-Specific Considerations
- **California**: CBC seismic requirements, CALGreen stormwater, hospital/essential facility provisions if serving critical loads
- **Washington**: SEPA review, enhanced seismic in Puget Sound region
- **Texas**: No state building code (local adoption), wind design critical on Gulf Coast`,
    stepByStep: [
      { step: 1, title: 'Confirm Code Requirements', description: 'Verify IBC edition adopted locally, state amendments, and seismic design category for the site' },
      { step: 2, title: 'Develop Structural Design Criteria', description: 'Document floor loads, seismic requirements, wind/snow loads, and foundation parameters' },
      { step: 3, title: 'Complete Foundation Design', description: 'Design foundations based on geotechnical recommendations and structural loads' },
      { step: 4, title: 'Design Superstructure', description: 'Complete steel/concrete framing, floor systems, and roof structure per IBC' },
      { step: 5, title: 'Prepare Civil/Stormwater Design', description: 'Design grading, drainage, detention/retention, and utility connections per NPDES' }
    ],
    keyContacts: [
      { role: 'Structural Engineer of Record', organization: 'Licensed PE in jurisdiction', purpose: 'Structural design, calculations, and construction observation' },
      { role: 'Civil Engineer', organization: 'Licensed PE in jurisdiction', purpose: 'Site grading, stormwater, utilities, and NPDES compliance' },
      { role: 'Building Official', organization: 'Local jurisdiction', purpose: 'Code interpretation, plan review, and inspection requirements' },
      { role: 'Geotechnical Engineer', organization: 'Licensed geotechnical firm', purpose: 'Subsurface investigation and foundation recommendations' }
    ],
    estimatedCosts: {
      total: '$8M - $25M (structural/civil for 100,000 SF facility)',
      breakdown: [
        { item: 'Structural Engineering', cost: '$500K - $1.5M' },
        { item: 'Civil Engineering', cost: '$300K - $800K' },
        { item: 'Foundation Construction', cost: '$3M - $10M' },
        { item: 'Superstructure Construction', cost: '$4M - $12M' }
      ],
      notes: 'Costs vary significantly by seismic zone, soil conditions, and local labor rates'
    },
    timeline: {
      total: '8-12 weeks design; 6-12 months construction',
      phases: [
        { phase: 'Geotechnical Investigation', duration: '4-6 weeks' },
        { phase: 'Structural Design', duration: '8-12 weeks' },
        { phase: 'Civil/Stormwater Design', duration: '6-8 weeks' },
        { phase: 'Foundation Construction', duration: '8-16 weeks' },
        { phase: 'Superstructure Construction', duration: '16-32 weeks' }
      ]
    },
    practicalTips: [
      'Confirm IBC edition and local amendments before starting design',
      'Design floors for future high-density deployment (400+ PSF where possible)',
      'Coordinate structural grid with electrical/mechanical systems early',
      'Plan expansion joints for large floor areas to control cracking',
      'Consider precast concrete for faster construction in tight schedules'
    ],
    commonMistakes: [
      'Using wrong IBC edition or missing state amendments',
      'Underestimating floor load requirements for high-density IT',
      'Failing to coordinate raised floor loading with slab design',
      'Missing MS4 or local stormwater requirements beyond NPDES'
    ],
    faqs: [
      { question: 'What floor load capacity is needed for data centers?', answer: 'Typically 250-350 PSF for standard server rooms, 400-500 PSF for UPS/battery areas, and point load analysis for generators. Design for future high-density if possible.' },
      { question: 'How does seismic design category affect cost?', answer: 'SDC D and higher can add 15-30% to structural costs due to enhanced framing, bracing, and connection requirements. Essential facility classification adds further requirements.' },
      { question: 'What stormwater permits are required?', answer: 'Sites disturbing 1+ acres need NPDES CGP coverage and SWPPP. Many jurisdictions also require post-construction water quality treatment and detention/retention.' },
      { question: 'How long does structural plan review take?', answer: 'Typically 4-8 weeks for initial review, though complex projects or busy jurisdictions may take longer. Third-party review can often expedite the process.' }
    ]
  },

  // Checkpoint 3.5: Security & Life Safety Design
  {
    id: 'usa-dc-3-5',
    phase: 3,
    checkpoint: 5,
    title: 'Security & Life Safety Design',
    estimatedDuration: '6-10 weeks',
    region: 'USA',
    overview: `Security and life safety design for US data centers is governed by multiple NFPA codes and the IBC. NFPA 75 (Protection of Information Technology Equipment) and NFPA 76 (Fire Protection of Telecommunications Facilities) provide data center-specific requirements. Fire detection typically uses VESDA (Very Early Smoke Detection Apparatus) with clean agent suppression per NFPA 2001. Life safety requirements including egress design follow IBC Chapter 10 and NFPA 101. Physical security layers include perimeter fencing, vehicle barriers, mantraps, and biometric access control. State fire marshal approval is required in most jurisdictions, with specific requirements varying by state.`,
    objectives: [
      'Design fire detection and suppression systems per NFPA 75/76 and local codes',
      'Develop multi-layer physical security architecture meeting customer requirements',
      'Ensure life safety compliance with IBC egress and NFPA 101',
      'Obtain state fire marshal approval for fire protection systems',
      'Design fire alarm systems per NFPA 72',
      'Coordinate security systems with operations requirements'
    ],
    requiredDocuments: [
      { name: 'Fire Protection Design Documents', description: 'Complete fire detection, suppression, and alarm design per NFPA 75/76/72/2001', required: true },
      { name: 'Life Safety Plans', description: 'Egress design, exit signage, and emergency lighting per IBC and NFPA 101', required: true },
      { name: 'Physical Security Design', description: 'Perimeter security, access control, CCTV, and security operations center design', required: true },
      { name: 'Fire Marshal Submission Package', description: 'Complete package for state/local fire marshal review and approval', required: true }
    ],
    technicalStandards: [
      { title: 'NFPA 75', version: '2020', reference: 'NFPA 75', summary: 'Standard for the Fire Protection of Information Technology Equipment. Defines requirements for IT room construction, fire detection, and suppression.' },
      { title: 'NFPA 76', version: '2020', reference: 'NFPA 76', summary: 'Standard for the Fire Protection of Telecommunications Facilities. Addresses mission-critical facilities with enhanced protection requirements.' },
      { title: 'NFPA 2001', version: '2022', reference: 'NFPA 2001', summary: 'Standard on Clean Agent Fire Extinguishing Systems. Governs FM-200, Novec 1230, and inert gas suppression systems commonly used in data centers.' }
    ],
    risks: [
      { title: 'Fire Marshal Approval Delays', description: 'State fire marshal review can add 4-8 weeks; rejections require redesign', likelihood: 'medium', impact: 'high', mitigations: ['Engage fire protection engineer early', 'Pre-application meeting with fire marshal', 'Use pre-approved system designs where possible'] },
      { title: 'Clean Agent Environmental Concerns', description: 'Some jurisdictions restricting certain clean agents due to environmental impact', likelihood: 'low', impact: 'medium', mitigations: ['Confirm agent acceptability in jurisdiction', 'Consider inert gas alternatives', 'Document GWP and EPA SNAP status'] },
      { title: 'Security vs. Life Safety Conflicts', description: 'Mantrap and access control can conflict with emergency egress requirements', likelihood: 'medium', impact: 'high', mitigations: ['Coordinate security and life safety design early', 'Design fail-safe egress paths', 'Review with fire marshal and AHJ'] }
    ],
    detailedContent: `## Fire Protection Framework

### NFPA Codes for Data Centers
- **NFPA 75**: Primary standard for IT equipment protection
- **NFPA 76**: Enhanced requirements for mission-critical telecommunications
- **NFPA 72**: Fire alarm system design and installation
- **NFPA 2001**: Clean agent suppression systems
- **NFPA 13**: Sprinkler systems (where used)

### Detection Systems
- **VESDA**: Very Early Smoke Detection for critical spaces
- **Spot Detection**: Photoelectric/ionization for general areas
- **Linear Heat Detection**: Cable trays and high-ceiling areas

### Suppression Options
- **Clean Agents**: FM-200, Novec 1230, inert gases (IG-541, IG-55)
- **Pre-Action Sprinkler**: Double-interlock for water-sensitive areas
- **Dry Pipe Sprinkler**: Cold climates and unheated spaces

## Physical Security Layers

### Perimeter Security
- Anti-climb fencing (8'+ with topping)
- Vehicle barriers and bollards
- Security lighting and CCTV
- Guard stations and patrols

### Building Access
- Visitor management and escort requirements
- Biometric access control (fingerprint, iris)
- Mantraps for critical areas
- Anti-tailgating measures

### Data Hall Security
- Cabinet-level access control
- Environmental monitoring
- Video surveillance with retention

## State Fire Marshal Requirements
Fire marshal approval is required in most states for:
- Fire suppression system design
- Fire alarm system design
- Egress and life safety plans
- Clean agent system acceptance testing`,
    stepByStep: [
      { step: 1, title: 'Define Security and Fire Protection Requirements', description: 'Document customer security requirements, uptime tier, and applicable NFPA codes' },
      { step: 2, title: 'Develop Fire Protection Design', description: 'Design detection, suppression, and alarm systems per NFPA 75/76/72/2001' },
      { step: 3, title: 'Design Physical Security Systems', description: 'Develop perimeter, building, and data hall security layers' },
      { step: 4, title: 'Coordinate Life Safety and Security', description: 'Ensure egress paths work with security measures; resolve conflicts' },
      { step: 5, title: 'Submit to Fire Marshal', description: 'Prepare and submit complete fire protection package for state/local approval' }
    ],
    keyContacts: [
      { role: 'Fire Protection Engineer', organization: 'Licensed FPE firm', purpose: 'Fire detection, suppression, and alarm system design' },
      { role: 'State Fire Marshal', organization: 'State fire marshal office', purpose: 'Fire protection system plan review and approval' },
      { role: 'Security Consultant', organization: 'Physical security design firm', purpose: 'Access control, CCTV, and security operations design' },
      { role: 'Local Fire Department', organization: 'Fire prevention bureau', purpose: 'Local fire code requirements and inspection coordination' }
    ],
    estimatedCosts: {
      total: '$3M - $10M (for 100,000 SF facility)',
      breakdown: [
        { item: 'Fire Detection Systems (VESDA)', cost: '$500K - $1.5M' },
        { item: 'Clean Agent Suppression', cost: '$800K - $2.5M' },
        { item: 'Fire Alarm System', cost: '$300K - $800K' },
        { item: 'Physical Security Systems', cost: '$1M - $4M' },
        { item: 'Fire Protection Engineering', cost: '$150K - $400K' }
      ],
      notes: 'Clean agent costs vary significantly by room volume and agent type'
    },
    timeline: {
      total: '6-10 weeks design; 12-20 weeks installation',
      phases: [
        { phase: 'Fire Protection Design', duration: '4-6 weeks' },
        { phase: 'Security System Design', duration: '4-6 weeks' },
        { phase: 'Fire Marshal Review', duration: '4-8 weeks' },
        { phase: 'System Installation', duration: '12-20 weeks' },
        { phase: 'Testing and Commissioning', duration: '2-4 weeks' }
      ]
    },
    practicalTips: [
      'Engage fire protection engineer before schematic design to inform layout',
      'Meet with state fire marshal early to understand specific requirements',
      'Design clean agent zones to match HVAC zones for proper containment',
      'Coordinate mantrap design with emergency egress requirements',
      'Plan for annual clean agent system testing and cylinder maintenance'
    ],
    commonMistakes: [
      'Designing mantraps that impede emergency egress',
      'Underestimating clean agent room integrity requirements',
      'Missing state-specific fire marshal requirements',
      'Failing to coordinate fire zones with HVAC containment'
    ],
    faqs: [
      { question: 'Is VESDA required for data centers?', answer: 'NFPA 75/76 require early warning detection in data halls. VESDA or equivalent aspiration detection is the industry standard for meeting this requirement.' },
      { question: 'Which clean agent should be used?', answer: 'FM-200, Novec 1230, and inert gases are all acceptable. Choice depends on room size, environmental concerns, and cost. Verify EPA SNAP status for the specific application.' },
      { question: 'How long does fire marshal approval take?', answer: 'Typically 4-8 weeks for initial review. Plan for potential resubmittal. Pre-application meetings can identify issues early.' },
      { question: 'Are sprinklers required in data centers?', answer: 'IBC generally requires sprinklers in buildings over thresholds. Data centers typically use pre-action systems to reduce accidental discharge risk.' }
    ]
  },

  // Checkpoint 3.6: Sustainability & Efficiency Optimization
  {
    id: 'usa-dc-3-6',
    phase: 3,
    checkpoint: 6,
    title: 'Sustainability & Efficiency Optimization',
    estimatedDuration: '4-8 weeks',
    region: 'USA',
    overview: `US data center sustainability is driven by voluntary programs like EPA ENERGY STAR and LEED, as well as emerging regulatory requirements. The SEC climate disclosure rules (effective 2024-2026) require public companies to report Scope 1, 2, and eventually Scope 3 emissions. California AB 1305 mandates disclosure for claims about carbon neutrality. State renewable portfolio standards (RPS) influence PPA procurement. Water efficiency is critical in water-stressed regions, with EPA WaterSense providing guidance. PUE optimization strategies include free cooling, hot/cold aisle containment, and liquid cooling. LEED certification requires an integrative design process beginning in early design phases.`,
    objectives: [
      'Establish PUE target and design strategies to achieve it',
      'Develop renewable energy procurement strategy aligned with state RPS',
      'Plan for SEC climate disclosure compliance and emissions tracking',
      'Design water conservation measures per EPA WaterSense guidance',
      'Determine LEED certification pathway if pursuing',
      'Implement energy monitoring for ongoing optimization'
    ],
    requiredDocuments: [
      { name: 'Energy Model and PUE Analysis', description: 'Detailed energy modeling showing PUE projections across load and climate conditions', required: true },
      { name: 'Sustainability Plan', description: 'Comprehensive sustainability strategy including energy, water, and emissions goals', required: true },
      { name: 'Renewable Energy Strategy', description: 'PPA procurement plan, REC strategy, and pathway to renewable energy goals', required: true },
      { name: 'LEED Scorecard', description: 'If pursuing LEED, detailed scorecard and documentation plan', required: false }
    ],
    technicalStandards: [
      { title: 'ASHRAE 90.4', version: '2022', reference: 'ASHRAE Standard 90.4-2022', summary: 'Energy Standard for Data Centers. Establishes minimum PUE requirements and mandatory efficiency measures for data center design.' },
      { title: 'EPA ENERGY STAR for Data Centers', version: 'Current', reference: 'ENERGY STAR Data Center Rating', summary: 'Voluntary certification program for energy-efficient data centers. Provides benchmarking tools and recognition for top performers.' },
      { title: 'LEED v4.1', version: 'v4.1', reference: 'LEED v4.1 BD+C', summary: 'Leadership in Energy and Environmental Design. Green building certification system with specific credits applicable to data centers.' }
    ],
    risks: [
      { title: 'PUE Target Not Achieved', description: 'Design PUE projections not realized in operations due to load or climate variations', likelihood: 'medium', impact: 'medium', mitigations: ['Model PUE across load range', 'Design for partial load efficiency', 'Include metering for optimization'] },
      { title: 'Renewable Energy Shortfall', description: 'Inability to procure sufficient renewable energy to meet commitments', likelihood: 'medium', impact: 'high', mitigations: ['Develop diverse renewable portfolio', 'Consider on-site generation', 'Engage PPA broker early'] },
      { title: 'SEC Climate Disclosure Gaps', description: 'Inadequate emissions tracking systems for regulatory compliance', likelihood: 'high', impact: 'high', mitigations: ['Implement GHG tracking from day one', 'Engage sustainability consultants', 'Align with GHG Protocol standards'] }
    ],
    detailedContent: `## PUE Optimization Strategies

### Design Approaches for Low PUE
- **Free Cooling**: Airside or waterside economizers for 2,000+ hours/year in favorable climates
- **Hot/Cold Aisle Containment**: Reduce mixing losses, enable higher supply temperatures
- **Liquid Cooling**: Direct-to-chip or immersion for high-density deployments
- **Variable Speed Drives**: On all fans and pumps
- **High-Efficiency UPS**: 96%+ efficiency at partial loads

### PUE Targets by Climate
- Cool climates (Pacific Northwest): 1.2-1.3 achievable
- Moderate climates: 1.3-1.4 typical target
- Hot/humid climates: 1.4-1.5 with economizers

## Regulatory Requirements

### SEC Climate Disclosure (Effective 2024-2026)
- Scope 1 and 2 emissions reporting required for public companies
- Scope 3 (supply chain) phased in for large registrants
- Climate-related financial risk disclosure
- GHG emissions assurance requirements

### California AB 1305
- Disclosure requirements for carbon neutrality claims
- Applies to companies with California operations
- Must disclose methodology, offsets, and verification

### State Renewable Portfolio Standards
- California: 60% by 2030, 100% by 2045
- Texas: No RPS but robust renewable market
- Virginia: 100% carbon-free by 2045
- Oregon: 100% by 2040

## Water Efficiency

### EPA WaterSense Guidance
- Cooling tower water efficiency measures
- Alternative cooling technologies for water-stressed regions
- Water recycling and reuse opportunities

### Water Use Metrics
- WUE (Water Usage Effectiveness): L/kWh
- Target: < 1.8 L/kWh for evaporative cooling
- Zero water cooling possible with air-cooled chillers`,
    stepByStep: [
      { step: 1, title: 'Establish Sustainability Goals', description: 'Define PUE, renewable energy, water, and emissions targets aligned with corporate commitments' },
      { step: 2, title: 'Develop Energy Model', description: 'Create detailed energy model to project PUE and identify optimization opportunities' },
      { step: 3, title: 'Design Efficiency Measures', description: 'Incorporate economizers, containment, VFDs, and efficient equipment in design' },
      { step: 4, title: 'Plan Renewable Procurement', description: 'Develop renewable energy strategy including PPAs, RECs, and on-site generation' },
      { step: 5, title: 'Implement Monitoring Systems', description: 'Design metering and BMS for ongoing energy, water, and emissions tracking' }
    ],
    keyContacts: [
      { role: 'Sustainability Consultant', organization: 'Environmental consulting firm', purpose: 'Sustainability strategy, emissions tracking, and disclosure compliance' },
      { role: 'Energy Modeler', organization: 'MEP engineering firm', purpose: 'PUE modeling and energy optimization analysis' },
      { role: 'LEED Consultant', organization: 'LEED AP firm', purpose: 'LEED certification strategy and documentation if pursuing' },
      { role: 'Renewable Energy Broker', organization: 'PPA advisory firm', purpose: 'Renewable energy procurement and PPA negotiation' }
    ],
    estimatedCosts: {
      total: '$500K - $2M (sustainability consulting and certification)',
      breakdown: [
        { item: 'Energy Modeling', cost: '$50K - $150K' },
        { item: 'Sustainability Consulting', cost: '$100K - $300K' },
        { item: 'LEED Certification', cost: '$250K - $750K' },
        { item: 'Enhanced Metering/BMS', cost: '$100K - $500K' },
        { item: 'PPA Broker Fees', cost: 'Typically included in PPA pricing' }
      ],
      notes: 'Costs for efficiency measures (economizers, VFDs) included in MEP costs'
    },
    timeline: {
      total: '4-8 weeks sustainability design; ongoing for certification',
      phases: [
        { phase: 'Sustainability Goal Setting', duration: '2-4 weeks' },
        { phase: 'Energy Modeling', duration: '4-6 weeks' },
        { phase: 'LEED Registration (if pursuing)', duration: '2 weeks' },
        { phase: 'Design Integration', duration: 'Ongoing through design' },
        { phase: 'LEED Certification Review', duration: '3-6 months post-occupancy' }
      ]
    },
    practicalTips: [
      'Start LEED process in predesign - many credits require early integration',
      'Model PUE across 25-100% load range to understand partial load efficiency',
      'Consider air-cooled chillers in water-stressed regions despite efficiency penalty',
      'Implement submetering for all major loads to enable ongoing optimization',
      'Engage renewable energy broker 12-18 months before COD for best PPA pricing'
    ],
    commonMistakes: [
      'Starting LEED too late to capture integrative process credits',
      'Modeling PUE only at full load - partial load efficiency often worse',
      'Ignoring water efficiency in water-stressed markets',
      'Failing to plan for SEC climate disclosure from the start'
    ],
    faqs: [
      { question: 'What PUE should we target?', answer: 'Depends on climate and budget. Cool climates can achieve 1.2-1.3. Moderate climates target 1.3-1.4. Hot/humid markets may see 1.4-1.5 with economizers.' },
      { question: 'Is LEED certification worth it for data centers?', answer: 'Depends on customer requirements and corporate goals. LEED provides third-party validation of sustainability but adds cost and process requirements.' },
      { question: 'What are SEC climate disclosure requirements?', answer: 'Public companies must report Scope 1 and 2 GHG emissions starting 2024-2026 (phased by size). Scope 3 reporting required for large accelerated filers.' },
      { question: 'How do we achieve 100% renewable energy?', answer: 'Through combination of on-site generation, PPAs for off-site renewables, and/or REC purchases. PPAs provide cost certainty while RECs offer flexibility.' }
    ]
  }
];
