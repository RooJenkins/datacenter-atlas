/**
 * USA-Specific Phase 6 Checkpoints - Part 1 (Checkpoints 6.1, 6.2, 6.3)
 * Contractor Selection, Site Preparation, Building Construction
 */

import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_6_CHECKPOINTS_PART1: WalkthroughCheckpoint[] = [
  // Checkpoint 6.1: Contractor Selection & Procurement
  {
    id: 'usa-dc-6-1',
    phase: 6,
    checkpoint: 1,
    title: 'Contractor Selection & Procurement',
    estimatedDuration: '8-12 weeks',
    region: 'USA',
    overview: `Contractor selection for US data center construction requires verification of state licensing, bonding capacity, and experience with critical facility construction. State contractor licensing requirements vary significantly - California requires CSLB licensing, Virginia requires DPOR registration, while Texas has no state licensing (local requirements apply). Federal projects require FAR compliance. Davis-Bacon prevailing wage requirements apply to federally-funded projects and some state/local projects. E-Verify requirements for employment eligibility vary by state. Insurance requirements include general liability, workers compensation, and often OCIP/CCIP (Owner/Contractor Controlled Insurance Programs) for large projects.`,
    objectives: [
      'Verify contractor state licensing and bonding capacity',
      'Confirm experience with mission-critical facility construction',
      'Determine prevailing wage applicability (Davis-Bacon, state)',
      'Establish insurance program structure (OCIP/CCIP)',
      'Verify E-Verify compliance where required by state',
      'Execute construction contract with appropriate protections'
    ],
    requiredDocuments: [
      { name: 'Contractor Qualification Package', description: 'State licenses, bonding capacity, insurance certificates, and project references', required: true },
      { name: 'Construction Contract', description: 'AIA or consensus contract with data center-specific modifications', required: true },
      { name: 'Insurance Program Documentation', description: 'OCIP/CCIP program if applicable, or contractor insurance certificates', required: true },
      { name: 'Prevailing Wage Certification', description: 'Davis-Bacon compliance documentation if federal funding involved', required: false }
    ],
    technicalStandards: [
      { title: 'FAR - Federal Acquisition Regulation', version: 'Current', reference: '48 CFR', summary: 'Governs federal government contracting. Applies if project involves federal funding or federal tenant requirements.' },
      { title: 'Davis-Bacon Act', version: '40 USC 3141-3148', reference: '29 CFR Parts 1, 3, 5', summary: 'Requires prevailing wages on federally-funded construction. Many states have "little Davis-Bacon" laws for state-funded projects.' },
      { title: 'AIA Construction Documents', version: 'A201-2017', reference: 'AIA A101/A201', summary: 'Standard construction contract forms. A201 General Conditions widely used, often with data center-specific modifications.' }
    ],
    risks: [
      { title: 'Contractor Default', description: 'GC or major subcontractor failure mid-project causing delays and cost overruns', likelihood: 'low', impact: 'critical', mitigations: ['Verify bonding capacity (100% P&P bonds)', 'Check financial statements', 'Prequalify all major subs'] },
      { title: 'Licensing Violations', description: 'Work performed by unlicensed contractors can void permits and warranties', likelihood: 'medium', impact: 'high', mitigations: ['Verify all licenses before contract', 'Require license maintenance during project', 'Check subcontractor licenses'] },
      { title: 'Prevailing Wage Non-Compliance', description: 'Davis-Bacon violations can result in contract termination and debarment', likelihood: 'low', impact: 'critical', mitigations: ['Confirm applicability early', 'Include compliance requirements in contracts', 'Monitor certified payrolls'] }
    ],
    detailedContent: `## State Contractor Licensing Requirements

### California (CSLB)
- General Building Contractor (B License) required
- Specialty contractors need trade-specific licenses (C-10 Electrical, C-20 HVAC, etc.)
- Verify at: contractors.ca.gov
- Bond requirement: $25,000 contractor bond

### Virginia (DPOR)
- Class A, B, or C contractor license based on project value
- Class A required for projects >$120,000
- Verify at: dpor.virginia.gov

### Arizona (ROC)
- Dual licensing: Commercial and Residential
- General Commercial Contractor (KB-1) required
- Verify at: roc.az.gov

### Texas
- No state licensing requirement
- Local jurisdictions may have requirements
- Verify with local building department

## Prevailing Wage Requirements

### Davis-Bacon Act (Federal)
- Applies to federal construction contracts >$2,000
- Requires payment of locally prevailing wages and benefits
- Weekly certified payroll submission required
- Enforced by DOL Wage and Hour Division

### State Prevailing Wage Laws
- California: All public works >$1,000
- New York: Public work contracts >$25,000
- Texas: No state prevailing wage law
- Virginia: No state prevailing wage law (federal only)

## Insurance Considerations

### OCIP (Owner Controlled Insurance Program)
- Owner purchases project insurance covering all contractors
- Reduces costs through bulk purchasing
- Simplifies claims administration
- Typical for projects >$50M

### CCIP (Contractor Controlled Insurance Program)
- Similar to OCIP but administered by GC
- Owner reviews and approves program
- Alternative for sophisticated GCs`,
    stepByStep: [
      { step: 1, title: 'Develop Prequalification Criteria', description: 'Define experience, financial, licensing, and capacity requirements for bidders' },
      { step: 2, title: 'Issue RFQ/RFP', description: 'Solicit qualifications and proposals from prequalified contractors' },
      { step: 3, title: 'Evaluate Proposals', description: 'Review qualifications, pricing, schedule, and approach; conduct interviews' },
      { step: 4, title: 'Verify Licensing and Bonding', description: 'Confirm all state licenses current, verify bonding capacity for project' },
      { step: 5, title: 'Execute Contract', description: 'Negotiate and execute construction contract with appropriate protections' }
    ],
    keyContacts: [
      { role: 'Construction Attorney', organization: 'Law firm with construction practice', purpose: 'Contract negotiation, licensing verification, dispute resolution' },
      { role: 'State Licensing Board', organization: 'CSLB, DPOR, ROC, etc.', purpose: 'License verification and complaint resolution' },
      { role: 'Surety/Bonding Company', organization: 'Surety provider', purpose: 'Bond verification and claims if needed' },
      { role: 'Insurance Broker', organization: 'Construction insurance specialist', purpose: 'OCIP/CCIP program development and administration' }
    ],
    estimatedCosts: {
      total: 'GC contract: $100-200/SF for shell; $400-600/SF fully fitted',
      breakdown: [
        { item: 'General Conditions', cost: '8-12% of contract value' },
        { item: 'GC Fee/Markup', cost: '3-8% of contract value' },
        { item: 'Bonds (P&P)', cost: '0.5-2% of contract value' },
        { item: 'OCIP/Insurance', cost: '2-4% of contract value' },
        { item: 'Contingency', cost: '5-10% of contract value' }
      ],
      notes: 'Costs highly variable by market, labor conditions, and project complexity'
    },
    timeline: {
      total: '8-12 weeks for selection; contract negotiation additional 2-4 weeks',
      phases: [
        { phase: 'Prequalification', duration: '2-4 weeks' },
        { phase: 'RFP Development and Issue', duration: '2-3 weeks' },
        { phase: 'Proposal Period', duration: '3-4 weeks' },
        { phase: 'Evaluation and Interviews', duration: '2-3 weeks' },
        { phase: 'Contract Negotiation', duration: '2-4 weeks' }
      ]
    },
    practicalTips: [
      'Verify licenses directly with state board - don\'t rely on contractor claims',
      'Require 100% performance and payment bonds for protection',
      'Include data center-specific provisions in AIA contract modifications',
      'Prequalify major MEP subcontractors in addition to GC',
      'Consider OCIP for projects over $50M to reduce overall insurance costs'
    ],
    commonMistakes: [
      'Failing to verify state licensing before contract execution',
      'Underestimating bonding requirements for complex projects',
      'Missing state-specific prevailing wage requirements',
      'Not prequalifying critical subcontractors (electrical, mechanical)'
    ],
    faqs: [
      { question: 'Is state contractor licensing required everywhere?', answer: 'Most states require licensing for general and specialty contractors. Texas is notable for having no state licensing (local requirements may apply). Always verify with state licensing board.' },
      { question: 'When does Davis-Bacon apply?', answer: 'Davis-Bacon applies to federal construction contracts over $2,000. Many states have their own prevailing wage laws for state-funded projects. Private projects typically not subject unless receiving public funding.' },
      { question: 'What bonding should be required?', answer: 'Require 100% performance and payment bonds for full protection. Verify bonding capacity exceeds project value. Treasury Department Circular 570 lists approved sureties.' },
      { question: 'OCIP vs. CCIP - which is better?', answer: 'OCIP gives owner more control and typically lower costs through purchasing power. CCIP shifts administration to GC and may be preferred for smaller projects or experienced GCs.' }
    ]
  },

  // Checkpoint 6.2: Site Preparation & Civil Works
  {
    id: 'usa-dc-6-2',
    phase: 6,
    checkpoint: 2,
    title: 'Site Preparation & Civil Works',
    estimatedDuration: '8-16 weeks',
    region: 'USA',
    overview: `Site preparation and civil works in the US require NPDES Construction General Permit (CGP) coverage for sites disturbing one or more acres. A Stormwater Pollution Prevention Plan (SWPPP) must be prepared and implemented before land disturbance begins. Erosion and sediment control measures must comply with EPA requirements and local MS4 programs. Dust control is particularly critical in air quality non-attainment areas. Tree removal permits may be required based on local ordinances. Utility locate through 811 is legally required in all states before excavation. Grading permits are issued by local jurisdictions with specific requirements for cut/fill quantities, slopes, and drainage.`,
    objectives: [
      'Obtain NPDES CGP coverage and prepare compliant SWPPP',
      'Implement erosion and sediment control per local requirements',
      'Secure grading and tree removal permits from local jurisdiction',
      'Complete 811 utility locate before any excavation',
      'Manage dust control per air quality district requirements',
      'Complete site grading and utility rough-in'
    ],
    requiredDocuments: [
      { name: 'NPDES CGP NOI', description: 'Notice of Intent for EPA Construction General Permit coverage', required: true },
      { name: 'SWPPP', description: 'Stormwater Pollution Prevention Plan per CGP requirements', required: true },
      { name: 'Grading Permit', description: 'Local grading permit with approved plans', required: true },
      { name: '811 Locate Tickets', description: 'Utility locate confirmation for all excavation areas', required: true }
    ],
    technicalStandards: [
      { title: 'NPDES Construction General Permit', version: '2022 CGP', reference: 'EPA CGP', summary: 'Federal permit for stormwater discharges from construction sites. Requires SWPPP, erosion controls, and monitoring for sites disturbing 1+ acres.' },
      { title: 'SWPPP Requirements', version: 'Per CGP', reference: '40 CFR 122.26', summary: 'Stormwater Pollution Prevention Plan must identify pollution sources, describe BMPs, and establish inspection and maintenance procedures.' },
      { title: '811 One-Call Requirements', version: 'State laws', reference: 'State one-call statutes', summary: 'All states require utility locate notification before excavation. Typically 48-72 hours advance notice required.' }
    ],
    risks: [
      { title: 'NPDES Violations', description: 'Stormwater violations can result in $50,000+/day penalties and stop-work orders', likelihood: 'medium', impact: 'critical', mitigations: ['Prepare thorough SWPPP', 'Train all personnel', 'Conduct weekly inspections', 'Document all BMPs'] },
      { title: 'Utility Strike', description: 'Hitting underground utilities causes delays, repair costs, and safety hazards', likelihood: 'medium', impact: 'high', mitigations: ['Complete 811 locates', 'Hand-dig within tolerance zone', 'Verify abandoned utilities', 'Use ground-penetrating radar if uncertain'] },
      { title: 'Dust Violations', description: 'Visible dust emissions can trigger air quality violations in non-attainment areas', likelihood: 'medium', impact: 'medium', mitigations: ['Water trucks on standby', 'Track-out controls at exits', 'Monitor wind conditions', 'Dust control plan per air district'] }
    ],
    detailedContent: `## NPDES Construction General Permit

### Coverage Requirements
- Sites disturbing 1+ acres require CGP coverage
- Smaller sites if part of larger common plan of development
- Submit NOI at least 14 days before construction
- Maintain coverage until final stabilization

### SWPPP Elements
- Site description and maps
- Erosion and sediment control BMPs
- Pollution prevention measures
- Inspection and monitoring procedures
- Contractor certifications

### Common BMPs
- Silt fence and fiber rolls
- Sediment basins and traps
- Inlet protection
- Stabilized construction entrances
- Dust suppression

## State-Specific Requirements

### California
- State CGP administered by State Water Resources Control Board
- Risk Level 1/2/3 based on site conditions
- Higher risk levels require monitoring and sampling
- CALGreen erosion control requirements

### Texas
- TXR150000 Construction General Permit
- Edwards Aquifer protection for certain areas
- TCEQ enforcement

### Virginia
- VSMP administered by DEQ
- Local programs for MS4 areas
- Chesapeake Bay TMDL considerations

## 811 Utility Locate

### Requirements (All States)
- Call 811 at least 48-72 hours before excavation
- Utilities must respond within 2-3 business days
- Hand-dig within tolerance zone (typically 18-24")
- Document all locates and findings`,
    stepByStep: [
      { step: 1, title: 'Submit NPDES NOI', description: 'File Notice of Intent for CGP coverage at least 14 days before grading' },
      { step: 2, title: 'Prepare and Post SWPPP', description: 'Complete SWPPP and post at site; train all personnel' },
      { step: 3, title: 'Complete 811 Locates', description: 'Submit locate requests for all excavation areas; wait for markings' },
      { step: 4, title: 'Install Erosion Controls', description: 'Install all perimeter and internal erosion/sediment controls before grading' },
      { step: 5, title: 'Execute Grading', description: 'Complete site grading per approved plans; maintain erosion controls' }
    ],
    keyContacts: [
      { role: 'Environmental Compliance Manager', organization: 'GC or Owner team', purpose: 'SWPPP administration, inspections, and compliance' },
      { role: 'Local Building/Grading Official', organization: 'Local jurisdiction', purpose: 'Grading permit issuance and inspections' },
      { role: 'State Environmental Agency', organization: 'State EPA equivalent', purpose: 'NPDES permit administration and enforcement' },
      { role: '811 One-Call Center', organization: 'State one-call center', purpose: 'Utility locate request coordination' }
    ],
    estimatedCosts: {
      total: '$2M - $8M for 20-acre site',
      breakdown: [
        { item: 'Site Clearing', cost: '$200K - $500K' },
        { item: 'Mass Grading', cost: '$500K - $2M' },
        { item: 'Erosion/Sediment Controls', cost: '$100K - $300K' },
        { item: 'Utility Rough-in', cost: '$500K - $2M' },
        { item: 'Stormwater Infrastructure', cost: '$500K - $2M' }
      ],
      notes: 'Costs vary significantly by soil conditions, rock, and groundwater'
    },
    timeline: {
      total: '8-16 weeks depending on site size and conditions',
      phases: [
        { phase: 'NPDES/Permit Securing', duration: '2-4 weeks' },
        { phase: 'Erosion Control Installation', duration: '1-2 weeks' },
        { phase: 'Site Clearing', duration: '2-4 weeks' },
        { phase: 'Mass Grading', duration: '4-8 weeks' },
        { phase: 'Utility Rough-in', duration: '4-8 weeks' }
      ]
    },
    practicalTips: [
      'Submit NPDES NOI well before planned start - some states take weeks to process',
      'Photograph all erosion controls weekly for documentation',
      'Keep 811 locate tickets on file - they expire after set period',
      'Have contingency plan for unexpected rock or groundwater',
      'Coordinate grading with foundation design for optimal cut/fill balance'
    ],
    commonMistakes: [
      'Starting grading before NPDES coverage is effective',
      'Failing to maintain erosion controls during construction',
      'Excavating before 811 locates are complete and documented',
      'Underestimating dust control requirements in air quality areas'
    ],
    faqs: [
      { question: 'When is NPDES CGP coverage required?', answer: 'Coverage is required for sites disturbing 1 or more acres, or smaller sites that are part of a larger common plan of development. Submit NOI at least 14 days before construction.' },
      { question: 'How long do 811 locates take?', answer: 'Most states require utilities to respond within 2-3 business days. Submit requests at least 48-72 hours before excavation. Locates are typically valid for 14-30 days depending on state.' },
      { question: 'What happens if we hit an unmarked utility?', answer: 'If you followed proper procedures (811 locate, hand-digging in tolerance zone), liability typically falls on utility owner. Document everything. Hitting marked utilities is contractor liability.' },
      { question: 'Who inspects erosion controls?', answer: 'CGP requires qualified inspector to conduct inspections weekly and after 0.5" rain events. Many jurisdictions also conduct random inspections. Document all inspections in SWPPP.' }
    ]
  },

  // Checkpoint 6.3: Building Shell & Core Construction
  {
    id: 'usa-dc-6-3',
    phase: 6,
    checkpoint: 3,
    title: 'Building Shell & Core Construction',
    estimatedDuration: '16-32 weeks',
    region: 'USA',
    overview: `Building shell and core construction is governed by OSHA construction standards (29 CFR 1926) at the federal level, with some states operating their own OSHA-approved plans (California, Washington, Oregon, etc.). IBC establishes the inspection schedule and special inspection requirements for structural elements. Special inspections are required for structural steel, concrete, welding, and other critical elements per IBC Chapter 17. Progress inspections follow the permit schedule with holds at key milestones. Crane permits are required in most jurisdictions for tower cranes and may require third-party engineering certification. Traffic control permits are needed for any work affecting public rights-of-way.`,
    objectives: [
      'Ensure OSHA compliance throughout construction',
      'Complete IBC-required progress inspections at each milestone',
      'Implement special inspection program per IBC Chapter 17',
      'Obtain crane permits and certifications',
      'Manage traffic control for construction activities',
      'Complete building shell and core per approved plans'
    ],
    requiredDocuments: [
      { name: 'Safety Plan', description: 'Site-specific safety plan addressing OSHA requirements and project hazards', required: true },
      { name: 'Special Inspection Program', description: 'IBC Chapter 17 special inspection plan with qualified inspector assignments', required: true },
      { name: 'Crane Permits', description: 'Tower crane permit with engineering certification if required', required: true },
      { name: 'Progress Inspection Log', description: 'Documentation of all required IBC inspections at permit milestones', required: true }
    ],
    technicalStandards: [
      { title: 'OSHA Construction Standards', version: 'Current', reference: '29 CFR 1926', summary: 'Federal workplace safety standards for construction. Covers fall protection, scaffolding, cranes, excavation, electrical, and other hazards.' },
      { title: 'IBC Chapter 17 - Special Inspections', version: 'IBC 2021', reference: 'IBC Chapter 17', summary: 'Requires special inspections for structural steel, high-strength bolting, welding, concrete, masonry, and other critical elements.' },
      { title: 'State OSHA Plans', version: 'State-specific', reference: 'CA-OSHA, WA L&I, etc.', summary: 'Some states operate OSHA-approved plans that may exceed federal requirements. Cal/OSHA has stricter requirements in several areas.' }
    ],
    risks: [
      { title: 'OSHA Citation', description: 'Safety violations can result in project shutdown and significant fines', likelihood: 'medium', impact: 'high', mitigations: ['Robust safety program', 'Regular safety audits', 'Immediate hazard correction', 'Safety training for all workers'] },
      { title: 'Failed Inspections', description: 'Failed progress or special inspections cause delays and rework', likelihood: 'medium', impact: 'medium', mitigations: ['Coordinate with inspectors before work', 'Pre-inspect before calling for official inspection', 'Address issues promptly'] },
      { title: 'Structural Issues', description: 'Structural deficiencies discovered require engineering analysis and potential remediation', likelihood: 'low', impact: 'critical', mitigations: ['Rigorous special inspection program', 'Qualified structural observers', 'Address RFIs promptly'] }
    ],
    detailedContent: `## OSHA Construction Standards (29 CFR 1926)

### Key Requirements
- **Fall Protection (Subpart M)**: Required at 6 feet in construction
- **Scaffolding (Subpart L)**: Competent person, inspections, guardrails
- **Cranes (Subpart CC)**: Operator certification, annual inspections
- **Excavation (Subpart P)**: Competent person, protective systems
- **Electrical (Subpart K)**: GFCI protection, assured grounding

### State OSHA Plans
States with approved plans may have stricter requirements:
- **California (Cal/OSHA)**: Heat illness prevention, additional fall protection
- **Washington (L&I)**: Additional crane requirements
- **Oregon (OR-OSHA)**: Enhanced safety committee requirements

## IBC Inspections

### Progress Inspections (Typical)
1. Foundation/footing before pour
2. Foundation walls before backfill
3. Floor/roof framing before covering
4. Rough MEP before covering
5. Insulation/vapor barrier
6. Final inspection for CO

### Special Inspections (IBC Chapter 17)
- Structural steel (connections, bolting, welding)
- Concrete (reinforcement, placement, testing)
- Masonry (mortar, grout, reinforcement)
- Spray fireproofing (thickness, density)
- Seismic systems (in SDC C and higher)

### Special Inspector Qualifications
- ICC certifications (S1, S2, etc.)
- AWS CWI for welding
- ACI certifications for concrete
- Must be approved by building official

## Crane Requirements

### Tower Crane Permits
- Required in most urban jurisdictions
- PE certification of foundation and erection
- FAA notification if near airports
- Insurance certificates
- Traffic control plans`,
    stepByStep: [
      { step: 1, title: 'Establish Safety Program', description: 'Implement site-specific safety plan, orient all workers, establish reporting procedures' },
      { step: 2, title: 'Engage Special Inspectors', description: 'Contract with qualified special inspection agencies for all required disciplines' },
      { step: 3, title: 'Foundation Construction', description: 'Complete foundations with required inspections and testing' },
      { step: 4, title: 'Structural Steel Erection', description: 'Erect structural frame with special inspections for connections and welding' },
      { step: 5, title: 'Building Enclosure', description: 'Complete roof and wall systems; ready for MEP rough-in' }
    ],
    keyContacts: [
      { role: 'Safety Manager', organization: 'GC or Owner', purpose: 'OSHA compliance, safety program administration, incident response' },
      { role: 'Building Inspector', organization: 'Local jurisdiction', purpose: 'Progress inspections per IBC permit schedule' },
      { role: 'Special Inspection Agency', organization: 'ICC/AWS certified firm', purpose: 'Special inspections for structural, concrete, welding' },
      { role: 'OSHA Area Office', organization: 'Federal or State OSHA', purpose: 'Compliance assistance, complaint response, inspections' }
    ],
    estimatedCosts: {
      total: '$30M - $80M for 100,000 SF shell',
      breakdown: [
        { item: 'Foundations', cost: '$5M - $15M' },
        { item: 'Structural Steel', cost: '$10M - $25M' },
        { item: 'Roof System', cost: '$3M - $8M' },
        { item: 'Exterior Walls', cost: '$5M - $15M' },
        { item: 'Special Inspections/Testing', cost: '$500K - $1.5M' }
      ],
      notes: 'Costs highly variable by building size, height, and structural system'
    },
    timeline: {
      total: '16-32 weeks for shell and core',
      phases: [
        { phase: 'Foundation Construction', duration: '6-12 weeks' },
        { phase: 'Structural Steel Erection', duration: '8-16 weeks' },
        { phase: 'Roof Installation', duration: '4-8 weeks' },
        { phase: 'Exterior Wall Enclosure', duration: '6-12 weeks' },
        { phase: 'Building Dry-in', duration: 'Overlaps with above' }
      ]
    },
    practicalTips: [
      'Hold pre-construction meeting with building official to confirm inspection requirements',
      'Engage special inspectors before work starts - they often have scheduling constraints',
      'Photograph all covered work before inspections',
      'Maintain daily safety briefings and weekly toolbox talks',
      'Address any OSHA concerns immediately - don\'t wait for citation'
    ],
    commonMistakes: [
      'Proceeding past inspection milestones without calling for inspection',
      'Inadequate fall protection during steel erection',
      'Missing special inspection requirements for structural elements',
      'Underestimating time for crane permit approval in urban areas'
    ],
    faqs: [
      { question: 'What happens if we fail an inspection?', answer: 'Work on that element stops until correction. Some failures require engineering review. Maintain good communication with inspector and address issues promptly to minimize delays.' },
      { question: 'Who pays for special inspections?', answer: 'Owner typically pays for special inspections as they protect owner interest. Contract should clearly assign responsibility. Some jurisdictions require owner to contract directly with special inspector.' },
      { question: 'How does Cal/OSHA differ from federal OSHA?', answer: 'Cal/OSHA has additional requirements including heat illness prevention, injury prevention programs, and more stringent fall protection in some cases. Other state plans may also exceed federal requirements.' },
      { question: 'When is crane operator certification required?', answer: 'OSHA Subpart CC requires certification for operators of cranes over 2,000 lb capacity. Certifications include NCCCO, CIC, and others recognized by OSHA.' }
    ]
  }
];
