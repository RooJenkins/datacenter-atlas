/**
 * Phase 4 Part 1: Permitting & Approvals - USA Specific Content
 * Checkpoints 4.1 and 4.2 covering Building Permits and Environmental Permits
 * Includes federal regulations, state-specific requirements, and regional variations
 */

import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_4_CHECKPOINTS_PART1: WalkthroughCheckpoint[] = [
  // ============================================================================
  // Checkpoint 4.1: Building Permit Applications (USA)
  // ============================================================================
  {
    id: 'usa-dc-4-1',
    phase: 4,
    checkpoint: 1,
    region: 'USA',
    title: 'Building Permit Applications (USA)',
    estimatedDuration: '4-16 weeks (varies significantly by jurisdiction)',

    overview: `Building permit acquisition in the United States requires navigating the International Building Code (IBC) as adopted by local jurisdictions, with significant state and local amendments. Major data center markets have varying plan review timelines: Loudoun County, Virginia (4-8 weeks), Maricopa County, Arizona (6-10 weeks), and Santa Clara County, California (8-16 weeks with CALGreen requirements).

The IBC 2021 edition is most common nationally, but California enforces Title 24 with CALGreen sustainability requirements, Florida maintains its own Florida Building Code with hurricane provisions, and states like Texas allow wide local variation. Data centers typically classify as Group B (Business) occupancy under IBC Chapter 3, with high-hazard battery rooms requiring Group H-5 separation.

Energy code compliance presents jurisdiction-specific challenges. California's Title 24 Part 6 exceeds ASHRAE 90.1 requirements significantly, requiring complex performance modeling for data centers. Many jurisdictions now accept ASHRAE 90.4-2019 (Data Center Energy Standard) as an alternative compliance path, though it requires specialized consultants familiar with this emerging standard.`,

    objectives: [
      'Prepare IBC-compliant construction documents with state/local amendments',
      'Navigate expedited plan review programs in major data center markets',
      'Achieve energy code compliance via ASHRAE 90.1, 90.4, or state codes',
      'Coordinate California CALGreen Tier 1 or Tier 2 compliance if applicable',
      'Address Florida Building Code hurricane and wind load requirements',
      'Secure third-party plan review in jurisdictions with chronic delays',
      'Obtain corrections and final permit issuance authorizing construction',
    ],

    requiredDocuments: [
      {
        name: 'IBC-Compliant Architectural Plans',
        description: 'Complete building plans stamped by state-licensed architect, incorporating local IBC amendments',
        required: true,
      },
      {
        name: 'Structural Engineering Plans (ASCE 7)',
        description: 'Foundation and structural system drawings following ASCE 7-16/22 for seismic and wind loads',
        required: true,
      },
      {
        name: 'MEP Engineering Plans (NEC Compliance)',
        description: 'Mechanical, electrical (NEC 2020/2023), and plumbing drawings with PE stamps',
        required: true,
      },
      {
        name: 'Energy Code Compliance (ASHRAE 90.1/90.4 or Title 24)',
        description: 'Energy compliance calculations using ASHRAE 90.1-2019, 90.4-2019, or California Title 24',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'International Building Code (IBC)',
        version: '2021 (2018 in some jurisdictions)',
        reference: 'ICC IBC-2021, Chapters 1-35',
        summary: 'Model building code adopted by most US jurisdictions with local amendments. Chapter 3 occupancy classification, Chapter 10 means of egress, Chapter 9 fire protection.',
        url: 'https://codes.iccsafe.org/content/IBC2021P1',
      },
      {
        title: 'ASHRAE 90.1 Energy Standard',
        version: '2019 (2022 in some states)',
        reference: 'ASHRAE 90.1-2019',
        summary: 'Energy efficiency standard for commercial buildings, widely adopted as alternative to IECC. Prescriptive and performance compliance paths.',
        url: 'https://www.ashrae.org/technical-resources/bookstore/standard-90-1',
      },
      {
        title: 'ASHRAE 90.4 Data Center Energy Standard',
        version: '2019',
        reference: 'ASHRAE 90.4-2019',
        summary: 'First energy standard specifically for data centers. Addresses IT equipment, cooling efficiency, electrical distribution. Alternative compliance path in progressive jurisdictions.',
        url: 'https://www.ashrae.org/technical-resources/bookstore/standard-90-4',
      },
    ],

    risks: [
      {
        title: 'California CALGreen Compliance Delays',
        description: 'CALGreen (California Green Building Standards Code) mandatory measures and voluntary tiers add complexity and review time',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Engage CALGreen consultant early in California projects',
          'Target Tier 1 (10% above Title 24) as industry standard in CA',
          'Budget 12-16 weeks for plan review in major CA counties',
          'Use performance approach to optimize compliance',
        ],
      },
      {
        title: 'State-Specific Code Amendments',
        description: 'Florida, California, Texas, and other states significantly amend IBC creating unique requirements',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Retain local architects and engineers licensed in project state',
          'Review state-specific amendments during design development',
          'Pre-submittal meetings with AHJ to clarify interpretations',
          'Budget for code consultant in unfamiliar jurisdictions',
        ],
      },
      {
        title: 'Extended Review Timelines in High-Growth Markets',
        description: 'Northern Virginia, Phoenix, Silicon Valley face permit backlog due to data center boom',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Use expedited review programs (25-50% fee premium)',
          'Consider third-party plan review where permitted',
          'Submit at 90% complete to minimize review cycles',
          'Leverage economic development contacts for escalation',
        ],
      },
    ],

    detailedContent: `## US Building Code Framework

### IBC Adoption by State

**Direct IBC Adoption:**
- Virginia, Georgia, North Carolina: IBC 2018/2021 with minimal amendments
- Ohio, Illinois: IBC 2021 adopted statewide
- Nevada, Oregon: IBC with state fire marshal amendments

**State-Modified Codes:**
- California: California Building Code (CBC) based on IBC with significant state amendments
- Florida: Florida Building Code (FBC), IBC-derived but heavily modified for hurricanes
- Texas: No statewide code - local adoption varies (IBC in major cities, none in rural areas)
- New York: New York State Building Code with substantial modifications

**Key Regional Variations:**
- Seismic: California (very high), Pacific Northwest (high), central/eastern US (low to moderate)
- Wind: Florida (hurricane zones), Texas/Oklahoma (tornado), coastal areas (high wind)
- Snow: Northern tier states have significant snow load requirements per ASCE 7

### Data Center-Specific Code Issues

**Occupancy Classification (IBC Chapter 3):**
- Group B (Business): Primary classification for data halls and office areas
- Group H-5: Battery rooms with lithium-ion batteries exceeding threshold quantities
- Group S-1: Generator rooms and electrical equipment spaces
- Mixed occupancy requires separation per IBC Table 508.4

**Construction Type (IBC Chapter 6):**
- Type I-A or I-B: High-rise data centers (>75 feet) in seismic zones
- Type II-B: Most common for single-story facilities (non-combustible)
- Type III-A: Masonry exterior with protected interior structure
- Fire resistance ratings per IBC Table 601/602

**Fire Protection (IBC Chapter 9):**
- Automatic sprinklers required per IBC 903.2.3 (Group B >12,000 SF)
- Pre-action systems accepted with approved design per NFPA 13
- Early warning smoke detection required per IBC 907
- Fire alarm with voice evacuation for >10,000 SF occupant load

### State-Specific Requirements

**California - Title 24 and CALGreen:**

**Energy Code (Title 24 Part 6):**
- More stringent than ASHRAE 90.1 in all climate zones
- California has 16 climate zones vs ASHRAE's 8 zones
- Mandatory requirements: cool roofs, economizers, lighting controls
- Performance approach using CEC-approved software (CBECC-Com)
- Process loads (IT equipment) excluded from compliance calculations

**CALGreen (Title 24 Part 11):**
- Mandatory measures: construction waste diversion (65%), low-VOC materials
- Tier 1 (voluntary): 15% improvement over Title 24, water use reduction
- Tier 2 (voluntary): 30% improvement, renewable energy, advanced commissioning
- Many jurisdictions require Tier 1 as condition of approval
- Water-cooled data centers face drought-related scrutiny - use recycled water

**Permitting Timeline:**
- Santa Clara County: 10-16 weeks (Silicon Valley backlog)
- Los Angeles County: 8-12 weeks for expedited commercial
- Sacramento area: 6-10 weeks (less congested)
- Pre-application meetings strongly recommended

**Florida - Hurricane and Wind Provisions:**

**Florida Building Code (FBC):**
- Based on IBC but extensively modified for wind and flood
- High Velocity Hurricane Zones (HVHZ): Miami-Dade, Broward counties
- Wind speeds up to 185 mph in HVHZ require impact-resistant envelope
- Flood zones require elevation or flood-proofing per NFPA 75

**Wind Load Design (ASCE 7):**
- Risk Category III or IV for data centers (essential facilities)
- Enhanced structural requirements and testing
- Emergency power systems must withstand design wind loads
- Mechanical equipment requires hurricane-rated attachment

**FBC Energy Code:**
- Based on IECC 2020 but less stringent than California
- Tropical climate (hot, humid) favors air-side economizers with caution
- Dehumidification requirements increase cooling loads

**Permitting:**
- Product approval system for building components
- Third-party inspections common (threshold buildings)
- Typical timeline: 8-12 weeks in major counties

**Virginia - Data Center Capital:**

**IBC 2018 Adoption:**
- Minimal state amendments to IBC 2018 (transitioning to 2021)
- Virginia Uniform Statewide Building Code (USBC)
- State-level fire marshal oversight

**Loudoun County (Data Center Alley):**
- Streamlined permitting for data centers (4-8 weeks typical)
- Dedicated plan review team familiar with mission-critical facilities
- Concurrent review of building and site plans available
- Pre-application meetings with building official recommended
- Third-party plan review accepted for expedited processing

**Energy Code:**
- IECC 2018 statewide (ASHRAE 90.1-2016 alternative)
- Climate Zone 4A (mixed humid) - economizers required
- Power Usage Effectiveness (PUE) not regulated but incentivized

**Arizona - Desert Data Centers:**

**IBC 2018 with Arizona Amendments:**
- Arizona Revised Statutes Title 34 (Building Code)
- Low seismic, high temperature design considerations
- Water scarcity drives air-cooled design preference

**Maricopa County (Phoenix Metro):**
- Plan review: 6-10 weeks standard, 3-4 weeks expedited
- Electronic submittal system (ProjectDox or similar)
- Strong third-party plan review infrastructure
- Energy code: IECC 2018 (climate zone 2B - hot dry)

**Water Restrictions:**
- Groundwater depletion concerns affect water-cooled designs
- Recycled water mandates for cooling in some jurisdictions
- Air-cooled systems preferred to avoid water rights issues

## Expedited Review Programs

### Loudoun County, Virginia

**FastTrack Program:**
- 50% expedited fee premium
- 4-6 week review vs 8-12 week standard
- Requires complete submittal (no deficiencies)
- Pre-submittal meeting required
- Dedicated senior plan reviewer assigned

**Third-Party Review:**
- IAS-accredited agencies accepted
- 2-3 week turnaround typical
- County performs cursory verification review
- Cost: $20,000-$40,000 for large data center

### Santa Clara County, California

**Priority Processing:**
- 40% fee increase for expedited review
- Target 8-10 weeks vs 14-18 weeks standard
- Limited slots available (first-come basis)
- Environmental and building permits can be concurrent

**Green Building Incentives:**
- LEED Gold or equivalent: 10% permit fee discount
- CALGreen Tier 2: Priority processing
- Renewable energy commitments accelerate review

### Maricopa County, Arizona

**Express Plan Review:**
- 3-4 week guarantee for commercial projects
- Double permit fees
- Requires licensed professional certifications
- Incomplete submittals rejected immediately

**Standard Review:**
- 6-10 weeks typical
- Electronic submittal mandatory
- Online status tracking

## Energy Code Compliance Strategies

### ASHRAE 90.1 Compliance

**Prescriptive Path:**
- Building envelope: R-values, U-factors per climate zone
- HVAC efficiency: ASHRAE 90.1 Tables 6.8.1A-K (minimum COP, EER)
- Economizers: Required in all US climates except 1A, 2A, 3A (humid zones)
- Lighting: Interior lighting power allowance per space type

**Performance Path:**
- Model proposed building vs baseline using approved software
- EnergyPlus, eQUEST, Trane TRACE acceptable in most AHJs
- Must exceed baseline by minimum margin (typically 0%)
- Better for data centers with high internal loads
- California requires CEC-approved software (CBECC-Com)

**Critical Facility Exemptions:**
- Emergency power systems exempt from efficiency requirements
- Redundant cooling systems may not require economizers
- ASHRAE 90.1 Section 6.5.1 exception for reliability
- Document exemption claims thoroughly

### ASHRAE 90.4-2019 Data Center Standard

**Applicability:**
- Facilities with IT equipment load >100 kW
- Purpose-built data centers and colocation facilities
- Not yet widely adopted but accepted in progressive jurisdictions

**Key Requirements:**
- IT Equipment Energy: Metrics for server efficiency
- Cooling System Efficiency: Mechanical Load Component (MLC)
- Electrical Distribution: Electrical Loss Factor (ELF)
- Prescriptive and performance paths available

**Benefits:**
- Purpose-built for data centers vs adapted commercial code
- Allows tradeoffs between IT and infrastructure efficiency
- Recognition that generic commercial code doesn't fit data centers

**Challenges:**
- Requires specialized consultant familiarity
- Not all jurisdictions accept as ASHRAE 90.1 alternative
- Pre-submittal meeting essential to confirm acceptance

### California Title 24 Compliance

**Climate Zones:**
- Zone 3: Oakland, San Francisco (cool climate)
- Zone 4: San Jose, Silicon Valley (moderate)
- Zone 12: Sacramento (hot dry)
- Zone 15: Los Angeles basin (moderate coastal)

**Mandatory Measures:**
- Cool roofs (aged solar reflectance >0.63, thermal emittance >0.75)
- Air-side economizers (except marine climates with CRAC/CRAH)
- Demand-controlled ventilation for office areas
- Lighting controls: automatic shutoff, daylight harvesting

**Performance Approach (ACM):**
- Time-Dependent Valuation (TDV) energy metric
- Software: CBECC-Com (CEC-approved)
- Standard design vs proposed design comparison
- Process loads (IT equipment) excluded from calculations
- Focuses on building envelope and HVAC serving non-IT spaces

## Special Inspections and Testing

### IBC Chapter 17 Requirements

**Structural Special Inspections:**
- High-strength bolting on structural steel
- Welding on seismic force-resisting systems
- Concrete testing (strength, placement)
- Seismic anchor installation verification

**Required in High-Seismic:**
- California (Seismic Design Categories D, E, F)
- Pacific Northwest (Seattle, Portland - SDC D)
- Alaska (SDC E, F)

### Commissioning Requirements

**California Title 24:**
- Acceptance testing mandatory for mechanical systems
- Certified HVAC acceptance test technician (ATT)
- Functional performance testing of economizers, controls
- Documentation submitted to building department

**ASHRAE 90.1 Mechanical Commissioning:**
- Required for systems >480,000 Btu/h cooling capacity
- Commissioning plan, functional testing, final report
- Some jurisdictions require commissioning authority`,

    stepByStep: [
      {
        step: 1,
        title: 'Determine Applicable Building Code',
        description: 'Identify IBC version and state/local amendments for project jurisdiction',
        duration: '1 week',
        deliverables: ['Code applicability matrix', 'State amendment summary'],
        tips: [
          'Verify California CBC, Florida FBC, or IBC adoption',
          'Check if ASHRAE 90.4 accepted as energy code alternative',
        ],
      },
      {
        step: 2,
        title: 'Pre-Submittal Coordination',
        description: 'Meet with building department to review submittal requirements and expedited options',
        duration: '2-3 weeks',
        deliverables: ['Meeting notes', 'Submittal checklist', 'Timeline commitment'],
        tips: [
          'Discuss expedited review programs (Loudoun 4-week, Santa Clara priority)',
          'Clarify energy code path (ASHRAE 90.1, 90.4, or Title 24)',
        ],
      },
      {
        step: 3,
        title: 'Complete Construction Documents',
        description: 'Finalize IBC-compliant plans with state/local code amendments incorporated',
        duration: '6-10 weeks',
        deliverables: ['100% construction documents', 'Energy compliance calculations'],
        tips: [
          'California: Complete CALGreen checklist and Title 24 compliance forms',
          'Florida: Ensure wind load design meets FBC HVHZ if applicable',
        ],
      },
      {
        step: 4,
        title: 'Submit Building Permit Application',
        description: 'File complete permit package via jurisdiction online portal or in-person',
        duration: '1-2 weeks',
        deliverables: ['Application receipt', 'Fee payment confirmation'],
        tips: [
          'Use electronic submittal systems (ProjectDox, Bluebeam)',
          'Pay expedited fees if timeline critical',
        ],
      },
      {
        step: 5,
        title: 'Plan Review and Corrections',
        description: 'Respond to plan review comments across all disciplines (architectural, structural, MEP)',
        duration: '4-16 weeks (jurisdiction dependent)',
        deliverables: ['Review comment responses', 'Revised plan sets'],
        tips: [
          'Loudoun County: 4-8 weeks typical',
          'Santa Clara County: 8-16 weeks with CALGreen',
          'Maricopa County: 6-10 weeks standard',
        ],
      },
    ],

    keyContacts: [
      {
        role: 'Building Official',
        organization: 'County/City Building Department',
        purpose: 'IBC interpretation, code compliance approval, permit issuance',
      },
      {
        role: 'Plan Review Manager',
        organization: 'Building Department',
        purpose: 'Coordinate multi-discipline review, expedited processing',
      },
      {
        role: 'Energy Code Specialist',
        organization: 'Building Department or Third-Party',
        purpose: 'Title 24, ASHRAE 90.1/90.4 compliance review',
      },
      {
        role: 'State-Licensed Architect',
        organization: 'Design Team',
        purpose: 'IBC and state code compliance, construction documents',
      },
    ],

    estimatedCosts: {
      total: '$200,000 - $800,000',
      breakdown: [
        { item: 'Building permit fees (0.5-1.5% of valuation)', cost: '$150,000 - $500,000' },
        { item: 'Plan review fees', cost: '$40,000 - $150,000' },
        { item: 'Expedited review premium (25-50%)', cost: '$15,000 - $80,000' },
        { item: 'Third-party plan review (if used)', cost: '$20,000 - $50,000' },
        { item: 'Energy code consultant (Title 24/ASHRAE 90.4)', cost: '$15,000 - $40,000' },
      ],
      notes: 'California projects typically 20-30% higher due to Title 24 and CALGreen',
    },

    timeline: {
      total: '4-16 weeks (highly jurisdiction dependent)',
      phases: [
        { phase: 'Pre-submittal coordination', duration: '2-3 weeks' },
        { phase: 'Application submittal', duration: '1-2 weeks' },
        { phase: 'Plan review (Loudoun County VA)', duration: '4-8 weeks' },
        { phase: 'Plan review (Maricopa County AZ)', duration: '6-10 weeks' },
        { phase: 'Plan review (Santa Clara CA)', duration: '8-16 weeks' },
        { phase: 'Corrections and final approval', duration: '2-4 weeks' },
      ],
      factors: [
        'Jurisdiction workload and data center experience',
        'Use of expedited review or third-party services',
        'State-specific requirements (CALGreen, FBC)',
        'Completeness of initial submittal',
      ],
    },

    practicalTips: [
      'Loudoun County VA offers fastest permitting (4-8 weeks) with data center expertise',
      'California projects: Budget 12-16 weeks and engage Title 24 consultant early',
      'Florida: Verify product approvals for HVHZ components before specification',
      'Use third-party plan review in backlogged jurisdictions (Phoenix, Silicon Valley)',
      'ASHRAE 90.4 compliance requires specialist - not all jurisdictions accept it yet',
    ],

    commonMistakes: [
      'Assuming IBC requirements are uniform - state amendments vary dramatically',
      'Not budgeting adequate time for California CALGreen compliance',
      'Specifying non-approved products in Florida (product approval system)',
      'Submitting Title 24 compliance without CEC-approved software',
      'Underestimating plan review times in high-growth data center markets',
    ],

    faqs: [
      {
        question: 'What is the difference between IBC, CBC, and FBC?',
        answer: 'IBC (International Building Code) is the model code adopted by most US jurisdictions. CBC (California Building Code) is California\'s state-modified version with Title 24 energy and CALGreen sustainability requirements. FBC (Florida Building Code) is Florida\'s modified version emphasizing hurricane resistance. All derive from IBC but have significant state amendments.',
      },
      {
        question: 'How long does building permit review take in Northern Virginia?',
        answer: 'Loudoun County (Data Center Alley) offers 4-8 week review with dedicated data center team. Expedited review (50% premium) can reduce to 4-6 weeks. Third-party review option provides 2-3 week turnaround. This is among the fastest in the US due to county\'s data center specialization.',
      },
      {
        question: 'Is ASHRAE 90.4 accepted for energy code compliance?',
        answer: 'ASHRAE 90.4-2019 is the first energy standard specifically for data centers, but adoption is still limited. Progressive jurisdictions accept it as alternative to ASHRAE 90.1, but pre-submittal confirmation is essential. Requires specialized consultant familiar with data center energy metrics. California still requires Title 24 regardless.',
      },
      {
        question: 'What are California CALGreen requirements for data centers?',
        answer: 'CALGreen (Title 24 Part 11) mandates 65% construction waste diversion, low-VOC materials, and water-efficient landscaping. Tier 1 (voluntary but often required) adds 15% energy improvement over Title 24, water use reduction, and enhanced commissioning. Many California jurisdictions require Tier 1 as condition of approval for large industrial projects.',
      },
    ],

    regulatoryReferences: [
      {
        name: 'International Code Council (ICC)',
        type: 'industry',
        citation: 'IBC 2021',
        agency: 'International Code Council',
        url: 'https://www.iccsafe.org',
        description: 'Publisher of IBC and related model building codes adopted throughout US',
      },
      {
        name: 'California Building Standards Code',
        type: 'state',
        citation: 'California Code of Regulations Title 24',
        agency: 'California Building Standards Commission',
        url: 'https://www.dgs.ca.gov/BSC',
        description: 'California state building code including Title 24 energy and CALGreen',
      },
      {
        name: 'Florida Building Code',
        type: 'state',
        citation: 'Florida Statutes Chapter 553',
        agency: 'Florida Building Commission',
        url: 'https://www.floridabuilding.org',
        description: 'Florida state building code with hurricane and flood provisions',
      },
      {
        name: 'ASHRAE Standards',
        type: 'industry',
        agency: 'American Society of Heating, Refrigerating and Air-Conditioning Engineers',
        url: 'https://www.ashrae.org',
        description: 'ASHRAE 90.1 (commercial energy) and 90.4 (data center energy) standards',
      },
    ],

    stateSpecificNotes: [
      {
        state: 'virginia',
        requirements: [
          'IBC 2018 adopted statewide via Virginia Uniform Statewide Building Code (USBC)',
          'Loudoun County: 4-8 week expedited review, dedicated data center plan review team',
          'Climate Zone 4A: Air-side economizers required per IECC/ASHRAE 90.1',
        ],
        incentives: [
          'Sales tax exemption on data center equipment and energy',
          'Loudoun County fast-track permitting program for qualified projects',
        ],
        agencies: [
          'Virginia Department of Housing and Community Development (DHCD)',
          'Loudoun County Department of Building and Development',
        ],
      },
      {
        state: 'california',
        requirements: [
          'California Building Code (CBC) based on IBC with extensive state amendments',
          'Title 24 Part 6 energy code exceeds ASHRAE 90.1 significantly',
          'CALGreen (Title 24 Part 11) mandatory measures, Tier 1 often required locally',
          'CEC-approved software (CBECC-Com) required for energy compliance modeling',
          'Water-cooled designs face drought scrutiny - recycled water preferred',
        ],
        incentives: [
          'Sales tax exemption on manufacturing equipment (data centers qualify)',
          'Some utilities offer rebates for energy efficiency beyond Title 24',
        ],
        agencies: [
          'California Building Standards Commission',
          'California Energy Commission (CEC)',
          'Local building departments (Santa Clara, LA, Sacramento counties)',
        ],
        notes: 'Longest permitting timelines (8-16 weeks) due to CALGreen and Title 24 complexity',
      },
      {
        state: 'arizona',
        requirements: [
          'IBC 2018 adopted with Arizona-specific amendments',
          'Climate Zone 2B (hot dry): Economizers beneficial for dry-bulb cooling',
          'Water scarcity drives preference for air-cooled infrastructure',
          'Groundwater regulations may restrict water-cooled designs',
        ],
        incentives: [
          'Transaction privilege tax (sales tax) exemption on equipment',
          'Property tax reclassification for lower assessment',
        ],
        agencies: [
          'Arizona Department of Fire, Building and Life Safety',
          'Maricopa County Development Services',
        ],
      },
    ],

    federalRequirements: [
      'National Electrical Code (NEC) 2020 or 2023 via local adoption',
      'Americans with Disabilities Act (ADA) accessibility requirements',
      'OSHA construction safety standards (29 CFR 1926)',
    ],
  },

  // ============================================================================
  // Checkpoint 4.2: Environmental Permits (Air, Water, Waste) - USA
  // ============================================================================
  {
    id: 'usa-dc-4-2',
    phase: 4,
    checkpoint: 2,
    region: 'USA',
    title: 'Environmental Permits (Air, Water, Waste) - USA',
    estimatedDuration: '6-12 months (longer in non-attainment areas)',

    overview: `Environmental permitting for US data centers centers on federal Clean Air Act compliance for backup generators, Clean Water Act NPDES permits for stormwater, and state/local solid waste regulations. Air quality permitting is the most complex and time-consuming, with Title V major source permits taking 9-12 months in non-attainment areas and requiring emission offsets.

California Air Resources Board (CARB) enforces the nation's most stringent generator emission standards, requiring Tier 4 Final engines or equivalent emission controls. The Bay Area Air Quality Management District (BAAQMD) and South Coast AQMD apply additional local requirements beyond state and federal law. Emergency generator classification is critical - true emergency use limited to 50-100 hours/year testing versus non-emergency operation requiring full Prevention of Significant Deterioration (PSD) review.

NPDES Construction General Permit (CGP) coverage is mandatory for sites disturbing 1+ acres under federal Clean Water Act Section 402(p). States with EPA-delegated authority (most states) administer permits with varying requirements. Industrial stormwater permits may apply if outdoor equipment storage or vehicle maintenance occurs. Section 404 wetlands permits from US Army Corps of Engineers add 3-6 months if wetlands are present on site.`,

    objectives: [
      'Obtain Clean Air Act Title V or minor source air permit for generators',
      'Navigate CARB and local air district requirements in California',
      'Determine emergency vs non-emergency generator classification',
      'Secure NPDES Construction General Permit (CGP) before earthwork',
      'Obtain Section 404 wetlands permit if wetlands present (USACE)',
      'Comply with RCRA hazardous waste regulations for battery disposal',
      'Navigate state-specific e-waste and battery recycling requirements',
    ],

    requiredDocuments: [
      {
        name: 'Air Quality Permit Application (Title V or Minor Source)',
        description: 'PTE (Potential to Emit) calculations, BACT analysis for major sources, NSR/PSD review if applicable',
        required: true,
      },
      {
        name: 'NPDES Construction General Permit NOI',
        description: 'Notice of Intent for construction stormwater discharge under federal CGP',
        required: true,
      },
      {
        name: 'Stormwater Pollution Prevention Plan (SWPPP)',
        description: 'Site-specific erosion control and pollution prevention plan per EPA CGP requirements',
        required: true,
      },
      {
        name: 'Section 404 Wetlands Permit Application',
        description: 'US Army Corps of Engineers permit for dredge/fill activities in wetlands (if applicable)',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'Clean Air Act - Title V Operating Permits',
        version: '42 USC § 7401 et seq.',
        reference: '40 CFR Part 70',
        summary: 'Federal major source air quality permits for facilities with PTE ≥100 tons/year (any criteria pollutant) or ≥25 tons/year in non-attainment areas',
        url: 'https://www.epa.gov/title-v-operating-permits',
      },
      {
        title: 'New Source Review (NSR) and Prevention of Significant Deterioration (PSD)',
        version: '40 CFR Parts 51, 52',
        reference: 'Clean Air Act Sections 165, 173',
        summary: 'Pre-construction review for new major sources or major modifications. PSD in attainment areas, NSR in non-attainment areas.',
        url: 'https://www.epa.gov/nsr',
      },
      {
        title: 'NPDES Stormwater Program',
        version: '40 CFR Part 122',
        reference: 'Clean Water Act Section 402(p)',
        summary: 'National Pollutant Discharge Elimination System permits for stormwater from construction (CGP) and industrial activities',
        url: 'https://www.epa.gov/npdes',
      },
    ],

    risks: [
      {
        title: 'Non-Attainment Area Major Source Triggers',
        description: 'Sites in ozone or PM2.5 non-attainment areas trigger major source at ≥25 tons/year, requiring 9-12 month PSD review and emission offsets',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Verify EPA attainment status during site selection (Green Book)',
          'Use Tier 4 Final generators to minimize NOx emissions',
          'Limit generator testing to 50-100 hours/year for emergency classification',
          'Purchase emission reduction credits (ERCs) proactively in California',
        ],
      },
      {
        title: 'California CARB and Local Air District Requirements',
        description: 'CARB enforces strictest generator standards nationally; BAAQMD and SCAQMD add local requirements beyond state/federal',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Specify CARB-certified Tier 4 Final engines (90% NOx reduction vs Tier 2)',
          'Budget 9-12 months for air permitting in Bay Area or South Coast',
          'Engage local air quality consultant with district relationships',
          'Consider natural gas generators where fuel supply reliable',
        ],
      },
      {
        title: 'Section 404 Wetlands Delays',
        description: 'Army Corps wetlands permits add 3-6 months; Section 404(b)(1) alternatives analysis required',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Conduct wetlands delineation during due diligence',
          'Avoid wetlands through site design if possible',
          'Pursue Nationwide Permit 39 (limited impact) if eligible',
          'Budget for individual permit if >0.5 acre wetland impact',
        ],
      },
    ],

    detailedContent: `## Clean Air Act - Generator Permitting

### Federal Framework

**Title V Major Source Thresholds (40 CFR Part 70):**
- General: PTE ≥100 tons/year of any criteria pollutant (NOx, PM, CO, SO2, VOC)
- Non-Attainment Areas: ≥25 tons/year for pollutant of non-attainment
- Hazardous Air Pollutants (HAPs): ≥10 tons/year single HAP or ≥25 tons/year total HAPs
- Title V review timeline: 6-12 months (longer in non-attainment)

**Minor Source Permits:**
- Below Title V thresholds
- Synthetic Minor: Voluntary emission limits (e.g., restrict operating hours) to avoid major source
- Permit by Rule: Streamlined for standardized small equipment
- State Minor Source: State-specific requirements and timelines (2-6 months)

**New Source Review (NSR) and Prevention of Significant Deterioration (PSD):**
- Applies to new major sources and major modifications
- PSD (attainment areas): BACT (Best Available Control Technology) analysis required
- NSR (non-attainment): LAER (Lowest Achievable Emission Rate) and emission offsets required
- Timeline: 9-12 months due to public comment, BACT/LAER analysis

### Emergency vs Non-Emergency Classification

**Emergency Generator (40 CFR 60 Subpart IIII):**
- Definition: Operates only during power outages, mandatory testing, and emergency demand response
- Testing Limits: 100 hours/year total (50 hours maintenance + 50 hours non-emergency)
- Load bank testing: Limited to 50 hours/year
- Benefits: Exempt from some emission standards, simpler permitting
- Restrictions: Cannot operate for peak shaving, demand response beyond emergencies

**Non-Emergency Generator:**
- Can operate for peak shaving, demand response, non-emergency backup
- Subject to full NSR/PSD review if major source
- Requires more stringent emission controls
- Higher permitting costs and timeline
- Revenue opportunities from grid services

**Data Center Considerations:**
- Most data centers classify generators as emergency
- Limit testing to 50-100 hours/year to maintain classification
- Document all runtime hours meticulously for compliance
- Peak shaving triggers non-emergency classification

### Emission Reduction Technologies

**Diesel Engine Tiers (EPA Standards):**
- Tier 2 (2005-2010): Baseline NOx ~6.0 g/hp-hr
- Tier 3 (2006-2011): NOx ~4.0 g/hp-hr
- Tier 4 Interim (2008-2014): NOx ~2.0 g/hp-hr, PM ~0.02 g/hp-hr
- Tier 4 Final (2014+): NOx ~0.4 g/hp-hr (90% reduction), PM ~0.02 g/hp-hr
- Cost premium: Tier 4 Final ~20-30% higher than Tier 2

**Post-Combustion Controls:**
- Selective Catalytic Reduction (SCR): 80-90% NOx reduction, requires urea (DEF) injection
- Diesel Particulate Filter (DPF): 85%+ PM reduction, requires regeneration cycles
- Diesel Oxidation Catalyst (DOC): CO and VOC reduction, some PM reduction
- Combined systems (SCR+DPF) achieve near-zero emissions

**Fuel Alternatives:**
- Natural Gas Generators: 70-90% lower NOx vs diesel, no PM, cleaner air permitting
- Renewable Diesel (HVO): Drop-in fuel, 30-50% NOx reduction, lower carbon
- Biodiesel (B20): Slight NOx increase but PM reduction

### State and Local Air Quality Requirements

**California Air Resources Board (CARB):**

**In-Use Off-Road Diesel Regulation:**
- All new diesel generators >50 HP must be CARB-certified Tier 4 Final
- Existing generators: Compliance schedule based on fleet size and age
- Applies statewide to all data centers

**Airborne Toxic Control Measure (ATCM) for Stationary Diesel Engines:**
- Limits PM emissions from standby diesel engines
- Tier 4 engines comply; older tiers require retrofit or replacement
- Annual reporting required

**Local Air Districts (38 districts statewide):**

**Bay Area AQMD (San Francisco, Oakland, Silicon Valley):**
- Regulation 9, Rule 8: Nitrogen Oxides and Carbon Monoxide from Stationary Engines
- BACT requirements stricter than federal
- Tier 4 Final + SCR may be required for large generators
- Non-attainment for ozone (summer) - ≥25 tons/year NOx triggers major source
- Permit timeline: 8-12 months for major sources
- Emission reduction credits required for major source NSR

**South Coast AQMD (Los Angeles, Orange County):**
- Rule 1110.2: Emissions from Stationary Internal Combustion Engines
- Most stringent in US - 0.15 g/bhp-hr NOx limit (requires SCR on top of Tier 4)
- Extreme non-attainment for ozone - very difficult to permit large generator farms
- Emission offsets required at 1.2:1 ratio (must offset 1.2 tons for every 1 ton emitted)
- Consider alternative sites outside SCAQMD if possible

**San Joaquin Valley APCD (Fresno, Bakersfield):**
- Rule 4702: Internal Combustion Engines
- Serious non-attainment for ozone and PM2.5
- BACT requirements, emission offsets required

**Other Key California Districts:**
- Sacramento Metro AQMD: Moderate ozone non-attainment
- San Diego APCD: Attainment status - easier permitting
- Placer County APCD: Tahoe-area data centers, moderate requirements

**Texas:**
- Texas Commission on Environmental Quality (TCEQ) administers air permits
- PSD/NSR review for major sources
- Most areas in attainment - simpler than California
- Emergency generator exemptions available under 30 TAC 106.512
- Dallas-Fort Worth: Moderate ozone non-attainment (≥100 tons/year trigger)
- Houston-Galveston: Serious ozone non-attainment (more stringent)

**Other States:**
- Virginia: Virginia DEQ administers permits, mostly attainment areas
- Arizona: ADEQ permits, Phoenix moderate ozone non-attainment
- Georgia: EPD permits, Atlanta moderate ozone non-attainment
- Illinois: EPA Region 5, Chicago marginal ozone non-attainment

### Attainment Status by Major Data Center Market

**Check EPA Green Book for Current Status:**

**Attainment Areas (Easier Permitting):**
- Northern Virginia (Loudoun, Prince William counties)
- Most of Texas (except DFW, Houston)
- Nevada (Reno, Las Vegas)
- Oregon (Hillsboro, The Dalles)
- Ohio (Columbus, Cleveland)
- Iowa, Nebraska (emerging markets)

**Non-Attainment Areas (Challenging Permitting):**
- California (all major markets): Ozone and/or PM2.5
- Phoenix, AZ: Moderate ozone non-attainment
- Atlanta, GA: Moderate ozone non-attainment
- Chicago, IL: Marginal ozone non-attainment
- Dallas-Fort Worth, TX: Moderate ozone non-attainment

## Clean Water Act - Stormwater Permitting

### NPDES Construction General Permit (CGP)

**Federal Baseline (40 CFR 122.26):**
- Required for construction sites disturbing ≥1 acre
- Administered by EPA or EPA-delegated states (most states)
- Obtain coverage before any earth-disturbing activities
- Notice of Intent (NOI) filing triggers coverage

**EPA 2022 CGP (EPA-Administered States):**
- Alaska, Idaho, Massachusetts, New Hampshire, New Mexico: EPA direct
- All other states: State-administered with EPA oversight

**State-Administered Programs:**

**California SWRCB Construction General Permit:**
- Risk-based approach: Risk Level 1 (low), 2 (medium), 3 (high)
- Effluent monitoring required for Risk Level 2 and 3
- Rain Event Action Plans (REAPs) for Risk Level 2/3
- Qualified SWPPP Developer (QSD) certification required
- Qualified SWPPP Practitioner (QSP) for inspections

**Virginia VPDES General Permit for Construction:**
- Virginia DEQ administers
- Electronic NOI filing via Virginia DEQ system
- Inspections: every 7 days and within 48 hours of 0.5" rain
- Stabilization within 7 days of reaching final grade

**Texas TPDES Construction General Permit:**
- TCEQ administers
- Small construction (1-5 acres) vs large construction (>5 acres)
- Edwards Aquifer region: Additional requirements

### SWPPP Requirements

**Minimum Federal Requirements:**
- Site description, topography, soils
- Erosion and sediment control best management practices (BMPs)
- Pollution prevention measures for materials, waste, hazardous materials
- Inspection and maintenance protocols
- Corrective action procedures

**Typical BMPs for Data Center Construction:**
- Perimeter silt fencing and sediment barriers
- Inlet protection for all storm drain inlets
- Stabilized construction entrance (rock pad)
- Sediment basins for sites >10 acres
- Temporary seeding/mulching of exposed areas
- Dust control (water truck)

**Inspection Requirements:**
- Weekly inspections by qualified inspector
- Within 24 hours of 0.5" rain event (0.25" in some states)
- Document deficiencies and corrective actions
- Maintain inspection log on-site

**California-Specific:**
- QSP certification required for inspectors
- Biotreatment BMPs may be required (Risk Level 3)
- Active treatment systems (e.g., pH adjustment) if needed

### Section 404 Wetlands Permits (US Army Corps of Engineers)

**Clean Water Act Section 404:**
- Regulates discharge of dredge/fill material into waters of the US
- Jurisdictional wetlands defined by hydrology, hydrophytic vegetation, hydric soils
- Corps of Engineers administers permits

**Nationwide Permits (NWPs):**
- Pre-authorized for minimal impact activities
- NWP 39 (Commercial/Institutional Development): Up to 0.5 acre wetland impact
- Pre-construction notification (PCN) required for most NWPs
- Faster than individual permits (30-60 days)

**Individual Permits:**
- Required for >0.5 acre wetland impacts or if NWP unavailable
- Section 404(b)(1) alternatives analysis required
- Public notice and comment period (30 days)
- Timeline: 3-6 months typical, can be longer with EPA objection

**Mitigation Requirements:**
- Avoid wetlands where practicable (alternatives analysis)
- Minimize unavoidable impacts through design
- Compensate for unavoidable impacts via mitigation banking or permittee-responsible mitigation
- Mitigation ratios: 1:1 to 3:1 depending on wetland type and quality

**State 401 Water Quality Certification:**
- Required concurrently with 404 permit
- State environmental agency reviews water quality impacts
- Can add conditions or deny 404 permit

## Solid and Hazardous Waste Regulations

### RCRA Hazardous Waste (40 CFR Part 262)

**Conditionally Exempt Small Quantity Generator (CESQG):**
- <100 kg/month hazardous waste
- Most data centers qualify due to limited hazardous waste
- Minimal record-keeping requirements

**Small Quantity Generator (SQG):**
- 100-1,000 kg/month hazardous waste
- EPA ID number required
- Manifests for waste shipments

**Data Center Wastes:**
- Lead-acid batteries: Universal waste (streamlined regulations)
- Lithium-ion batteries: Not RCRA hazardous but state regulations apply
- Electronic waste (e-waste): State-specific regulations
- Used oil from generators: Managed under used oil regulations

### State E-Waste and Battery Regulations

**California:**

**Electronic Waste Recycling Act:**
- Covered electronic devices (CED): Monitors, TVs, servers with screens
- Recycling fee at purchase (covered by retailer/manufacturer)
- Disposal restrictions: Cannot landfill CEDs
- Data centers: Must use authorized e-waste recyclers

**Rechargeable Battery Recycling Act:**
- Lithium-ion battery recycling mandatory
- Call2Recycle or equivalent program
- Hazardous waste designation for damaged/defective batteries

**Universal Waste Rule (DTSC):**
- Batteries, electronic devices, lamps, mercury devices
- Streamlined management vs full RCRA
- Storage limits (1 year) and labeling requirements

**New York:**
- Electronic Equipment Recycling and Reuse Act: Manufacturer take-back programs
- Rechargeable Battery Law: Retailer take-back

**Washington:**
- E-Cycle Washington: Manufacturer-funded recycling
- Lights and batteries covered under universal waste

**Texas:**
- Computer Equipment Recycling Program
- No state-mandated battery recycling (federal only)

### Best Practices for Data Center Waste

**Asset Disposition Programs:**
- Partner with certified e-waste recyclers (R2, e-Stewards certified)
- Data destruction certificates for all storage media
- Track chain of custody for decommissioned equipment

**Battery Management:**
- Lead-acid: Universal waste rules (label, store <1 year, manifest shipments)
- Lithium-ion: State-specific recycling requirements, fire safety protocols
- Document recycling to demonstrate compliance

## Water Use and Discharge

### Water-Cooled Data Center Considerations

**Cooling Tower Blowdown:**
- TDS, conductivity, temperature, biocides
- May require industrial wastewater permit (NPDES or local sewer authority)
- Pretreatment: pH adjustment, temperature reduction
- Zero liquid discharge (ZLD) in water-scarce areas (Arizona, California)

**NPDES Industrial Stormwater (Multi-Sector General Permit):**
- Sector O: Cooling towers, equipment storage
- Quarterly visual monitoring, annual analytical monitoring
- Benchmark values for some parameters

**Drought Restrictions:**
- California: Water-cooled data centers scrutinized during droughts
- Recycled water mandates in some jurisdictions
- Air-cooled preferred in Southwest (AZ, NM, NV)`,

    stepByStep: [
      {
        step: 1,
        title: 'Determine Federal and State Air Quality Requirements',
        description: 'Calculate PTE for generators, verify EPA attainment status, identify applicable state/local air district rules',
        duration: '2-3 weeks',
        deliverables: ['PTE calculations', 'Attainment status verification', 'Permit requirements matrix'],
        tips: [
          'Check EPA Green Book for non-attainment areas',
          'California: Identify local air district (BAAQMD, SCAQMD, etc.)',
          'Specify Tier 4 Final generators to minimize NOx emissions',
        ],
      },
      {
        step: 2,
        title: 'Prepare and Submit Air Quality Permit Application',
        description: 'Complete Title V or minor source permit application with emission calculations and BACT analysis if required',
        duration: '4-6 weeks',
        deliverables: ['Air permit application', 'BACT analysis (if major source)'],
        tips: [
          'Engage air quality consultant with local agency relationships',
          'Non-attainment areas: Budget 9-12 months for review',
          'California: Coordinate with local air district early',
        ],
      },
      {
        step: 3,
        title: 'File NPDES Construction General Permit NOI',
        description: 'Submit Notice of Intent for stormwater discharge coverage before any earthwork',
        duration: '2-3 weeks',
        deliverables: ['NOI submittal confirmation', 'SWPPP'],
        tips: [
          'California: Hire QSD/QSP certified professionals',
          'Obtain coverage before clearing vegetation',
          'Post NOI on-site per permit requirements',
        ],
      },
      {
        step: 4,
        title: 'Conduct Wetlands Delineation (if applicable)',
        description: 'Identify jurisdictional wetlands and determine Corps of Engineers permitting needs',
        duration: '3-4 weeks',
        deliverables: ['Wetlands delineation report', 'Jurisdictional determination'],
        tips: [
          'Perform during due diligence to avoid surprises',
          'Pursue NWP 39 if <0.5 acre impact',
          'Individual permit adds 3-6 months to timeline',
        ],
      },
      {
        step: 5,
        title: 'Navigate Air Permit Review and Public Comment',
        description: 'Respond to agency technical review, public notice period, and finalize permit',
        duration: '3-12 months (jurisdiction and attainment status dependent)',
        deliverables: ['Response to comments', 'Final air permit'],
        tips: [
          'Attainment areas: 3-6 months typical',
          'Non-attainment: 9-12 months with offsets',
          'California Bay Area/LA: Plan for longest timelines',
        ],
      },
    ],

    keyContacts: [
      {
        role: 'State Environmental Agency - Air Quality Division',
        organization: 'State DEQ/ADEQ/TCEQ/CARB',
        purpose: 'Air quality permit review, Title V/NSR/PSD approval',
      },
      {
        role: 'Local Air Quality Management District (California)',
        organization: 'BAAQMD, SCAQMD, SJVAPCD, etc.',
        purpose: 'Local air quality permits, BACT determination, emission offsets',
      },
      {
        role: 'EPA Regional Office',
        organization: 'US Environmental Protection Agency Regions 1-10',
        purpose: 'Federal oversight, PSD review, EPA-administered state permits',
      },
      {
        role: 'US Army Corps of Engineers - Regulatory Division',
        organization: 'USACE District Office',
        purpose: 'Section 404 wetlands permits, jurisdictional determinations',
      },
    ],

    estimatedCosts: {
      total: '$100,000 - $500,000',
      breakdown: [
        { item: 'Air permit consulting and application', cost: '$40,000 - $200,000' },
        { item: 'Air permit fees (state dependent)', cost: '$5,000 - $75,000' },
        { item: 'Emission reduction credits (California non-attainment)', cost: '$0 - $200,000+' },
        { item: 'SWPPP preparation and QSD/QSP (California)', cost: '$15,000 - $60,000' },
        { item: 'Wetlands delineation and 404 permit', cost: '$10,000 - $50,000' },
        { item: 'NPDES permit fees', cost: '$500 - $5,000' },
      ],
      notes: 'California projects significantly higher due to CARB, local air districts, and emission offsets. Non-attainment areas can double air permitting costs.',
    },

    timeline: {
      total: '6-12 months (longer in non-attainment)',
      phases: [
        { phase: 'Air permit determination and application prep', duration: '4-6 weeks' },
        { phase: 'Air permit review (attainment areas)', duration: '3-6 months' },
        { phase: 'Air permit review (non-attainment, CA)', duration: '9-12 months' },
        { phase: 'NPDES stormwater NOI', duration: '2-3 weeks' },
        { phase: 'Section 404 wetlands permit (if needed)', duration: '3-6 months' },
      ],
      factors: [
        'EPA attainment status (non-attainment adds 3-6 months)',
        'California vs other states (CA adds 3-6 months)',
        'Local air district requirements (BAAQMD, SCAQMD)',
        'Wetlands presence and impact magnitude',
      ],
    },

    practicalTips: [
      'Verify EPA Green Book attainment status during site selection - non-attainment areas dramatically increase timeline and cost',
      'California: Specify CARB Tier 4 Final generators exclusively - older tiers will not permit',
      'Emergency generator classification (50-100 hrs/year testing) avoids major source triggers',
      'Northern Virginia, Phoenix, Atlanta: Generally attainment or moderate non-attainment - easier than California',
      'Bay Area and LA data centers: Budget 12+ months for air permitting and 6-figure emission offset costs',
    ],

    commonMistakes: [
      'Not checking EPA attainment status before site acquisition - discovers non-attainment too late',
      'Underestimating California air permitting timeline (9-12 months typical)',
      'Specifying non-CARB certified generators in California (will not permit)',
      'Starting construction before NPDES stormwater NOI coverage obtained',
      'Classifying generators as emergency but operating >100 hours/year',
      'Not conducting wetlands delineation during due diligence - discovers wetlands too late',
    ],

    faqs: [
      {
        question: 'What is the difference between attainment and non-attainment areas?',
        answer: 'Attainment areas meet EPA National Ambient Air Quality Standards (NAAQS) for criteria pollutants. Non-attainment areas exceed standards for one or more pollutants (typically ozone or PM2.5). Non-attainment areas have major source thresholds as low as 25 tons/year (vs 100 tons/year in attainment), require LAER instead of BACT, and mandate emission offsets. Permitting takes 9-12 months vs 3-6 months in attainment areas.',
      },
      {
        question: 'How long does air permitting take in California vs other states?',
        answer: 'California air permitting takes 9-12 months in Bay Area (BAAQMD) or Los Angeles (SCAQMD) due to ozone non-attainment, strict local rules, and emission offset requirements. Attainment-area states (Virginia, much of Texas, Nevada) complete air permits in 3-6 months. California also requires CARB Tier 4 Final generators adding equipment cost.',
      },
      {
        question: 'What are emission reduction credits and when are they required?',
        answer: 'Emission Reduction Credits (ERCs) are required in non-attainment areas when new major sources increase emissions. You must offset new emissions by purchasing credits from facilities that reduced emissions below requirements. California\'s SCAQMD requires 1.2:1 offset ratio (offset 1.2 tons for every 1 ton emitted). ERCs cost varies but can exceed $100,000-$200,000 for large generator farms.',
      },
      {
        question: 'Do I need a Section 404 wetlands permit?',
        answer: 'Section 404 permit from US Army Corps of Engineers is required if your project involves dredge or fill activities in jurisdictional wetlands (waters of the US). Conduct wetlands delineation during due diligence. If wetlands present and <0.5 acre impact, pursue Nationwide Permit 39 (30-60 days). Individual permits for >0.5 acre take 3-6 months and require alternatives analysis.',
      },
    ],

    regulatoryReferences: [
      {
        name: 'Clean Air Act',
        type: 'federal',
        citation: '42 USC § 7401 et seq.',
        agency: 'US Environmental Protection Agency',
        url: 'https://www.epa.gov/clean-air-act-overview',
        description: 'Federal air quality law establishing NAAQS, Title V permits, NSR/PSD review',
      },
      {
        name: 'Title V Operating Permits Program',
        type: 'federal',
        citation: '40 CFR Part 70',
        agency: 'US Environmental Protection Agency',
        url: 'https://www.epa.gov/title-v-operating-permits',
        description: 'Major source air quality permit program for facilities ≥100 tons/year',
      },
      {
        name: 'New Source Review (NSR) and Prevention of Significant Deterioration (PSD)',
        type: 'federal',
        citation: '40 CFR Parts 51, 52',
        agency: 'US Environmental Protection Agency',
        url: 'https://www.epa.gov/nsr',
        description: 'Pre-construction review for new major sources, BACT/LAER requirements',
      },
      {
        name: 'NPDES Stormwater Program',
        type: 'federal',
        citation: '40 CFR Part 122',
        agency: 'US Environmental Protection Agency',
        url: 'https://www.epa.gov/npdes',
        description: 'Construction General Permit (CGP) for sites disturbing ≥1 acre',
      },
      {
        name: 'Section 404 Wetlands Permits',
        type: 'federal',
        citation: '33 USC § 1344',
        agency: 'US Army Corps of Engineers',
        url: 'https://www.usace.army.mil/Missions/Civil-Works/Regulatory-Program-and-Permits/',
        description: 'Permits for dredge/fill activities in waters of the US',
      },
      {
        name: 'California Air Resources Board (CARB)',
        type: 'state',
        citation: 'California Health and Safety Code Division 26',
        agency: 'California Air Resources Board',
        url: 'https://ww2.arb.ca.gov/',
        description: 'State air quality agency enforcing strictest generator emission standards',
      },
      {
        name: 'Bay Area Air Quality Management District',
        type: 'local',
        agency: 'BAAQMD (San Francisco Bay Area)',
        url: 'https://www.baaqmd.gov/',
        description: 'Local air district for Silicon Valley, San Francisco, Oakland',
      },
      {
        name: 'South Coast Air Quality Management District',
        type: 'local',
        agency: 'SCAQMD (Los Angeles Basin)',
        url: 'http://www.aqmd.gov/',
        description: 'Local air district for Los Angeles, Orange County - strictest in nation',
      },
    ],

    stateSpecificNotes: [
      {
        state: 'california',
        requirements: [
          'CARB Tier 4 Final engines mandatory for new generators >50 HP',
          'Local air districts (BAAQMD, SCAQMD) enforce additional requirements beyond state/federal',
          'Ozone and PM2.5 non-attainment statewide - major source threshold 25 tons/year NOx',
          'Emission reduction credits (ERCs) required for major source NSR in non-attainment areas',
          'Construction General Permit requires QSD/QSP certified professionals',
          'Water-cooled data centers face drought scrutiny - recycled water preferred',
        ],
        incentives: [],
        agencies: [
          'California Air Resources Board (CARB)',
          'Bay Area Air Quality Management District (BAAQMD)',
          'South Coast Air Quality Management District (SCAQMD)',
          'San Joaquin Valley Air Pollution Control District (SJVAPCD)',
          'State Water Resources Control Board (SWRCB)',
        ],
        notes: 'Longest air permitting timelines in US (9-12 months) and highest costs due to emission offsets',
      },
      {
        state: 'virginia',
        requirements: [
          'Virginia DEQ administers air permits under delegated EPA authority',
          'Northern Virginia: Attainment area for all criteria pollutants - easier permitting',
          'Title V if ≥100 tons/year, minor source permits for smaller facilities',
          'VPDES Construction General Permit required for sites ≥1 acre',
          'Emergency generators: Limit to 100 hours/year testing to avoid major source',
        ],
        incentives: [],
        agencies: [
          'Virginia Department of Environmental Quality (DEQ)',
          'Virginia Department of Health (water permits in some areas)',
        ],
        notes: 'Favorable air quality permitting compared to California - 3-6 month timeline typical',
      },
      {
        state: 'arizona',
        requirements: [
          'ADEQ administers air permits',
          'Phoenix: Moderate ozone non-attainment area (≥100 tons/year major source threshold)',
          'Water scarcity drives air-cooled infrastructure preference',
          'Groundwater regulations restrict water-cooled designs in some areas',
        ],
        incentives: [],
        agencies: [
          'Arizona Department of Environmental Quality (ADEQ)',
          'Maricopa County Air Quality Department',
        ],
      },
      {
        state: 'texas',
        requirements: [
          'TCEQ administers air and water permits',
          'Dallas-Fort Worth: Moderate ozone non-attainment (≥100 tons/year)',
          'Houston-Galveston: Serious ozone non-attainment (more stringent)',
          'Most of Texas: Attainment areas with simpler permitting',
          'Emergency generator exemptions available under 30 TAC 106.512',
        ],
        incentives: [],
        agencies: [
          'Texas Commission on Environmental Quality (TCEQ)',
        ],
      },
    ],

    federalRequirements: [
      'Clean Air Act Title V or state minor source permits for generators',
      'NPDES Construction General Permit for sites ≥1 acre (40 CFR 122.26)',
      'Section 404 wetlands permit if jurisdictional wetlands impacted (33 USC § 1344)',
      'RCRA hazardous waste regulations (40 CFR Part 262) for batteries and e-waste',
    ],

    permitTypes: [
      {
        name: 'Title V Major Source Air Permit',
        agency: 'EPA or State Environmental Agency',
        timeline: '6-12 months',
        cost: '$50,000 - $200,000',
        required: true,
      },
      {
        name: 'State Minor Source Air Permit',
        agency: 'State Environmental Agency',
        timeline: '3-6 months',
        cost: '$10,000 - $50,000',
        required: true,
      },
      {
        name: 'NPDES Construction General Permit',
        agency: 'EPA or State (delegated)',
        timeline: '2-3 weeks',
        cost: '$500 - $5,000',
        required: true,
      },
      {
        name: 'Section 404 Wetlands Permit (Individual)',
        agency: 'US Army Corps of Engineers',
        timeline: '3-6 months',
        cost: '$15,000 - $75,000',
        required: false,
      },
      {
        name: 'Section 404 Nationwide Permit 39',
        agency: 'US Army Corps of Engineers',
        timeline: '30-60 days',
        cost: '$5,000 - $15,000',
        required: false,
      },
    ],
  },
];

export default USA_PHASE_4_CHECKPOINTS_PART1;
