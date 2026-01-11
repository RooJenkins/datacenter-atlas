/**
 * Phase 5: Power & Connectivity Infrastructure
 * 5 Checkpoints covering utility and network infrastructure
 */

import { WalkthroughCheckpoint } from '../../types/index';

export const PHASE_5_CHECKPOINTS: WalkthroughCheckpoint[] = [
  {
    id: 'us-dc-5-1',
    phase: 5,
    checkpoint: 1,
    title: 'Utility Capacity & Substation Planning',
    estimatedDuration: '6-12 months',

    overview: `Utility capacity and substation planning is the foundational infrastructure requirement for data center development. This checkpoint involves securing adequate electrical service from the local utility provider, which often requires years of advance planning. Data centers consume enormous amounts of power - a typical hyperscale facility requires 50-100+ MW, equivalent to powering a small city. The process includes feasibility studies, capacity reservation agreements, and construction of substation infrastructure. Utility interconnection is frequently the longest-lead item in development, with timelines extending 18-36 months in constrained markets.`,

    objectives: [
      'Conduct utility capacity feasibility study for target power loads',
      'Secure capacity reservation or service agreement with utility provider',
      'Complete interconnection application and engineering studies',
      'Design substation infrastructure and primary electrical service',
      'Obtain utility construction commitments and service schedules',
      'Negotiate utility rate structures and demand charges',
      'Coordinate with transmission operators on grid impact studies'
    ],

    requiredDocuments: [
      { name: 'Utility Service Application', description: 'Formal application to utility for electrical service including load requirements and timeline', required: true },
      { name: 'Interconnection Study Agreement', description: 'Agreement with utility to conduct system impact and facilities studies', required: true },
      { name: 'Substation Design Package', description: 'Electrical engineering drawings for primary substation and switchgear', required: true },
      { name: 'Load Profile Documentation', description: 'Detailed power consumption profiles and phased load growth projections', required: true },
      { name: 'Grid Impact Study Report', description: 'Transmission system impact analysis documenting effects on regional grid', required: false }
    ],

    technicalStandards: [
      { title: 'IEEE 1547', version: '2018', reference: 'Distributed Energy Resources Interconnection', summary: 'Standard for interconnection and interoperability of distributed energy resources with electric power systems' },
      { title: 'NESC', version: '2023', reference: 'National Electrical Safety Code', summary: 'Safety rules for installation, operation, and maintenance of electric supply and communication lines' },
      { title: 'NERC Standards', version: 'Current', reference: 'Reliability Standards', summary: 'Mandatory reliability standards for bulk electric system operation and planning' }
    ],

    risks: [
      {
        title: 'Insufficient Utility Capacity',
        description: 'Local utility infrastructure cannot support requested power loads without major transmission upgrades',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Conduct utility capacity due diligence early in site selection',
          'Consider multiple utility service territories',
          'Build phased approach for incremental capacity additions',
          'Evaluate distributed generation options'
        ]
      },
      {
        title: 'Extended Interconnection Timelines',
        description: 'Utility construction schedules or permitting delays extend service delivery beyond project critical path',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Submit utility applications 2-3 years before required service date',
          'Maintain regular coordination with utility project managers',
          'Consider financial incentives for expedited construction',
          'Build temporary power solutions into contingency plans'
        ]
      },
      {
        title: 'Utility Rate Volatility',
        description: 'Energy costs increase significantly through rate cases or market conditions affecting operational economics',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Model multiple rate scenarios in financial projections',
          'Negotiate long-term rate certainty provisions',
          'Implement power purchase agreements to hedge costs',
          'Design energy efficiency measures to minimize consumption'
        ]
      }
    ],

    detailedContent: `## Utility Capacity & Substation Planning

### Understanding Utility Infrastructure

Data center electrical service typically involves multiple components:

**Transmission Service**: High-voltage power delivery from regional grid (69kV-500kV). Requires coordination with transmission operators (ISOs/RTOs) for system impact studies.

**Distribution Substation**: Steps down transmission voltage to distribution level (12kV-34.5kV). May be utility-owned or customer-owned depending on arrangement.

**Primary Service**: Medium-voltage distribution to the facility. Multiple feeds from different substations provide redundancy.

### Capacity Planning Process

1. **Load Analysis**: Define total power requirements including IT load, cooling, and ancillary systems. Account for growth and redundancy requirements.

2. **Utility Engagement**: Contact utility economic development and planning departments early. Submit formal service applications.

3. **Study Process**: Progress through feasibility, system impact, and facilities studies. Each stage identifies required upgrades.

4. **Agreement Execution**: Execute interconnection agreement, construction agreement, and service agreement. Define cost responsibilities.

5. **Construction**: Coordinate utility construction schedule with project timeline. Monitor progress and address issues.

### Key Considerations

- **Lead Times**: Transmission upgrades can take 3-5+ years. Start early.
- **Cost Allocation**: Understand who pays for what under utility tariffs
- **Redundancy**: Evaluate options for multiple utility feeds
- **Future Expansion**: Reserve capacity for future phases`,

    stepByStep: [
      { step: 1, title: 'Conduct Load Analysis', description: 'Define total power requirements for all facility phases', duration: '2-3 weeks' },
      { step: 2, title: 'Contact Utilities', description: 'Engage utility planning and economic development teams', duration: '2-4 weeks' },
      { step: 3, title: 'Submit Service Application', description: 'File formal application for electrical service', duration: '2-4 weeks' },
      { step: 4, title: 'Complete Studies', description: 'Work through interconnection study process', duration: '6-12 months' },
      { step: 5, title: 'Execute Agreements', description: 'Finalize interconnection and construction agreements', duration: '4-8 weeks' },
      { step: 6, title: 'Coordinate Construction', description: 'Monitor utility construction progress', duration: '12-24 months' }
    ],

    keyContacts: [
      { role: 'Utility Account Manager', organization: 'Local electric utility', purpose: 'Primary point of contact for service requests' },
      { role: 'Utility Planning Engineer', organization: 'Local electric utility', purpose: 'Technical capacity and interconnection questions' },
      { role: 'Transmission Operator', organization: 'Regional ISO/RTO', purpose: 'Grid impact studies and transmission access' },
      { role: 'Electrical Engineer', organization: 'Design firm', purpose: 'Substation design and coordination' }
    ],

    estimatedCosts: {
      total: '$5M - $50M+ (varies greatly by location)',
      breakdown: [
        { item: 'Interconnection studies', cost: '$50,000 - $500,000' },
        { item: 'Substation construction', cost: '$2M - $20M' },
        { item: 'Transmission upgrades (if required)', cost: '$5M - $100M+' },
        { item: 'Engineering and consulting', cost: '$200,000 - $1M' }
      ],
      notes: 'Costs highly dependent on existing infrastructure and required upgrades'
    },

    timeline: {
      total: '18-36 months typical',
      phases: [
        { phase: 'Utility engagement and application', duration: '2-3 months' },
        { phase: 'Interconnection studies', duration: '6-12 months' },
        { phase: 'Agreement negotiation', duration: '2-4 months' },
        { phase: 'Construction', duration: '12-24 months' }
      ],
      factors: ['Available capacity', 'Required upgrades', 'Utility backlog']
    },

    practicalTips: [
      'Engage utilities at least 2-3 years before required service date',
      'Understand utility tariff structures and cost allocation rules',
      'Consider dedicated substation vs. utility-owned options',
      'Plan for temporary power during construction phase',
      'Build relationships with utility planning engineers',
      'Track interconnection queue position if applicable'
    ],

    commonMistakes: [
      'Underestimating utility lead times',
      'Not understanding cost allocation under utility tariffs',
      'Failing to secure capacity reservation early',
      'Ignoring transmission constraints in site selection',
      'Not planning for redundant utility feeds'
    ],

    faqs: [
      { question: 'How long does utility interconnection typically take?', answer: 'Timelines range from 18 months (ideal conditions with available capacity) to 5+ years (major transmission upgrades required). Average is 2-3 years for significant loads.' },
      { question: 'Who pays for utility infrastructure upgrades?', answer: 'Cost allocation varies by utility and jurisdiction. Generally, customer pays for dedicated facilities and may contribute to shared system upgrades. Review utility tariffs carefully.' },
      { question: 'What is the difference between transmission and distribution service?', answer: 'Transmission service (69kV+) delivers bulk power regionally. Distribution (typically 12-34.5kV) delivers power locally. Large data centers often connect at transmission or sub-transmission level.' }
    ]
  },
  {
    id: 'us-dc-5-2',
    phase: 5,
    checkpoint: 2,
    title: 'On-Site Power Generation (Backup/Primary)',
    estimatedDuration: '6-12 months',

    overview: `On-site power generation is essential for data center reliability, providing backup power during utility outages and supporting various operational scenarios. This checkpoint covers diesel and natural gas generators, fuel systems, and the electrical infrastructure connecting generation assets to facility loads. Modern data centers require multiple levels of backup power to achieve high availability, with generator systems sized to support full facility load during extended outages.`,

    objectives: [
      'Design generator system capacity and configuration for facility requirements',
      'Specify generator equipment and fuel systems',
      'Design automatic transfer and paralleling switchgear',
      'Plan fuel storage and delivery logistics',
      'Obtain air quality permits for generator operation',
      'Coordinate generator installation with construction schedule',
      'Develop testing and commissioning procedures'
    ],

    requiredDocuments: [
      { name: 'Generator System Design', description: 'Electrical design drawings for generator plant and distribution', required: true },
      { name: 'Air Quality Permit Application', description: 'Permit applications for generator emissions', required: true },
      { name: 'Fuel Storage Permit', description: 'Permits for on-site fuel storage tanks', required: true },
      { name: 'Equipment Specifications', description: 'Detailed specifications for generators and switchgear', required: true },
      { name: 'Testing Procedures', description: 'Commissioning and acceptance testing protocols', required: true }
    ],

    technicalStandards: [
      { title: 'NFPA 110', version: '2022', reference: 'Emergency and Standby Power Systems', summary: 'Requirements for emergency and standby power systems including generators' },
      { title: 'NFPA 37', version: '2021', reference: 'Stationary Combustion Engines', summary: 'Installation and use of stationary combustion engines and gas turbines' },
      { title: 'IEEE 446', version: '2019', reference: 'Emergency and Standby Power', summary: 'Recommended practice for emergency and standby power systems' }
    ],

    risks: [
      {
        title: 'Air Quality Permit Delays',
        description: 'Generator emissions permits may face extended review or opposition',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Engage environmental consultants early',
          'Consider Tier 4 or cleaner generator technologies',
          'Build permit timeline into project schedule',
          'Evaluate alternative generation technologies'
        ]
      },
      {
        title: 'Equipment Lead Times',
        description: 'Generator and switchgear lead times may impact construction schedule',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Order equipment early in design process',
          'Maintain relationships with multiple suppliers',
          'Consider pre-packaged or modular solutions',
          'Track supply chain conditions'
        ]
      },
      {
        title: 'Fuel Supply Disruption',
        description: 'Extended outages may deplete on-site fuel before resupply arrives',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Size fuel storage for 48-72+ hours of operation',
          'Establish contracts with multiple fuel suppliers',
          'Consider dual-fuel generator capability',
          'Develop fuel conservation procedures'
        ]
      }
    ],

    detailedContent: `## On-Site Power Generation

### Generator System Design

Data center generator systems typically include:

**Generator Configuration**
- N+1 or 2N redundancy for critical loads
- Diesel generators most common (1-3MW per unit typical)
- Natural gas as primary fuel in some applications
- Dual-fuel capability for fuel flexibility

**Distribution Architecture**
- Paralleling switchgear for load sharing
- Automatic transfer switches (ATS)
- Generator output switchgear and protection
- Emergency distribution panels

### Fuel Systems

**Diesel Fuel Storage**
- Base tanks integral to generators (day tanks)
- Bulk storage tanks (above or below ground)
- Fuel treatment and polishing systems
- Spill containment and environmental protection

**Fuel Delivery**
- Primary and backup fuel suppliers
- Delivery route planning and access
- Emergency fuel delivery contracts

### Permitting Considerations

Generator operations require various permits:
- Air quality permits for emissions
- Fuel storage tank permits
- Fire department approvals
- Noise ordinance compliance`,

    stepByStep: [
      { step: 1, title: 'Define Requirements', description: 'Determine generator capacity, redundancy, and runtime requirements', duration: '2-3 weeks' },
      { step: 2, title: 'Design System', description: 'Complete electrical design for generator plant', duration: '4-6 weeks' },
      { step: 3, title: 'Obtain Permits', description: 'Submit and obtain air quality and fuel storage permits', duration: '3-6 months' },
      { step: 4, title: 'Procure Equipment', description: 'Order generators, switchgear, and fuel systems', duration: '4-8 months lead time' },
      { step: 5, title: 'Install Systems', description: 'Install generators, fuel systems, and electrical distribution', duration: '3-6 months' },
      { step: 6, title: 'Test and Commission', description: 'Complete testing and acceptance procedures', duration: '4-6 weeks' }
    ],

    keyContacts: [
      { role: 'Electrical Engineer', organization: 'Design firm', purpose: 'Generator system design and specifications' },
      { role: 'Generator Vendor', organization: 'Caterpillar, Cummins, MTU', purpose: 'Equipment supply and support' },
      { role: 'Air Quality Agency', organization: 'Local/state environmental agency', purpose: 'Emissions permitting' },
      { role: 'Fuel Supplier', organization: 'Diesel fuel distributors', purpose: 'Fuel supply and delivery' }
    ],

    estimatedCosts: {
      total: '$3M - $15M for typical facility',
      breakdown: [
        { item: 'Generator equipment', cost: '$500K - $1.5M per MW' },
        { item: 'Switchgear and controls', cost: '$500K - $2M' },
        { item: 'Fuel storage systems', cost: '$200K - $1M' },
        { item: 'Installation and commissioning', cost: '$500K - $2M' }
      ],
      notes: 'Costs scale with capacity and redundancy requirements'
    },

    timeline: {
      total: '12-18 months',
      phases: [
        { phase: 'Design and permitting', duration: '4-6 months' },
        { phase: 'Equipment procurement', duration: '4-8 months' },
        { phase: 'Installation', duration: '3-6 months' },
        { phase: 'Testing and commissioning', duration: '4-6 weeks' }
      ]
    },

    practicalTips: [
      'Order generators early - lead times can exceed 6 months',
      'Design fuel systems for extended runtime (48-72+ hours)',
      'Consider noise impact on neighbors for generator locations',
      'Plan for generator maintenance and testing access',
      'Establish fuel supply contracts before facility goes live',
      'Test generators under load regularly'
    ],

    commonMistakes: [
      'Undersizing fuel storage for extended outages',
      'Not accounting for generator derating at altitude or temperature',
      'Inadequate sound attenuation for noise-sensitive areas',
      'Poor access planning for maintenance and fuel delivery',
      'Insufficient testing before going live'
    ],

    faqs: [
      { question: 'How much fuel storage do we need?', answer: 'Industry standard is 24-72 hours of runtime at full load. Critical facilities often target 48+ hours. Consider local fuel delivery reliability and emergency resupply capabilities.' },
      { question: 'Diesel vs natural gas generators?', answer: 'Diesel offers higher reliability and energy density. Natural gas has lower emissions and may avoid some permitting. Dual-fuel provides flexibility. Most data centers use diesel.' },
      { question: 'What redundancy level is required?', answer: 'N+1 is minimum for most data centers. 2N provides concurrent maintainability. Tier IV requires 2N for fault tolerance. Match redundancy to uptime requirements.' }
    ]
  },
  {
    id: 'us-dc-5-3',
    phase: 5,
    checkpoint: 3,
    title: 'Renewable Energy & PPA Procurement',
    estimatedDuration: '6-12 months',

    overview: `Renewable energy procurement has become essential for data center operators facing sustainability commitments and customer requirements. This checkpoint covers strategies for procuring renewable energy including power purchase agreements (PPAs), renewable energy certificates (RECs), and on-site generation. Many hyperscale operators have committed to 100% renewable energy, driving significant investment in wind, solar, and other clean energy sources.`,

    objectives: [
      'Develop renewable energy strategy aligned with corporate sustainability goals',
      'Evaluate PPA structures and procurement options',
      'Assess on-site renewable generation feasibility',
      'Understand REC markets and procurement strategies',
      'Negotiate and execute renewable energy contracts',
      'Establish renewable energy tracking and reporting',
      'Plan for future renewable energy expansion'
    ],

    requiredDocuments: [
      { name: 'Renewable Energy Strategy', description: 'Corporate strategy document defining renewable energy goals and timeline', required: true },
      { name: 'PPA Term Sheet', description: 'Commercial terms for power purchase agreements', required: true },
      { name: 'Renewable Energy Certificates', description: 'Documentation of REC ownership and retirement', required: true },
      { name: 'Grid Integration Study', description: 'Analysis of renewable energy integration with facility operations', required: false }
    ],

    technicalStandards: [
      { title: 'RE100', version: 'Current', reference: 'Renewable Energy Reporting', summary: 'Global corporate renewable energy initiative with standardized reporting criteria' },
      { title: 'GHG Protocol', version: 'Scope 2', reference: 'Emissions Accounting', summary: 'Standards for corporate accounting and reporting of GHG emissions from purchased electricity' },
      { title: 'Green-e', version: 'Current', reference: 'REC Certification', summary: 'Certification program for renewable energy and carbon offsets' }
    ],

    risks: [
      {
        title: 'PPA Price Volatility',
        description: 'Long-term PPA prices may become unfavorable compared to market rates',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Structure PPAs with market-based pricing mechanisms',
          'Diversify across multiple projects and technologies',
          'Include contract exit provisions',
          'Monitor energy market trends'
        ]
      },
      {
        title: 'Project Development Risk',
        description: 'Contracted renewable projects may face delays or fail to reach operation',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Contract with experienced developers',
          'Include milestone requirements and penalties',
          'Diversify across multiple projects',
          'Monitor project development progress'
        ]
      },
      {
        title: 'Additionality Challenges',
        description: 'Renewable energy claims may not meet evolving additionality standards',
        likelihood: 'low',
        impact: 'medium',
        mitigations: [
          'Focus on new project development (greenfield PPAs)',
          'Match renewable generation to consumption hourly/monthly',
          'Document and disclose procurement methodology',
          'Stay current on reporting standard evolution'
        ]
      }
    ],

    detailedContent: `## Renewable Energy Procurement

### PPA Structures

**Physical PPAs**: Direct delivery of renewable electricity to facility. Requires co-location in same grid region. Provides both energy and environmental attributes.

**Virtual PPAs (VPPAs)**: Financial contract based on renewable project output. No physical electricity delivery. Facility continues to purchase from utility while receiving financial settlement.

**Utility Green Tariffs**: Utility-administered programs providing renewable energy. Simpler to execute but may offer less flexibility and pricing benefit.

### REC Procurement

Renewable Energy Certificates can be:
- Bundled with PPAs
- Purchased separately (unbundled)
- Generated from on-site systems

Consider:
- Geographic matching (same grid region)
- Temporal matching (same time period)
- Additionality (new vs existing projects)

### On-Site Generation

Options include:
- Rooftop or carport solar
- Ground-mount solar on adjacent land
- Small wind installations
- Fuel cells

Typically supplements rather than replaces grid power.`,

    stepByStep: [
      { step: 1, title: 'Define Strategy', description: 'Establish renewable energy goals and procurement approach', duration: '4-6 weeks' },
      { step: 2, title: 'Market Assessment', description: 'Evaluate available renewable projects and pricing', duration: '4-8 weeks' },
      { step: 3, title: 'RFP Process', description: 'Issue RFP and evaluate renewable energy proposals', duration: '6-10 weeks' },
      { step: 4, title: 'Negotiate Terms', description: 'Negotiate PPA terms with selected developers', duration: '6-12 weeks' },
      { step: 5, title: 'Execute Contracts', description: 'Finalize and execute renewable energy agreements', duration: '4-8 weeks' },
      { step: 6, title: 'Implement Tracking', description: 'Establish systems for tracking and reporting', duration: '4-6 weeks' }
    ],

    keyContacts: [
      { role: 'Renewable Energy Advisor', organization: 'Consulting firm', purpose: 'PPA structuring and negotiation support' },
      { role: 'Project Developer', organization: 'Renewable energy developer', purpose: 'PPA counterparty and project delivery' },
      { role: 'Legal Counsel', organization: 'Energy law firm', purpose: 'Contract review and negotiation' },
      { role: 'Sustainability Lead', organization: 'Internal', purpose: 'Strategy alignment and reporting' }
    ],

    estimatedCosts: {
      total: 'Variable based on energy consumption',
      breakdown: [
        { item: 'PPA consulting and legal', cost: '$100K - $300K' },
        { item: 'PPA energy costs', cost: '$30-60/MWh typical' },
        { item: 'Unbundled RECs', cost: '$1-20/MWh' },
        { item: 'On-site solar', cost: '$2-4M per MW installed' }
      ],
      notes: 'PPA costs often competitive with or below retail utility rates'
    },

    timeline: {
      total: '6-12 months for PPA execution',
      phases: [
        { phase: 'Strategy development', duration: '1-2 months' },
        { phase: 'Market assessment and RFP', duration: '2-3 months' },
        { phase: 'Negotiation and execution', duration: '3-6 months' },
        { phase: 'Project development (if greenfield)', duration: '12-24 months' }
      ]
    },

    practicalTips: [
      'Start renewable energy planning early in project development',
      'Consider both physical and virtual PPA structures',
      'Match procurement approach to sustainability reporting requirements',
      'Diversify across projects to manage development risk',
      'Plan for renewable energy growth with facility expansion',
      'Document procurement methodology for stakeholder communications'
    ],

    commonMistakes: [
      'Waiting until operations to address renewable energy',
      'Over-relying on unbundled RECs for 100% claims',
      'Not considering PPA accounting and tax implications',
      'Inadequate due diligence on project developers',
      'Ignoring geographic and temporal matching requirements'
    ],

    faqs: [
      { question: 'What is the difference between physical and virtual PPAs?', answer: 'Physical PPAs involve direct delivery of electricity; virtual PPAs are financial contracts with no physical delivery. Virtual PPAs enable renewable energy procurement from projects outside your utility service territory.' },
      { question: 'How do we claim 100% renewable energy?', answer: 'Match annual electricity consumption with equivalent renewable energy generation and REC ownership. Standards like RE100 provide guidance. Consider geographic and temporal matching for stronger claims.' },
      { question: 'Are PPAs cost-competitive with utility rates?', answer: 'Many PPAs are now at or below retail utility rates, especially in regions with strong renewable resources. Long-term PPAs can provide price certainty compared to volatile utility rates.' }
    ]
  },
  {
    id: 'us-dc-5-4',
    phase: 5,
    checkpoint: 4,
    title: 'Fiber & Network Infrastructure',
    estimatedDuration: '4-8 months',

    overview: `Network connectivity is as critical as power for data center operations. This checkpoint covers fiber infrastructure planning, carrier facilities, and network architecture. Data centers require diverse, high-capacity network connections to meet customer requirements for low latency, high bandwidth, and carrier-neutral connectivity. Planning involves evaluating existing fiber infrastructure, securing diverse routes, and designing meet-me room facilities.`,

    objectives: [
      'Assess fiber infrastructure availability and route diversity',
      'Design meet-me room and carrier interconnection facilities',
      'Negotiate carrier agreements and cross-connect pricing',
      'Plan fiber entrance facilities and cable management',
      'Establish network peering and internet exchange relationships',
      'Design internal network distribution infrastructure',
      'Develop network expansion and upgrade roadmap'
    ],

    requiredDocuments: [
      { name: 'Fiber Route Assessment', description: 'Analysis of available fiber routes and carrier presence', required: true },
      { name: 'Meet-Me Room Design', description: 'Architectural and electrical design for carrier facilities', required: true },
      { name: 'Carrier Agreements', description: 'Contracts with network carriers for connectivity services', required: true },
      { name: 'Network Architecture Design', description: 'Design for internal network distribution and customer interconnection', required: true }
    ],

    technicalStandards: [
      { title: 'TIA-568', version: 'D', reference: 'Telecommunications Cabling', summary: 'Standards for commercial building telecommunications cabling' },
      { title: 'TIA-942', version: 'B', reference: 'Data Center Infrastructure', summary: 'Telecommunications infrastructure standard for data centers' },
      { title: 'BICSI', version: 'Current', reference: 'Design and Installation', summary: 'Best practices for telecommunications distribution design' }
    ],

    risks: [
      {
        title: 'Limited Fiber Diversity',
        description: 'Site may lack diverse fiber routes creating single points of failure',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Evaluate fiber diversity during site selection',
          'Construct additional fiber routes if needed',
          'Design for diverse building entry points',
          'Contract with multiple carriers'
        ]
      },
      {
        title: 'Carrier Buildout Delays',
        description: 'Network carriers may delay extending services to new facility',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Engage carriers early in development process',
          'Consider building fiber conduit for carrier use',
          'Offer attractive commercial terms for early carriers',
          'Plan for temporary connectivity solutions'
        ]
      },
      {
        title: 'Capacity Constraints',
        description: 'Network infrastructure may become bottleneck for facility growth',
        likelihood: 'low',
        impact: 'medium',
        mitigations: [
          'Design for significant growth beyond initial requirements',
          'Install fiber conduit with spare capacity',
          'Plan meet-me room expansion space',
          'Establish relationships with multiple carriers'
        ]
      }
    ],

    detailedContent: `## Fiber & Network Infrastructure

### Fiber Route Assessment

Key considerations:
- Distance to nearest fiber access points
- Route diversity (minimum two diverse paths)
- Carrier presence along routes
- Conduit availability and construction requirements

### Meet-Me Room Design

The meet-me room (MMR) is the network hub:
- Carrier-neutral environment
- Cage or cabinet space for carrier equipment
- Cross-connect facilities between carriers
- Redundant power and cooling
- Security and access control

### Network Architecture

**Outside Plant**
- Diverse fiber entrance facilities
- Multiple building penetration points
- Conduit and manhole systems
- Handhole access points

**Inside Plant**
- Meet-me room facilities
- Main and intermediate distribution areas
- Pathway and cable management systems
- Customer demarcation points`,

    stepByStep: [
      { step: 1, title: 'Fiber Assessment', description: 'Evaluate existing fiber infrastructure and routes', duration: '2-4 weeks' },
      { step: 2, title: 'Carrier Engagement', description: 'Contact carriers regarding service availability and terms', duration: '4-6 weeks' },
      { step: 3, title: 'Design Infrastructure', description: 'Design meet-me room and cable distribution systems', duration: '4-6 weeks' },
      { step: 4, title: 'Execute Agreements', description: 'Finalize carrier agreements and cross-connect pricing', duration: '4-8 weeks' },
      { step: 5, title: 'Construct Facilities', description: 'Build fiber entrance facilities and meet-me room', duration: '3-6 months' },
      { step: 6, title: 'Activate Services', description: 'Commission network services and test connectivity', duration: '2-4 weeks' }
    ],

    keyContacts: [
      { role: 'Network Carriers', organization: 'Zayo, Lumen, Crown Castle, etc.', purpose: 'Fiber and network services' },
      { role: 'Network Engineer', organization: 'Design firm', purpose: 'Network infrastructure design' },
      { role: 'Low-Voltage Contractor', organization: 'Cabling installer', purpose: 'Fiber and copper installation' },
      { role: 'Carrier Relations', organization: 'Internal', purpose: 'Carrier business development' }
    ],

    estimatedCosts: {
      total: '$1M - $5M typical',
      breakdown: [
        { item: 'Fiber route construction', cost: '$50-200 per foot' },
        { item: 'Meet-me room buildout', cost: '$200K - $1M' },
        { item: 'Internal cabling infrastructure', cost: '$200K - $1M' },
        { item: 'Carrier installation fees', cost: '$50K - $200K' }
      ],
      notes: 'Costs vary significantly based on distance to existing fiber'
    },

    timeline: {
      total: '4-8 months',
      phases: [
        { phase: 'Assessment and design', duration: '6-8 weeks' },
        { phase: 'Carrier agreements', duration: '6-10 weeks' },
        { phase: 'Construction', duration: '3-6 months' },
        { phase: 'Activation and testing', duration: '2-4 weeks' }
      ]
    },

    practicalTips: [
      'Evaluate fiber availability during site selection process',
      'Design for route diversity from day one',
      'Build more conduit capacity than initially needed',
      'Establish carrier-neutral philosophy from the start',
      'Consider proximity to carrier hotels and internet exchanges',
      'Plan meet-me room expansion for facility growth'
    ],

    commonMistakes: [
      'Not verifying fiber route diversity',
      'Undersizing meet-me room for future growth',
      'Single building entrance point for all fiber',
      'Inadequate cable management planning',
      'Waiting too long to engage carriers'
    ],

    faqs: [
      { question: 'What is route diversity and why does it matter?', answer: 'Route diversity means fiber cables take physically separate paths to the facility. This prevents a single cable cut from disrupting all connectivity. Minimum two diverse routes recommended.' },
      { question: 'How do we attract carriers to a new facility?', answer: 'Offer competitive commercial terms, provide quality meet-me room facilities, demonstrate committed anchor customers, and locate near existing fiber routes. Consider building fiber infrastructure for carrier use.' },
      { question: 'What is a meet-me room?', answer: 'A secure space where network carriers install equipment and interconnect with each other and customers. Enables carrier-neutral connectivity and cross-connection between providers.' }
    ]
  },
  {
    id: 'us-dc-5-5',
    phase: 5,
    checkpoint: 5,
    title: 'Energy Storage & Grid Services',
    estimatedDuration: '6-12 months',

    overview: `Energy storage systems are emerging as valuable assets for data centers, providing backup power, demand management, and grid services revenue opportunities. This checkpoint covers battery energy storage systems (BESS), integration with facility electrical systems, and participation in grid services markets. While still evolving, energy storage can enhance facility resilience while creating new revenue streams through demand response and ancillary services.`,

    objectives: [
      'Evaluate energy storage technologies and applications',
      'Design battery storage system integration with facility electrical',
      'Assess grid services revenue opportunities',
      'Develop operational strategies for storage dispatch',
      'Obtain necessary permits for battery installations',
      'Plan for battery system maintenance and replacement',
      'Establish grid services market participation'
    ],

    requiredDocuments: [
      { name: 'Energy Storage Feasibility Study', description: 'Technical and economic analysis of storage applications', required: true },
      { name: 'Battery System Design', description: 'Electrical design for battery integration with facility systems', required: true },
      { name: 'Fire Safety Plan', description: 'Safety systems and procedures for battery installations', required: true },
      { name: 'Grid Services Agreements', description: 'Contracts for demand response or ancillary services participation', required: false }
    ],

    technicalStandards: [
      { title: 'NFPA 855', version: '2023', reference: 'Energy Storage Systems', summary: 'Standard for installation of stationary energy storage systems' },
      { title: 'UL 9540', version: 'Current', reference: 'Energy Storage Safety', summary: 'Standard for safety of energy storage systems and equipment' },
      { title: 'IEEE 1547', version: '2018', reference: 'Grid Interconnection', summary: 'Standard for interconnection of distributed energy resources' }
    ],

    risks: [
      {
        title: 'Battery Fire Safety',
        description: 'Lithium-ion batteries present fire risks requiring careful safety system design',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Design to NFPA 855 and UL 9540 standards',
          'Install dedicated fire suppression systems',
          'Provide thermal management and monitoring',
          'Develop emergency response procedures'
        ]
      },
      {
        title: 'Technology Evolution',
        description: 'Rapid battery technology advancement may obsolete current investments',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Consider modular, upgradeable system designs',
          'Evaluate lease vs purchase options',
          'Monitor technology developments',
          'Plan for battery replacement cycles'
        ]
      },
      {
        title: 'Grid Services Market Risk',
        description: 'Revenue from grid services may not meet projections',
        likelihood: 'medium',
        impact: 'low',
        mitigations: [
          'Size systems primarily for backup power value',
          'Treat grid services revenue as upside',
          'Diversify across multiple revenue streams',
          'Monitor market evolution'
        ]
      }
    ],

    detailedContent: `## Energy Storage & Grid Services

### Storage Applications

**Backup Power Enhancement**
- Supplement or replace UPS batteries
- Bridge power during generator startup
- Extend runtime during extended outages

**Demand Management**
- Peak shaving to reduce demand charges
- Load shifting to lower-cost periods
- Power quality and stability

**Grid Services**
- Frequency regulation
- Demand response programs
- Capacity markets
- Ancillary services

### Technology Options

**Lithium-Ion Batteries**: Most common for data center applications. High energy density, declining costs, but fire safety considerations.

**Flow Batteries**: Longer duration storage, better cycling, but lower energy density and higher complexity.

**Other Technologies**: Sodium-sulfur, zinc-air, and other emerging technologies for specific applications.

### Integration Considerations

- Electrical interconnection point
- Coordination with UPS systems
- Building management system integration
- Grid interconnection requirements`,

    stepByStep: [
      { step: 1, title: 'Feasibility Assessment', description: 'Evaluate storage applications and economic case', duration: '4-6 weeks' },
      { step: 2, title: 'Technology Selection', description: 'Select battery technology and system configuration', duration: '4-6 weeks' },
      { step: 3, title: 'System Design', description: 'Complete electrical and safety system design', duration: '6-8 weeks' },
      { step: 4, title: 'Permitting', description: 'Obtain building and fire permits for installation', duration: '6-12 weeks' },
      { step: 5, title: 'Procurement', description: 'Procure battery system and installation services', duration: '4-8 months' },
      { step: 6, title: 'Installation & Commission', description: 'Install, test, and commission battery system', duration: '2-4 months' }
    ],

    keyContacts: [
      { role: 'Storage Vendor', organization: 'Tesla, Fluence, BYD, etc.', purpose: 'Battery system supply and integration' },
      { role: 'Electrical Engineer', organization: 'Design firm', purpose: 'System design and integration' },
      { role: 'Grid Operator', organization: 'ISO/RTO or utility', purpose: 'Grid services market participation' },
      { role: 'Fire Marshal', organization: 'Local fire department', purpose: 'Safety review and approval' }
    ],

    estimatedCosts: {
      total: '$500K - $5M+ depending on capacity',
      breakdown: [
        { item: 'Battery system', cost: '$300-600 per kWh installed' },
        { item: 'Power conversion', cost: '$100-200 per kW' },
        { item: 'Installation and integration', cost: '15-25% of equipment cost' },
        { item: 'Safety systems', cost: '$50K - $200K' }
      ],
      notes: 'Costs declining rapidly; evaluate current pricing'
    },

    timeline: {
      total: '9-15 months',
      phases: [
        { phase: 'Feasibility and design', duration: '3-4 months' },
        { phase: 'Permitting', duration: '2-4 months' },
        { phase: 'Procurement', duration: '4-8 months' },
        { phase: 'Installation and commissioning', duration: '2-4 months' }
      ]
    },

    practicalTips: [
      'Size storage for primary backup power application first',
      'Treat grid services revenue as bonus, not primary justification',
      'Pay close attention to fire safety requirements',
      'Consider outdoor containerized solutions for easier permitting',
      'Plan for battery degradation and replacement',
      'Monitor rapidly evolving technology and pricing'
    ],

    commonMistakes: [
      'Over-optimistic grid services revenue projections',
      'Underestimating fire safety requirements and costs',
      'Not planning for battery replacement cycles',
      'Inadequate thermal management design',
      'Ignoring utility interconnection requirements'
    ],

    faqs: [
      { question: 'Can batteries replace UPS systems?', answer: 'Lithium-ion batteries can replace lead-acid UPS batteries for longer runtime. Full UPS replacement depends on application and requires careful coordination with facility electrical design.' },
      { question: 'What grid services revenue can we expect?', answer: 'Revenue varies significantly by market. Frequency regulation may provide $50-150/kW-year. Demand response programs vary widely. Evaluate local market opportunities carefully.' },
      { question: 'What are the fire safety requirements?', answer: 'NFPA 855 covers energy storage installations. Requirements include separation distances, ventilation, fire detection, suppression systems, and emergency procedures. Local fire marshal approval typically required.' }
    ]
  }
];
