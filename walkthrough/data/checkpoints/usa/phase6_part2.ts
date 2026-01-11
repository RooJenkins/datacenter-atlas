/**
 * USA-Specific Phase 6 Checkpoints - Part 2 (Checkpoints 6.4, 6.5, 6.6)
 * MEP Installation, Testing & Commissioning, Punch List & Completion
 */

import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_6_CHECKPOINTS_PART2: WalkthroughCheckpoint[] = [
  // Checkpoint 6.4: MEP Installation & Fit-Out
  {
    id: 'usa-dc-6-4',
    phase: 6,
    checkpoint: 4,
    title: 'MEP Installation & Fit-Out',
    estimatedDuration: '20-36 weeks',
    region: 'USA',
    overview: `MEP (Mechanical, Electrical, Plumbing) installation for US data centers requires compliance with NEC (NFPA 70) for electrical systems, IMC/UMC for mechanical, and IPC/UPC for plumbing. State trade licensing is required for electrical, plumbing, HVAC, and fire sprinkler contractors in most states. Inspections occur at rough-in (before walls closed) and final stages. Fire sprinkler installation requires separate permits and inspections, often through the fire marshal. Underground electrical and plumbing require inspection before backfill. Critical path items include UPS, generators, switchgear, and cooling equipment with long lead times.`,
    objectives: [
      'Complete electrical installation per NEC with required inspections',
      'Install mechanical/HVAC systems per applicable codes',
      'Complete plumbing and fire protection systems',
      'Verify all trade contractor licensing',
      'Pass rough-in and final inspections',
      'Coordinate long-lead equipment installation'
    ],
    requiredDocuments: [
      { name: 'Electrical Permit', description: 'Separate electrical permit with inspections per NEC', required: true },
      { name: 'Mechanical Permit', description: 'HVAC and mechanical systems permit', required: true },
      { name: 'Plumbing Permit', description: 'Plumbing and gas piping permit', required: true },
      { name: 'Fire Sprinkler Permit', description: 'Fire protection system permit through fire marshal', required: true }
    ],
    technicalStandards: [
      { title: 'NEC (NFPA 70)', version: '2023', reference: 'NFPA 70-2023', summary: 'National Electrical Code governing all electrical installations. Data center-specific provisions in Article 645. Adopted by all states with varying editions.' },
      { title: 'IMC/UMC', version: '2021', reference: 'International/Uniform Mechanical Code', summary: 'Mechanical code for HVAC systems. Some states use IMC (International), others use UMC (Uniform). California uses CMC.' },
      { title: 'NFPA 13', version: '2022', reference: 'NFPA 13', summary: 'Standard for Installation of Sprinkler Systems. Required for most commercial buildings. Pre-action systems common in data centers.' }
    ],
    risks: [
      { title: 'Unlicensed Contractor Work', description: 'Work by unlicensed contractors may not be inspectable and could void permits', likelihood: 'low', impact: 'critical', mitigations: ['Verify all trade licenses before work', 'Require license documentation in subcontracts', 'Check with state licensing board'] },
      { title: 'Failed Rough-in Inspection', description: 'Failed inspection requires opening walls/ceilings for correction', likelihood: 'medium', impact: 'high', mitigations: ['Pre-inspect before calling official inspection', 'Address any contractor quality issues early', 'Maintain good inspector communication'] },
      { title: 'Equipment Damage During Installation', description: 'Damage to critical equipment during rigging or installation', likelihood: 'medium', impact: 'high', mitigations: ['Qualified rigging contractors', 'Manufacturer supervision for critical equipment', 'Proper protection and storage'] }
    ],
    detailedContent: `## State Trade Licensing Requirements

### Electrical Contractors
- **California**: C-10 Electrical Contractor license (CSLB)
- **Texas**: State licensing effective 2022
- **Virginia**: Class A, B, or C based on contract value (DPOR)
- **Arizona**: C-11 Electrical Contractor (ROC)

### Plumbing Contractors
- **California**: C-36 Plumbing Contractor (CSLB)
- **Texas**: State licensed Master Plumber required
- **Virginia**: Master Plumber license (DPOR)
- **Arizona**: C-37 Plumbing Contractor (ROC)

### HVAC Contractors
- **California**: C-20 HVAC Contractor (CSLB)
- **Texas**: TDLR licensing
- **Virginia**: HVAC Contractor (DPOR)
- **Arizona**: C-39 HVAC Contractor (ROC)

### Fire Sprinkler Contractors
- State licensing required in most states
- Separate permit typically through fire marshal
- C-16 in California, specific classifications in other states

## NEC Data Center Provisions (Article 645)

### Article 645 Requirements
- Dedicated HVAC for IT equipment areas
- Disconnecting means for IT equipment
- Under-floor wiring requirements
- Emergency power-off (EPO) provisions

### Alternative: NFPA 70E Approach
- Many data centers choose not to comply with Article 645
- Follow standard commercial electrical requirements
- NFPA 70E for electrical safety in operations

## Inspection Sequence

### Typical MEP Inspection Points
1. Underground electrical before backfill
2. Underground plumbing before backfill
3. Rough electrical before walls closed
4. Rough mechanical before walls closed
5. Rough plumbing before walls closed
6. Fire sprinkler rough-in
7. Final electrical
8. Final mechanical
9. Final plumbing
10. Fire sprinkler final`,
    stepByStep: [
      { step: 1, title: 'Verify Trade Licensing', description: 'Confirm all electrical, plumbing, HVAC, and fire protection contractors properly licensed' },
      { step: 2, title: 'Underground Rough-in', description: 'Install underground electrical and plumbing; obtain inspections before backfill' },
      { step: 3, title: 'In-Wall Rough-in', description: 'Complete rough-in of all MEP systems; obtain inspections before closing walls' },
      { step: 4, title: 'Equipment Installation', description: 'Set and connect UPS, switchgear, generators, chillers, and other major equipment' },
      { step: 5, title: 'Final Connections and Inspections', description: 'Complete trim-out, final connections, and obtain final inspections' }
    ],
    keyContacts: [
      { role: 'Electrical Inspector', organization: 'Local jurisdiction or third-party', purpose: 'NEC compliance inspections' },
      { role: 'Mechanical/Plumbing Inspector', organization: 'Local jurisdiction', purpose: 'IMC/IPC compliance inspections' },
      { role: 'Fire Marshal', organization: 'State or local fire marshal', purpose: 'Fire sprinkler permit and inspections' },
      { role: 'State Licensing Board', organization: 'CSLB, DPOR, ROC, etc.', purpose: 'License verification for all trades' }
    ],
    estimatedCosts: {
      total: '$80M - $200M MEP for 10MW facility',
      breakdown: [
        { item: 'Electrical Systems', cost: '$40M - $100M' },
        { item: 'Mechanical/HVAC', cost: '$25M - $70M' },
        { item: 'Plumbing/Fire Protection', cost: '$8M - $20M' },
        { item: 'Controls/BMS', cost: '$5M - $10M' }
      ],
      notes: 'Critical power infrastructure represents majority of electrical cost'
    },
    timeline: {
      total: '20-36 weeks for MEP installation',
      phases: [
        { phase: 'Underground Rough-in', duration: '4-6 weeks' },
        { phase: 'In-Wall Rough-in', duration: '8-12 weeks' },
        { phase: 'Major Equipment Setting', duration: '6-10 weeks' },
        { phase: 'Connections and Trim', duration: '6-10 weeks' },
        { phase: 'Testing and Balancing', duration: '4-6 weeks' }
      ]
    },
    practicalTips: [
      'Order long-lead equipment (UPS, generators, switchgear) 12-18 months early',
      'Schedule equipment deliveries to match building enclosure progress',
      'Pre-inspect all rough-in work before calling official inspections',
      'Coordinate equipment access routes - some equipment won\'t fit after walls up',
      'Plan for temporary power and cooling during installation phase'
    ],
    commonMistakes: [
      'Not verifying subcontractor licenses before work begins',
      'Missing underground inspection before backfill',
      'Inadequate equipment protection during other construction activities',
      'Underestimating equipment lead times and delivery logistics'
    ],
    faqs: [
      { question: 'Which NEC edition applies?', answer: 'States adopt different NEC editions - check with local AHJ. As of 2024, most states have adopted NEC 2020 or 2023. Some jurisdictions lag several editions.' },
      { question: 'Is Article 645 required for data centers?', answer: 'Article 645 is optional - it provides alternative requirements for "Information Technology Equipment Rooms." Many data centers choose standard commercial wiring methods instead.' },
      { question: 'How long do equipment lead times run?', answer: 'UPS systems: 20-40 weeks. Generators: 16-30 weeks. Medium voltage switchgear: 30-52 weeks. Order early and confirm lead times frequently.' },
      { question: 'Who inspects fire sprinklers?', answer: 'Fire sprinkler permits and inspections typically go through state or local fire marshal, separate from building permit. Contractor must hold specific fire protection license.' }
    ]
  },

  // Checkpoint 6.5: Testing, Commissioning & Certification
  {
    id: 'usa-dc-6-5',
    phase: 6,
    checkpoint: 5,
    title: 'Testing, Commissioning & Certification',
    estimatedDuration: '8-16 weeks',
    region: 'USA',
    overview: `Testing and commissioning for US data centers follows ASHRAE Guideline 0 for the commissioning process and NETA standards for electrical testing. Integrated Systems Testing (IST) validates that all systems work together under simulated failure scenarios. Factory Acceptance Testing (FAT) at manufacturers verifies equipment before shipping. Uptime Institute Tier Certification provides third-party validation of design (TCDD) and constructed facility (TCCF). Commissioning agents should be independent third parties engaged early in design. Witness testing by owner representatives ensures proper documentation of test results.`,
    objectives: [
      'Complete NETA electrical testing for all power systems',
      'Execute commissioning plan per ASHRAE Guideline 0',
      'Perform Integrated Systems Testing under simulated failures',
      'Obtain Uptime Institute Tier Certification if pursuing',
      'Document all testing with proper witness and sign-off',
      'Verify redundancy and fault tolerance per design'
    ],
    requiredDocuments: [
      { name: 'Commissioning Plan', description: 'Comprehensive commissioning plan per ASHRAE Guideline 0', required: true },
      { name: 'NETA Test Reports', description: 'Acceptance testing reports for all electrical equipment per NETA ATS', required: true },
      { name: 'IST Procedures and Results', description: 'Integrated Systems Testing procedures and documented results', required: true },
      { name: 'Uptime Certification Documents', description: 'TCDD and TCCF documentation if pursuing Tier certification', required: false }
    ],
    technicalStandards: [
      { title: 'ASHRAE Guideline 0', version: '2019', reference: 'ASHRAE Guideline 0-2019', summary: 'The Commissioning Process. Establishes framework for commissioning from design through operations. Defines roles, activities, and documentation.' },
      { title: 'NETA ATS', version: '2021', reference: 'ANSI/NETA ATS-2021', summary: 'Standard for Acceptance Testing Specifications for Electrical Power Equipment. Defines testing requirements for switchgear, transformers, cables, etc.' },
      { title: 'Uptime Institute Tier Standard', version: 'Current', reference: 'Uptime Institute Tier Classification', summary: 'Industry standard for data center reliability. Four tiers from basic (I) to fault tolerant (IV). TCDD certifies design, TCCF certifies construction.' }
    ],
    risks: [
      { title: 'System Failures During IST', description: 'Equipment or design issues discovered during integrated testing', likelihood: 'high', impact: 'medium', mitigations: ['Comprehensive factory testing', 'Point-to-point verification before IST', 'Adequate contingency schedule'] },
      { title: 'Tier Certification Failure', description: 'Failing to achieve target Uptime Tier certification', likelihood: 'medium', impact: 'high', mitigations: ['Engage Uptime early in design', 'Obtain TCDD before construction', 'Address all TCDD findings'] },
      { title: 'Commissioning Documentation Gaps', description: 'Incomplete documentation affecting operations and warranty', likelihood: 'medium', impact: 'medium', mitigations: ['Dedicated commissioning documentation staff', 'Real-time documentation during testing', 'Rigorous QA/QC of submittals'] }
    ],
    detailedContent: `## Commissioning Process (ASHRAE Guideline 0)

### Commissioning Phases
1. **Pre-Design**: Develop OPR (Owner's Project Requirements)
2. **Design Phase**: Review design for compliance with OPR
3. **Construction Phase**: Verify installation, functional testing
4. **Acceptance Phase**: Integrated testing, documentation
5. **Operations Phase**: Seasonal testing, ongoing commissioning

### Commissioning Authority (CxA)
- Independent third party recommended
- Engaged during design phase
- Reviews design, witnesses testing, certifies completion
- ASHRAE, AABC, or BCxA certification recommended

## NETA Electrical Testing

### Required Tests (Typical)
- Visual and mechanical inspection
- Insulation resistance testing
- Contact resistance testing
- Protective relay testing
- Ground fault testing
- Power factor testing (transformers)

### NETA Certification
- Testing performed by NETA-certified technicians
- Level III or IV certification for complex systems
- Reports signed by NETA-certified engineer

## Integrated Systems Testing (IST)

### IST Objectives
- Verify all systems operate together
- Simulate failure scenarios
- Validate automatic transfer and failover
- Test alarm and notification systems

### Typical IST Scenarios
- Utility power failure (with and without warning)
- Generator failure (single, multiple)
- UPS failure (module, complete)
- Cooling system failure
- Fire alarm activation

## Uptime Institute Certification

### Certification Types
- **TCDD**: Tier Certification of Design Documents
- **TCCF**: Tier Certification of Constructed Facility
- **TCOS**: Tier Certification of Operational Sustainability

### Certification Process
1. Submit design for TCDD review
2. Address findings, obtain TCDD
3. Construct per certified design
4. Uptime witnesses IST for TCCF
5. Annual sustainment for TCOS`,
    stepByStep: [
      { step: 1, title: 'Pre-Functional Testing', description: 'Complete point-to-point verification, equipment start-up, and individual system testing' },
      { step: 2, title: 'Functional Performance Testing', description: 'Test each system independently against design specifications' },
      { step: 3, title: 'NETA Electrical Testing', description: 'Complete acceptance testing for all electrical equipment per NETA ATS' },
      { step: 4, title: 'Integrated Systems Testing', description: 'Execute IST scenarios validating system integration and fault tolerance' },
      { step: 5, title: 'Final Documentation', description: 'Complete commissioning report, as-builts, O&M manuals, and training' }
    ],
    keyContacts: [
      { role: 'Commissioning Authority', organization: 'Independent CxA firm', purpose: 'Commission planning, review, witness testing, certification' },
      { role: 'NETA Testing Firm', organization: 'NETA-certified testing company', purpose: 'Electrical acceptance testing per NETA ATS' },
      { role: 'Uptime Institute', organization: 'Uptime Institute LLC', purpose: 'Tier design review and constructed facility certification' },
      { role: 'Owner\'s Representative', organization: 'Owner team or consultant', purpose: 'Witness testing, review documentation, accept facility' }
    ],
    estimatedCosts: {
      total: '$1M - $4M for commissioning and testing',
      breakdown: [
        { item: 'Commissioning Authority', cost: '$300K - $800K' },
        { item: 'NETA Electrical Testing', cost: '$200K - $600K' },
        { item: 'Uptime Certification', cost: '$100K - $300K' },
        { item: 'IST Execution', cost: '$200K - $500K' },
        { item: 'Documentation/Training', cost: '$100K - $300K' }
      ],
      notes: 'Costs scale with facility size and complexity'
    },
    timeline: {
      total: '8-16 weeks for testing and commissioning',
      phases: [
        { phase: 'Pre-Functional Testing', duration: '4-6 weeks' },
        { phase: 'NETA Testing', duration: '2-4 weeks' },
        { phase: 'Functional Testing', duration: '3-5 weeks' },
        { phase: 'Integrated Systems Testing', duration: '2-4 weeks' },
        { phase: 'Documentation Completion', duration: '2-4 weeks' }
      ]
    },
    practicalTips: [
      'Engage commissioning authority during design - don\'t wait until construction',
      'Plan for IST failures - they will happen and need time for correction',
      'Complete all NETA testing before IST to avoid delays',
      'Maintain detailed logs during all testing for documentation',
      'Consider partial load testing if full IT load not available at turnover'
    ],
    commonMistakes: [
      'Starting commissioning too late in project schedule',
      'Inadequate time allowed for IST and issue resolution',
      'NETA testing revealing issues that delay IST',
      'Insufficient documentation of testing for operations handover'
    ],
    faqs: [
      { question: 'Is Uptime certification required?', answer: 'Uptime certification is voluntary but often required by customers, especially financial institutions. It provides independent validation of design and construction quality.' },
      { question: 'How long does NETA testing take?', answer: 'Depends on facility size - typically 2-4 weeks for a 10MW facility. Schedule early as NETA-certified firms have capacity constraints.' },
      { question: 'What if we fail IST scenarios?', answer: 'IST failures are common and expected. Build contingency into schedule for troubleshooting and retesting. Document all issues and resolutions.' },
      { question: 'Can we get TCCF without TCDD?', answer: 'Uptime requires TCDD before TCCF. Obtain TCDD before construction to avoid designing non-certifiable elements. TCDD findings must be addressed in construction.' }
    ]
  },

  // Checkpoint 6.6: Punch List & Substantial Completion
  {
    id: 'usa-dc-6-6',
    phase: 6,
    checkpoint: 6,
    title: 'Punch List & Substantial Completion',
    estimatedDuration: '4-8 weeks',
    region: 'USA',
    overview: `Substantial completion marks the transition from construction to operations and triggers important legal and financial consequences. Certificate of Occupancy (CO) must be obtained before occupancy. Final inspections include building, electrical, mechanical, plumbing, fire, and ADA compliance. Punch list is developed through systematic walkthrough identifying incomplete or defective work. Temporary CO may be issued for partial occupancy while punch list items are addressed. As-built documentation, O&M manuals, and training are required for proper operations handover. Warranty periods typically begin at substantial completion.`,
    objectives: [
      'Pass all final inspections and obtain Certificate of Occupancy',
      'Complete systematic punch list walkthrough',
      'Ensure all punch list items addressed to owner satisfaction',
      'Obtain all required as-built documentation',
      'Complete operations training for facility staff',
      'Execute substantial completion with appropriate documentation'
    ],
    requiredDocuments: [
      { name: 'Certificate of Occupancy', description: 'Final CO from building department allowing occupancy', required: true },
      { name: 'Punch List', description: 'Documented list of incomplete/defective items from walkthrough', required: true },
      { name: 'As-Built Drawings', description: 'Record drawings reflecting actual construction', required: true },
      { name: 'O&M Manuals', description: 'Operation and maintenance manuals for all equipment', required: true }
    ],
    technicalStandards: [
      { title: 'AIA A201 General Conditions', version: '2017', reference: 'AIA A201-2017 Section 9.8', summary: 'Defines substantial completion as stage when work is sufficiently complete for owner to occupy for intended use. Triggers warranty periods and final payment.' },
      { title: 'IBC Certificate of Occupancy', version: 'IBC 2021', reference: 'IBC Section 111', summary: 'Building cannot be occupied until CO issued by building official. Requires completion of all required inspections and compliance verification.' },
      { title: 'ADA Standards', version: '2010 Standards', reference: '28 CFR Part 36', summary: 'ADA compliance must be verified before occupancy. Common issues include accessible routes, door hardware, and signage.' }
    ],
    risks: [
      { title: 'CO Delays', description: 'Outstanding inspection failures or code issues delay occupancy', likelihood: 'medium', impact: 'high', mitigations: ['Pre-inspect before final inspections', 'Track all open permits', 'Address inspector comments promptly'] },
      { title: 'Extensive Punch List', description: 'Large punch list delays substantial completion and acceptance', likelihood: 'medium', impact: 'medium', mitigations: ['Ongoing quality control during construction', 'Pre-punch walkthrough before formal punch', 'Dedicated punch list completion team'] },
      { title: 'Missing Documentation', description: 'Incomplete as-builts or O&M manuals affecting operations', likelihood: 'high', impact: 'medium', mitigations: ['Track submittals throughout project', 'Withhold retainage until complete', 'Require documentation before final payment'] }
    ],
    detailedContent: `## Certificate of Occupancy

### Final Inspection Requirements
- Building final (structural, egress, finishes)
- Electrical final (NEC compliance, testing)
- Mechanical final (equipment, controls, TAB)
- Plumbing final (fixtures, testing)
- Fire protection final (alarm, sprinkler, suppression)
- ADA compliance verification
- Fire department approval

### Temporary Certificate of Occupancy
- May be issued for partial occupancy
- Typically valid for limited period (90-180 days)
- Must complete remaining work to obtain final CO
- May have restrictions on use

## Punch List Process

### Punch List Walkthrough
1. Schedule formal walkthrough with owner, architect, GC
2. Document all incomplete or defective items
3. Photograph issues for clarity
4. Assign responsibility and completion dates
5. Verify completion of each item

### Common Punch List Items
- Paint touch-ups and damage repair
- Hardware adjustments
- Cleaning deficiencies
- Equipment labeling
- Minor MEP adjustments
- Documentation gaps

## Substantial Completion

### Legal Significance
- Triggers warranty periods
- Transfers risk of loss to owner
- Starts retainage release period
- Begins time for final payment
- May affect liquidated damages

### Documentation Required
- Substantial completion certificate (AIA G704)
- Remaining punch list with completion schedule
- All warranties and guarantees
- As-built drawings
- O&M manuals
- Training certifications

## Operations Handover

### Training Requirements
- Critical systems operation
- Emergency procedures
- Maintenance requirements
- Vendor contacts
- Warranty claim procedures`,
    stepByStep: [
      { step: 1, title: 'Pre-Punch Walkthrough', description: 'GC completes internal punch and addresses obvious issues before formal walkthrough' },
      { step: 2, title: 'Formal Punch List Walkthrough', description: 'Owner, architect, and GC systematically inspect all areas and document issues' },
      { step: 3, title: 'Final Inspections', description: 'Schedule and pass all final inspections required for CO' },
      { step: 4, title: 'Punch List Completion', description: 'GC addresses all punch list items; owner verifies completion' },
      { step: 5, title: 'Substantial Completion', description: 'Execute substantial completion documentation; begin operations handover' }
    ],
    keyContacts: [
      { role: 'Building Official', organization: 'Local jurisdiction', purpose: 'Final inspections and Certificate of Occupancy' },
      { role: 'Fire Marshal', organization: 'State/local fire marshal', purpose: 'Fire protection final approval' },
      { role: 'Architect of Record', organization: 'Design architect', purpose: 'Punch list walkthrough, substantial completion certification' },
      { role: 'ADA Compliance Officer', organization: 'Owner or consultant', purpose: 'ADA compliance verification' }
    ],
    estimatedCosts: {
      total: 'Included in GC contract; retainage covers completion',
      breakdown: [
        { item: 'Punch List Completion', cost: 'GC responsibility' },
        { item: 'Final Cleaning', cost: '$50K - $150K' },
        { item: 'As-Built Documentation', cost: '$50K - $200K' },
        { item: 'Training', cost: '$25K - $75K' }
      ],
      notes: 'Retainage (typically 5-10%) held until punch list completion'
    },
    timeline: {
      total: '4-8 weeks from punch list to final CO',
      phases: [
        { phase: 'Pre-Punch by GC', duration: '1-2 weeks' },
        { phase: 'Formal Punch Walkthrough', duration: '1-2 days' },
        { phase: 'Punch List Completion', duration: '2-4 weeks' },
        { phase: 'Final Inspections', duration: '1-2 weeks' },
        { phase: 'CO Issuance', duration: '1-2 weeks' }
      ]
    },
    practicalTips: [
      'Start pursuing final inspections before punch walkthrough to identify issues',
      'Track all open permits and required inspections on a matrix',
      'Withhold substantial completion until critical documentation received',
      'Schedule training before substantial completion to ensure staff readiness',
      'Document building condition thoroughly at substantial completion'
    ],
    commonMistakes: [
      'Accepting substantial completion before obtaining CO',
      'Releasing all retainage before punch list truly complete',
      'Inadequate as-built documentation affecting future operations',
      'Missing warranty start dates and documentation'
    ],
    faqs: [
      { question: 'What is the difference between substantial and final completion?', answer: 'Substantial completion means work is sufficiently complete for intended use. Final completion occurs when all punch list items are resolved and all documentation received. Warranties typically start at substantial completion.' },
      { question: 'Can we occupy before CO is issued?', answer: 'No - occupancy before CO is a code violation and may void insurance. Temporary CO may allow limited occupancy in some jurisdictions while final items are addressed.' },
      { question: 'How much retainage should be held?', answer: 'Typically 5-10% of contract value. May reduce to 5% or less at substantial completion with remainder held until final completion. Some states regulate maximum retainage.' },
      { question: 'What if punch list items aren\'t completed?', answer: 'Owner may complete items and backcharge GC, or deduct from retainage. Large or critical items may block substantial completion. Clearly document all open items.' }
    ]
  }
];
