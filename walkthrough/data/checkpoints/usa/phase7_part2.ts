/**
 * USA-Specific Phase 7 Checkpoints - Part 2 (Checkpoints 7.3, 7.4, 7.5)
 * Security & Compliance, Customer Onboarding, Ongoing Optimization
 */

import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_7_CHECKPOINTS_PART2: WalkthroughCheckpoint[] = [
  // Checkpoint 7.3: Security & Compliance Certification
  {
    id: 'usa-dc-7-3',
    phase: 7,
    checkpoint: 3,
    title: 'Security & Compliance Certification',
    estimatedDuration: '3-12 months',
    region: 'USA',
    overview: `Security and compliance certification for US data centers varies based on customer requirements. Federal government customers require FedRAMP authorization (12-18 months) or FISMA compliance. Healthcare customers require HIPAA compliance with Business Associate Agreements. Financial services may require SOC 1/2/3 attestations and PCI DSS certification for payment card data. State and local government may require CJIS compliance for criminal justice data. ISO 27001 provides an international framework often requested by enterprise customers. Uptime Institute M&O certification validates operational practices independent of design tier.`,
    objectives: [
      'Identify required certifications based on target customer segments',
      'Develop certification roadmap with timelines and dependencies',
      'Achieve SOC 2 Type II attestation as baseline',
      'Obtain FedRAMP authorization if targeting federal customers',
      'Implement HIPAA compliance program if targeting healthcare',
      'Achieve PCI DSS certification if hosting payment card data'
    ],
    requiredDocuments: [
      { name: 'Certification Roadmap', description: 'Timeline and requirements for all target certifications', required: true },
      { name: 'SOC 2 Type II Report', description: 'Annual attestation covering security, availability, processing integrity, confidentiality, or privacy', required: true },
      { name: 'FedRAMP Authorization Package', description: 'Complete authorization package if pursuing federal customers', required: false },
      { name: 'ISO 27001 Certificate', description: 'Information security management system certification', required: false }
    ],
    technicalStandards: [
      { title: 'FedRAMP', version: 'Current', reference: 'NIST SP 800-53 Rev 5', summary: 'Federal Risk and Authorization Management Program. Required for cloud services to federal agencies. Three impact levels: Low (125 controls), Moderate (325 controls), High (421 controls).' },
      { title: 'SOC 2', version: 'AICPA Trust Services Criteria', reference: 'SSAE 18', summary: 'Service Organization Control report on security, availability, processing integrity, confidentiality, and privacy. Type I point-in-time; Type II covers period (typically 12 months).' },
      { title: 'PCI DSS', version: '4.0', reference: 'PCI DSS v4.0', summary: 'Payment Card Industry Data Security Standard. Required for processing, storing, or transmitting payment card data. 12 requirements across 6 control objectives.' }
    ],
    risks: [
      { title: 'FedRAMP Timeline', description: 'FedRAMP authorization typically takes 12-18 months, delaying federal revenue', likelihood: 'high', impact: 'high', mitigations: ['Start early in facility planning', 'Consider agency sponsorship path', 'Engage 3PAO early', 'Use FedRAMP-authorized CSP components'] },
      { title: 'SOC 2 Audit Findings', description: 'Control deficiencies requiring remediation before attestation', likelihood: 'medium', impact: 'medium', mitigations: ['Conduct readiness assessment', 'Address gaps before audit', 'Implement continuous monitoring'] },
      { title: 'Certification Maintenance Cost', description: 'Annual re-certification and continuous compliance costs', likelihood: 'high', impact: 'medium', mitigations: ['Budget for ongoing compliance', 'Automate compliance monitoring', 'Consolidate audit cycles where possible'] }
    ],
    detailedContent: `## Federal Certifications

### FedRAMP Authorization
- **Low Impact**: 125 controls, basic government data
- **Moderate Impact**: 325 controls, most federal workloads
- **High Impact**: 421 controls, national security systems
- **Timeline**: 12-18 months for initial authorization
- **Cost**: $1-3M+ for Moderate authorization

### FISMA Compliance
- Required for federal agency IT systems
- Based on NIST SP 800-53 controls
- Annual assessment and authorization (A&A)
- Agency-specific implementation

### CJIS Security Policy
- Required for access to FBI criminal justice data
- State-administered with FBI oversight
- Background checks for all personnel
- Specific encryption and access requirements

## Industry Certifications

### SOC 2 Type II
- Trust Services Criteria: Security, Availability, Processing Integrity, Confidentiality, Privacy
- 12-month observation period for Type II
- Annual re-attestation required
- Common baseline for enterprise customers

### PCI DSS
- Required if processing/storing payment cards
- Level 1-4 based on transaction volume
- Level 1 requires QSA assessment
- Annual re-certification

### HIPAA
- No certification - compliance required
- Business Associate Agreements (BAA)
- Administrative, physical, technical safeguards
- Breach notification requirements

### ISO 27001
- International information security standard
- 3-year certification cycle
- Annual surveillance audits
- Risk-based approach to security

## Uptime Institute M&O

### Management & Operations Certification
- Independent of design Tier level
- Validates operational practices
- Staff requirements, maintenance, training
- Annual sustainment required`,
    stepByStep: [
      { step: 1, title: 'Assess Certification Requirements', description: 'Identify required certifications based on target customer segments' },
      { step: 2, title: 'Conduct Gap Assessment', description: 'Evaluate current state against certification requirements; develop remediation plan' },
      { step: 3, title: 'Implement Controls', description: 'Deploy required technical, administrative, and physical controls' },
      { step: 4, title: 'Engage Assessors', description: 'Contract with 3PAO, QSA, or auditors for formal assessment' },
      { step: 5, title: 'Achieve Certification', description: 'Complete assessment, remediate any findings, obtain certification' }
    ],
    keyContacts: [
      { role: '3PAO (FedRAMP)', organization: 'FedRAMP-accredited assessment organization', purpose: 'FedRAMP security assessment and authorization support' },
      { role: 'CPA Firm (SOC 2)', organization: 'AICPA member firm', purpose: 'SOC 2 attestation and audit' },
      { role: 'QSA (PCI DSS)', organization: 'PCI Council qualified assessor', purpose: 'PCI DSS assessment and certification' },
      { role: 'ISO Registrar', organization: 'Accredited ISO certification body', purpose: 'ISO 27001 certification and surveillance audits' }
    ],
    estimatedCosts: {
      total: '$500K - $3M+ depending on certifications',
      breakdown: [
        { item: 'FedRAMP Authorization', cost: '$1M - $3M+' },
        { item: 'SOC 2 Type II', cost: '$75K - $200K/year' },
        { item: 'PCI DSS', cost: '$50K - $300K/year' },
        { item: 'ISO 27001', cost: '$100K - $300K initially' },
        { item: 'Ongoing Compliance', cost: '$200K - $500K/year' }
      ],
      notes: 'FedRAMP costs highest; SOC 2 often considered baseline'
    },
    timeline: {
      total: 'SOC 2: 6-12 months; FedRAMP: 12-18 months',
      phases: [
        { phase: 'Gap Assessment', duration: '4-8 weeks' },
        { phase: 'Control Implementation', duration: '3-6 months' },
        { phase: 'Readiness Assessment', duration: '4-6 weeks' },
        { phase: 'Formal Assessment', duration: '4-12 weeks' },
        { phase: 'Authorization/Certification', duration: '4-12 weeks' }
      ]
    },
    practicalTips: [
      'Start FedRAMP planning 2+ years before expected federal revenue',
      'SOC 2 Type II is baseline for most enterprise customers - achieve early',
      'Align audit cycles to reduce assessor fatigue and cost',
      'Implement GRC tool for continuous compliance monitoring',
      'Consider FedRAMP-authorized components (IaaS, security tools) to reduce scope'
    ],
    commonMistakes: [
      'Underestimating FedRAMP timeline and cost',
      'Attempting too many certifications simultaneously',
      'Inadequate evidence collection during observation period',
      'Not budgeting for ongoing compliance maintenance'
    ],
    faqs: [
      { question: 'Which certification should we pursue first?', answer: 'SOC 2 Type II is typically the foundation - most enterprise customers require it. Add FedRAMP if targeting federal, PCI if hosting payment data, HIPAA if healthcare.' },
      { question: 'How long does FedRAMP take?', answer: 'Typically 12-18 months from start to ATO. Agency sponsorship can expedite. JAB P-ATO takes longer but provides broader acceptance.' },
      { question: 'Can we operate while pursuing certification?', answer: 'Yes for most certifications. However, FedRAMP requires authorization before serving federal customers. SOC 2 Type I can bridge gap before Type II.' },
      { question: 'How much does FedRAMP cost?', answer: 'Total cost typically $1-3M+ for Moderate, including consulting, 3PAO assessment, remediation, and initial continuous monitoring. Ongoing costs $200K+/year.' }
    ]
  },

  // Checkpoint 7.4: Customer Onboarding & SLAs
  {
    id: 'usa-dc-7-4',
    phase: 7,
    checkpoint: 4,
    title: 'Customer Onboarding & SLAs',
    estimatedDuration: '2-8 weeks per customer',
    region: 'USA',
    overview: `Customer onboarding in US data centers requires attention to data privacy regulations that vary by state. California's CCPA/CPRA, Virginia's CDPA, Colorado's CPA, and other state laws impose specific requirements on data handling and breach notification. Export control compliance (ITAR, EAR) is required for customers with controlled technology. SLAs must clearly define uptime commitments, response times, and remedies. Colocation contracts address power delivery, cooling, access, and liability. Master Service Agreements establish the overall commercial relationship with appropriate data protection provisions.`,
    objectives: [
      'Develop compliant contract templates for colocation and managed services',
      'Implement data privacy provisions per applicable state laws',
      'Establish SLA framework with measurable metrics and remedies',
      'Create customer onboarding process with compliance verification',
      'Address export control requirements for controlled technology',
      'Deploy customer portal for service management and reporting'
    ],
    requiredDocuments: [
      { name: 'Master Service Agreement', description: 'Overarching commercial agreement with data protection provisions', required: true },
      { name: 'Service Level Agreement', description: 'Specific uptime, response, and performance commitments with remedies', required: true },
      { name: 'Data Processing Agreement', description: 'CCPA/state privacy law compliant data handling terms', required: true },
      { name: 'Colocation License Agreement', description: 'Space, power, and access terms for colocation customers', required: true }
    ],
    technicalStandards: [
      { title: 'CCPA/CPRA', version: 'As Amended 2023', reference: 'Cal. Civ. Code § 1798.100-199.100', summary: 'California Consumer Privacy Act / California Privacy Rights Act. Grants consumers rights over personal information. Requires service provider agreements for businesses processing PI.' },
      { title: 'CDPA', version: 'Effective 2023', reference: 'Va. Code § 59.1-575-585', summary: 'Virginia Consumer Data Protection Act. Similar to CCPA with specific processor/controller definitions and requirements.' },
      { title: 'State Breach Notification', version: 'Various', reference: 'All 50 states', summary: 'All 50 states have breach notification laws with varying requirements for timing, content, and notification parties.' }
    ],
    risks: [
      { title: 'Privacy Law Non-Compliance', description: 'Contract terms not meeting state privacy law requirements', likelihood: 'medium', impact: 'high', mitigations: ['Legal review of all contracts', 'Track emerging state laws', 'Include standard DPA provisions'] },
      { title: 'SLA Disputes', description: 'Ambiguous SLA terms leading to customer disputes', likelihood: 'medium', impact: 'medium', mitigations: ['Clear, measurable metrics', 'Defined measurement methodology', 'Capped remedies'] },
      { title: 'Export Control Violations', description: 'Providing services to prohibited parties or for controlled uses', likelihood: 'low', impact: 'critical', mitigations: ['Screen all customers against denied parties lists', 'Know your customer procedures', 'Export compliance program'] }
    ],
    detailedContent: `## State Privacy Laws

### California (CCPA/CPRA)
- Applies to businesses meeting revenue/data thresholds
- Requires "service provider" contract provisions
- Consumer rights: access, delete, correct, opt-out
- Breach notification within 72 hours

### Virginia (CDPA)
- Controller/processor framework (similar to GDPR)
- Data processing agreement requirements
- Consumer rights similar to CCPA
- Attorney General enforcement

### Colorado (CPA)
- Similar to CDPA framework
- Consent requirements for sensitive data
- Universal opt-out mechanism requirement

### Other States
- Connecticut, Utah, Iowa, Tennessee, Texas, Oregon, Montana enacted
- Many more states considering legislation
- Patchwork requires flexible contract approach

## SLA Framework

### Uptime Commitments
- 99.9% = 8.76 hours downtime/year
- 99.99% = 52.6 minutes downtime/year
- 99.999% = 5.26 minutes downtime/year
- Define planned vs. unplanned maintenance

### SLA Exclusions (Typical)
- Planned maintenance windows
- Customer-caused issues
- Force majeure events
- Third-party failures outside control

### Remedies
- Service credits (typically capped)
- Credit = % of monthly fee per SLA tier
- Usually capped at 25-100% of monthly fee
- Not available if customer in breach

## Export Controls

### ITAR (International Traffic in Arms Regulations)
- Applies to defense articles and services
- US person access requirements
- Strict foreign national restrictions
- State Department licensing

### EAR (Export Administration Regulations)
- Commercial items with potential military use
- Denied parties screening required
- End-use and end-user restrictions`,
    stepByStep: [
      { step: 1, title: 'Develop Contract Templates', description: 'Create MSA, SLA, DPA, and colocation agreement templates with legal review' },
      { step: 2, title: 'Implement Customer Screening', description: 'Establish denied parties screening and know-your-customer procedures' },
      { step: 3, title: 'Create Onboarding Process', description: 'Document customer onboarding workflow including access provisioning' },
      { step: 4, title: 'Deploy Customer Portal', description: 'Implement portal for ticket management, reporting, and SLA tracking' },
      { step: 5, title: 'Train Customer-Facing Staff', description: 'Train sales, support, and operations on contract terms and compliance' }
    ],
    keyContacts: [
      { role: 'Legal Counsel', organization: 'Law firm with technology/data privacy practice', purpose: 'Contract review, privacy law compliance, export control advice' },
      { role: 'Compliance Officer', organization: 'Internal or consultant', purpose: 'Export control screening, privacy program management' },
      { role: 'Customer Success Manager', organization: 'Internal team', purpose: 'Customer onboarding and ongoing relationship management' },
      { role: 'Sales Operations', organization: 'Internal team', purpose: 'Contract execution and order processing' }
    ],
    estimatedCosts: {
      total: '$200K - $500K setup; ongoing legal/compliance costs',
      breakdown: [
        { item: 'Contract Template Development', cost: '$50K - $150K' },
        { item: 'Customer Portal', cost: '$50K - $200K' },
        { item: 'Compliance Program', cost: '$50K - $100K' },
        { item: 'Training', cost: '$25K - $50K' },
        { item: 'Ongoing Legal Review', cost: '$50K - $100K/year' }
      ],
      notes: 'Legal costs vary significantly by contract volume and complexity'
    },
    timeline: {
      total: 'Program development: 8-12 weeks; customer onboarding: 2-8 weeks each',
      phases: [
        { phase: 'Contract Template Development', duration: '4-8 weeks' },
        { phase: 'Process Documentation', duration: '2-4 weeks' },
        { phase: 'Portal Implementation', duration: '6-12 weeks' },
        { phase: 'Staff Training', duration: '2-4 weeks' },
        { phase: 'Customer Onboarding (each)', duration: '2-8 weeks' }
      ]
    },
    practicalTips: [
      'Create modular contract with state-specific DPA addenda',
      'Automate denied parties screening - don\'t rely on manual checks',
      'Define SLA measurement methodology clearly to avoid disputes',
      'Cap SLA credits to manage financial exposure',
      'Track emerging state privacy laws for proactive compliance'
    ],
    commonMistakes: [
      'Using outdated contract templates not reflecting current privacy laws',
      'Ambiguous SLA definitions leading to disputes',
      'Inadequate export control screening procedures',
      'Not documenting onboarding for compliance evidence'
    ],
    faqs: [
      { question: 'Do we need different contracts for each state?', answer: 'Not necessarily - use modular approach with base agreement and state-specific addenda. DPA can cover multiple state requirements with careful drafting.' },
      { question: 'What SLA should we offer?', answer: 'Depends on facility design and customer expectations. 99.99% is common for enterprise. Higher SLAs require concurrent maintenance capability. Match SLA to actual design capability.' },
      { question: 'How do we handle export control?', answer: 'Implement denied parties screening for all customers. Screen against BIS Entity List, OFAC SDN, and other lists. Consider automated screening service. Document all screening.' },
      { question: 'Who is responsible for breach notification?', answer: 'Contracts should clarify. Typically data controller (customer) notifies individuals; processor (data center) notifies controller promptly. Understand role for each customer.' }
    ]
  },

  // Checkpoint 7.5: Ongoing Optimization & Expansion Planning
  {
    id: 'usa-dc-7-5',
    phase: 7,
    checkpoint: 5,
    title: 'Ongoing Optimization & Expansion Planning',
    estimatedDuration: 'Continuous',
    region: 'USA',
    overview: `Ongoing operations require continuous permit maintenance and regulatory compliance. Air permits typically require renewal every 5 years with annual compliance certifications. NPDES stormwater permits require continued BMP maintenance and monitoring. Fire protection systems require annual inspections and testing. Elevators require annual or more frequent inspections depending on state. Generators require regular testing and emissions reporting. Refrigerant tracking is required under EPA Section 608. Environmental reporting may include TRI (Toxics Release Inventory) and GHGRP (Greenhouse Gas Reporting Program). Facility expansion triggers new permitting processes similar to original construction.`,
    objectives: [
      'Establish permit tracking and renewal calendar',
      'Implement equipment inspection and testing programs',
      'Develop environmental reporting and compliance systems',
      'Create expansion planning framework',
      'Track and optimize PUE and other efficiency metrics',
      'Maintain all certifications and compliance programs'
    ],
    requiredDocuments: [
      { name: 'Permit Tracking Matrix', description: 'All permits with expiration dates, renewal requirements, and responsible parties', required: true },
      { name: 'Inspection and Testing Calendar', description: 'Schedule for all required equipment inspections and tests', required: true },
      { name: 'Environmental Compliance Plan', description: 'Annual reporting requirements and submission schedule', required: true },
      { name: 'Expansion Master Plan', description: 'Future expansion phases with permitting requirements', required: false }
    ],
    technicalStandards: [
      { title: 'EPA Section 608', version: '40 CFR Part 82', reference: '40 CFR 82 Subpart F', summary: 'Refrigerant management requirements. Requires certified technicians, leak repair, and recordkeeping for equipment with 50+ lbs refrigerant.' },
      { title: 'GHGRP', version: '40 CFR Part 98', reference: 'EPA GHGRP', summary: 'Greenhouse Gas Reporting Program. Facilities emitting 25,000+ metric tons CO2e annually must report. Includes on-site combustion (generators).' },
      { title: 'NFPA 25', version: '2023', reference: 'NFPA 25', summary: 'Standard for Inspection, Testing, and Maintenance of Water-Based Fire Protection Systems. Defines frequency for inspections, tests, and maintenance.' }
    ],
    risks: [
      { title: 'Permit Expiration', description: 'Operating on expired permits results in violations and potential shutdown', likelihood: 'low', impact: 'critical', mitigations: ['Centralized permit tracking', 'Calendar reminders 6+ months ahead', 'Assign renewal responsibility'] },
      { title: 'Environmental Reporting Failure', description: 'Missing EPA or state reporting deadlines', likelihood: 'medium', impact: 'high', mitigations: ['Automated reporting reminders', 'Centralized environmental data', 'Third-party reporting support'] },
      { title: 'Inspection Failures', description: 'Failed equipment inspections requiring immediate correction', likelihood: 'medium', impact: 'medium', mitigations: ['Preventive maintenance program', 'Pre-inspection checks', 'Maintain spare parts'] }
    ],
    detailedContent: `## Permit Renewals

### Air Permits
- Title V: 5-year renewal, annual compliance certification
- Minor source: Typically 5-year renewal
- Generator testing and reporting requirements
- May require stack testing at renewal

### Water Permits
- NPDES Industrial: 5-year renewal
- Continue SWPPP requirements if construction permit
- Stormwater monitoring and reporting

### Local Permits
- Business license: Annual renewal
- Fire permit: Annual inspection
- Occupancy compliance: Ongoing

## Equipment Inspections

### Fire Protection (NFPA 25)
- Sprinkler system: Quarterly/annual inspections
- Fire pump: Weekly/monthly/annual tests
- Clean agent: Semi-annual inspection
- Fire alarm: Annual inspection/test

### Elevators
- State-required inspections (typically annual)
- Varies by state and elevator type
- Certificate must be displayed

### Generators
- Monthly no-load tests
- Annual load bank testing
- Fuel quality testing
- Emissions compliance testing

### Electrical
- Infrared scanning: Annual
- Protective relay testing: Per manufacturer
- Battery testing: Per IEEE 1188

## Environmental Reporting

### EPA GHGRP
- Annual report by March 31
- Facilities with 25,000+ MT CO2e
- Includes generator emissions
- Electronic submission required

### TRI
- Annual report by July 1
- Facilities with toxic chemicals above thresholds
- Batteries, solvents may trigger
- Electronic submission

### State Requirements
- Vary by state
- May include emissions inventory
- Waste reporting
- Water use reporting

## Expansion Planning

### Permitting Considerations
- Air permit modification
- Building permit for new construction
- Utility capacity additions
- Stormwater modifications
- Zoning compliance verification`,
    stepByStep: [
      { step: 1, title: 'Create Compliance Calendar', description: 'Document all permit renewals, inspections, and reporting deadlines' },
      { step: 2, title: 'Assign Responsibilities', description: 'Designate owners for each compliance requirement with backup coverage' },
      { step: 3, title: 'Implement Tracking Systems', description: 'Deploy environmental data collection and permit tracking systems' },
      { step: 4, title: 'Establish Preventive Maintenance', description: 'Implement PM program for all equipment with regulatory requirements' },
      { step: 5, title: 'Develop Expansion Framework', description: 'Document expansion phases with permitting requirements and timelines' }
    ],
    keyContacts: [
      { role: 'Environmental Compliance Manager', organization: 'Internal or consultant', purpose: 'Environmental reporting, permit renewals, and regulatory tracking' },
      { role: 'Fire Protection Contractor', organization: 'Licensed fire protection company', purpose: 'Inspection, testing, and maintenance per NFPA 25' },
      { role: 'Air Quality Consultant', organization: 'Environmental consulting firm', purpose: 'Air permit renewals, emissions testing, and reporting' },
      { role: 'Elevator Inspector', organization: 'State-certified inspector', purpose: 'Annual elevator inspections and certifications' }
    ],
    estimatedCosts: {
      total: '$300K - $800K annually for compliance activities',
      breakdown: [
        { item: 'Environmental Consulting', cost: '$50K - $150K/year' },
        { item: 'Fire Protection ITM', cost: '$50K - $150K/year' },
        { item: 'Permit Renewals', cost: '$25K - $100K/year' },
        { item: 'Equipment Testing', cost: '$50K - $200K/year' },
        { item: 'Reporting/Compliance Staff', cost: '$100K - $200K/year' }
      ],
      notes: 'Costs vary significantly by facility size and permit complexity'
    },
    timeline: {
      total: 'Ongoing - establish systems in first 90 days of operations',
      phases: [
        { phase: 'Compliance Calendar Creation', duration: '2-4 weeks' },
        { phase: 'System Implementation', duration: '4-8 weeks' },
        { phase: 'Staff Training', duration: '2-4 weeks' },
        { phase: 'Ongoing Maintenance', duration: 'Continuous' },
        { phase: 'Annual Reviews', duration: '2-4 weeks annually' }
      ]
    },
    practicalTips: [
      'Start permit renewal applications 6-12 months before expiration',
      'Maintain 3-5 year maintenance contracts with fire protection vendors',
      'Implement automated environmental data collection from BMS/DCIM',
      'Cross-train multiple staff on critical compliance activities',
      'Document all inspections and tests even if not required by regulation'
    ],
    commonMistakes: [
      'Letting permits expire before starting renewal process',
      'Missing environmental reporting deadlines',
      'Inadequate generator testing documentation',
      'Not planning permit implications of facility modifications'
    ],
    faqs: [
      { question: 'How far ahead should we start permit renewals?', answer: 'Typically 6-12 months before expiration. Air permits may require more lead time due to agency backlogs. Never let permit expire before renewal is approved.' },
      { question: 'What triggers GHGRP reporting?', answer: 'Facilities emitting 25,000+ metric tons CO2e annually. Large data centers with significant generator capacity may trigger this threshold. Report by March 31 annually.' },
      { question: 'How often do generators need testing?', answer: 'Monthly no-load tests, annual load bank tests per NFPA 110. Air permits may require additional emissions testing. Document all tests and results.' },
      { question: 'What permits are needed for expansion?', answer: 'Typically air permit modification, building permit, possibly stormwater modification. If adding significant load, utility interconnection process may repeat. Start permitting 12-18 months ahead.' }
    ]
  }
];
