/**
 * Phase 4: Permitting & Approvals
 * 5 Checkpoints covering regulatory approvals and permit acquisition
 */

import { WalkthroughCheckpoint } from '../../types/index';

export const PHASE_4_CHECKPOINTS: WalkthroughCheckpoint[] = [
  // ============================================================================
  // Checkpoint 4.1: Building Permit Applications
  // ============================================================================
  {
    id: 'us-dc-4-1',
    phase: 4,
    checkpoint: 1,
    title: 'Building Permit Applications',
    estimatedDuration: '3-6 months',

    overview: `Building permit acquisition is the formal approval process that authorizes construction to begin. This checkpoint covers assembling complete construction document packages, navigating plan review processes, managing third-party reviews, and implementing strategies to minimize permitting delays that can significantly impact project schedules.

Data centers present unique challenges for building officials who may have limited experience with mission-critical facilities. Expect detailed scrutiny of electrical systems, fire protection, mechanical redundancy, and life safety systems. Proactive engagement with building departments and thorough documentation accelerate the review process.

Many jurisdictions now offer expedited plan review options, third-party review alternatives, and dedicated teams for large commercial projects. Understanding these programs and structuring your submittal to take advantage of available resources can reduce permitting timelines from 4-6 months to 6-12 weeks in some markets.`,

    objectives: [
      'Prepare complete construction document package meeting code requirements',
      'Submit building permit applications for all required disciplines',
      'Navigate plan review process and respond to review comments efficiently',
      'Coordinate third-party reviews for fire protection and structural systems',
      'Obtain all necessary corrections and approvals',
      'Secure building permit issuance authorizing construction',
      'Establish inspection protocols and schedules with building department',
      'Leverage expedited review programs where available',
    ],

    requiredDocuments: [
      {
        name: 'Architectural Construction Documents',
        description: 'Complete building plans stamped by licensed architect',
        required: true,
      },
      {
        name: 'Structural Engineering Plans',
        description: 'Foundation and structural system drawings stamped by licensed engineer',
        required: true,
      },
      {
        name: 'MEP Engineering Plans',
        description: 'Mechanical, electrical, and plumbing system drawings with engineer stamps',
        required: true,
      },
      {
        name: 'Fire Protection Plans',
        description: 'Fire suppression and alarm system drawings stamped by fire protection engineer',
        required: true,
      },
      {
        name: 'Energy Code Compliance Documentation',
        description: 'ASHRAE 90.1 or state energy code compliance calculations',
        required: true,
      },
      {
        name: 'Deferred Submittal Register',
        description: 'List of items to be submitted during construction (equipment submittals, etc.)',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'International Building Code (IBC)',
        version: '2021',
        reference: 'Chapter 1-35',
        summary: 'Comprehensive building code addressing construction, occupancy, and safety',
      },
      {
        title: 'International Energy Conservation Code (IECC)',
        version: '2021',
        reference: 'Commercial Provisions',
        summary: 'Energy efficiency requirements for building envelope and systems',
      },
      {
        title: 'ASHRAE 90.1',
        version: '2019',
        reference: 'Energy Standard for Buildings',
        summary: 'Alternative compliance path for energy code requirements',
      },
      {
        title: 'NFPA 70 (NEC)',
        version: '2020',
        reference: 'National Electrical Code',
        summary: 'Electrical installation standards for safety and performance',
      },
    ],

    risks: [
      {
        title: 'Incomplete Submittal',
        description: 'Missing documents or information results in rejection and resubmittal delays',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Use jurisdiction-specific submittal checklist',
          'Schedule pre-submittal meeting with plan reviewers',
          'Engage consultant familiar with local requirements',
          'Allow buffer time in schedule for resubmittals',
        ],
      },
      {
        title: 'Extended Plan Review',
        description: 'Review process takes longer than anticipated due to complexity or staffing',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Submit complete, high-quality drawings first time',
          'Respond to review comments within 24-48 hours',
          'Consider third-party plan review if available',
          'Escalate delays through economic development contacts',
        ],
      },
      {
        title: 'Code Interpretation Disputes',
        description: 'Disagreement with building official on code requirements or compliance approach',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Document code interpretation discussions in writing',
          'Request formal code interpretations for novel systems',
          'Engage code consultants for complex issues',
          'Appeal to building board if necessary',
        ],
      },
    ],

    detailedContent: `## Permit Submittal Package

### Core Drawing Sets

**Architectural Drawings:**
- Site plan showing property boundaries, setbacks, parking
- Floor plans for all levels with room names and uses
- Building elevations and sections
- Wall sections and details
- Door and window schedules
- Finish schedules
- Accessibility compliance diagrams

**Structural Drawings:**
- Foundation plan with footing details
- Structural framing plans for all levels
- Column and beam schedules
- Connection details
- Lateral system design
- Seismic design documentation

**Mechanical Drawings:**
- HVAC equipment schedules and locations
- Ductwork layouts and sizes
- Cooling system diagrams (DX, chilled water, etc.)
- Equipment room layouts
- Refrigeration system details if applicable
- Economizer and air-side free cooling systems

**Electrical Drawings:**
- Utility service and main distribution
- Panel schedules and one-line diagrams
- Power distribution to critical loads
- Lighting plans and controls
- Emergency power systems (generators, UPS)
- Grounding and bonding details

**Plumbing Drawings:**
- Domestic water distribution
- Sanitary and storm drainage
- Roof drainage systems
- Backflow prevention
- Water heater locations

**Fire Protection Drawings:**
- Sprinkler system layout
- Fire alarm system
- Emergency egress plans
- Fire department access
- Smoke control systems if applicable

### Supporting Documentation

**Code Analysis:**
- Occupancy classification (typically B or I-2)
- Construction type determination
- Height and area calculations
- Means of egress analysis
- Fire resistance rating requirements

**Energy Compliance:**
- Building envelope compliance (R-values, U-factors)
- HVAC equipment efficiency
- Lighting power density calculations
- Mandatory provisions checklist
- Performance modeling if using alternative path

**Special Inspections:**
- List of special inspection requirements
- Qualified inspector assignments
- Testing protocols for critical systems

## Plan Review Process

### Initial Submittal

**Timing Considerations:**
- Submit as early as code allows (typically 85-90% complete)
- Coordinate submittal with site plan approval if separate
- Allow 6-12 weeks for initial review in most jurisdictions
- Larger projects may take 3-6 months

**Submittal Completeness:**
- Use jurisdiction's online portal if available
- Include complete fee payment
- Provide required number of plan sets (typically 3-5)
- Include all required technical reports
- Submit engineer and architect stamps

### Review Cycles

**First Review:**
- Reviewers check for code compliance across all disciplines
- Expect 20-100+ comments on complex data centers
- Comments range from minor clarifications to major revisions
- Review completion triggers resubmittal opportunity

**Response Strategy:**
- Categorize comments by severity and complexity
- Respond in writing to each comment
- Revise drawings with clouded changes
- Provide detailed responses for items not changed
- Submit corrections within 2-3 weeks to maintain momentum

**Subsequent Reviews:**
- Focus on adequacy of responses to previous comments
- May identify new issues as design is clarified
- Typically 2-4 review cycles for data centers
- Each cycle takes 2-4 weeks

### Expedited Review Options

**Fast-Track Programs:**
- Many jurisdictions offer expedited review for fee premium
- Reduces review time by 50% or more
- Requires complete submittal with no deficiencies
- Premium fees typically 25-50% above standard

**Third-Party Plan Review:**
- Approved private firms conduct review
- Submit directly to third-party reviewer
- Faster turnaround (often 2-3 weeks)
- Building department performs cursory check
- Costs $15,000-$50,000 depending on project size

**Concurrent Review:**
- Some jurisdictions allow discipline-specific submittals
- Architectural, structural, MEP can be submitted separately
- Allows construction to begin on approved portions
- Requires careful coordination

## Code Compliance Strategies

### Data Center Specific Issues

**Occupancy Classification:**
- Typically classified as Group B (Business)
- May include Group H (High-Hazard) for battery rooms
- Some jurisdictions classify as I-2 (Critical facility)
- Classification affects fire protection requirements

**Construction Type:**
- Most data centers are Type II-B or I-B
- Determined by fire resistance requirements
- Higher types allow taller buildings
- Affects structural costs significantly

**Fire Protection:**
- Automatic sprinkler systems required
- Pre-action systems in server halls
- Smoke detection throughout
- Fire alarm with emergency voice
- Generator room suppression

**Emergency Power:**
- Legally required emergency lighting and exit signs
- Optional emergency power (EPSS) for critical loads
- Generator fuel storage capacity limits
- Sound attenuation requirements

**Accessibility:**
- ADA compliance for all occupied areas
- Accessible routes to all equipment requiring maintenance
- Elevator requirements based on floors and area
- Accessible parking and site access

### Energy Code Compliance

**Prescriptive Path:**
- Meet minimum efficiency requirements for each component
- Envelope: Insulation, windows, air sealing
- HVAC: Equipment efficiency, economizers, controls
- Lighting: Power density limits, automatic controls
- Simpler to document but may not be optimal

**Performance Path:**
- Model proposed building and compare to baseline
- Allows tradeoffs between systems
- Better for data centers with high internal loads
- Requires energy modeling consultant
- More complex documentation

**Critical Facility Exemptions:**
- Some energy code provisions exempt emergency systems
- Redundant systems may not require economizers
- Document exemptions carefully`,

    stepByStep: [
      {
        step: 1,
        title: 'Pre-Submittal Meeting',
        description: 'Meet with building department to review project scope and requirements',
        duration: '1-2 weeks',
        deliverables: ['Meeting notes', 'Submittal checklist'],
        tips: ['Bring preliminary plans to discuss approach', 'Identify expedited review options'],
      },
      {
        step: 2,
        title: 'Finalize Construction Documents',
        description: 'Complete drawings and specifications to 100% for permit submittal',
        duration: '4-8 weeks',
        deliverables: ['Complete plan sets', 'Specifications'],
      },
      {
        step: 3,
        title: 'Assemble Submittal Package',
        description: 'Compile all required documents, reports, and forms',
        duration: '1-2 weeks',
        deliverables: ['Complete permit application package'],
      },
      {
        step: 4,
        title: 'Submit Building Permit Application',
        description: 'File application with all required fees and documentation',
        duration: '1 week',
        deliverables: ['Application receipt', 'Fee payment confirmation'],
      },
      {
        step: 5,
        title: 'Plan Review and Response',
        description: 'Respond to plan review comments and resubmit corrections',
        duration: '2-4 months (multiple cycles)',
        deliverables: ['Review comments', 'Response letters', 'Revised plans'],
      },
      {
        step: 6,
        title: 'Final Approval and Permit Issuance',
        description: 'Receive final approval and obtain building permit',
        duration: '1-2 weeks',
        deliverables: ['Approved plans', 'Building permit'],
      },
      {
        step: 7,
        title: 'Establish Inspection Protocols',
        description: 'Coordinate inspection schedules and requirements with building department',
        duration: '1 week',
        deliverables: ['Inspection schedule', 'Special inspection plan'],
      },
    ],

    keyContacts: [
      {
        role: 'Building Official',
        organization: 'City/County Building Department',
        purpose: 'Permit review approval and code interpretation',
      },
      {
        role: 'Plan Review Manager',
        organization: 'Building Department',
        purpose: 'Coordinate multi-discipline review and expedite processes',
      },
      {
        role: 'Architect of Record',
        organization: 'Design team lead',
        purpose: 'Construction document preparation and code compliance',
      },
      {
        role: 'Third-Party Plan Reviewer',
        organization: 'ICC certified plan review firm',
        purpose: 'Expedited plan review if jurisdiction allows',
      },
      {
        role: 'Code Consultant',
        organization: 'Specialized code consulting firm',
        purpose: 'Complex code interpretations and appeals support',
      },
    ],

    estimatedCosts: {
      total: '$150,000 - $500,000',
      breakdown: [
        { item: 'Building permit fees', cost: '$100,000 - $300,000 (based on valuation)' },
        { item: 'Plan review fees', cost: '$30,000 - $100,000' },
        { item: 'Third-party review (if used)', cost: '$15,000 - $50,000' },
        { item: 'Expedited review premium', cost: '$10,000 - $50,000' },
        { item: 'Consultant fees (code/energy)', cost: '$10,000 - $30,000' },
      ],
      notes: 'Permit fees typically calculated as percentage of construction valuation (0.5-1.5%)',
    },

    timeline: {
      total: '3-6 months',
      phases: [
        { phase: 'Pre-submittal coordination', duration: '2-4 weeks' },
        { phase: 'Document finalization', duration: '4-8 weeks' },
        { phase: 'Initial plan review', duration: '6-12 weeks' },
        { phase: 'Corrections and resubmittals', duration: '4-12 weeks' },
        { phase: 'Final approval', duration: '2-4 weeks' },
      ],
      factors: [
        'Completeness of initial submittal',
        'Building department staffing and workload',
        'Project complexity and size',
        'Availability of expedited review',
      ],
    },

    practicalTips: [
      'Submit complete, high-quality drawings the first time to minimize review cycles',
      'Schedule weekly check-in calls with plan reviewers to maintain momentum',
      'Respond to all review comments within 48 hours even if just acknowledging receipt',
      'Use expedited review if project schedule is critical - the premium pays for itself',
      'Build relationship with building official early - they can resolve issues quickly',
      'Consider third-party review in jurisdictions with chronic delays',
      'Keep economic development agency informed - they can apply political pressure',
      'Document all verbal code interpretations in writing with follow-up emails',
    ],

    commonMistakes: [
      'Submitting incomplete drawings to "start the clock" - results in rejection',
      'Not attending pre-submittal meeting to understand local requirements',
      'Slow response to review comments allows reviewers to move on to other projects',
      'Fighting reviewers on minor issues - pick your battles on critical items',
      'Assuming code compliance approach will be accepted without discussion',
      'Not budgeting adequate time and money for permitting in project schedule',
      'Failing to coordinate building permit with separate site plan approval',
      'Ignoring energy code requirements until late in design',
    ],

    faqs: [
      {
        question: 'How long does building permit review take for a data center?',
        answer: 'Standard review in most jurisdictions takes 3-6 months including multiple review cycles. Expedited review or third-party review can reduce this to 6-12 weeks. Timeline depends heavily on submittal completeness and jurisdiction capacity.',
      },
      {
        question: 'Can I start construction before all permits are approved?',
        answer: 'Many jurisdictions allow early start permits for site work and foundations while building permit is in review. This requires separate civil permits. Vertical construction cannot begin until building permit is issued.',
      },
      {
        question: 'What happens if the building department disagrees with my code interpretation?',
        answer: 'First, try to resolve through discussion with plan reviewer and building official. Request formal written code interpretation. If still disagreed, you can appeal to the board of appeals. Consider alternate compliance approaches that satisfy officials concerns.',
      },
      {
        question: 'How much do building permits cost?',
        answer: 'Permit fees are typically 0.5-1.5% of construction valuation. For a $100M data center, expect $500K-$1.5M in permit fees. Fees vary significantly by jurisdiction. Some localities offer fee waivers or reductions as economic incentives.',
      },
      {
        question: 'Should I use third-party plan review?',
        answer: 'Third-party review is valuable when jurisdiction has long review times (4+ months) or lacks experience with data centers. It costs more but saves schedule time. Not all jurisdictions allow it - verify early in process.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 4.2: Environmental Permits
  // ============================================================================
  {
    id: 'us-dc-4-2',
    phase: 4,
    checkpoint: 2,
    title: 'Environmental Permits',
    estimatedDuration: '4-9 months',

    overview: `Environmental permitting ensures data center operations comply with federal, state, and local environmental regulations. This checkpoint covers air quality permits for backup generators, stormwater management permits, wastewater discharge authorizations, and other environmental compliance requirements that are critical for facility operation.

Air quality permitting is typically the most complex environmental approval for data centers. Backup generators are significant emission sources requiring permits under the Clean Air Act. Permitting requirements vary dramatically based on generator capacity, site location (attainment status), and annual operating hours. In non-attainment areas, obtaining air permits can take 6-12 months and require emission offsets.

Stormwater permits under the Clean Water Act NPDES program regulate construction and post-construction runoff. Data centers with large impervious surfaces require careful stormwater management design to prevent water quality violations. Early coordination with environmental agencies prevents costly redesigns during construction.`,

    objectives: [
      'Obtain air quality permits for backup generators and cooling equipment',
      'Secure NPDES stormwater permits for construction and operations',
      'Obtain wastewater discharge permits if discharging to sewer or surface water',
      'Comply with generator emission limits and testing requirements',
      'Implement stormwater pollution prevention plan during construction',
      'Establish environmental monitoring and reporting protocols',
      'Coordinate with EPA and state environmental agencies',
      'Ensure compliance with refrigerant management regulations',
    ],

    requiredDocuments: [
      {
        name: 'Air Quality Permit Application',
        description: 'Title V or minor source permit for generator emissions',
        required: true,
      },
      {
        name: 'NPDES Stormwater Permit (Construction)',
        description: 'Notice of Intent for construction stormwater discharge',
        required: true,
      },
      {
        name: 'NPDES Stormwater Permit (Industrial)',
        description: 'Post-construction stormwater management permit',
        required: false,
      },
      {
        name: 'Wastewater Discharge Permit',
        description: 'Authorization to discharge process water to sewer or surface water',
        required: false,
      },
      {
        name: 'SWPPP (Stormwater Pollution Prevention Plan)',
        description: 'Plan for controlling stormwater pollution during construction',
        required: true,
      },
      {
        name: 'Spill Prevention Plan (SPCC)',
        description: 'Plan for preventing oil spills from fuel storage and transformers',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'Clean Air Act',
        version: '42 U.S.C. §7401',
        reference: 'Title V Operating Permits',
        summary: 'Federal air quality regulations including major and minor source permits',
      },
      {
        title: 'NPDES Stormwater Program',
        version: '40 CFR Part 122',
        reference: 'Clean Water Act Section 402',
        summary: 'National Pollutant Discharge Elimination System for stormwater',
      },
      {
        title: 'EPA SPCC Rule',
        version: '40 CFR Part 112',
        reference: 'Oil Pollution Prevention',
        summary: 'Spill prevention for facilities with oil storage exceeding thresholds',
      },
      {
        title: 'NESHAP',
        version: '40 CFR Part 63',
        reference: 'National Emission Standards for Hazardous Air Pollutants',
        summary: 'Emission standards for stationary sources including generators',
      },
    ],

    risks: [
      {
        title: 'Non-Attainment Area Delays',
        description: 'Sites in ozone or PM non-attainment areas face stringent requirements and long timelines',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Verify attainment status before site selection',
          'Use Tier 4 generators to minimize emissions',
          'Consider emission offsets or credits',
          'Budget 9-12 months for air permitting in non-attainment areas',
        ],
      },
      {
        title: 'Emission Limit Violations',
        description: 'Generator testing or emergency use could exceed permitted emission limits',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Install continuous emission monitoring if required',
          'Limit testing to permitted hours per year',
          'Use ultra-low sulfur diesel fuel',
          'Maintain generator tune-ups to minimize emissions',
        ],
      },
      {
        title: 'Stormwater Violations',
        description: 'Inadequate erosion control during construction leads to sediment discharge',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Implement robust SWPPP with trained inspector',
          'Install erosion controls before earthwork begins',
          'Conduct weekly site inspections',
          'Stabilize disturbed areas within 7 days',
        ],
      },
    ],

    detailedContent: `## Air Quality Permitting

### Generator Emission Sources

**Criteria Pollutants:**
- Nitrogen Oxides (NOx) - primary concern
- Particulate Matter (PM2.5, PM10)
- Carbon Monoxide (CO)
- Sulfur Dioxide (SO2)
- Volatile Organic Compounds (VOCs)

**Emission Calculations:**
Based on:
- Generator nameplate capacity (kW or MW)
- Engine tier (Tier 2, Tier 3, Tier 4)
- Annual operating hours
- Fuel type (diesel, natural gas, propane)
- Load factor (typically 85-100% for testing)

### Permit Types

**Title V Major Source:**
Required if potential emissions exceed:
- 100 tons/year of any criteria pollutant (general sources)
- 25 tons/year in non-attainment areas
- 10 tons/year of any single HAP or 25 tons/year total HAPs

**Minor Source:**
Below Title V thresholds but still requires permit:
- Synthetic Minor permit caps emissions below major source
- Permit by Rule for small generators (<500 HP)
- General permits for standardized equipment

**Emergency vs Non-Emergency:**
- Emergency generators: Limited testing hours (100-200/year)
- Non-emergency: Can operate for peak shaving, demand response
- Classification affects permitting requirements significantly

### Permitting Timeline

**Application Process:**
1. Submit complete application with emission calculations
2. Agency technical review (2-4 months)
3. Public notice period (30-45 days)
4. Public comment and hearing if requested
5. Final permit issuance (1-2 months)

**Non-Attainment Areas:**
- Additional BACT (Best Available Control Technology) analysis
- Emission offset requirements
- Extended public comment periods
- Total timeline: 9-12 months

### Emission Reduction Strategies

**Tier 4 Engines:**
- 90% reduction in NOx vs Tier 2
- Significant PM reduction
- May avoid major source classification
- Higher equipment cost justified by permitting benefits

**Selective Catalytic Reduction (SCR):**
- Post-combustion NOx reduction
- Achieves 80-90% reduction
- Requires urea injection system
- Adds complexity and maintenance

**Operating Limits:**
- Limit testing to minimum required for reliability
- Use utility grid when available
- Avoid peak shaving in non-attainment areas
- Document all run hours for compliance

## Stormwater Management

### Construction Phase (NPDES CGP)

**Notice of Intent (NOI):**
- Required for sites disturbing 1+ acres
- Submit to EPA or state agency
- Obtain coverage before earthwork begins
- Post notice on site

**SWPPP Requirements:**
- Site description and receiving waters
- Erosion and sediment controls
- Pollution prevention measures
- Inspection and maintenance protocols
- Qualified SWPPP inspector designation

**Erosion Control BMPs:**
- Silt fences around perimeter
- Inlet protection for storm drains
- Sediment basins for large sites
- Temporary seeding of exposed areas
- Construction entrance stabilization

**Inspection Requirements:**
- Weekly inspections during construction
- Within 24 hours of 0.5" rain events
- Document deficiencies and corrections
- Maintain inspection log

### Post-Construction (Industrial Stormwater)

**Coverage Requirements:**
- Facilities with industrial activities
- Outdoor material storage
- Vehicle maintenance areas
- Salt storage for snow removal

**Best Management Practices:**
- Cover outdoor storage areas
- Spill containment for chemicals
- Good housekeeping procedures
- Regular sweeping of paved areas
- Oil-water separators for maintenance areas

**Monitoring:**
- Quarterly visual inspections
- Annual analytical monitoring if required
- Benchmark comparison for some parameters
- Corrective actions if exceedances occur

## Wastewater Discharge

### Process Water Discharge

**Sources:**
- Cooling tower blowdown (if water-cooled)
- Boiler blowdown
- Reverse osmosis reject water
- Equipment washdown water

**Pretreatment Requirements:**
- pH adjustment (typically 6-9 required)
- Temperature limits (often 140°F maximum)
- Heavy metals limits
- TDS and conductivity limits

**Permit Types:**
- Indirect discharge: Municipal sewer (local approval)
- Direct discharge: NPDES permit (state/EPA approval)
- Zero liquid discharge: No permit but higher cost

### Cooling Water Specific

**Water-Cooled Systems:**
- Biocide discharge regulations
- Thermal discharge limits
- Monitoring requirements
- Alternatives to minimize discharge

## Refrigerant Management

### EPA Section 608 Requirements

**Leak Detection:**
- Quarterly leak inspections for systems >50 lbs
- Annual leak rate calculations
- Trigger levels requiring repair

**Leak Repair:**
- Industrial process refrigeration: 35% annual leak rate
- Comfort cooling: 20% annual leak rate
- 30-day repair requirement
- Follow-up verification

**Refrigerant Tracking:**
- Purchase records
- Charge quantities for each system
- Recovery during service
- Disposal documentation

### HFC Phasedown

**AIM Act Implementation:**
- Phasedown of high-GWP refrigerants
- Sector-specific compliance dates
- Alternative refrigerants (low-GWP)
- Record-keeping requirements`,

    stepByStep: [
      {
        step: 1,
        title: 'Determine Permit Requirements',
        description: 'Assess which environmental permits are required based on site and design',
        duration: '2-3 weeks',
        deliverables: ['Permit requirements matrix'],
        tips: ['Consult with state environmental agency early', 'Verify attainment status'],
      },
      {
        step: 2,
        title: 'Prepare Air Quality Permit Application',
        description: 'Calculate emissions and prepare permit application for generators',
        duration: '3-4 weeks',
        deliverables: ['Air permit application', 'Emission calculations'],
      },
      {
        step: 3,
        title: 'Submit NPDES Construction Stormwater NOI',
        description: 'File Notice of Intent for construction stormwater discharge',
        duration: '2-3 weeks',
        deliverables: ['NOI submittal', 'SWPPP'],
      },
      {
        step: 4,
        title: 'Prepare and Submit Wastewater Permit',
        description: 'Apply for wastewater discharge authorization if required',
        duration: '4-6 weeks',
        deliverables: ['Discharge permit application'],
      },
      {
        step: 5,
        title: 'Navigate Air Permit Review',
        description: 'Respond to agency comments and public notice period',
        duration: '3-8 months',
        deliverables: ['Response to comments', 'Air permit issuance'],
      },
      {
        step: 6,
        title: 'Implement Environmental Plans',
        description: 'Execute SWPPP, SPCC, and other required plans',
        duration: 'Throughout construction',
        deliverables: ['Inspection reports', 'Compliance documentation'],
      },
      {
        step: 7,
        title: 'Establish Operational Monitoring',
        description: 'Set up emission monitoring, stormwater sampling, reporting systems',
        duration: '2-4 weeks',
        deliverables: ['Monitoring protocols', 'Reporting templates'],
      },
    ],

    keyContacts: [
      {
        role: 'State Environmental Agency',
        organization: 'State DEQ/DEP Air Quality Division',
        purpose: 'Air quality permit review and issuance',
      },
      {
        role: 'EPA Regional Office',
        organization: 'U.S. Environmental Protection Agency',
        purpose: 'Federal oversight and direct permitting in some states',
      },
      {
        role: 'Environmental Consultant',
        organization: 'Air quality and stormwater specialists',
        purpose: 'Permit application preparation and compliance support',
      },
      {
        role: 'SWPPP Inspector',
        organization: 'Qualified stormwater professional',
        purpose: 'Construction phase stormwater inspections and compliance',
      },
      {
        role: 'Local Sewer Authority',
        organization: 'Municipal wastewater treatment plant',
        purpose: 'Wastewater discharge pretreatment approval',
      },
    ],

    estimatedCosts: {
      total: '$75,000 - $350,000',
      breakdown: [
        { item: 'Air permit application and consulting', cost: '$30,000 - $150,000' },
        { item: 'Air permit fees', cost: '$5,000 - $50,000' },
        { item: 'Stormwater permit fees and NOI', cost: '$500 - $5,000' },
        { item: 'SWPPP preparation and inspection', cost: '$15,000 - $50,000' },
        { item: 'Wastewater discharge permit', cost: '$5,000 - $25,000' },
        { item: 'Emission monitoring equipment (if required)', cost: '$20,000 - $100,000' },
      ],
      notes: 'Costs significantly higher in non-attainment areas requiring offsets',
    },

    timeline: {
      total: '4-9 months',
      phases: [
        { phase: 'Permit determination', duration: '2-3 weeks' },
        { phase: 'Application preparation', duration: '4-6 weeks' },
        { phase: 'Air permit review (attainment)', duration: '3-6 months' },
        { phase: 'Air permit review (non-attainment)', duration: '6-12 months' },
        { phase: 'Stormwater NOI', duration: '2-4 weeks' },
      ],
      factors: [
        'Attainment status for air quality',
        'Generator size and operating profile',
        'State agency staffing and workload',
        'Public comment and opposition',
      ],
    },

    practicalTips: [
      'Verify attainment status during site selection - it dramatically affects timeline',
      'Use Tier 4 generators whenever possible to reduce emissions and permitting burden',
      'Submit air permit applications 9-12 months before planned construction start',
      'Engage environmental consultant with local agency relationships',
      'Install erosion controls before any ground disturbance occurs',
      'Conduct SWPPP inspections weekly and after rain events without fail',
      'Document all generator run hours meticulously for compliance reporting',
      'Consider natural gas generators in areas with strict diesel emission limits',
    ],

    commonMistakes: [
      'Starting construction before NPDES stormwater coverage is obtained',
      'Underestimating air permitting timeline in non-attainment areas',
      'Inadequate erosion control during construction leading to violations',
      'Classifying non-emergency generators as emergency to avoid permits',
      'Not limiting generator testing hours to stay under emission thresholds',
      'Failing to maintain required records for refrigerant management',
      'Discharging cooling tower blowdown without proper pretreatment',
      'Not coordinating air permit with generator procurement lead times',
    ],

    faqs: [
      {
        question: 'Do I need air permits for data center backup generators?',
        answer: 'Almost certainly yes. Generators above 50 HP typically require at least a minor source permit or permit-by-rule registration. Large generator farms may trigger major source (Title V) requirements. Emergency classification and limited operating hours can reduce requirements.',
      },
      {
        question: 'How long does air permitting take?',
        answer: 'In attainment areas, 4-6 months is typical for minor sources. Major sources take 6-9 months. Non-attainment areas add 3-6 months due to BACT analysis and offset requirements. Public opposition can extend timelines further.',
      },
      {
        question: 'What is the difference between attainment and non-attainment areas?',
        answer: 'Attainment areas meet EPA air quality standards. Non-attainment areas exceed standards for one or more criteria pollutants (typically ozone or PM2.5). Non-attainment areas have much stricter permitting, longer timelines, and may require emission offsets.',
      },
      {
        question: 'What happens if I violate stormwater permit requirements?',
        answer: 'EPA and state agencies can issue notices of violation, require corrective action, and assess penalties up to $25,000+ per day per violation. Document all inspections and immediately correct deficiencies to demonstrate good faith compliance.',
      },
      {
        question: 'Can I operate generators for peak shaving or demand response?',
        answer: 'Only if permitted as non-emergency generators. Emergency generators are limited to testing (typically 100 hours/year) and actual emergencies. Non-emergency classification requires more stringent air permits but allows revenue-generating operation.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 4.3: Utility Interconnection Agreements
  // ============================================================================
  {
    id: 'us-dc-4-3',
    phase: 4,
    checkpoint: 3,
    title: 'Utility Interconnection Agreements',
    estimatedDuration: '6-18 months',

    overview: `Utility interconnection agreements formalize the terms under which your data center connects to electric, water, sewer, and telecommunications infrastructure. This checkpoint covers navigating complex utility interconnection processes, negotiating service terms, and ensuring utility capacity is available when construction is complete.

Electric utility interconnection is the most critical and time-consuming approval. The process involves system impact studies, facility upgrade requirements, and FERC-regulated interconnection procedures for transmission-level connections. Data centers requiring 20+ MW often trigger significant utility infrastructure investments that must be negotiated carefully.

Water, sewer, and telecommunications utilities follow simpler processes but still require advance planning. Water-cooled data centers may need dedicated water mains, pumping stations, or priority service agreements. Fiber telecommunications require redundant pathways from multiple carriers to ensure connectivity resilience.`,

    objectives: [
      'Execute electric utility interconnection agreement (LGIA or SGIA)',
      'Secure adequate electric capacity and confirm in-service date',
      'Obtain water and sewer service agreements and tap permits',
      'Establish telecommunications conduit and fiber access',
      'Negotiate utility upgrade costs and funding mechanisms',
      'Confirm utility construction timeline aligns with project schedule',
      'Establish priority service or redundancy agreements where needed',
      'Complete utility design reviews and obtain construction approvals',
    ],

    requiredDocuments: [
      {
        name: 'Electric Interconnection Application',
        description: 'Formal request for service including load characteristics',
        required: true,
      },
      {
        name: 'System Impact Study',
        description: 'Analysis of data center impact on electric grid',
        required: true,
      },
      {
        name: 'Facilities Study',
        description: 'Detailed design and cost estimate for utility upgrades',
        required: true,
      },
      {
        name: 'Large Generator Interconnection Agreement (LGIA)',
        description: 'Standard agreement for transmission-level connections',
        required: false,
      },
      {
        name: 'Small Generator Interconnection Agreement (SGIA)',
        description: 'Agreement for distribution-level connections',
        required: false,
      },
      {
        name: 'Water/Sewer Service Agreement',
        description: 'Contract for potable water and wastewater service',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'FERC Order 2003',
        version: 'Standardized',
        reference: 'Large Generator Interconnection Procedures',
        summary: 'Federal regulations governing transmission interconnection process',
      },
      {
        title: 'IEEE 1547',
        version: '2018',
        reference: 'Standard for Interconnecting Distributed Resources',
        summary: 'Technical requirements for distributed generation interconnection',
      },
      {
        title: 'Utility Electric Service Requirements',
        version: 'Utility-specific',
        reference: 'Local utility design standards',
        summary: 'Utility-specific requirements for service design and metering',
      },
    ],

    risks: [
      {
        title: 'Utility Upgrade Delays',
        description: 'Required utility infrastructure takes longer than anticipated to construct',
        likelihood: 'high',
        impact: 'critical',
        mitigations: [
          'Start interconnection process 18-24 months before needed',
          'Include utility delay provisions in power purchase agreement',
          'Consider temporary power solutions if critical',
          'Maintain regular communication with utility project managers',
        ],
      },
      {
        title: 'Excessive Upgrade Costs',
        description: 'Customer-funded utility upgrades exceed budget expectations',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Obtain detailed facilities study cost estimate',
          'Negotiate cost caps or shared funding arrangements',
          'Evaluate alternative service points or voltage levels',
          'Factor upgrade costs into site selection decisions',
        ],
      },
      {
        title: 'Insufficient Capacity',
        description: 'Utility cannot provide requested capacity at acceptable voltage',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Verify available capacity during site selection',
          'Engage utility before committing to site',
          'Consider phased development to match utility capability',
          'Evaluate on-site generation to supplement utility',
        ],
      },
    ],

    detailedContent: `## Electric Utility Interconnection

### Interconnection Process Overview

**Initial Application:**
- Submit formal interconnection request
- Provide load characteristics (MW, power factor, profile)
- Specify desired in-service date
- Pay application fee ($5,000-$25,000)

**Interconnection Studies:**

**System Impact Study:**
- Analyzes impact of load on grid stability
- Identifies required system upgrades
- Cost: $50,000-$200,000
- Timeline: 3-6 months

**Facilities Study:**
- Detailed design of required upgrades
- Itemized cost estimate
- Construction timeline
- Cost: $100,000-$500,000
- Timeline: 3-6 months

**Interconnection Agreement:**
- Negotiate final terms
- Establish cost responsibility
- Set construction milestones
- Execute binding contract

### Service Levels and Voltage

**Distribution Service (< 50 kV):**
- Typical for < 20 MW loads
- Lower interconnection costs
- Faster approval process
- SGIA (Small Generator IA) applies

**Transmission Service (≥ 50 kV):**
- Required for 20+ MW loads
- FERC-regulated process
- Higher costs but more capacity
- LGIA (Large Generator IA) applies

**Dual Feeds:**
- Most data centers require redundant services
- Each feed sized for full facility load
- Separate substations preferred
- Significantly increases costs

### Cost Allocation

**Customer-Funded Upgrades:**
- Transformers, switchgear, meters
- Service drops to customer premises
- Dedicated facilities serving only customer
- 100% customer responsibility

**Shared Network Upgrades:**
- Transmission lines, substations
- Benefits multiple customers
- Costs may be shared or reimbursed
- Negotiate during interconnection process

**Utility-Funded Facilities:**
- General system improvements
- Load growth accommodations
- Not specific to customer
- Utility absorbs costs

### Interconnection Timeline

Typical timeline from application to energization:
- Application and queue position: 1 month
- System impact study: 3-6 months
- Facilities study: 3-6 months
- Agreement negotiation: 2-4 months
- Utility construction: 12-24 months
- Total: 18-36 months for large loads

## Water and Sewer Services

### Water Service Requirements

**Demand Calculation:**
- Cooling system makeup water
- Domestic use (restrooms, breakrooms)
- Landscape irrigation
- Fire protection (if not separate)

**Service Sizing:**
- Air-cooled: Minimal water (domestic only)
- Water-cooled: Significant GPM for cooling
- Evaporative cooling: Moderate makeup needs

**Pressure Requirements:**
- Verify available pressure at service point
- Booster pumps if inadequate
- Separate fire service may be required

### Wastewater Service

**Discharge Characteristics:**
- Cooling tower blowdown (high TDS, temperature)
- Boiler blowdown
- Domestic sewage
- Stormwater (if combined system)

**Capacity Verification:**
- Confirm sewer capacity for peak discharge
- May require flow equalization
- Pretreatment for industrial discharge

**Service Agreements:**
- Connection fees (impact fees, tap fees)
- Ongoing service rates
- Industrial discharge surcharges
- Pretreatment requirements

### Service Extension Costs

**On-Site Costs:**
- Customer responsible for all on-site utilities
- Water meters, backflow preventers
- Sewer cleanouts and monitoring points

**Off-Site Extensions:**
- Main extensions to serve property
- Oversizing for future development
- Cost sharing negotiations
- Dedicated facilities vs shared infrastructure

## Telecommunications Infrastructure

### Fiber Connectivity Requirements

**Carrier Diversity:**
- Minimum 2-3 diverse carriers
- Different physical pathways (no common trenching)
- Separate conduit entry points
- Geographic route diversity

**Pathway Requirements:**
- Underground conduit to property line
- Separate conduits per carrier
- Spare conduits for future growth
- Handhole access points

**Meet-Me Room Design:**
- Carrier demarcation point
- Secure access control
- Adequate space for carrier equipment
- Appropriate environmental controls

### Conduit Installation

**Coordination:**
- Early coordination with multiple carriers
- Conduit installation during site work
- Separate trenches for true diversity
- Municipality permits for ROW work

**Standards:**
- Size: Typically 4" conduits minimum
- Material: HDPE or PVC per carrier specs
- Depth: 36-48" typical
- Spare capacity: 100% minimum

### Dark Fiber vs Lit Services

**Dark Fiber:**
- Customer provides transmission equipment
- Lower ongoing costs
- Higher upfront investment
- Maximum control and flexibility

**Lit Services:**
- Carrier provides transmission
- Higher recurring costs
- Lower capital investment
- Faster deployment

## Natural Gas Service

### Generator Fuel Alternative

**Advantages:**
- Cleaner emissions than diesel
- No on-site fuel storage
- Lower air permitting requirements
- Potential cost savings

**Considerations:**
- Service reliability during emergencies
- Pipeline capacity and pressure
- Interruptible vs firm service
- Backup fuel storage may still be required

### Service Requirements

**Capacity:**
- Calculate peak demand (MMBtu/hr)
- Diversity factor for generator cycling
- Pressure requirements (5-50 PSI typical)

**Interconnection:**
- Meter station design
- Odorization verification
- Emergency shutoff valves
- Telemetry and monitoring`,

    stepByStep: [
      {
        step: 1,
        title: 'Submit Electric Interconnection Application',
        description: 'File formal request with serving utility including load data',
        duration: '1-2 months',
        deliverables: ['Application submittal', 'Queue position'],
        tips: ['Apply early - timeline is often underestimated', 'Request expedited processing'],
      },
      {
        step: 2,
        title: 'Complete System Impact Study',
        description: 'Utility analyzes grid impact and identifies required upgrades',
        duration: '3-6 months',
        deliverables: ['Impact study report'],
      },
      {
        step: 3,
        title: 'Complete Facilities Study',
        description: 'Detailed engineering and costing of identified upgrades',
        duration: '3-6 months',
        deliverables: ['Facilities study report', 'Cost estimate'],
      },
      {
        step: 4,
        title: 'Negotiate Interconnection Agreement',
        description: 'Finalize terms, costs, and timeline for utility construction',
        duration: '2-4 months',
        deliverables: ['Executed LGIA or SGIA'],
      },
      {
        step: 5,
        title: 'Execute Water/Sewer Agreements',
        description: 'Obtain service agreements and tap permits',
        duration: '2-4 months',
        deliverables: ['Service agreements', 'Tap permits'],
      },
      {
        step: 6,
        title: 'Coordinate Telecommunications',
        description: 'Establish carrier agreements and conduit installation',
        duration: '3-6 months',
        deliverables: ['Carrier service agreements', 'Conduit installation'],
      },
      {
        step: 7,
        title: 'Monitor Utility Construction',
        description: 'Track utility infrastructure construction to completion',
        duration: '12-24 months',
        deliverables: ['Regular status updates', 'Energization'],
      },
    ],

    keyContacts: [
      {
        role: 'Electric Utility Account Manager',
        organization: 'Serving electric utility',
        purpose: 'Interconnection process and service coordination',
      },
      {
        role: 'Transmission Planning Engineer',
        organization: 'Electric utility or ISO/RTO',
        purpose: 'System studies and upgrade requirements',
      },
      {
        role: 'Water/Sewer Utility',
        organization: 'Municipal or private water authority',
        purpose: 'Service agreements and capacity verification',
      },
      {
        role: 'Telecommunications Carriers',
        organization: 'Multiple fiber providers',
        purpose: 'Diverse fiber connectivity',
      },
      {
        role: 'Utility Coordination Consultant',
        organization: 'Specialized utility consulting firm',
        purpose: 'Navigate complex interconnection processes',
      },
    ],

    estimatedCosts: {
      total: '$2M - $20M+ (highly variable)',
      breakdown: [
        { item: 'Electric interconnection studies', cost: '$150,000 - $500,000' },
        { item: 'Electric utility upgrades', cost: '$1M - $15M+' },
        { item: 'Water/sewer tap fees and extensions', cost: '$100,000 - $1M' },
        { item: 'Telecommunications conduit', cost: '$50,000 - $200,000' },
        { item: 'Natural gas service (if applicable)', cost: '$100,000 - $500,000' },
      ],
      notes: 'Electric utility upgrade costs vary dramatically by location and capacity',
    },

    timeline: {
      total: '6-18 months (longer for large loads)',
      phases: [
        { phase: 'Electric interconnection application', duration: '1-2 months' },
        { phase: 'System impact study', duration: '3-6 months' },
        { phase: 'Facilities study', duration: '3-6 months' },
        { phase: 'Agreement negotiation', duration: '2-4 months' },
        { phase: 'Utility construction', duration: '12-24 months' },
      ],
      factors: [
        'Requested capacity and voltage level',
        'Proximity to adequate utility infrastructure',
        'Utility construction queue and resources',
        'Required easements or right-of-way',
      ],
    },

    practicalTips: [
      'Start electric interconnection process 24 months before needed in-service date',
      'Budget 10-20% of project cost for utility infrastructure in remote locations',
      'Negotiate cost caps and timeline commitments in interconnection agreements',
      'Maintain weekly contact with utility project managers during construction',
      'Consider temporary generators if utility delays threaten project schedule',
      'Install telecommunications conduit during initial site work - very difficult to add later',
      'Require diverse fiber pathways - verify physical separation in field',
      'Factor utility upgrade costs into site selection - can make or break economics',
    ],

    commonMistakes: [
      'Underestimating time required for utility interconnection process',
      'Not budgeting adequately for customer-funded utility upgrades',
      'Assuming utility can provide capacity without verification',
      'Delaying interconnection application until after site acquisition',
      'Accepting single utility feed without redundancy',
      'Not negotiating utility construction timeline commitments',
      'Installing telecommunications conduit too small for future growth',
      'Failing to coordinate utility construction with project schedule',
    ],

    faqs: [
      {
        question: 'How long does electric utility interconnection take?',
        answer: 'For loads under 10 MW in areas with adequate infrastructure, 6-12 months is typical. Large loads (20+ MW) requiring transmission upgrades often take 18-36 months from application to energization. Always start the process 24+ months before needed.',
      },
      {
        question: 'Who pays for utility infrastructure upgrades?',
        answer: 'Dedicated facilities serving only your project are customer-funded. Shared network upgrades may be partially reimbursable if they benefit other customers. Negotiate during interconnection process - costs can range from $1M to $15M+ depending on location.',
      },
      {
        question: 'What is an LGIA vs SGIA?',
        answer: 'Large Generator Interconnection Agreement (LGIA) is for transmission-level connections, typically 20+ MW. Small Generator IA (SGIA) is for distribution connections under 20 MW. LGIA follows FERC-regulated process with longer timeline but access to more capacity.',
      },
      {
        question: 'How many fiber providers should I bring to my data center?',
        answer: 'Minimum 2-3 carriers with truly diverse physical pathways (no common trenching or conduit). Many facilities target 4-6 carriers. Physical pathway diversity matters more than number of carriers - verify separation in field.',
      },
      {
        question: 'Should I use natural gas or diesel generators?',
        answer: 'Natural gas has cleaner emissions and simpler air permitting, but requires utility gas service which may not be reliable during regional emergencies. Most mission-critical facilities use diesel with on-site storage for true independence. Some use gas with diesel backup.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 4.4: Fire Marshal & Life Safety Approvals
  // ============================================================================
  {
    id: 'us-dc-4-4',
    phase: 4,
    checkpoint: 4,
    title: 'Fire Marshal & Life Safety Approvals',
    estimatedDuration: '2-4 months',

    overview: `Fire marshal and life safety approvals ensure data center fire protection and emergency egress systems meet code requirements and are acceptable to the authority having jurisdiction. This checkpoint covers fire protection system design approval, fire alarm plans, means of egress verification, and coordination with local fire departments.

Data centers present unique fire protection challenges due to high-value equipment, water-sensitive operations, and 24/7 occupancy. Traditional sprinkler systems may be supplemented or replaced with pre-action systems, gaseous suppression, or other specialized approaches. Fire marshals carefully scrutinize these alternatives to ensure equivalent life safety.

NFPA 75 and NFPA 76 provide specific guidance for electronic equipment fire protection, but local fire marshals have final authority. Early engagement prevents costly redesigns when fire officials reject proposed systems during final approval. Some jurisdictions require fire department access to monitoring systems and detailed pre-fire plans.`,

    objectives: [
      'Obtain fire marshal approval of fire protection system design',
      'Secure approval for pre-action sprinkler or gaseous suppression systems',
      'Verify means of egress compliance and emergency lighting',
      'Obtain fire alarm system plan approval',
      'Coordinate fire department access and pre-fire planning',
      'Demonstrate NFPA 75/76 compliance for electronic equipment protection',
      'Establish fire watch protocols during system commissioning',
      'Complete final fire marshal inspection and occupancy approval',
    ],

    requiredDocuments: [
      {
        name: 'Fire Protection System Plans',
        description: 'Sprinkler, pre-action, or gaseous suppression system design',
        required: true,
      },
      {
        name: 'Fire Alarm System Plans',
        description: 'Detection, notification, and monitoring system design',
        required: true,
      },
      {
        name: 'Means of Egress Analysis',
        description: 'Calculation of occupant load and exit capacity',
        required: true,
      },
      {
        name: 'NFPA 75 Compliance Statement',
        description: 'Documentation of compliance with electronic equipment protection standards',
        required: true,
      },
      {
        name: 'Pre-Fire Plan',
        description: 'Building information for fire department response',
        required: true,
      },
      {
        name: 'Fire Protection Impairment Program',
        description: 'Procedures for maintaining protection during maintenance',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'NFPA 75',
        version: '2020',
        reference: 'Standard for Protection of IT Equipment',
        summary: 'Fire protection requirements specific to electronic equipment rooms',
      },
      {
        title: 'NFPA 76',
        version: '2019',
        reference: 'Standard for Fire Protection of Telecommunications Facilities',
        summary: 'Fire protection for telecommunications and network equipment',
      },
      {
        title: 'NFPA 13',
        version: '2022',
        reference: 'Standard for Installation of Sprinkler Systems',
        summary: 'Design and installation requirements for automatic sprinkler systems',
      },
      {
        title: 'NFPA 72',
        version: '2022',
        reference: 'National Fire Alarm and Signaling Code',
        summary: 'Fire alarm system design, installation, and testing requirements',
      },
    ],

    risks: [
      {
        title: 'Gaseous Suppression Rejection',
        description: 'Fire marshal may reject gaseous suppression in favor of sprinklers',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Engage fire marshal early in design process',
          'Provide technical documentation on gaseous system equivalency',
          'Design pre-action sprinkler as backup option',
          'Cite NFPA 75 provisions supporting approach',
        ],
      },
      {
        title: 'Inadequate Egress',
        description: 'Means of egress design does not meet code requirements',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Calculate occupant load conservatively',
          'Provide excess exit capacity',
          'Verify exit discharge paths lead to public way',
          'Design review by code consultant',
        ],
      },
      {
        title: 'Fire Alarm Integration Issues',
        description: 'Integration with building systems and monitoring causes approval delays',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Specify listed and approved equipment',
          'Demonstrate system functionality during testing',
          'Provide monitoring and remote supervision',
          'Document integration sequences',
        ],
      },
    ],

    detailedContent: `## Fire Protection Systems

### Sprinkler System Types

**Wet Pipe Systems:**
- Water-filled pipes at all times
- Fastest response to fire
- Risk of water damage from leaks
- Not recommended for server areas

**Dry Pipe Systems:**
- Air or nitrogen in pipes, water held at valve
- Delays discharge until air evacuates
- Reduces accidental discharge risk
- May not meet response time requirements

**Pre-Action Systems:**
- Requires fire detection AND sprinkler activation
- Dual interlock prevents accidental discharge
- Standard for data centers
- Allows investigation before water release

**Deluge Systems:**
- All heads open simultaneously
- Used in high-hazard areas
- Uncommon in data centers except special areas

### Gaseous Suppression

**Clean Agent Systems:**
- FM-200 (HFC-227ea)
- Novec 1230
- Environmentally preferred alternatives
- No residue or cleanup
- Requires sealed enclosures

**Inert Gas Systems:**
- IG-541 (Inergen)
- IG-55 (Argonite)
- Nitrogen-based mixtures
- Safe for occupied spaces
- Higher storage volume required

**Design Considerations:**
- Enclosure integrity testing (door fan test)
- Agent quantity calculations
- Discharge nozzle placement
- Pre-discharge alarm and abort
- Agent hold time (typically 10 minutes)

### Fire Detection

**Detection Technology:**
- Photoelectric smoke detectors (most common)
- Ionization smoke detectors
- Very Early Smoke Detection Apparatus (VESDA)
- Heat detectors for non-critical areas

**VESDA Systems:**
- Air sampling from multiple points
- Very early warning (incipient stage)
- Adjustable sensitivity levels
- Common in data centers
- Higher cost but best protection

**Detection Zones:**
- Above suspended ceiling
- Below raised floor
- In-room at multiple heights
- Inside cabinets (rack-level detection)

## Means of Egress

### Exit Requirements

**Occupant Load:**
- Business occupancy: 100 SF/person typical
- Data centers have low actual occupancy
- Code requires design for potential occupants
- Calculate conservatively

**Exit Capacity:**
- 0.2" per person for doors
- 0.15" per person for stairs
- Minimum two exits required
- Exit separation requirements (typically 1/3 diagonal)

**Travel Distance:**
- Maximum 250 feet to exit (sprinklered building)
- Measured along natural path of travel
- Common path limits apply
- Dead-end corridor limits

### Emergency Lighting

**Requirements:**
- Automatic upon power failure
- 1 foot-candle average, 0.1 minimum
- 90-minute duration minimum
- Battery backup or generator

**Exit Signs:**
- Illuminated at all times
- Visible from all egress paths
- Battery backup required
- Photoluminescent alternative in some codes

### Accessibility

**Accessible Exits:**
- At least one accessible exit required
- May require areas of refuge
- Two-way communication systems
- Signage at non-accessible exits

## Fire Alarm Systems

### System Components

**Initiating Devices:**
- Automatic detection (smoke, heat)
- Manual pull stations
- Sprinkler waterflow switches
- Suppression system discharge

**Notification Appliances:**
- Horns or speakers
- Strobes for hearing impaired
- Voice evacuation in large facilities
- Visual notification requirements

**Control Panel:**
- Listed addressable system
- Network capability for large buildings
- Remote monitoring connection
- Battery backup for 24 hours

### Monitoring and Supervision

**Central Station Monitoring:**
- UL-listed monitoring service
- Immediate fire department notification
- Supervises all system components
- Required by most jurisdictions

**Building Automation Integration:**
- HVAC shutdown sequences
- Door release coordination
- Elevator recall
- Ensure fire alarm has priority

## NFPA 75 Compliance

### Electronic Equipment Protection

**Fire Barriers:**
- Separation from other occupancies
- Fire-resistance rated construction
- Penetration protection
- Doors and dampers

**Detection and Suppression:**
- Early warning detection
- Automatic suppression appropriate for equipment
- Manual suppression readily available
- Portable extinguishers

**HVAC Considerations:**
- Smoke dampers in ducts
- Emergency shutdown sequences
- Makeup air for gaseous suppression
- Return air monitoring

### Special Considerations

**Raised Floor Plenum:**
- Detection below floor required
- Suppression if used for combustible storage
- Cable management and combustibility
- Maintenance access

**Underfloor Cable Protection:**
- Plenum-rated cables required
- Cable tray fill limits
- Separation from power cables
- Fire stopping at penetrations

## Fire Department Coordination

### Pre-Fire Planning

**Site Information:**
- Building layout and access points
- Utility shutoff locations
- Fire protection system locations
- Hazardous materials storage

**Response Planning:**
- Preferred access routes
- Staging areas for apparatus
- Water supply locations (hydrants, FDC)
- Incident command location

### Access Requirements

**Fire Department Connection (FDC):**
- Readily visible and accessible
- Within 100 feet of hydrant
- Proper signage
- Regular testing

**Knox Box:**
- Secure key storage
- Building access keys
- Fire alarm panel access
- Utility shutoff keys

**Annunciator Panel:**
- Visible from main entrance
- Shows detection zone status
- Remote alarm capability
- Protected from tampering`,

    stepByStep: [
      {
        step: 1,
        title: 'Initial Fire Marshal Consultation',
        description: 'Meet with fire marshal to discuss fire protection approach',
        duration: '1-2 weeks',
        deliverables: ['Meeting notes', 'Fire protection strategy'],
        tips: ['Bring NFPA 75 documentation', 'Discuss gaseous suppression early'],
      },
      {
        step: 2,
        title: 'Submit Fire Protection Plans',
        description: 'File detailed fire protection system design for review',
        duration: '2-4 weeks',
        deliverables: ['Sprinkler/suppression plans', 'Fire alarm plans'],
      },
      {
        step: 3,
        title: 'Address Plan Review Comments',
        description: 'Respond to fire marshal comments and revise plans',
        duration: '2-4 weeks',
        deliverables: ['Revised plans', 'Response letter'],
      },
      {
        step: 4,
        title: 'Obtain Fire Protection Permit',
        description: 'Secure permit for fire protection system installation',
        duration: '1-2 weeks',
        deliverables: ['Fire protection permit'],
      },
      {
        step: 5,
        title: 'Coordinate Pre-Fire Planning',
        description: 'Develop and submit pre-fire plan to fire department',
        duration: '2-3 weeks',
        deliverables: ['Pre-fire plan document'],
      },
      {
        step: 6,
        title: 'System Installation Inspections',
        description: 'Coordinate inspections during system installation',
        duration: 'Throughout construction',
        deliverables: ['Inspection reports'],
      },
      {
        step: 7,
        title: 'Final Fire Safety Inspection',
        description: 'Complete final inspection and obtain occupancy approval',
        duration: '1-2 weeks',
        deliverables: ['Final inspection approval', 'Certificate of occupancy'],
      },
    ],

    keyContacts: [
      {
        role: 'Fire Marshal',
        organization: 'City/County Fire Department',
        purpose: 'Fire protection system approval and inspections',
      },
      {
        role: 'Fire Protection Engineer',
        organization: 'Design team consultant',
        purpose: 'System design and NFPA compliance',
      },
      {
        role: 'Fire Suppression Contractor',
        organization: 'Licensed sprinkler/suppression installer',
        purpose: 'System installation and testing',
      },
      {
        role: 'Fire Alarm Contractor',
        organization: 'Licensed fire alarm company',
        purpose: 'Fire alarm installation and monitoring setup',
      },
      {
        role: 'Fire Department Battalion Chief',
        organization: 'Local fire station',
        purpose: 'Pre-fire planning and response coordination',
      },
    ],

    estimatedCosts: {
      total: '$50,000 - $200,000',
      breakdown: [
        { item: 'Fire protection plan review fees', cost: '$5,000 - $15,000' },
        { item: 'Fire protection permit fees', cost: '$10,000 - $30,000' },
        { item: 'Fire protection engineering', cost: '$15,000 - $50,000' },
        { item: 'Pre-action system (incremental vs wet)', cost: '$10,000 - $50,000' },
        { item: 'Gaseous suppression system', cost: '$50,000 - $200,000+' },
      ],
      notes: 'Gaseous suppression costs vary by protected volume and agent type',
    },

    timeline: {
      total: '2-4 months',
      phases: [
        { phase: 'Initial consultation', duration: '1-2 weeks' },
        { phase: 'Plan preparation and submittal', duration: '2-4 weeks' },
        { phase: 'Plan review', duration: '4-6 weeks' },
        { phase: 'Revisions and re-review', duration: '2-4 weeks' },
        { phase: 'Permit issuance', duration: '1-2 weeks' },
      ],
      factors: [
        'Complexity of fire protection approach',
        'Fire marshal familiarity with data centers',
        'Gaseous suppression vs sprinkler systems',
        'Coordination with building permit process',
      ],
    },

    practicalTips: [
      'Engage fire marshal before finalizing fire protection design - avoid surprises',
      'Use pre-action sprinklers as minimum in server areas - widely accepted',
      'Provide technical documentation when proposing gaseous suppression',
      'Install VESDA for earliest possible detection - worth the premium',
      'Design excess egress capacity - small incremental cost prevents issues',
      'Coordinate fire alarm with all building systems early in design',
      'Budget for enclosure integrity testing if using gaseous suppression',
      'Schedule pre-fire planning walkthrough well before occupancy',
    ],

    commonMistakes: [
      'Proposing gaseous suppression without fire marshal pre-approval',
      'Underestimating occupant load for egress calculations',
      'Not providing detection below raised floors',
      'Inadequate separation between fire detection and suppression activation',
      'Ignoring NFPA 75 requirements for electronic equipment',
      'Failing to coordinate fire alarm with HVAC shutdown sequences',
      'Not providing fire department connection in accessible location',
      'Delaying pre-fire planning until final inspection',
    ],

    faqs: [
      {
        question: 'Should I use sprinklers or gaseous suppression in the data hall?',
        answer: 'Most data centers use pre-action sprinklers as primary protection, possibly with gaseous suppression in high-value areas. Pre-action systems provide dual-interlock preventing accidental discharge while meeting code requirements. Gaseous suppression requires fire marshal approval and adds significant cost.',
      },
      {
        question: 'What is a pre-action sprinkler system?',
        answer: 'Pre-action requires both fire detection activation AND individual sprinkler head activation before water discharges. This dual-interlock prevents water damage from accidental activation or mechanical damage to pipes. Standard in data centers to protect water-sensitive equipment.',
      },
      {
        question: 'How many exits do I need in my data center?',
        answer: 'Minimum two exits are required for most buildings. Large buildings may require additional exits based on occupant load and travel distance. Exits must be remotely located (typically 1/3 building diagonal apart) and discharge to separate exterior locations.',
      },
      {
        question: 'What is VESDA and do I need it?',
        answer: 'Very Early Smoke Detection Apparatus (VESDA) is air-sampling detection that provides earliest possible warning. Not code-required but highly recommended for data centers. Detects fire in incipient stage before standard detectors, allowing intervention before suppression discharge.',
      },
      {
        question: 'Will the fire marshal require sprinklers even if I have gaseous suppression?',
        answer: 'Possibly. Many jurisdictions require automatic sprinklers per building code, with gaseous suppression as supplementary protection. Fire marshal has authority to require redundant systems. Discuss approach early and reference NFPA 75 provisions supporting gaseous-only designs.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 4.5: Special Use Permits & Variances
  // ============================================================================
  {
    id: 'us-dc-4-5',
    phase: 4,
    checkpoint: 5,
    title: 'Special Use Permits & Variances',
    estimatedDuration: '4-12 months',

    overview: `Special use permits and variances provide regulatory flexibility when standard zoning or development codes create obstacles to data center development. This checkpoint covers navigating discretionary approval processes, negotiating development agreements, and securing economic incentives that improve project economics.

Conditional use permits allow data center development in districts where it's not permitted by-right but may be appropriate with conditions. The approval process involves public hearings, staff review, and often significant community engagement. Success requires demonstrating community benefit and mitigating concerns about noise, traffic, and visual impact.

Development agreements lock in regulatory frameworks for large projects, providing certainty on fees, requirements, and timelines over multi-year buildouts. Negotiating these agreements often coincides with securing state and local economic incentives that can significantly improve project returns through tax abatements, fee waivers, and utility rate reductions.`,

    objectives: [
      'Obtain conditional use permit if data center not permitted by-right',
      'Secure variances for height, setback, or other dimensional requirements',
      'Negotiate development agreement for large or phased projects',
      'Secure economic development incentives (tax abatements, fee waivers)',
      'Navigate public hearing and approval processes',
      'Address community concerns through design and mitigation',
      'Establish vested rights for project development',
      'Document commitments and conditions of approval',
    ],

    requiredDocuments: [
      {
        name: 'Conditional Use Permit Application',
        description: 'Application demonstrating appropriateness of use with proposed conditions',
        required: false,
      },
      {
        name: 'Variance Application',
        description: 'Request for relief from specific dimensional or use requirements',
        required: false,
      },
      {
        name: 'Development Agreement',
        description: 'Contract between developer and jurisdiction establishing project terms',
        required: false,
      },
      {
        name: 'Economic Incentive Application',
        description: 'Application for tax abatements, enterprise zone benefits, or other incentives',
        required: false,
      },
      {
        name: 'Traffic Impact Study',
        description: 'Analysis of project traffic impacts and mitigation measures',
        required: false,
      },
      {
        name: 'Community Benefits Agreement',
        description: 'Commitments to local hiring, infrastructure, or community investments',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'Local Zoning Ordinance',
        version: 'Current',
        reference: 'Conditional Use and Variance Provisions',
        summary: 'Jurisdiction-specific criteria for discretionary approvals',
      },
      {
        title: 'State Economic Development Programs',
        version: 'Current',
        reference: 'Varies by state',
        summary: 'State-level tax incentives and development programs',
      },
    ],

    risks: [
      {
        title: 'Conditional Use Denial',
        description: 'Planning commission or city council denies conditional use application',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Engage community proactively before application',
          'Address staff concerns in initial submittal',
          'Demonstrate economic benefits clearly',
          'Work with economic development agency as advocate',
        ],
      },
      {
        title: 'Onerous Conditions',
        description: 'Approval granted but with conditions that affect project feasibility',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Negotiate conditions before final hearing',
          'Provide alternatives that meet underlying concerns',
          'Ensure conditions are objective and achievable',
          'Document cost implications of proposed conditions',
        ],
      },
      {
        title: 'Incentive Recapture',
        description: 'Failure to meet job or investment commitments results in repayment',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Negotiate realistic job creation targets',
          'Understand measurement methodology for commitments',
          'Build in flexibility for market changes',
          'Maintain compliance tracking from day one',
        ],
      },
    ],

    detailedContent: `## Conditional Use Permit Process

### When Required

**Use Not Permitted By-Right:**
- Data center not listed in permitted uses
- Listed as conditional or special exception use
- Requires discretionary review and approval

**Typical Requirements:**
- Public notice to property owners
- Planning commission hearing
- Staff report with recommendation
- City council approval (sometimes)
- Findings of fact supporting approval

### Approval Criteria

**General Standards:**
- Compatible with surrounding uses
- Adequate infrastructure capacity
- Mitigates adverse impacts
- Consistent with comprehensive plan
- Protects public health and safety

**Data Center Specific Considerations:**
- Noise mitigation (generator testing, cooling)
- Visual screening and aesthetics
- Traffic management
- Water usage (in drought-prone areas)
- Economic benefits vs impacts

### Application Strategy

**Pre-Application Phase:**
- Meet with planning staff for feedback
- Engage immediate neighbors
- Present to business groups and chambers
- Brief elected officials individually
- Identify and address concerns proactively

**Application Content:**
- Project narrative emphasizing benefits
- Site plan with screening and landscaping
- Traffic study showing minimal impact
- Noise study with mitigation measures
- Economic impact analysis
- Community benefits offered

**Public Hearing:**
- Professional presentation materials
- Economic development agency support
- Employer and business community letters
- Address opposition concerns directly
- Offer additional conditions if helpful

## Variance Applications

### Types of Variances

**Dimensional Variances:**
- Height exceeding limits
- Setback reductions
- Lot coverage or FAR relief
- Parking requirement reductions

**Use Variances:**
- Allowing prohibited use
- Much harder to obtain
- Requires showing practical difficulty
- Alternative to rezoning

### Legal Standards

**Hardship Requirement:**
- Unique physical characteristics of property
- Not self-created hardship
- Strict application creates practical difficulty
- Variance is minimum necessary

**Public Interest:**
- Not contrary to public interest
- Substantial justice served
- No diminution of surrounding property values

### Variance Strategy

**Demonstrate Hardship:**
- Site constraints (topography, wetlands)
- Existing conditions not of owner's making
- Code requirement prevents reasonable use
- Alternatives not feasible

**Minimize Opposition:**
- Show no impact on neighbors
- Provide screening and buffering
- Obtain neighbor support letters
- Offer voluntary conditions

## Development Agreements

### Purpose and Benefits

**Developer Benefits:**
- Vested rights for project development
- Fee certainty over multi-year period
- Regulatory framework locked in
- Protection from code changes
- Infrastructure cost sharing

**Jurisdiction Benefits:**
- Guaranteed development quality
- Infrastructure funding commitment
- Economic development benefits
- Public amenities or exactions
- Long-term tax base growth

### Key Terms

**Development Standards:**
- Permitted uses and densities
- Design and performance standards
- Phasing and timing requirements
- Infrastructure commitments

**Financial Terms:**
- Impact fee calculations and caps
- Dedication requirements
- Public improvement funding
- Cost sharing for off-site improvements

**Duration and Vesting:**
- Agreement term (typically 10-20 years)
- Milestone requirements
- Extension provisions
- Vesting of development rights

**Incentives:**
- Tax increment financing
- Fee waivers or deferrals
- Expedited permitting
- Infrastructure cost sharing

## Economic Development Incentives

### State-Level Incentives

**Sales Tax Exemption:**
- Exemption on equipment purchases
- Server, storage, network equipment
- Electrical and mechanical systems
- Can exceed 50% of equipment costs
- Most states offer for data centers

**Property Tax Abatement:**
- Exemption from property tax on improvements
- Typically 5-20 year term
- 50-100% abatement in some states
- Requires minimum investment commitment
- Job creation requirements

**Investment Tax Credits:**
- Credit against income tax
- Percentage of capital investment
- May be transferable or refundable
- Typically 1-5% of investment

**Utility Rate Reductions:**
- Special power rates for large loads
- Interruptible service discounts
- Economic development rates
- Can reduce operating costs 10-30%

### Local Incentives

**Impact Fee Waivers:**
- Waive traffic, parks, schools fees
- Can save $500K-$2M
- Requires council approval
- May require nexus study

**Property Tax Abatement:**
- Local portion of property tax
- Separate from state abatement
- Negotiated based on investment
- 5-15 years typical

**Infrastructure Assistance:**
- Public funding for utilities
- Road improvements
- Water/sewer extensions
- Tax increment financing (TIF)

### Incentive Negotiation

**Leverage Points:**
- Site competition between jurisdictions
- Job creation commitments
- Capital investment scale
- Speed to market requirements

**Typical Commitments:**
- Minimum capital investment ($50M-$250M)
- Job creation targets (25-100 jobs)
- Average wage requirements
- Timeline for completion
- Local procurement preferences

**Compliance Requirements:**
- Annual reporting on jobs and investment
- Wage verification
- Right to audit
- Recapture provisions for non-compliance

## Community Benefits Agreements

### Common Commitments

**Local Hiring:**
- Percentage of construction jobs local
- Apprenticeship programs
- Job training partnerships
- Hiring preference for residents

**Infrastructure Improvements:**
- Road improvements beyond mitigation
- Sidewalk and trail connections
- Traffic signal upgrades
- Broadband extensions

**Community Investments:**
- School funding
- Parks and recreation
- Emergency services equipment
- Community facility improvements

**Environmental Commitments:**
- LEED or equivalent certification
- Renewable energy percentage
- Water conservation measures
- Native landscaping and habitat

### Negotiation Approach

**What to Offer:**
- Items with low cost but high visibility
- Benefits that improve project anyway
- Commitments aligned with company values
- Support from economic development agency

**What to Avoid:**
- Open-ended financial commitments
- Precedents that affect future projects
- Conditions that prevent project feasibility
- Commitments dependent on third parties

## Appeals and Fallback Options

### If Approval Denied

**Administrative Appeal:**
- Appeal to city council (if planning commission denial)
- Present new information or analysis
- Demonstrate legal errors in denial
- Timeline: 1-3 months

**Judicial Appeal:**
- Appeal to court on legal grounds
- Must show abuse of discretion
- Expensive and time-consuming
- Timeline: 6-18 months

**Revised Application:**
- Modify design to address concerns
- Reduce project scale
- Increase mitigation measures
- Reapply after 6-12 months

**Alternative Site:**
- Abandon site and pursue backup location
- Apply lessons learned to new site
- May be faster than appeal process`,

    stepByStep: [
      {
        step: 1,
        title: 'Assess Discretionary Approval Needs',
        description: 'Determine what conditional uses, variances, or agreements are needed',
        duration: '2-4 weeks',
        deliverables: ['Entitlement requirements analysis'],
        tips: ['Identify all discretionary approvals early', 'Prioritize critical needs'],
      },
      {
        step: 2,
        title: 'Engage Economic Development Agency',
        description: 'Partner with state/local EDC to discuss incentives and support',
        duration: '2-4 weeks',
        deliverables: ['Incentive term sheet', 'EDC support commitment'],
      },
      {
        step: 3,
        title: 'Community Outreach',
        description: 'Meet with neighbors, community groups, and elected officials',
        duration: '4-8 weeks',
        deliverables: ['Community meeting summaries', 'Opposition assessment'],
      },
      {
        step: 4,
        title: 'Prepare Applications',
        description: 'Complete conditional use, variance, and incentive applications',
        duration: '4-6 weeks',
        deliverables: ['Completed applications', 'Supporting studies'],
      },
      {
        step: 5,
        title: 'Navigate Public Hearing Process',
        description: 'Present to planning commission and/or city council',
        duration: '2-4 months',
        deliverables: ['Hearing presentations', 'Staff reports'],
      },
      {
        step: 6,
        title: 'Negotiate Development Agreement',
        description: 'Finalize terms for incentives and development commitments',
        duration: '2-4 months',
        deliverables: ['Executed development agreement'],
      },
      {
        step: 7,
        title: 'Document Approvals',
        description: 'Record approvals and establish compliance tracking',
        duration: '2-4 weeks',
        deliverables: ['Recorded approvals', 'Compliance plan'],
      },
    ],

    keyContacts: [
      {
        role: 'Economic Development Director',
        organization: 'State/Local Economic Development Agency',
        purpose: 'Incentive negotiation and political support',
      },
      {
        role: 'Planning Director',
        organization: 'City/County Planning Department',
        purpose: 'Conditional use and variance application guidance',
      },
      {
        role: 'City/County Manager',
        organization: 'Local government',
        purpose: 'Development agreement negotiation',
      },
      {
        role: 'Land Use Attorney',
        organization: 'Local law firm',
        purpose: 'Application preparation and hearing representation',
      },
      {
        role: 'Government Affairs Consultant',
        organization: 'Local lobbying/public affairs firm',
        purpose: 'Political strategy and community engagement',
      },
    ],

    estimatedCosts: {
      total: '$100,000 - $500,000',
      breakdown: [
        { item: 'Land use attorney fees', cost: '$50,000 - $200,000' },
        { item: 'Government affairs consultant', cost: '$25,000 - $100,000' },
        { item: 'Traffic and environmental studies', cost: '$25,000 - $100,000' },
        { item: 'Application fees', cost: '$5,000 - $25,000' },
        { item: 'Community benefits commitments', cost: 'Variable' },
      ],
      notes: 'Costs vary significantly based on approval complexity and opposition',
    },

    timeline: {
      total: '4-12 months',
      phases: [
        { phase: 'Needs assessment and strategy', duration: '2-4 weeks' },
        { phase: 'Economic development negotiation', duration: '2-3 months' },
        { phase: 'Community outreach', duration: '1-2 months' },
        { phase: 'Application preparation', duration: '1-2 months' },
        { phase: 'Public hearing process', duration: '2-4 months' },
        { phase: 'Development agreement execution', duration: '2-4 months' },
      ],
      factors: [
        'Level of community support or opposition',
        'Political complexity and priorities',
        'Incentive negotiation timeline',
        'Concurrent vs sequential approvals',
      ],
    },

    practicalTips: [
      'Partner with economic development agency from day one - they are your advocates',
      'Engage community before filing applications - surprises breed opposition',
      'Quantify economic benefits clearly - jobs and tax revenue matter to officials',
      'Offer community benefits proactively - shows good faith and builds support',
      'Hire local land use counsel with relationships at city/county',
      'Negotiate incentives and development agreement concurrently with approvals',
      'Document all commitments clearly - avoid ambiguity that causes disputes',
      'Build extra time into schedule - discretionary approvals always take longer',
    ],

    commonMistakes: [
      'Not engaging economic development agency early enough',
      'Underestimating community opposition to data centers',
      'Filing applications before building community support',
      'Negotiating incentives after approvals are granted (lose leverage)',
      'Accepting onerous conditions without understanding cost impacts',
      'Making commitments in public hearings without legal review',
      'Not coordinating discretionary approvals with other permits',
      'Assuming incentives are automatic - everything is negotiated',
    ],

    faqs: [
      {
        question: 'What economic incentives are available for data centers?',
        answer: 'Most states offer sales tax exemptions on equipment (saving 6-10% on $50M+ purchases), property tax abatements (50-100% for 5-20 years), and special utility rates. Local jurisdictions may waive impact fees ($500K-$2M) and provide infrastructure assistance. Total incentives can be 10-30% of project cost.',
      },
      {
        question: 'How long does conditional use permit approval take?',
        answer: 'Typical timeline is 4-8 months from application to final approval. Includes staff review (6-8 weeks), public notice period (30 days), planning commission hearing, and possible city council approval. Opposition or appeals can extend timeline to 12+ months.',
      },
      {
        question: 'What happens if I do not meet job creation commitments?',
        answer: 'Most incentive agreements include recapture provisions requiring repayment of abated taxes or credits if commitments are not met. Negotiate realistic targets with flexibility for market changes. Some agreements allow cure periods before recapture triggers.',
      },
      {
        question: 'Should I negotiate incentives before or after getting approvals?',
        answer: 'Negotiate concurrently. Leverage is highest before approvals are granted and site is committed. Economic development agency can help with approval process in exchange for project commitments. Development agreements typically combine approvals and incentives.',
      },
      {
        question: 'How do I handle community opposition to my project?',
        answer: 'Engage early before opposition organizes. Address noise, traffic, and visual concerns through design. Emphasize economic benefits (jobs, taxes). Offer community benefits (infrastructure, hiring). Work with economic development agency as advocate. Be transparent and responsive to concerns.',
      },
    ],
  },
];

export default PHASE_4_CHECKPOINTS;
