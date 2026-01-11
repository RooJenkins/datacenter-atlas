/**
 * Phase 7: Operations & Go-Live
 * 5 Checkpoints covering facility operations and customer onboarding
 */

import { WalkthroughCheckpoint } from '../../types/index';

export const PHASE_7_CHECKPOINTS: WalkthroughCheckpoint[] = [
  {
    id: 'us-dc-7-1',
    phase: 7,
    checkpoint: 1,
    title: 'Operations Team & Training',
    estimatedDuration: '8-12 weeks',

    overview: `Building and training a competent operations team is the foundation of successful data center operations. This checkpoint focuses on recruiting qualified personnel, establishing clear roles and responsibilities, and implementing comprehensive training programs. The team must manage day-to-day operations, respond to emergencies, and ensure continuous service delivery.`,

    objectives: [
      'Recruit and hire qualified operations personnel across all shifts',
      'Develop comprehensive training programs covering technical procedures',
      'Create detailed SOPs for routine operations and emergencies',
      'Establish 24/7/365 shift schedules with adequate coverage',
      'Implement knowledge management and documentation systems',
      'Conduct emergency response drills and training exercises',
      'Create career development paths for key personnel'
    ],

    requiredDocuments: [
      { name: 'Operations Staffing Plan', description: 'Organizational structure with roles and headcount requirements', required: true },
      { name: 'Standard Operating Procedures', description: 'SOPs for routine operations, maintenance, and emergencies', required: true },
      { name: 'Training Program Curriculum', description: 'Training materials and certification requirements', required: true },
      { name: 'Emergency Response Plan', description: 'Procedures for emergencies with escalation paths', required: true },
      { name: 'Shift Schedule Matrix', description: 'Schedules ensuring 24/7/365 coverage', required: true }
    ],

    technicalStandards: [
      { title: 'ITIL 4', version: 'Current', reference: 'Service Management', summary: 'Framework for IT service management and operations' },
      { title: 'BICSI DCDC', version: 'Current', reference: 'Data Center Design', summary: 'Certification standards for data center professionals' },
      { title: 'OSHA', version: 'Current', reference: 'Workplace Safety', summary: 'Occupational safety and health requirements' },
      { title: 'NFPA 70E', version: '2024', reference: 'Electrical Safety', summary: 'Standard for electrical safety in the workplace' }
    ],

    risks: [
      {
        title: 'Staffing Gaps',
        description: 'Insufficient qualified personnel or skills gaps leading to operational failures',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Recruit experienced data center personnel',
          'Provide extensive training programs',
          'Implement knowledge transfer from commissioning team',
          'Contract with specialists for support'
        ]
      },
      {
        title: 'High Staff Turnover',
        description: 'Loss of trained personnel disrupting operations',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Offer competitive compensation',
          'Create career development opportunities',
          'Foster positive work culture',
          'Cross-train team members'
        ]
      },
      {
        title: 'Inadequate Training',
        description: 'Staff unprepared for emergencies or complex procedures',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Comprehensive initial training',
          'Regular refresher training',
          'Scenario-based drills',
          'Clear documentation'
        ]
      }
    ],

    detailedContent: `## Operations Team & Training

### Team Structure

A typical data center operations team includes:

**Facility Manager**: Overall responsibility for operations, customer relationships, and P&L.

**Shift Engineers**: 24/7 coverage for monitoring, incident response, and routine operations.

**Maintenance Technicians**: Preventive and corrective maintenance for all systems.

**Security Personnel**: Physical security, access control, and visitor management.

**NOC Technicians**: Network monitoring and customer support.

### Training Program

**Initial Training**
- Facility systems overview
- Safety procedures (electrical, chemical, physical)
- Emergency response protocols
- Customer service standards
- Documentation requirements

**Ongoing Training**
- Equipment-specific certifications
- Emergency drills (quarterly)
- Procedure updates
- Cross-training across roles

### Standard Operating Procedures

SOPs should cover:
- Normal operations (rounds, monitoring)
- Maintenance procedures
- Emergency response
- Customer interactions
- Vendor management`,

    stepByStep: [
      { step: 1, title: 'Define Organization', description: 'Establish organizational structure and staffing requirements', duration: '2 weeks' },
      { step: 2, title: 'Recruit Team', description: 'Hire operations personnel across all positions', duration: '4-6 weeks' },
      { step: 3, title: 'Develop Training', description: 'Create training curriculum and materials', duration: '3-4 weeks' },
      { step: 4, title: 'Create SOPs', description: 'Document standard operating procedures', duration: '4-6 weeks' },
      { step: 5, title: 'Conduct Training', description: 'Execute initial training program', duration: '3-4 weeks' },
      { step: 6, title: 'Validate Readiness', description: 'Test team readiness through drills and scenarios', duration: '2-3 weeks' }
    ],

    keyContacts: [
      { role: 'Facility Manager', organization: 'Operations team', purpose: 'Overall operations leadership' },
      { role: 'HR Manager', organization: 'Human resources', purpose: 'Recruiting and compensation' },
      { role: 'Training Coordinator', organization: 'Operations team', purpose: 'Training program management' },
      { role: 'Safety Officer', organization: 'Operations team', purpose: 'Safety training and compliance' }
    ],

    estimatedCosts: {
      total: '$1M - $3M annually for operations staff',
      breakdown: [
        { item: 'Facility manager', cost: '$120K - $180K' },
        { item: 'Shift engineers (per FTE)', cost: '$70K - $100K' },
        { item: 'Training and certifications', cost: '$50K - $150K' },
        { item: 'Recruiting costs', cost: '$50K - $100K' }
      ],
      notes: 'Staffing costs depend on facility size and service model'
    },

    timeline: {
      total: '8-12 weeks before go-live',
      phases: [
        { phase: 'Organization design', duration: '2 weeks' },
        { phase: 'Recruiting', duration: '4-6 weeks' },
        { phase: 'Training development', duration: '3-4 weeks' },
        { phase: 'Training execution', duration: '3-4 weeks' }
      ]
    },

    practicalTips: [
      'Start recruiting 12+ weeks before go-live',
      'Involve operations team in commissioning process',
      'Document lessons learned during commissioning',
      'Establish mentorship from experienced staff',
      'Create knowledge base for common issues',
      'Plan for ongoing training and development'
    ],

    commonMistakes: [
      'Starting recruitment too late',
      'Insufficient training before go-live',
      'Inadequate documentation of procedures',
      'Not planning for staff turnover',
      'Underestimating 24/7 staffing requirements'
    ],

    faqs: [
      { question: 'How many staff are needed for 24/7 operations?', answer: 'Minimum 5 FTEs per position for 24/7 coverage (accounting for shifts, vacation, sick time). A 10MW facility typically requires 15-25 operations staff total.' },
      { question: 'What certifications should staff have?', answer: 'Common certifications include OSHA 10/30, CPR/First Aid, NFPA 70E, manufacturer equipment certifications, and industry certifications like CDCP or DCDC.' },
      { question: 'How long should initial training take?', answer: 'Initial training typically takes 2-4 weeks, covering safety, systems overview, procedures, and job-specific skills. Ongoing training continues throughout employment.' }
    ]
  },
  {
    id: 'us-dc-7-2',
    phase: 7,
    checkpoint: 2,
    title: 'DCIM & Monitoring Systems',
    estimatedDuration: '6-10 weeks',

    overview: `Data Center Infrastructure Management (DCIM) and monitoring systems provide visibility into facility operations, enabling proactive management and rapid incident response. This checkpoint covers implementing monitoring infrastructure, DCIM software, alarm management, and reporting capabilities. Effective monitoring is essential for maintaining uptime, optimizing efficiency, and meeting customer SLAs.`,

    objectives: [
      'Deploy comprehensive environmental and power monitoring sensors',
      'Implement DCIM platform for asset and capacity management',
      'Configure alarm thresholds and escalation procedures',
      'Establish monitoring dashboards and reporting capabilities',
      'Integrate building management systems with DCIM',
      'Create customer-facing monitoring and reporting portals',
      'Develop data retention and analytics capabilities'
    ],

    requiredDocuments: [
      { name: 'Monitoring System Design', description: 'Sensor placement, integration architecture, and data flows', required: true },
      { name: 'DCIM Requirements', description: 'Functional requirements for DCIM platform', required: true },
      { name: 'Alarm Management Plan', description: 'Alarm thresholds, priorities, and escalation procedures', required: true },
      { name: 'Integration Specifications', description: 'Integration requirements for BMS, power, and other systems', required: true }
    ],

    technicalStandards: [
      { title: 'ASHRAE TC 9.9', version: '2021', reference: 'Thermal Guidelines', summary: 'Temperature and humidity monitoring recommendations' },
      { title: 'ISO 50001', version: '2018', reference: 'Energy Management', summary: 'Energy management and monitoring requirements' },
      { title: 'Uptime Institute', version: 'Current', reference: 'M&O Standards', summary: 'Management and operations certification requirements' }
    ],

    risks: [
      {
        title: 'Integration Complexity',
        description: 'Difficulty integrating diverse systems into unified monitoring',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Use standard protocols (BACnet, Modbus, SNMP)',
          'Engage experienced integrators',
          'Allow adequate time for integration testing',
          'Maintain vendor relationships'
        ]
      },
      {
        title: 'Alert Fatigue',
        description: 'Too many false alarms leading to ignored critical alerts',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Carefully tune alarm thresholds',
          'Implement alert suppression logic',
          'Review and adjust during burn-in period',
          'Train operators on alarm priorities'
        ]
      },
      {
        title: 'Data Quality Issues',
        description: 'Inaccurate sensor data leading to poor decisions',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Calibrate sensors before deployment',
          'Implement data validation checks',
          'Regular sensor maintenance',
          'Cross-reference critical readings'
        ]
      }
    ],

    detailedContent: `## DCIM & Monitoring Systems

### Monitoring Infrastructure

**Environmental Monitoring**
- Temperature sensors (inlet, exhaust, ambient)
- Humidity sensors
- Leak detection
- Airflow monitoring

**Power Monitoring**
- Utility service metering
- Generator monitoring
- UPS monitoring
- PDU and branch circuit monitoring

**Other Systems**
- Security systems integration
- Fire alarm integration
- Access control logging
- Network monitoring

### DCIM Platform

Key capabilities:
- Asset management
- Capacity planning
- Environmental monitoring
- Power monitoring
- Workflow management
- Reporting and analytics

### Alarm Management

Critical considerations:
- Threshold configuration
- Priority levels (critical, major, minor)
- Escalation procedures
- Notification methods
- Suppression rules`,

    stepByStep: [
      { step: 1, title: 'Requirements Definition', description: 'Define monitoring and DCIM requirements', duration: '2 weeks' },
      { step: 2, title: 'Vendor Selection', description: 'Select DCIM platform and monitoring vendors', duration: '3-4 weeks' },
      { step: 3, title: 'Sensor Deployment', description: 'Install environmental and power monitoring sensors', duration: '2-4 weeks' },
      { step: 4, title: 'DCIM Implementation', description: 'Deploy and configure DCIM platform', duration: '3-4 weeks' },
      { step: 5, title: 'Integration', description: 'Integrate BMS, power, and other systems', duration: '2-3 weeks' },
      { step: 6, title: 'Validation', description: 'Test monitoring and alarm systems', duration: '2 weeks' }
    ],

    keyContacts: [
      { role: 'DCIM Vendor', organization: 'Nlyte, Sunbird, Schneider', purpose: 'DCIM platform and support' },
      { role: 'BMS Integrator', organization: 'Controls contractor', purpose: 'System integration' },
      { role: 'IT Manager', organization: 'Operations team', purpose: 'Network and server infrastructure' },
      { role: 'Operations Manager', organization: 'Operations team', purpose: 'Requirements and validation' }
    ],

    estimatedCosts: {
      total: '$300K - $1M for implementation',
      breakdown: [
        { item: 'DCIM software licensing', cost: '$50K - $300K' },
        { item: 'Monitoring sensors', cost: '$50K - $200K' },
        { item: 'Integration services', cost: '$75K - $200K' },
        { item: 'Annual support', cost: '$50K - $150K' }
      ],
      notes: 'Costs scale with facility size and feature requirements'
    },

    timeline: {
      total: '6-10 weeks',
      phases: [
        { phase: 'Requirements and selection', duration: '3-4 weeks' },
        { phase: 'Sensor deployment', duration: '2-4 weeks' },
        { phase: 'DCIM implementation', duration: '3-4 weeks' },
        { phase: 'Integration and validation', duration: '2-3 weeks' }
      ]
    },

    practicalTips: [
      'Start with proven integrations and standard protocols',
      'Deploy redundant sensors in critical areas',
      'Tune alerts during commissioning before go-live',
      'Prioritize data accuracy over volume',
      'Plan for monitoring network security',
      'Document all configurations thoroughly'
    ],

    commonMistakes: [
      'Under-deploying environmental sensors',
      'Configuring too many alerts leading to fatigue',
      'Poor integration planning causing incomplete data',
      'Insufficient staff training on DCIM tools',
      'Neglecting ongoing system optimization'
    ],

    faqs: [
      { question: 'What is the difference between DCIM and BMS?', answer: 'BMS controls and monitors building systems (HVAC, lighting). DCIM is a higher-level platform integrating BMS data with asset management, capacity planning, and customer portals. Most facilities use both.' },
      { question: 'How many environmental sensors are needed?', answer: 'ASHRAE recommends monitoring at equipment inlets. Typical deployments have 1 sensor per 5-10 racks minimum, with higher density in critical areas.' },
      { question: 'Cloud vs on-premise DCIM?', answer: 'Cloud offers easier deployment and updates. On-premise provides more control over data. Consider security requirements, internet reliability, and IT capabilities when deciding.' }
    ]
  },
  {
    id: 'us-dc-7-3',
    phase: 7,
    checkpoint: 3,
    title: 'Security & Compliance Certification',
    estimatedDuration: '8-16 weeks',

    overview: `Security and compliance certification validates that the data center meets industry standards for physical security, information security, and operational controls. This checkpoint covers obtaining certifications such as SOC 2, ISO 27001, PCI DSS, and HIPAA compliance, which are essential for attracting enterprise customers.`,

    objectives: [
      'Develop comprehensive security policies and procedures',
      'Implement physical security controls meeting requirements',
      'Establish information security management system (ISMS)',
      'Complete SOC 2 Type II audit and attestation',
      'Achieve ISO 27001 certification',
      'Implement compliance monitoring processes',
      'Train staff on security procedures'
    ],

    requiredDocuments: [
      { name: 'Security Policy Manual', description: 'Security policies, procedures, and controls', required: true },
      { name: 'Risk Assessment Report', description: 'Security risks and mitigation strategies', required: true },
      { name: 'Business Continuity Plan', description: 'Procedures for maintaining operations during disruptions', required: true },
      { name: 'Incident Response Plan', description: 'Procedures for security incident response', required: true },
      { name: 'Access Control Matrix', description: 'Access rights and authorization levels', required: true }
    ],

    technicalStandards: [
      { title: 'ISO 27001', version: '2022', reference: 'Information Security', summary: 'Standard for information security management systems' },
      { title: 'SOC 2', version: 'Type II', reference: 'Service Organization Control', summary: 'Framework for security, availability, and confidentiality' },
      { title: 'PCI DSS', version: '4.0', reference: 'Payment Card Security', summary: 'Requirements for payment card data handling' },
      { title: 'NIST CSF', version: '2.0', reference: 'Cybersecurity Framework', summary: 'Framework for improving critical infrastructure security' }
    ],

    risks: [
      {
        title: 'Audit Findings',
        description: 'Audits may identify control gaps requiring remediation',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Conduct internal pre-audits',
          'Engage compliance consultants',
          'Allocate remediation budget',
          'Build timeline buffer'
        ]
      },
      {
        title: 'Documentation Gaps',
        description: 'Incomplete documentation can delay certification',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Start documentation early',
          'Use framework templates',
          'Assign dedicated resources',
          'Implement document management'
        ]
      },
      {
        title: 'Staff Compliance',
        description: 'Personnel may not follow procedures consistently',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Comprehensive training',
          'Regular compliance monitoring',
          'Clear policy consequences',
          'Practical procedures'
        ]
      }
    ],

    detailedContent: `## Security & Compliance Certification

### Physical Security

Key controls include:
- Perimeter security (fencing, barriers, surveillance)
- Building access (badge, biometric, mantrap)
- Data hall access (additional authentication)
- Cabinet security (individual locks)

### Information Security (ISO 27001)

ISMS requirements:
- Security policy framework
- Risk assessment methodology
- Access control policies
- Incident management
- Business continuity
- Compliance monitoring

### SOC 2 Attestation

Trust service criteria:
- Security
- Availability
- Processing Integrity
- Confidentiality
- Privacy

Type II covers control effectiveness over 6-12 months.`,

    stepByStep: [
      { step: 1, title: 'Gap Assessment', description: 'Evaluate current security posture against requirements', duration: '2-3 weeks' },
      { step: 2, title: 'Policy Development', description: 'Create security policies and documentation', duration: '4-6 weeks' },
      { step: 3, title: 'Control Implementation', description: 'Implement technical and administrative controls', duration: '4-8 weeks' },
      { step: 4, title: 'Staff Training', description: 'Train personnel on security procedures', duration: '2-3 weeks' },
      { step: 5, title: 'Internal Audit', description: 'Verify control implementation', duration: '2-3 weeks' },
      { step: 6, title: 'External Audit', description: 'Conduct formal certification audit', duration: '2-4 weeks' }
    ],

    keyContacts: [
      { role: 'CISO', organization: 'Security team', purpose: 'Security program ownership' },
      { role: 'Compliance Manager', organization: 'Operations team', purpose: 'Certification coordination' },
      { role: 'External Auditor', organization: 'Audit firm', purpose: 'Independent assessment' },
      { role: 'Legal Counsel', organization: 'Legal team', purpose: 'Regulatory compliance' }
    ],

    estimatedCosts: {
      total: '$200K - $750K for initial certification',
      breakdown: [
        { item: 'Security controls implementation', cost: '$100K - $300K' },
        { item: 'External audit fees', cost: '$50K - $150K' },
        { item: 'Consulting services', cost: '$50K - $200K' },
        { item: 'Staff training', cost: '$25K - $75K' }
      ],
      notes: 'Annual audit costs for maintenance typically $50K-100K'
    },

    timeline: {
      total: '8-16 weeks for initial certification',
      phases: [
        { phase: 'Gap assessment', duration: '2-3 weeks' },
        { phase: 'Policy and control development', duration: '4-8 weeks' },
        { phase: 'Implementation', duration: '4-6 weeks' },
        { phase: 'Audit and certification', duration: '3-6 weeks' }
      ]
    },

    practicalTips: [
      'Start certification planning early',
      'Use frameworks as implementation checklists',
      'Engage auditors for pre-audit guidance',
      'Document as you implement',
      'Automate compliance monitoring where possible',
      'Plan for ongoing maintenance requirements'
    ],

    commonMistakes: [
      'Underestimating documentation requirements',
      'Treating certification as one-time effort',
      'Focusing only on technical controls',
      'Inadequate evidence collection',
      'Last-minute audit preparation'
    ],

    faqs: [
      { question: 'How long does SOC 2 certification take?', answer: 'Initial Type II takes 12-18 months: 3-6 months preparation, then 6-12 months observation period. Type I can be obtained faster.' },
      { question: 'Do we need both SOC 2 and ISO 27001?', answer: 'Many organizations obtain both. SOC 2 is common in North America; ISO 27001 is recognized internationally. Customer requirements typically drive certification needs.' },
      { question: 'How often must certifications be renewed?', answer: 'SOC 2 reports are annual. ISO 27001 is valid 3 years with annual surveillance audits.' }
    ]
  },
  {
    id: 'us-dc-7-4',
    phase: 7,
    checkpoint: 4,
    title: 'Customer Onboarding & SLAs',
    estimatedDuration: '4-8 weeks per customer',

    overview: `Customer onboarding establishes the foundation for successful relationships by ensuring smooth transition of customer equipment into the data center. This checkpoint covers developing onboarding processes, negotiating SLAs, and delivering professional customer experiences from contract through operational steady-state.`,

    objectives: [
      'Develop standardized customer onboarding workflows',
      'Create SLA framework with tiered service options',
      'Establish customer portal and self-service capabilities',
      'Define escalation and support processes',
      'Implement customer satisfaction measurement',
      'Train customer-facing staff on service delivery',
      'Establish billing and invoicing procedures'
    ],

    requiredDocuments: [
      { name: 'Master Service Agreement', description: 'Standard contract template with terms and conditions', required: true },
      { name: 'SLA Schedule', description: 'SLA metrics, targets, and measurement methodology', required: true },
      { name: 'Customer Handbook', description: 'Guide to facility policies and services', required: true },
      { name: 'Onboarding Checklist', description: 'Step-by-step deployment checklist', required: true },
      { name: 'Acceptable Use Policy', description: 'Customer usage policies', required: true }
    ],

    technicalStandards: [
      { title: 'Uptime Institute', version: '2022', reference: 'Operational Sustainability', summary: 'Framework for operational excellence' },
      { title: 'ITIL 4', version: 'Current', reference: 'Service Management', summary: 'Best practices for customer support' },
      { title: 'TIA-942', version: 'B', reference: 'Infrastructure Standard', summary: 'Standards for data center operations' }
    ],

    risks: [
      {
        title: 'Installation Delays',
        description: 'Customer deployments delayed by equipment or resource issues',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Detailed project planning',
          'Buffer capacity for installation resources',
          'Regular communication',
          'Pre-staging common materials'
        ]
      },
      {
        title: 'SLA Disputes',
        description: 'Ambiguous SLA language leading to disputes',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Clear, measurable SLA definitions',
          'Agreed measurement methodology',
          'Regular SLA review meetings',
          'Documented exclusions'
        ]
      },
      {
        title: 'Customer Dissatisfaction',
        description: 'Poor onboarding damages long-term relationship',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Dedicated onboarding manager',
          'Regular check-ins during deployment',
          'Post-onboarding surveys',
          'Executive engagement for key accounts'
        ]
      }
    ],

    detailedContent: `## Customer Onboarding & SLAs

### Onboarding Process

**Pre-Contract**
- Requirements gathering
- Site surveys and planning
- Pricing negotiation

**Contract Execution**
- MSA and SLA finalization
- Access authorization setup
- Billing account establishment

**Deployment**
- Kick-off meeting
- Equipment delivery coordination
- Installation and cabling
- Testing and acceptance

### SLA Framework

Typical SLAs cover:
- Power availability (99.99%+)
- Environmental controls
- Network services
- Physical security
- Support response times`,

    stepByStep: [
      { step: 1, title: 'Contract Execution', description: 'Finalize MSA and SLA schedules', duration: '1 week' },
      { step: 2, title: 'Onboarding Kickoff', description: 'Review deployment plan and timeline', duration: '1 week' },
      { step: 3, title: 'Access Setup', description: 'Configure credentials and portal access', duration: '1 week' },
      { step: 4, title: 'Space Preparation', description: 'Prepare cabinets, power, connectivity', duration: '2-3 weeks' },
      { step: 5, title: 'Equipment Installation', description: 'Coordinate delivery and installation', duration: '2-3 weeks' },
      { step: 6, title: 'Acceptance', description: 'Formal acceptance and go-live', duration: '1 week' }
    ],

    keyContacts: [
      { role: 'Customer Success Manager', organization: 'Operations team', purpose: 'Customer relationship management' },
      { role: 'Project Manager', organization: 'Operations team', purpose: 'Deployment coordination' },
      { role: 'Sales Engineer', organization: 'Sales team', purpose: 'Technical requirements' },
      { role: 'Billing Specialist', organization: 'Finance team', purpose: 'Contract and invoicing' }
    ],

    estimatedCosts: {
      total: '$50K - $200K for onboarding infrastructure',
      breakdown: [
        { item: 'Customer portal development', cost: '$50K - $150K' },
        { item: 'CRM system', cost: '$25K - $100K' },
        { item: 'Onboarding staff', cost: '$150K - $300K/year' },
        { item: 'Documentation', cost: '$25K - $50K' }
      ],
      notes: 'Costs amortized across customer base'
    },

    timeline: {
      total: '4-8 weeks per customer',
      phases: [
        { phase: 'Contract and kickoff', duration: '1-2 weeks' },
        { phase: 'Space preparation', duration: '2-3 weeks' },
        { phase: 'Installation and testing', duration: '2-3 weeks' },
        { phase: 'Acceptance', duration: '1 week' }
      ]
    },

    practicalTips: [
      'Assign dedicated onboarding manager per customer',
      'Use detailed checklists for consistency',
      'Communicate proactively throughout process',
      'Document all interactions and decisions',
      'Conduct post-deployment reviews',
      'Build relationships early with key stakeholders'
    ],

    commonMistakes: [
      'Rushing through requirements gathering',
      'Unclear SLA definitions',
      'Poor handoff from sales to operations',
      'Neglecting smaller customers',
      'Overpromising on timelines'
    ],

    faqs: [
      { question: 'How long does customer onboarding take?', answer: 'Simple deployments take 2-4 weeks. Larger or complex deployments may take 6-12 weeks. Timeline depends on equipment lead times and customer readiness.' },
      { question: 'What SLA credits are typical?', answer: 'Typically 5-10% of MRC per hour of downtime, capped at 50-100% of monthly charges. Specific terms vary by provider and contract tier.' },
      { question: 'How should maintenance windows be handled?', answer: 'SLAs should define scheduled maintenance windows (typically monthly) excluded from availability calculations. Advance notice requirements should be specified.' }
    ]
  },
  {
    id: 'us-dc-7-5',
    phase: 7,
    checkpoint: 5,
    title: 'Ongoing Optimization & Expansion Planning',
    estimatedDuration: 'Ongoing',

    overview: `Ongoing optimization and expansion planning ensures the data center continues to deliver value throughout its operational life. This checkpoint covers continuous improvement programs, capacity management, efficiency optimization, and strategic planning for future expansion.`,

    objectives: [
      'Implement continuous improvement for operational efficiency',
      'Establish capacity management and forecasting processes',
      'Develop PUE and WUE optimization initiatives',
      'Create technology refresh strategy',
      'Plan and design future expansion phases',
      'Maintain utility relationships for growth',
      'Monitor market trends and competitive positioning'
    ],

    requiredDocuments: [
      { name: 'Capacity Management Plan', description: 'Processes for tracking and forecasting capacity', required: true },
      { name: 'Efficiency Optimization Roadmap', description: 'Initiatives for improving PUE and WUE', required: true },
      { name: 'Expansion Master Plan', description: 'Strategic plan for future phases', required: true },
      { name: 'Technology Refresh Schedule', description: 'Lifecycle management for critical infrastructure', required: true }
    ],

    technicalStandards: [
      { title: 'ISO 50001', version: '2018', reference: 'Energy Management', summary: 'Framework for energy management programs' },
      { title: 'The Green Grid', version: 'Current', reference: 'Efficiency Metrics', summary: 'PUE and WUE measurement standards' },
      { title: 'ASHRAE TC 9.9', version: '2021', reference: 'Thermal Guidelines', summary: 'Recommendations for thermal optimization' }
    ],

    risks: [
      {
        title: 'Capacity Constraints',
        description: 'Insufficient capacity to meet customer demand',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Robust capacity monitoring',
          'Maintain buffer capacity',
          'Plan expansion in advance',
          'Develop rapid deployment capabilities'
        ]
      },
      {
        title: 'Technology Obsolescence',
        description: 'Infrastructure becomes outdated reducing efficiency',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Monitor technology trends',
          'Budget for regular refresh',
          'Design for upgradability',
          'Engage vendor roadmaps'
        ]
      },
      {
        title: 'Expansion Delays',
        description: 'Permitting or utility delays impact growth',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Start permitting early',
          'Maintain utility relationships',
          'Pre-qualify contractors',
          'Build schedule contingency'
        ]
      }
    ],

    detailedContent: `## Optimization & Expansion Planning

### Continuous Improvement

**Efficiency Optimization**
- PUE trending and initiatives
- Cooling system optimization
- Lighting and auxiliary reduction
- Free cooling maximization

**Reliability Enhancement**
- Predictive maintenance
- Failure analysis
- Redundancy verification
- Spare parts optimization

### Capacity Management

- Real-time utilization monitoring
- Demand forecasting
- Trigger points for expansion
- Stranded capacity recovery

### Expansion Planning

- Site analysis for growth
- Utility capacity planning
- Design development
- Stakeholder management`,

    stepByStep: [
      { step: 1, title: 'Establish Metrics', description: 'Define KPIs for efficiency, reliability, capacity', duration: '2-4 weeks' },
      { step: 2, title: 'Implement Monitoring', description: 'Deploy tools for performance visibility', duration: '4-6 weeks' },
      { step: 3, title: 'Analyze Data', description: 'Regular analysis for optimization opportunities', duration: 'Ongoing' },
      { step: 4, title: 'Execute Improvements', description: 'Implement prioritized initiatives', duration: 'Ongoing' },
      { step: 5, title: 'Plan Expansion', description: 'Develop expansion plans based on forecasts', duration: '12-24 months ahead' },
      { step: 6, title: 'Review & Iterate', description: 'Regular review and refinement', duration: 'Quarterly' }
    ],

    keyContacts: [
      { role: 'VP Operations', organization: 'Operations team', purpose: 'Operational excellence ownership' },
      { role: 'Capacity Planning Manager', organization: 'Operations team', purpose: 'Demand forecasting' },
      { role: 'Energy Manager', organization: 'Operations team', purpose: 'Efficiency initiatives' },
      { role: 'Development Director', organization: 'Development team', purpose: 'Expansion planning' }
    ],

    estimatedCosts: {
      total: 'Ongoing operational investment',
      breakdown: [
        { item: 'Efficiency projects', cost: '$100K - $500K/year' },
        { item: 'Technology refresh reserve', cost: '2-3% of asset value/year' },
        { item: 'Expansion planning', cost: '$500K - $2M per phase' },
        { item: 'Capacity management tools', cost: '$50K - $150K' }
      ],
      notes: 'Returns typically exceed investment through efficiency gains'
    },

    timeline: {
      total: 'Ongoing',
      phases: [
        { phase: 'Optimization program setup', duration: '2-3 months' },
        { phase: 'Initial improvement initiatives', duration: '6-12 months' },
        { phase: 'Expansion planning', duration: '12-24 months before need' },
        { phase: 'Continuous improvement', duration: 'Quarterly cycles' }
      ]
    },

    practicalTips: [
      'Start expansion planning well in advance',
      'Track leading indicators for capacity needs',
      'Invest in monitoring capabilities',
      'Engage utilities proactively',
      'Document lessons from each project',
      'Balance efficiency with reliability'
    ],

    commonMistakes: [
      'Reactive capacity management',
      'Ignoring technology refresh',
      'Underestimating expansion timelines',
      'Siloed planning across functions',
      'Neglecting small efficiency gains'
    ],

    faqs: [
      { question: 'What is a good PUE target?', answer: 'Modern hyperscale achieves 1.1-1.2. Well-optimized enterprise typically 1.4-1.6. Focus on continuous improvement rather than absolute targets.' },
      { question: 'When should we start expansion planning?', answer: 'Begin at 60-70% utilization, accounting for 18-36 month lead times for permitting and construction.' },
      { question: 'How do we balance efficiency vs expansion?', answer: 'Efficiency investments that unlock capacity often provide better returns than new construction. Evaluate cost per MW of recovered capacity vs expansion cost.' }
    ]
  }
];
