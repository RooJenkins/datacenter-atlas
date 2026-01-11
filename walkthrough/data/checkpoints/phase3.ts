/**
 * Phase 3: Design & Engineering
 * 6 Checkpoints covering data center engineering disciplines
 */

import { WalkthroughCheckpoint } from '../../types/index';

export const PHASE_3_CHECKPOINTS: WalkthroughCheckpoint[] = [
  // ============================================================================
  // Checkpoint 3.1: Facility Master Planning
  // ============================================================================
  {
    id: 'us-dc-3-1',
    phase: 3,
    checkpoint: 1,
    title: 'Facility Master Planning',
    estimatedDuration: '6-10 weeks',

    overview: `Facility master planning establishes the comprehensive design framework for your data center, defining spatial relationships, phasing strategy, and long-term expansion pathways. This critical checkpoint translates business requirements into a physical plan that optimizes space, power, and cooling while maintaining operational flexibility.

The master plan coordinates all building systems - electrical, mechanical, structural, and network infrastructure - ensuring they work together efficiently and can scale as the facility grows. Effective master planning enables modular build-out, where capacity can be added incrementally as demand materializes, reducing upfront capital while preserving expansion options.

For data centers, master planning must balance competing priorities: maximizing IT capacity per dollar invested, ensuring reliability through redundancy, enabling rapid deployment, and maintaining operational efficiency. The plan should account for technology evolution, anticipating future requirements for higher power densities, liquid cooling, and emerging workload types like AI/ML.`,

    objectives: [
      'Define facility program requirements and space allocation',
      'Establish phasing strategy for incremental capacity deployment',
      'Optimize building orientation and site layout for efficiency',
      'Design scalable infrastructure backbone supporting full build-out',
      'Coordinate all engineering disciplines in integrated plan',
      'Plan for future technology evolution and density increases',
      'Establish design standards and specifications',
      'Create comprehensive master plan documentation',
    ],

    requiredDocuments: [
      {
        name: 'Facility Program',
        description: 'Detailed space requirements for all functional areas including IT, support, MEP, and operations',
        required: true,
      },
      {
        name: 'Site Master Plan',
        description: 'Overall site layout showing building placement, utility routing, parking, and landscaping',
        required: true,
      },
      {
        name: 'Phasing Plan',
        description: 'Strategy for incremental build-out showing capacity deployment over time',
        required: true,
      },
      {
        name: 'Infrastructure Backbone Design',
        description: 'Core electrical, mechanical, and network infrastructure supporting all phases',
        required: true,
      },
      {
        name: 'Design Criteria Document',
        description: 'Technical standards and performance requirements for all systems',
        required: true,
      },
      {
        name: 'Building Massing Studies',
        description: 'Conceptual building layouts evaluating alternative configurations',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'Uptime Institute Tier Standards',
        version: 'IV (2023)',
        reference: 'Tier Classification System',
        summary: 'Defines infrastructure requirements and fault tolerance levels from Tier I through Tier IV',
        url: 'https://uptimeinstitute.com/tiers',
      },
      {
        title: 'TIA-942',
        version: '2017',
        reference: 'Telecommunications Infrastructure Standard for Data Centers',
        summary: 'Comprehensive design standard covering site space, architecture, electrical, mechanical, and telecommunications',
      },
      {
        title: 'ASHRAE TC 9.9',
        version: '2021',
        reference: 'Thermal Guidelines for Data Processing Environments',
        summary: 'Recommended and allowable environmental conditions for IT equipment',
      },
      {
        title: 'EN 50600',
        version: 'Current',
        reference: 'European Data Centre Facilities and Infrastructures Standard',
        summary: 'Comprehensive European standard for data center design and operation',
      },
    ],

    risks: [
      {
        title: 'Inflexible Infrastructure',
        description: 'Backbone design limits future expansion or technology adoption',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Design infrastructure for ultimate capacity, not just Phase 1',
          'Use modular equipment allowing incremental additions',
          'Plan for higher future power densities than current requirements',
          'Reserve space for emerging technologies like liquid cooling',
        ],
      },
      {
        title: 'Inefficient Space Planning',
        description: 'Poor spatial layout increases construction cost and operational inefficiency',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Optimize ratio of IT space to support space (target 60-70% IT)',
          'Minimize distances between cooling and IT equipment',
          'Use modular data hall design for consistent efficiency',
          'Plan for adequate staging and maintenance space',
        ],
      },
      {
        title: 'Phasing Complications',
        description: 'Phased construction disrupts operations or requires expensive rework',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Design clear phase boundaries with independent systems',
          'Plan utility tie-in points for future phases',
          'Ensure each phase is fully functional independently',
          'Reserve construction laydown areas for future phases',
        ],
      },
      {
        title: 'Technology Obsolescence',
        description: 'Design assumptions become outdated before build-out completes',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Plan for 50%+ higher power densities than current baseline',
          'Design for flexibility rather than optimization',
          'Include provisions for future liquid cooling infrastructure',
          'Build in excess capacity in core infrastructure systems',
        ],
      },
    ],

    detailedContent: `## Facility Programming

### Space Allocation Strategy

**IT Space (White Space):**
- Server halls/data halls: Primary revenue-generating space
- Target 60-70% of total building area
- Design for uniform power and cooling distribution
- Typical module size: 5,000-15,000 SF per hall
- Plan for 200-350W/SF average power density
- Higher densities (400-500W/SF) for AI/ML zones

**Support Space (Gray Space):**
- Electrical rooms (switchgear, UPS, batteries, PDUs)
- Mechanical rooms (chillers, pumps, cooling distribution)
- Generator yards and fuel storage
- Network meet-me rooms and carrier entry
- Ratio: 30-40% of total building area

**Operations Space:**
- Network Operations Center (NOC) / Security Operations Center (SOC)
- Office space for critical facilities engineers
- Parts storage and workshop
- Loading docks and receiving
- Security office and monitoring

### Building Configuration Options

**Single-Story vs Multi-Story:**

**Single-Story Advantages:**
- Easier equipment installation and maintenance
- Lower structural costs
- Better airflow distribution
- Simpler MEP routing
- Most common for enterprise/wholesale

**Multi-Story Advantages:**
- Higher land utilization
- Shorter utility runs in dense urban areas
- Reduced roof area (lower heat gain)
- Common for retail colocation and urban sites

**Modular Data Hall Design:**
- Repeatable modules for consistent performance
- Typical module: 10,000-15,000 SF
- Self-contained cooling zones
- Independent maintenance capabilities
- Enables phased deployment

## Infrastructure Backbone Planning

### Electrical Backbone

**Primary Distribution:**
- Utility service entrance designed for full build-out
- Medium voltage distribution to phase substations
- Size switchgear and transformers for ultimate capacity
- Plan conduit routes for future feeders
- Consider dual utility feeds for redundancy

**Power Capacity Planning:**
- IT load: 200-350W/SF average, 500W/SF for AI zones
- Cooling overhead: 35-50% of IT load (PUE 1.35-1.50)
- UPS losses: 5-10%
- Total facility load = IT load × PUE
- Reserve 20-30% growth margin

**Distribution Architecture:**
- 2N redundancy: Two independent systems, each N capacity
- N+1 redundancy: One backup for N required units
- 2(N+1): Most reliable configuration for Tier IV
- Plan for your tier requirements from day one

### Mechanical Backbone

**Central Plant vs Distributed:**

**Central Plant:**
- Large chillers serving entire facility
- More efficient at scale
- Lower operating costs
- Higher upfront capital
- Common for Tier III/IV facilities

**Distributed Cooling:**
- DX units or air handlers per zone
- Lower first cost
- Easier phasing
- Less efficient overall
- Faster deployment

**Future Cooling Requirements:**
- Plan for liquid cooling infrastructure
- Reserve space for CDU (Coolant Distribution Units)
- Provide adequate floor penetrations
- Consider hybrid air/liquid architecture
- Rear-door heat exchangers as bridge technology

### Network Infrastructure

**Carrier-Neutral Design:**
- Multiple diverse entry points
- Redundant pathways to meet-me room
- Adequate meet-me room sizing (plan for 2x carriers)
- Conduit capacity for future fiber additions

**Internal Network Backbone:**
- Overhead cable tray or underfloor pathways
- Separate physical security for network zones
- Plan for edge computing / on-ramp nodes
- Direct cloud connectivity infrastructure

## Phasing Strategy

### Phase Deployment Models

**Shell and Core:**
- Complete building envelope first
- Fit-out data halls as needed
- Lower risk, higher upfront cost
- Better for speculative development

**Modular Build:**
- Complete phases as fully functional units
- Each phase has dedicated MEP infrastructure
- Lower upfront capital
- Operational complexity managing multiple phases

**Pre-Engineered Modules:**
- Factory-built data center modules
- Rapid deployment (6-12 months)
- Consistent quality
- May sacrifice some efficiency

### Phase Boundary Planning

**Clear Demarcation:**
- Physical and logical separation between phases
- Independent utility connections
- Separate cooling systems
- Dedicated UPS and distribution

**Shared Infrastructure:**
- Common utility service entrance
- Shared security and access control
- Central monitoring and control
- Common loading dock and support areas

**Expansion Provisions:**
- Stub-ups for future electrical feeders
- Capped mechanical connections
- Reserved conduit and pathway capacity
- Pre-planned equipment locations

## Operational Considerations

### Maintainability:**
- Adequate clearances around equipment (per code + operational needs)
- Forklift and crane access for equipment replacement
- Laydown space for maintenance activities
- Safe access to all systems without crossing active spaces

### Monitoring and Control:**
- Building Management System (BMS) architecture
- Data Center Infrastructure Management (DCIM) integration
- Centralized monitoring locations
- Redundant monitoring infrastructure

### Security Zones:**
- Exterior perimeter (cameras, fencing, lighting)
- Building entry (mantrap, security desk)
- Office areas (general access)
- Data halls (restricted access with biometrics)
- Critical infrastructure (highly restricted)

### Staff Efficiency:**
- Minimize travel distances for routine tasks
- Centralize monitoring and control
- Provide adequate break areas and facilities
- Plan for 24/7 operations staffing`,

    stepByStep: [
      {
        step: 1,
        title: 'Define Program Requirements',
        description: 'Document detailed space and capacity requirements for all functional areas',
        duration: '2-3 weeks',
        deliverables: ['Facility program document', 'Capacity requirements matrix'],
        tips: ['Engage operations team for operational requirements', 'Plan for 20-30% future growth'],
      },
      {
        step: 2,
        title: 'Develop Conceptual Layouts',
        description: 'Create multiple building configuration options for evaluation',
        duration: '2-3 weeks',
        deliverables: ['Conceptual floor plans', 'Massing studies', 'Comparative analysis'],
        tips: ['Evaluate both single-story and multi-story options', 'Optimize for land utilization vs efficiency'],
      },
      {
        step: 3,
        title: 'Design Infrastructure Backbone',
        description: 'Plan core electrical, mechanical, and network systems for full build-out',
        duration: '3-4 weeks',
        deliverables: ['Single-line electrical diagrams', 'Mechanical flow diagrams', 'Network topology'],
        tips: ['Design for ultimate capacity, build incrementally', 'Coordinate with utility for service capacity'],
      },
      {
        step: 4,
        title: 'Establish Phasing Strategy',
        description: 'Define incremental deployment plan with clear phase boundaries',
        duration: '2-3 weeks',
        deliverables: ['Phasing plan drawings', 'Phase deployment schedule'],
      },
      {
        step: 5,
        title: 'Develop Design Criteria',
        description: 'Document technical standards and performance requirements',
        duration: '2-3 weeks',
        deliverables: ['Design criteria document', 'Equipment specifications'],
      },
      {
        step: 6,
        title: 'Coordinate Engineering Disciplines',
        description: 'Integrate architectural, structural, electrical, and mechanical designs',
        duration: '2-3 weeks',
        deliverables: ['Coordinated master plan', 'Discipline interface matrix'],
      },
      {
        step: 7,
        title: 'Validate and Document',
        description: 'Review with stakeholders and create comprehensive master plan package',
        duration: '1-2 weeks',
        deliverables: ['Final master plan document', 'Stakeholder approval'],
      },
    ],

    keyContacts: [
      {
        role: 'Data Center Architect',
        organization: 'Specialized DC design firm (AECOM, HDR, DLR Group)',
        purpose: 'Overall facility design and space planning',
      },
      {
        role: 'MEP Engineer',
        organization: 'Mechanical, Electrical, Plumbing engineering firm',
        purpose: 'Infrastructure system design and coordination',
      },
      {
        role: 'Structural Engineer',
        organization: 'Structural design consultant',
        purpose: 'Foundation and structural system design',
      },
      {
        role: 'Operations Consultant',
        organization: 'DC operations specialist or internal operations team',
        purpose: 'Operational requirements and maintainability review',
      },
      {
        role: 'IT/Network Consultant',
        organization: 'Network design specialist',
        purpose: 'Network infrastructure and connectivity planning',
      },
      {
        role: 'Commissioning Authority',
        organization: 'Independent commissioning firm',
        purpose: 'Design review for operability and performance',
      },
    ],

    estimatedCosts: {
      total: '$500,000 - $2,000,000',
      breakdown: [
        { item: 'Architectural design (SD/DD)', cost: '$200,000 - $800,000' },
        { item: 'MEP engineering (SD/DD)', cost: '$200,000 - $800,000' },
        { item: 'Structural engineering', cost: '$50,000 - $200,000' },
        { item: 'Civil engineering', cost: '$50,000 - $150,000' },
        { item: 'Specialty consultants', cost: '$100,000 - $300,000' },
      ],
      notes: 'Design fees typically 8-12% of construction cost for data centers due to complexity',
    },

    timeline: {
      total: '6-10 weeks for master planning; 6-9 months for full design development',
      phases: [
        { phase: 'Programming and requirements', duration: '2-3 weeks' },
        { phase: 'Conceptual design', duration: '2-3 weeks' },
        { phase: 'Schematic design', duration: '6-8 weeks' },
        { phase: 'Design development', duration: '8-12 weeks' },
        { phase: 'Construction documents', duration: '12-16 weeks' },
      ],
      factors: [
        'Facility size and complexity',
        'Number of phasing iterations',
        'Tier level and redundancy requirements',
        'Stakeholder review and approval cycles',
      ],
    },

    practicalTips: [
      'Design for ultimate capacity in backbone infrastructure - easier than retrofitting',
      'Plan for higher power densities than current requirements - AI/ML driving rapid increases',
      'Keep phase boundaries clean - shared infrastructure complicates operations',
      'Optimize data hall to support space ratio - target 65-70% white space',
      'Plan for both air and liquid cooling from day one',
      'Reserve 20% more electrical room space than initial calculations',
      'Design for maintainability - equipment will need replacement',
      'Consider prefabricated/modular solutions for faster deployment',
      'Engage commissioning authority during design, not after construction',
      'Plan staging areas for construction of future phases',
    ],

    commonMistakes: [
      'Undersizing backbone infrastructure, limiting expansion potential',
      'Not planning for liquid cooling infrastructure',
      'Inefficient space planning reducing IT space ratio',
      'Overly complex phasing creating operational challenges',
      'Not coordinating engineering disciplines early',
      'Designing for current technology without future flexibility',
      'Inadequate maintenance and service clearances',
      'Not validating design with operations team',
      'Ignoring local climate in cooling system selection',
      'Skimping on design fees - poor design costs more in construction',
    ],

    faqs: [
      {
        question: 'What is the optimal ratio of IT space to total building area?',
        answer: 'Target 60-70% IT (white space) to total building area. Higher percentages (70-75%) are achievable with efficient designs but require careful planning. Lower ratios often indicate excessive support space or inefficient layouts. This ratio significantly impacts project returns.',
      },
      {
        question: 'Should I design for Tier III or Tier IV certification?',
        answer: 'Tier III (N+1 or 2N) is most common for enterprise and colocation facilities, balancing cost and reliability. Tier IV (2(N+1), fault-tolerant) is for hyperscale and mission-critical applications. Design decision should be based on customer requirements and risk tolerance. Tier IV adds 15-25% to infrastructure costs.',
      },
      {
        question: 'How do I plan for future AI/ML workloads requiring higher power density?',
        answer: 'Design electrical infrastructure for 400-500W/SF in designated zones (vs 200-300W/SF standard). Plan for liquid cooling infrastructure including floor penetrations, CDU locations, and pipe chases. Reserve space for rear-door heat exchangers or direct-to-chip cooling. Hybrid air/liquid architecture provides most flexibility.',
      },
      {
        question: 'What is the best phasing strategy for a speculative data center?',
        answer: 'Build complete building shell with backbone infrastructure, then fit-out data halls as customers commit. This allows rapid deployment (6-9 months from lease to delivery) while minimizing capital at risk. Alternatively, modular approach with 25-33% phases allows even lower initial investment but extends delivery timeline.',
      },
      {
        question: 'How much design contingency should I include in the budget?',
        answer: 'Include 15-20% design contingency for scope growth and design evolution. Data center designs typically evolve significantly during development as requirements are refined. Also budget for value engineering efforts which often identify 5-10% construction cost savings.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 3.2: Electrical Infrastructure Design
  // ============================================================================
  {
    id: 'us-dc-3-2',
    phase: 3,
    checkpoint: 2,
    title: 'Electrical Infrastructure Design',
    estimatedDuration: '10-14 weeks',

    overview: `Electrical infrastructure design is the most critical engineering discipline for data centers, as power distribution reliability directly determines facility availability. This checkpoint covers designing the complete electrical system from utility interconnection through UPS systems, distribution, and ultimately to IT equipment racks.

Data center electrical systems must provide continuous, clean power while maintaining stringent reliability requirements often expressed as 99.99% (Tier III) or 99.995% (Tier IV) availability. This requires sophisticated redundancy strategies, automatic transfer capabilities, and comprehensive backup power systems including generators and battery-based UPS.

The electrical design must balance competing priorities: minimizing capital cost, maximizing efficiency to reduce operating expenses, ensuring reliability through appropriate redundancy, and maintaining flexibility for future technology evolution. Careful attention to power quality, grounding, and harmonic mitigation is essential for sensitive IT equipment protection.`,

    objectives: [
      'Design utility interconnection and primary power distribution',
      'Specify uninterruptible power supply (UPS) architecture and capacity',
      'Design emergency backup generator systems and fuel storage',
      'Develop power distribution infrastructure to IT equipment',
      'Ensure appropriate redundancy level for target tier classification',
      'Design for power quality and harmonic mitigation',
      'Plan for future capacity expansion and higher power densities',
      'Create comprehensive electrical single-line diagrams and specifications',
    ],

    requiredDocuments: [
      {
        name: 'Electrical Single-Line Diagram',
        description: 'Complete one-line showing all electrical distribution from utility to endpoints',
        required: true,
      },
      {
        name: 'Load Calculation Summary',
        description: 'Detailed load analysis for all facility electrical demands',
        required: true,
      },
      {
        name: 'UPS System Specification',
        description: 'UPS architecture, sizing, and equipment specifications',
        required: true,
      },
      {
        name: 'Generator Specification',
        description: 'Backup generator sizing, fuel system, and switchgear design',
        required: true,
      },
      {
        name: 'Grounding and Bonding Plan',
        description: 'Comprehensive grounding system design for power quality and safety',
        required: true,
      },
      {
        name: 'Arc Flash Study',
        description: 'Arc flash hazard analysis and equipment labeling requirements',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'NEC (NFPA 70)',
        version: '2023',
        reference: 'National Electrical Code',
        summary: 'Comprehensive electrical safety standards governing all electrical installations in US',
      },
      {
        title: 'IEEE 1100',
        version: '2005',
        reference: 'Powering and Grounding Electronic Equipment (Emerald Book)',
        summary: 'Best practices for power quality and grounding in sensitive electronic environments',
      },
      {
        title: 'NFPA 110',
        version: '2022',
        reference: 'Emergency and Standby Power Systems',
        summary: 'Requirements for backup generator systems including testing and maintenance',
      },
      {
        title: 'IEEE 519',
        version: '2022',
        reference: 'Harmonic Control in Electrical Power Systems',
        summary: 'Standards for harmonic distortion limits and mitigation requirements',
      },
    ],

    risks: [
      {
        title: 'Single Point of Failure',
        description: 'Electrical design includes components whose failure would cause facility outage',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Implement appropriate redundancy for target tier level',
          'Eliminate shared components between redundant systems',
          'Design for concurrent maintainability of all systems',
          'Conduct thorough SPOF analysis before finalizing design',
        ],
      },
      {
        title: 'Insufficient Capacity',
        description: 'Electrical infrastructure cannot support planned IT loads or future growth',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Size systems for full build-out, not just Phase 1',
          'Include 20-30% growth margin in all calculations',
          'Plan for higher future rack densities (15-25kW vs 8-10kW current)',
          'Design distribution pathways for capacity additions',
        ],
      },
      {
        title: 'Power Quality Issues',
        description: 'Harmonics, voltage fluctuations, or grounding problems damage IT equipment',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Specify UPS systems with harmonic mitigation',
          'Design proper grounding system per IEEE 1100',
          'Include power quality monitoring',
          'Use K-rated transformers for non-linear loads',
        ],
      },
      {
        title: 'Generator Reliability',
        description: 'Backup generators fail to start or maintain power during utility outage',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Use N+1 redundancy minimum for generators',
          'Specify industrial-grade generators with proven reliability',
          'Include fuel polishing and tank maintenance systems',
          'Plan rigorous testing and maintenance protocols',
        ],
      },
    ],

    detailedContent: `## Utility Interconnection and Primary Distribution

### Service Configuration

**Medium Voltage Service (4.16kV - 35kV):**
- Standard for facilities >5MW
- Lower distribution losses
- Customer-owned substation required
- Options for dual utility feeds

**Low Voltage Service (480V):**
- Suitable for smaller facilities
- Utility-owned transformer
- Limited to ~2-3MW typically
- Simpler infrastructure

### Dual Utility Feeds

**Benefits:**
- Eliminates utility as single point of failure
- Reduces planned outage impact
- May reduce insurance costs
- Customer expectations for Tier III/IV

**Requirements:**
- Feeds from different substations/sources
- Diverse physical paths (no shared poles/conduit)
- Automatic transfer between sources
- Cost: Additional $1-3M for infrastructure

### On-Site Substation Design

**Key Components:**
- Primary switchgear (medium voltage)
- Power transformers (MV to 480V)
- Secondary switchgear (480V)
- Metering and monitoring
- Physical security and safety measures

**Sizing Considerations:**
- Phase 1 load plus backbone for future phases
- N+1 transformer redundancy
- 25-30% margin for growth
- Harmonic mitigation considerations

## UPS System Architecture

### Redundancy Configurations

**N (Single Path):**
- No redundancy
- Lowest cost and complexity
- Not recommended for data centers
- Single component failure causes outage

**N+1 (Isolated Redundant):**
- One backup UPS module
- Protects against single UPS failure
- Static transfer switch for failover
- Common for Tier II facilities

**2N (Dual Path, Independent):**
- Two complete systems (A+B)
- IT equipment dual-corded to both paths
- Concurrent maintainability
- Standard for Tier III

**2(N+1) (Dual Path with Redundancy):**
- Two 2N systems each with N+1 redundancy
- Highest reliability (Tier IV)
- Fault-tolerant during maintenance
- Highest cost and complexity

### UPS Technology Options

**Double-Conversion (VFD):**
- Continuous battery backup
- Complete isolation from utility power
- Highest reliability
- 95-97% efficiency (ECO mode can improve)
- Industry standard for data centers

**Line-Interactive:**
- Battery kicks in when power quality degrades
- Lower cost
- 98% efficiency
- Acceptable for smaller facilities

**Modular UPS Systems:**
- Scalable capacity (add modules as needed)
- Hot-swappable components
- Easier maintenance
- Standard for modern facilities
- Target N+1 redundancy at module level

### Battery Systems

**VRLA (Valve-Regulated Lead-Acid):**
- Proven technology
- 5-10 year lifespan
- Lower cost
- Larger footprint
- Temperature sensitive

**Lithium-Ion:**
- Longer lifespan (10-15 years)
- Smaller footprint (60-80% less space)
- Better thermal performance
- Higher cost
- Becoming industry standard

**Runtime Sizing:**
- 10-15 minutes standard for utility backup
- Sufficient for generator start and load transfer
- Longer runtime increases cost and space
- Consider flywheel for extended runtime applications

## Generator Systems

### Capacity and Redundancy

**Sizing:**
- 100% of critical load minimum
- N+1 redundancy standard
- 2N for Tier IV facilities
- Ability to soft-load generators (start unloaded)

**Generator Types:**
- Diesel: Most common, reliable, proven
- Natural gas: Lower emissions, utility dependency
- Bi-fuel: Diesel with natural gas option
- Consider fuel availability and reliability

### Fuel Systems

**Diesel Fuel Storage:**
- 24-48 hour runtime at full load typical
- Above-ground or underground tanks
- Spill containment required
- Fuel polishing and testing programs essential

**Fuel Capacity Calculation:**
- Generator fuel consumption rate (GPH at 100% load)
- Multiply by desired runtime hours
- Add 20% margin
- Consider resupply logistics during extended outage

### Paralleling and Load Transfer

**Generator Paralleling:**
- Multiple generators synchronize to serve load
- Allows staged startup during transition
- Load sharing among generators
- Enables testing under load

**Automatic Transfer Switches (ATS):**
- Transfer between utility and generator power
- Closed transition (make-before-break) preferred
- Programmable delay timers
- Integration with UPS systems

## Power Distribution to IT Equipment

### Distribution Architecture

**Centralized PDU:**
- Large PDUs in electrical rooms
- Distribution to remote power panels
- Lower cost per kW
- Less flexibility

**Distributed PDU (Row-Based):**
- PDUs located within data halls
- Short runs to IT equipment
- Higher efficiency (less distribution loss)
- Better for high-density applications
- Industry trend for new builds

### Voltage Options

**480V Distribution:**
- Higher efficiency (lower current = lower losses)
- Smaller conductors and equipment
- Requires 480V-208V transformation at PDU
- Standard for modern facilities

**208V Distribution:**
- Direct feed to IT equipment
- One less transformation stage
- Larger infrastructure required

### Rack Power Distribution

**Power per Rack:**
- Traditional: 5-8kW average
- Current standard: 10-15kW
- High-density: 20-30kW
- AI/ML workloads: 40-100kW

**Redundancy at Rack Level:**
- A+B power feeds to dual-corded servers
- Independent UPS source for each feed
- PDU redundancy within each path
- Monitoring of load balance

## Power Quality and Grounding

### Grounding System Design

**Single Point Ground:**
- All equipment bonded to common ground reference
- Prevents ground loops
- Critical for sensitive electronics
- Per IEEE 1100 guidelines

**Grounding Conductors:**
- Size per NEC minimum requirements
- Use isolated ground where required
- Separate ground from neutral after service entrance
- Low impedance path to earth ground

### Harmonic Mitigation

**Sources of Harmonics:**
- UPS systems
- Variable frequency drives (cooling systems)
- IT power supplies (switching mode)
- LED lighting

**Mitigation Strategies:**
- K-rated transformers
- Active harmonic filters
- Properly sized neutrals
- UPS systems with input filters

### Power Monitoring

**Comprehensive Metering:**
- Utility service entrance
- Generator output
- UPS input and output
- PDU-level monitoring
- Rack-level monitoring (optional)

**Parameters to Monitor:**
- Voltage, current, power factor
- Harmonics (THD)
- Energy consumption
- Power quality events
- Trending for capacity planning`,

    stepByStep: [
      {
        step: 1,
        title: 'Define Load Requirements',
        description: 'Calculate IT loads, cooling loads, lighting, and all facility electrical demands',
        duration: '1-2 weeks',
        deliverables: ['Load calculation summary', 'Demand spreadsheet'],
      },
      {
        step: 2,
        title: 'Design Utility Interconnection',
        description: 'Coordinate with utility for service configuration and capacity',
        duration: '2-3 weeks',
        deliverables: ['Utility service design', 'Interconnection agreement'],
      },
      {
        step: 3,
        title: 'Develop Redundancy Architecture',
        description: 'Define UPS, generator, and distribution redundancy to meet tier requirements',
        duration: '2-3 weeks',
        deliverables: ['Redundancy architecture diagram', 'SPOF analysis'],
      },
      {
        step: 4,
        title: 'Design UPS Systems',
        description: 'Select UPS configuration, size equipment, and specify batteries',
        duration: '2-3 weeks',
        deliverables: ['UPS single-line diagrams', 'Equipment specifications'],
      },
      {
        step: 5,
        title: 'Design Generator Systems',
        description: 'Size generators, fuel systems, and paralleling gear',
        duration: '2-3 weeks',
        deliverables: ['Generator specifications', 'Fuel system design'],
      },
      {
        step: 6,
        title: 'Design Power Distribution',
        description: 'Layout PDUs, panelboards, and branch circuits to IT equipment',
        duration: '3-4 weeks',
        deliverables: ['Distribution one-line', 'Panel schedules', 'Rack power plan'],
      },
      {
        step: 7,
        title: 'Develop Grounding and Power Quality Design',
        description: 'Design grounding system and harmonic mitigation',
        duration: '1-2 weeks',
        deliverables: ['Grounding plan', 'Harmonic analysis'],
      },
      {
        step: 8,
        title: 'Create Construction Documents',
        description: 'Finalize drawings, specifications, and equipment schedules',
        duration: '2-3 weeks',
        deliverables: ['Construction document set', 'Equipment cut sheets'],
      },
    ],

    keyContacts: [
      {
        role: 'Electrical Engineer',
        organization: 'MEP design firm specializing in data centers',
        purpose: 'Complete electrical system design and documentation',
      },
      {
        role: 'Utility Account Manager',
        organization: 'Local electric utility',
        purpose: 'Service design, interconnection, and capacity coordination',
      },
      {
        role: 'UPS Manufacturer',
        organization: 'Schneider, Eaton, Vertiv, ABB',
        purpose: 'UPS system design review and equipment specifications',
      },
      {
        role: 'Generator Manufacturer',
        organization: 'Caterpillar, Cummins, MTU',
        purpose: 'Generator sizing, paralleling design, fuel system',
      },
      {
        role: 'Commissioning Authority',
        organization: 'Independent commissioning firm',
        purpose: 'Design review for performance and reliability',
      },
    ],

    estimatedCosts: {
      total: '$200,000 - $800,000 (design only)',
      breakdown: [
        { item: 'Electrical engineering design', cost: '$150,000 - $600,000' },
        { item: 'Arc flash and power quality studies', cost: '$25,000 - $75,000' },
        { item: 'Utility coordination and interconnection studies', cost: '$15,000 - $75,000' },
        { item: 'Commissioning design review', cost: '$10,000 - $50,000' },
      ],
      notes: 'Construction costs for electrical infrastructure typically $3-6M per MW of IT capacity',
    },

    timeline: {
      total: '10-14 weeks',
      phases: [
        { phase: 'Load analysis and criteria', duration: '1-2 weeks' },
        { phase: 'Schematic design', duration: '3-4 weeks' },
        { phase: 'Design development', duration: '3-4 weeks' },
        { phase: 'Construction documents', duration: '3-4 weeks' },
      ],
      factors: [
        'Facility size and complexity',
        'Tier level and redundancy requirements',
        'Utility coordination timeline',
        'Equipment lead times and availability',
      ],
    },

    practicalTips: [
      'Design for 2N redundancy even if building N+1 initially - easier to upgrade',
      'Size all infrastructure for ultimate build-out capacity from day one',
      'Plan for 15-20kW average rack power, with zones capable of 30-40kW',
      'Use modular UPS systems for scalability and easier maintenance',
      'Lithium-ion batteries are worth the premium for space and lifecycle cost',
      'Include comprehensive power monitoring - you cannot manage what you do not measure',
      'Design generator fuel systems for 48-hour runtime at full load',
      'Plan adequate electrical room space - systems always grow',
      'Use distributed (row-based) PDUs for efficiency and flexibility',
      'Include harmonic analysis early - retrofitting mitigation is expensive',
    ],

    commonMistakes: [
      'Undersizing electrical infrastructure for future density increases',
      'Not planning for liquid cooling electrical demands',
      'Shared components between redundant systems (hidden SPOFs)',
      'Inadequate electrical room space for equipment and maintenance',
      'Not accounting for harmonic currents in neutral sizing',
      'Insufficient generator fuel storage and polishing systems',
      'Poor grounding design causing power quality issues',
      'Not coordinating with utility early enough on capacity and timeline',
      'Optimizing for first cost over lifecycle efficiency',
      'Inadequate power monitoring and metering',
    ],

    faqs: [
      {
        question: 'What is the difference between N+1, 2N, and 2(N+1) redundancy?',
        answer: 'N+1 has one backup component (e.g., if you need 3 UPS units, install 4). 2N has two complete independent systems (A and B paths). 2(N+1) combines both - two independent paths each with N+1 redundancy. Cost progression is roughly 1.3x for N+1, 2.0x for 2N, and 2.5x for 2(N+1) compared to single path.',
      },
      {
        question: 'Should I use VRLA or lithium-ion batteries for UPS systems?',
        answer: 'Lithium-ion is becoming standard for new facilities despite 40-60% higher upfront cost. Benefits include 10-15 year lifespan (vs 5-7 for VRLA), 60-80% less space, better thermal performance, and lower total cost of ownership. VRLA remains viable for budget-constrained projects.',
      },
      {
        question: 'How much power capacity should I plan per rack?',
        answer: 'Plan electrical infrastructure for 15-20kW average per rack, with 25-33% of racks capable of 30-40kW for high-density applications. AI/ML zones should support 60-100kW per rack with liquid cooling provisions. Current deployments average 8-10kW but densities are rising rapidly.',
      },
      {
        question: 'What generator fuel runtime should I design for?',
        answer: 'Standard is 24-48 hours at full load. This provides adequate time for fuel delivery in most scenarios. Financial services and mission-critical facilities often design for 72+ hours. Consider resupply logistics - is your location accessible during major regional outages?',
      },
      {
        question: 'How important is power monitoring and metering?',
        answer: 'Critical for operations and capacity planning. Minimum: meter at service entrance, generator output, UPS output, and PDU level. Rack-level monitoring enables better capacity management and troubleshooting. Real-time monitoring helps identify issues before they cause outages.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 3.3: Mechanical/Cooling System Design
  // ============================================================================
  {
    id: 'us-dc-3-3',
    phase: 3,
    checkpoint: 3,
    title: 'Mechanical/Cooling System Design',
    estimatedDuration: '10-14 weeks',

    overview: `Mechanical and cooling system design is the second most critical engineering discipline for data centers, directly impacting both reliability and operating efficiency. This checkpoint covers designing air and liquid cooling systems, selecting cooling architectures, and optimizing energy efficiency while maintaining precise environmental control.

Data centers generate tremendous heat - every watt of IT power must be removed through the cooling system, plus additional heat from electrical losses. Cooling system design must balance competing objectives: maintaining ASHRAE-recommended temperatures and humidity, maximizing energy efficiency (minimizing PUE), ensuring reliability through redundancy, and planning for future high-density workloads.

The evolution toward liquid cooling for high-density AI/ML workloads is transforming cooling system design. Modern facilities must plan for hybrid architectures supporting both traditional air cooling (5-15kW/rack) and liquid cooling (30-100kW/rack) in the same facility. This checkpoint addresses both current air-based systems and emerging liquid cooling requirements.`,

    objectives: [
      'Design cooling architecture meeting capacity and redundancy requirements',
      'Select optimal cooling technology for climate and application',
      'Design for maximum energy efficiency and low PUE',
      'Plan airflow management and hot aisle/cold aisle configuration',
      'Design liquid cooling infrastructure for high-density zones',
      'Ensure appropriate redundancy for target tier classification',
      'Plan for future density increases and technology evolution',
      'Create comprehensive mechanical drawings and specifications',
    ],

    requiredDocuments: [
      {
        name: 'Cooling Load Calculation',
        description: 'Detailed heat load analysis for all facility spaces',
        required: true,
      },
      {
        name: 'Mechanical Flow Diagrams',
        description: 'Schematic showing cooling distribution from chillers to IT equipment',
        required: true,
      },
      {
        name: 'Equipment Schedules',
        description: 'Specifications for chillers, CRAC/CRAH units, pumps, and cooling distribution',
        required: true,
      },
      {
        name: 'Airflow CFD Analysis',
        description: 'Computational fluid dynamics modeling of data hall airflow patterns',
        required: false,
      },
      {
        name: 'Liquid Cooling Design',
        description: 'CDU and distribution system design for high-density cooling',
        required: false,
      },
      {
        name: 'Energy Model',
        description: 'Projected PUE and energy consumption analysis',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'ASHRAE TC 9.9',
        version: '2021',
        reference: 'Thermal Guidelines for Data Processing Environments',
        summary: 'Recommended and allowable temperature/humidity ranges for IT equipment',
        url: 'https://tc0909.ashraetcs.org/',
      },
      {
        title: 'ASHRAE 90.1',
        version: '2022',
        reference: 'Energy Standard for Buildings',
        summary: 'Minimum energy efficiency requirements for mechanical systems',
      },
      {
        title: 'ISO 14644',
        version: 'Current',
        reference: 'Cleanroom and Controlled Environment Standards',
        summary: 'Air filtration and cleanliness requirements',
      },
      {
        title: 'AHRI Standards',
        version: 'Current',
        reference: 'Air-Conditioning, Heating, and Refrigeration Institute',
        summary: 'Equipment performance rating standards',
      },
    ],

    risks: [
      {
        title: 'Cooling Capacity Shortfall',
        description: 'Cooling system cannot handle actual IT heat loads or future density increases',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Size systems for ultimate capacity with 20-30% margin',
          'Plan for higher future rack densities (30-40kW)',
          'Include provisions for liquid cooling infrastructure',
          'Design for modular capacity additions',
        ],
      },
      {
        title: 'Hot Spots and Airflow Issues',
        description: 'Poor airflow management creates temperature variations and equipment failures',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Use hot aisle/cold aisle containment',
          'Conduct CFD analysis to validate airflow design',
          'Include adequate floor plenum depth (24-36 inches)',
          'Design for proper air balance and velocity',
        ],
      },
      {
        title: 'Energy Inefficiency',
        description: 'High PUE drives excessive operating costs',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Use free cooling (air or water-side economizer)',
          'Design for high return temperatures (ASHRAE A1)',
          'Optimize air handler efficiency (EC fans)',
          'Consider adiabatic cooling for dry climates',
        ],
      },
      {
        title: 'Liquid Cooling Leaks',
        description: 'Liquid cooling system failures damage IT equipment',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Use leak detection systems on all liquid distribution',
          'Design for containment of potential leaks',
          'Specify quick-disconnect fittings',
          'Consider dielectric cooling fluids',
        ],
      },
    ],

    detailedContent: `## Cooling System Architectures

### Central Chilled Water Plant

**Configuration:**
- Large chillers provide chilled water (42-55°F)
- Distributed to CRAH (Computer Room Air Handler) units
- CRAH units cool supply air via water-to-air heat exchangers
- Return water back to chillers

**Advantages:**
- Most efficient for large facilities
- Leverages free cooling (economizer)
- Centralized maintenance
- Lower operating cost at scale

**Disadvantages:**
- Higher upfront capital
- Longer deployment timeline
- Central plant is critical infrastructure
- Complexity in design and operation

**Best For:**
- Facilities >5MW IT load
- Tier III/IV requirements
- Long-term operation focus

### Direct Expansion (DX) Cooling

**Configuration:**
- CRAC (Computer Room Air Conditioner) units with integral refrigeration
- Self-contained cooling units
- Air-cooled condensers or glycol-cooled

**Advantages:**
- Lower first cost
- Simpler installation
- Faster deployment
- Distributed architecture (no central plant SPOF)

**Disadvantages:**
- Less efficient (higher PUE)
- Higher maintenance (many refrigeration systems)
- Limited free cooling capability
- More refrigerant inventory

**Best For:**
- Facilities <3MW IT load
- Rapid deployment requirements
- Distributed/edge data centers

### Hybrid Architectures

**Air + Liquid Cooling:**
- Traditional air cooling for standard racks (5-15kW)
- Liquid cooling for high-density zones (30-100kW)
- Shared chilled water infrastructure
- Separate distribution systems

**Benefits:**
- Flexibility for mixed workloads
- Optimizes efficiency by cooling method
- Future-proofs for density increases
- Industry trend for new builds

## Air Cooling Design

### Hot Aisle/Cold Aisle Configuration

**Layout:**
- Racks arranged in rows
- Cold aisles face front of equipment
- Hot aisles face rear where heat exhausts
- CRAH/CRAC units blow cold air into cold aisles

**Containment Options:**

**Cold Aisle Containment:**
- Enclose cold aisle with doors and ceiling
- Pressurizes cold aisle
- Prevents mixing with room air
- 15-20% PUE improvement typical

**Hot Aisle Containment:**
- Enclose hot aisle
- Captures hot air at source
- Returns to cooling units
- Allows higher return air temperatures
- Better for high-density applications

### Raised Floor vs Overhead Distribution

**Raised Floor (Underfloor Plenum):**
- Floor height 24-36 inches typical
- Cold air delivered through perforated tiles
- Hot air returns via room or overhead plenum
- Traditional approach, proven reliability

**Overhead Distribution:**
- Supply air from ceiling-mounted units
- Can use containment or direct cooling
- Eliminates raised floor cost
- Better for retrofit applications

### CRAH/CRAC Unit Sizing and Placement

**Sizing Considerations:**
- N+1 redundancy minimum (one backup unit)
- Size for peak heat load plus margin
- Consider staging and modular capacity
- Typical capacity: 100-500 tons per unit

**Placement:**
- Perimeter walls (traditional)
- In-row units between racks (higher efficiency)
- Rear-door heat exchangers on racks
- Match cooling capacity to local heat density

## Free Cooling and Economizers

### Air-Side Economizer

**Configuration:**
- Outside air used directly when cool enough
- Mechanical cooling only when needed
- Requires filtration and humidity control

**Climate Suitability:**
- Best in cool/moderate climates
- Limited benefit in hot/humid regions
- Calculate free cooling hours per ASHRAE data

**Energy Savings:**
- 20-40% cooling energy reduction in suitable climates
- Significant PUE improvement
- Payback typically 2-4 years

### Water-Side Economizer

**Configuration:**
- Chilled water cooled by cooling towers when cold outside
- Chillers bypassed during free cooling mode
- "Free cooling" chillers integrate both modes

**Advantages:**
- Works in most climates
- Better humidity control than air-side
- Cleaner air handling (no direct outside air)
- More energy savings in more locations

**Design Considerations:**
- Size cooling towers for full load
- Design for low approach temperature
- Include water treatment system
- Plan for winter operation (freeze protection)

### Adiabatic Cooling

**Technology:**
- Evaporative cooling pre-cools air
- Water evaporation absorbs heat
- Boosts economizer effectiveness

**Best Applications:**
- Hot, dry climates
- Extends free cooling hours
- Lower PUE than straight air cooling

**Considerations:**
- Water consumption
- Maintenance requirements
- Mineral buildup potential

## Liquid Cooling Design

### Liquid Cooling Technologies

**Rear-Door Heat Exchangers:**
- Passive heat exchangers on rack rear doors
- Chilled water circulation
- Removes 60-80% of rack heat
- Good for 15-30kW racks
- Bridge technology

**In-Row Cooling (DLC - Direct Liquid Cooling):**
- Active heat exchangers in rack row
- Short airflow paths
- Handles 30-50kW racks
- Modular deployment

**Direct-to-Chip (Cold Plates):**
- Liquid cooling blocks on processors/GPUs
- Facility water to cold plates
- Removes 70-90% of heat at source
- Required for >60kW racks
- Standard for AI/ML clusters

**Immersion Cooling:**
- Servers submerged in dielectric fluid
- Handles >100kW per rack
- Exceptional density
- Limited adoption (operational complexity)

### Coolant Distribution Unit (CDU) Design

**Function:**
- Heat exchanger between facility water and equipment
- Primary loop: Facility chilled water
- Secondary loop: Equipment coolant (often water)
- Pumping and controls

**Sizing:**
- Capacity to match high-density zone heat load
- N+1 redundancy for critical applications
- Modular units for scalability

**Placement:**
- Within 50-100 feet of cooled equipment
- Minimize pipe runs and pressure drop
- Plan for multiple CDUs in large facilities

### Liquid Distribution Design

**Piping:**
- Copper or stainless steel
- Quick-disconnect fittings at equipment
- Insulation to prevent condensation
- Leak detection throughout

**Coolant Selection:**
- Water (most common, best thermal properties)
- Water/glycol (if freeze protection needed)
- Dielectric fluids (for direct immersion)

**Safety:**
- Drip pans and leak containment
- Leak detection cables
- Automatic shutoff valves
- Pressure monitoring

## Energy Efficiency Optimization

### PUE (Power Usage Effectiveness)

**Definition:**
- PUE = Total Facility Power / IT Equipment Power
- Ideal = 1.0 (impossible)
- Industry average = 1.5-1.6
- Best-in-class = 1.1-1.2

**Components:**
- Cooling system (largest contributor)
- UPS losses
- Lighting
- Electrical distribution losses

**Target by Tier:**
- Tier II: 1.4-1.6 PUE
- Tier III: 1.3-1.5 PUE (with economizer)
- Tier IV: 1.2-1.4 PUE
- Hyperscale: <1.2 PUE

### Efficiency Strategies

**Cooling Optimization:**
- Free cooling economizers
- High return air temperature (80-85°F)
- Variable speed drives on all fans/pumps
- Containment (hot or cold aisle)
- Right-sized equipment (not oversized)

**Electrical Efficiency:**
- High-efficiency UPS (ECO mode)
- Minimal transformation stages
- Low-resistance distribution
- LED lighting with controls

**Design for Climate:**
- Leverage local climate advantages
- Cooling tower emphasis in dry climates
- Air-side economizer where suitable
- Ground-source heat pump for specific sites`,

    stepByStep: [
      {
        step: 1,
        title: 'Calculate Cooling Loads',
        description: 'Determine heat loads for IT equipment, electrical losses, lighting, and other sources',
        duration: '1-2 weeks',
        deliverables: ['Cooling load summary', 'Load density mapping'],
      },
      {
        step: 2,
        title: 'Select Cooling Architecture',
        description: 'Choose between central plant, DX, or hybrid based on requirements and climate',
        duration: '2-3 weeks',
        deliverables: ['Cooling architecture selection memo', 'Energy analysis'],
      },
      {
        step: 3,
        title: 'Design Central Plant',
        description: 'Size chillers, cooling towers, pumps, and heat rejection systems',
        duration: '3-4 weeks',
        deliverables: ['Chiller plant flow diagrams', 'Equipment schedules'],
      },
      {
        step: 4,
        title: 'Design Air Distribution',
        description: 'Layout CRAH/CRAC units, plan airflow management and containment',
        duration: '2-3 weeks',
        deliverables: ['Air handler layout', 'Airflow CFD analysis'],
      },
      {
        step: 5,
        title: 'Design Liquid Cooling Systems',
        description: 'Plan CDU locations, pipe distribution, and rack-level cooling',
        duration: '2-3 weeks',
        deliverables: ['Liquid cooling diagrams', 'CDU specifications'],
      },
      {
        step: 6,
        title: 'Optimize for Energy Efficiency',
        description: 'Design economizer systems, controls strategy, and efficiency measures',
        duration: '2-3 weeks',
        deliverables: ['PUE projection', 'Control sequences'],
      },
      {
        step: 7,
        title: 'Create Construction Documents',
        description: 'Finalize drawings, specifications, and equipment schedules',
        duration: '2-3 weeks',
        deliverables: ['Construction document set', 'Equipment cut sheets'],
      },
    ],

    keyContacts: [
      {
        role: 'Mechanical Engineer',
        organization: 'MEP design firm specializing in data centers',
        purpose: 'Complete mechanical system design and documentation',
      },
      {
        role: 'Chiller Manufacturer',
        organization: 'Trane, Carrier, Johnson Controls, Daikin',
        purpose: 'Chiller selection, free cooling options, efficiency optimization',
      },
      {
        role: 'CRAH/CRAC Manufacturer',
        organization: 'Vertiv, Schneider, Stulz, Trane',
        purpose: 'Air handler design, controls integration',
      },
      {
        role: 'Liquid Cooling Provider',
        organization: 'CoolIT, Asetek, Vertiv, Schneider',
        purpose: 'CDU design, liquid distribution, rack cooling',
      },
      {
        role: 'CFD Consultant',
        organization: 'Specialized airflow modeling firm',
        purpose: 'Computational fluid dynamics analysis and optimization',
      },
      {
        role: 'Commissioning Authority',
        organization: 'Independent commissioning firm',
        purpose: 'Design review for performance and efficiency',
      },
    ],

    estimatedCosts: {
      total: '$200,000 - $800,000 (design only)',
      breakdown: [
        { item: 'Mechanical engineering design', cost: '$150,000 - $600,000' },
        { item: 'Energy modeling and PUE analysis', cost: '$25,000 - $75,000' },
        { item: 'CFD airflow analysis', cost: '$15,000 - $50,000' },
        { item: 'Commissioning design review', cost: '$10,000 - $75,000' },
      ],
      notes: 'Construction costs for mechanical infrastructure typically $2-4M per MW of IT capacity',
    },

    timeline: {
      total: '10-14 weeks',
      phases: [
        { phase: 'Load analysis and architecture selection', duration: '2-3 weeks' },
        { phase: 'Schematic design', duration: '3-4 weeks' },
        { phase: 'Design development', duration: '3-4 weeks' },
        { phase: 'Construction documents', duration: '2-3 weeks' },
      ],
      factors: [
        'Facility size and complexity',
        'Cooling architecture selection',
        'CFD analysis requirements',
        'Liquid cooling scope',
      ],
    },

    practicalTips: [
      'Design for higher return air temperatures (80-85°F) to maximize economizer hours',
      'Plan liquid cooling infrastructure even if not deploying initially',
      'Use hot aisle containment for high-density applications (>10kW/rack)',
      'Size cooling for full build-out capacity with staged deployment',
      'Include comprehensive economizer strategy - free cooling dramatically reduces PUE',
      'Variable speed drives on all fans and pumps for efficiency',
      'Design for N+1 redundancy minimum on all cooling equipment',
      'Use CFD analysis to validate airflow design before construction',
      'Plan for 30-40kW rack capacity in high-density zones',
      'Monitor and control systems are critical - invest in good BMS',
    ],

    commonMistakes: [
      'Undersizing cooling for future density increases',
      'Not planning for liquid cooling infrastructure',
      'Poor airflow management (no containment)',
      'Oversizing equipment reducing part-load efficiency',
      'Not leveraging climate for free cooling opportunities',
      'Inadequate redundancy in cooling systems',
      'Insufficient raised floor depth (<24 inches)',
      'Not conducting CFD analysis for complex layouts',
      'Ignoring humidity control requirements',
      'Inadequate space for mechanical equipment and maintenance',
    ],

    faqs: [
      {
        question: 'What PUE should I target for a new data center?',
        answer: 'Target <1.3 PUE for Tier III facilities with economizer in suitable climates. Best-in-class achieves 1.1-1.2. Tier IV facilities with full redundancy typically run 1.3-1.5. PUE >1.5 indicates inefficient design. Climate and tier level are biggest factors.',
      },
      {
        question: 'Should I use central chilled water plant or DX cooling?',
        answer: 'Central chilled water is more efficient and standard for facilities >5MW, especially with economizer. DX is simpler and lower cost for smaller facilities (<3MW) or rapid deployment. Hybrid approach using both is emerging for mixed density requirements.',
      },
      {
        question: 'How do I prepare for liquid cooling without deploying it initially?',
        answer: 'Install chilled water infrastructure to high-density zones, size chillers for liquid cooling loads, provide pipe penetrations and chases, reserve space for CDUs, and design raised floor or overhead for future liquid distribution. This adds 5-10% to initial cost but enables rapid future deployment.',
      },
      {
        question: 'What rack power density should I design mechanical systems for?',
        answer: 'Design air cooling for 15-20kW average per rack with hot aisle containment. Designate 25-33% of floor as high-density zones capable of 30-40kW per rack with liquid cooling provisions. AI/ML zones should support 60-100kW per rack with direct-to-chip liquid cooling.',
      },
      {
        question: 'How important is hot aisle or cold aisle containment?',
        answer: 'Critical for densities >8kW per rack and dramatically improves efficiency at any density. Containment enables 15-20% PUE improvement, allows higher return temperatures, and eliminates hot spots. Hot aisle containment is preferred for high-density applications. Cost is $100-200 per rack.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 3.4: Structural & Civil Engineering
  // ============================================================================
  {
    id: 'us-dc-3-4',
    phase: 3,
    checkpoint: 4,
    title: 'Structural & Civil Engineering',
    estimatedDuration: '8-12 weeks',

    overview: `Structural and civil engineering establishes the physical foundation and site infrastructure supporting your data center facility. This checkpoint covers foundation design, structural systems, site grading and drainage, and all civil site improvements necessary for a functional data center campus.

Data centers impose unique structural requirements due to heavy floor loads from IT equipment (250-500 PSF), concentrated equipment loads, and vibration sensitivity of storage systems. Foundation design must account for these loads while managing differential settlement, groundwater conditions, and seismic forces in applicable regions.

Civil engineering encompasses site grading, stormwater management, utility infrastructure, roadways, and security perimeter design. These systems must support not only initial construction but also future expansion phases, heavy equipment delivery, and 24/7 operations. Coordination with geotechnical findings is essential to optimize foundation design and site development costs.`,

    objectives: [
      'Design structural system supporting heavy IT equipment and mechanical loads',
      'Specify foundation design based on geotechnical conditions',
      'Design for seismic forces in applicable regions',
      'Plan site grading, drainage, and stormwater management',
      'Design utility corridors and underground infrastructure',
      'Plan roadways, parking, and equipment delivery access',
      'Design security perimeter and site hardening measures',
      'Coordinate with all building systems for structural integration',
    ],

    requiredDocuments: [
      {
        name: 'Structural Design Drawings',
        description: 'Complete structural plans showing foundation, framing, and lateral systems',
        required: true,
      },
      {
        name: 'Foundation Design Report',
        description: 'Foundation type, sizing, and design criteria based on geotechnical data',
        required: true,
      },
      {
        name: 'Structural Calculations',
        description: 'Engineering calculations supporting structural design',
        required: true,
      },
      {
        name: 'Civil Site Plan',
        description: 'Grading, drainage, utilities, roadways, and site improvements',
        required: true,
      },
      {
        name: 'Stormwater Management Plan',
        description: 'Stormwater conveyance, detention, and water quality measures',
        required: true,
      },
      {
        name: 'Utility Coordination Drawings',
        description: 'Underground utility routing and coordination with above-grade structures',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'IBC (International Building Code)',
        version: '2021',
        reference: 'Chapter 16 - Structural Design',
        summary: 'Minimum structural design requirements for all building types',
      },
      {
        title: 'ASCE 7',
        version: '2022',
        reference: 'Minimum Design Loads and Associated Criteria',
        summary: 'Load combinations, wind, seismic, and other design criteria',
      },
      {
        title: 'ACI 318',
        version: '2019',
        reference: 'Building Code Requirements for Structural Concrete',
        summary: 'Design and construction standards for concrete structures',
      },
      {
        title: 'AISC 360',
        version: '2022',
        reference: 'Specification for Structural Steel Buildings',
        summary: 'Design standards for steel structures',
      },
    ],

    risks: [
      {
        title: 'Foundation Settlement',
        description: 'Differential settlement damages raised floor, equipment alignment, and building structure',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Design foundation per geotechnical recommendations',
          'Limit total settlement to 1 inch, differential to 0.5 inch',
          'Consider deep foundations for poor soil conditions',
          'Monitor settlement during and after construction',
        ],
      },
      {
        title: 'Inadequate Floor Loading Capacity',
        description: 'Floor structure cannot support actual equipment loads',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Design for 350-500 PSF in data halls',
          'Include capacity for future higher density',
          'Design for concentrated loads at equipment locations',
          'Conduct load testing if upgrading existing facilities',
        ],
      },
      {
        title: 'Seismic Vulnerability',
        description: 'Inadequate seismic design in high seismic zones',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Design to appropriate seismic category per ASCE 7',
          'Use seismic isolation for critical equipment',
          'Design for data center importance factor (1.5)',
          'Anchor all equipment per seismic requirements',
        ],
      },
      {
        title: 'Poor Site Drainage',
        description: 'Inadequate drainage floods site or damages underground infrastructure',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Design positive drainage away from buildings',
          'Size storm systems for 25-50 year events',
          'Protect below-grade spaces with sump pumps',
          'Consider climate change impacts on rainfall',
        ],
      },
    ],

    detailedContent: `## Structural System Design

### Floor Loading Requirements

**Data Hall Live Loads:**
- Standard density: 250-350 PSF
- High density zones: 400-500 PSF
- AI/ML zones with liquid cooling: 500+ PSF
- Battery rooms: 400-600 PSF
- Mechanical rooms: 250-400 PSF

**Concentrated Loads:**
- UPS modules: 150-200 PSF over equipment footprint
- Transformers: 200-300 PSF
- Chillers: 100-150 PSF
- Cooling towers: 80-120 PSF
- Design for equipment replacement (temporary higher loads)

**Raised Floor Considerations:**
- Floor height: 24-36 inches typical
- Support structure: Stringers and pedestals
- Load distribution through floor to structural slab
- Must consider in structural design

### Structural Framing Options

**Concrete Frame:**
- Cast-in-place or precast concrete
- Higher load capacity
- Better vibration damping
- Slower construction
- Common for multi-story facilities

**Steel Frame:**
- Faster construction
- Long spans for column-free space
- Lighter weight (smaller foundations)
- Requires fireproofing
- Standard for single-story facilities

**Tilt-Up Concrete:**
- Concrete wall panels tilted into place
- Very cost effective
- Fast construction
- Limited to single-story
- Popular for data centers <100,000 SF

**Hybrid Systems:**
- Steel frame with concrete deck
- Leverages advantages of both
- Industry standard for large facilities

### Seismic Design

**Risk Categories:**
- Data centers typically Risk Category III or IV
- Higher importance factor (I = 1.25 or 1.5)
- More stringent design requirements
- Affects allowable drift and design forces

**Seismic Design Categories (A-F):**
- Based on location seismicity and risk category
- SDC D-F require special detailing
- Affects structural system selection
- Data centers in California, Pacific NW are typically SDC D or higher

**Equipment Anchorage:**
- All equipment must be seismically anchored
- Per ASCE 7 Chapter 13
- Racks, UPS, generators, chillers, tanks
- Often engineered by equipment manufacturers

**Seismic Isolation:**
- Separate building from ground motion
- Base isolators (rubber bearings, friction pendulum)
- Reduces forces on structure and equipment
- Cost premium but protects sensitive equipment

## Foundation Design

### Foundation Types

**Spread Footings:**
- Individual footings under columns
- Suitable for good bearing soils (>3000 PSF)
- Most economical when conditions allow
- Requires adequate bearing capacity and settlement control

**Mat Foundation:**
- Continuous slab under entire building
- Distributes load over large area
- Reduces bearing pressure
- Good for variable soil conditions
- Typical cost: $15-30/SF

**Deep Foundations:**

**Driven Piles:**
- Steel H-piles or precast concrete
- Driven to bearing stratum
- High capacity, proven reliability
- Noise and vibration during installation
- Cost: $50-100 per linear foot

**Drilled Shafts (Caissons):**
- Drilled holes filled with reinforced concrete
- Larger diameter, higher capacity
- Less vibration than driven piles
- Can extend to bedrock
- Cost: $75-150 per linear foot

**Ground Improvement:**
- Stone columns, aggregate piers
- Improves weak soils to allow shallow foundations
- Alternative to deep foundations
- Cost: $10-25/SF

### Settlement Control

**Design Limits:**
- Total settlement: <1 inch typical
- Differential settlement: <0.5 inch over 50 feet
- More stringent than standard buildings
- Critical for raised floor levelness

**Mitigation Strategies:**
- Overexcavate and recompact poor soils
- Deep foundations bypass compressible layers
- Mat foundation distributes load
- Post-construction settlement monitoring

## Civil Site Design

### Site Grading

**Objectives:**
- Positive drainage away from buildings
- Level pads for buildings and equipment
- Accessible slopes and roadways
- Minimize earthwork (cut = fill)

**Grading Strategy:**
- Finish floor elevation above flood level + 2 feet minimum
- 2% minimum slope away from buildings
- ADA-compliant accessible routes
- Consider future expansion grading

**Earthwork:**
- Balance cut and fill if possible
- Import/export adds significant cost
- Unsuitable soils require disposal
- Typical cost: $5-15/cubic yard

### Stormwater Management

**Conveyance:**
- Roof drains and downspouts
- Site drainage inlets and piping
- Swales or pipes to detention
- Size for 25-year storm minimum

**Detention/Retention:**
- Control post-development runoff rates
- Required by most jurisdictions
- Underground vaults or surface ponds
- Water quality treatment increasingly required

**Low Impact Development (LID):**
- Permeable pavement
- Rain gardens and bioswales
- Green roofs
- Reduces stormwater infrastructure needs

### Utility Infrastructure

**Underground Utilities:**
- Water service (fire protection + domestic)
- Sanitary sewer
- Stormwater
- Electrical duct banks (utility to building)
- Fiber conduits (diverse entry points)
- Gas (if used for generators)

**Coordination:**
- Locate existing utilities before design
- Call 811 for utility locates
- Coordinate depths to avoid conflicts
- Plan for future expansion utility stubs

**Utility Corridors:**
- Dedicated easements for utilities
- Allows access without disrupting operations
- Plan for expansion phases
- Coordinate with property boundaries

### Roadways and Paving

**Access Roads:**
- Heavy-duty pavement for truck traffic
- Minimum 24 feet wide for two-way
- Fire truck access around building
- Emergency vehicle turnarounds

**Loading Docks:**
- Drive-in or dock-height
- Equipment staging area
- Adequate turning radius for tractor-trailers
- Plan for large equipment deliveries (chillers, transformers)

**Parking:**
- Minimize parking (data centers have low headcount)
- Size for peak operations/maintenance events
- Visitor parking separate from operations
- EV charging infrastructure

**Pavement Design:**
- Heavy-duty sections for equipment areas
- Consider concrete vs asphalt
- Typical: 6-8 inch concrete or 3 inch asphalt over 8 inch base
- Traffic loading determines thickness

## Site Security and Hardening

### Perimeter Security

**Fencing:**
- 8-foot anti-climb fencing minimum
- Barbed wire or anti-climb extensions
- Clear zones on both sides (landscape setbacks)
- Integrate with intrusion detection

**Vehicle Barriers:**
- Bollards at vulnerable locations
- Crash-rated barriers for high-security facilities
- Consider vehicle-borne improvised explosive devices (VBIED)
- Coordinate with access control points

**Setbacks:**
- Building setback from property line
- Standoff distance from roadways
- Blast protection considerations
- Balance security with site efficiency

### Hardening Measures

**Building Envelope:**
- Blast-resistant glazing for critical areas
- Reinforced concrete for critical infrastructure
- Minimize windows in secure zones
- Ballistic protection for SOC/NOC

**Access Control:**
- Single controlled entry point
- Vehicle screening area
- Pedestrian and vehicle separation
- Visitor management`,

    stepByStep: [
      {
        step: 1,
        title: 'Review Geotechnical Report',
        description: 'Analyze soil conditions and geotechnical recommendations',
        duration: '1 week',
        deliverables: ['Geotechnical design parameters'],
      },
      {
        step: 2,
        title: 'Develop Structural Loading Criteria',
        description: 'Define floor loads, equipment loads, and design criteria',
        duration: '1-2 weeks',
        deliverables: ['Structural design criteria document'],
      },
      {
        step: 3,
        title: 'Design Foundation System',
        description: 'Select foundation type and complete design calculations',
        duration: '2-3 weeks',
        deliverables: ['Foundation plans', 'Design calculations'],
      },
      {
        step: 4,
        title: 'Design Structural Framing',
        description: 'Design building structural system and lateral force resisting system',
        duration: '3-4 weeks',
        deliverables: ['Structural framing plans', 'Details'],
      },
      {
        step: 5,
        title: 'Design Site Grading and Drainage',
        description: 'Develop grading plan, stormwater management, and erosion control',
        duration: '2-3 weeks',
        deliverables: ['Grading and drainage plans', 'Stormwater report'],
      },
      {
        step: 6,
        title: 'Design Utility Infrastructure',
        description: 'Plan underground utilities, coordination, and phasing',
        duration: '2-3 weeks',
        deliverables: ['Utility plans', 'Coordination drawings'],
      },
      {
        step: 7,
        title: 'Design Roadways and Site Improvements',
        description: 'Complete paving, landscaping, security, and other site features',
        duration: '2-3 weeks',
        deliverables: ['Site improvement plans', 'Details'],
      },
      {
        step: 8,
        title: 'Create Construction Documents',
        description: 'Finalize drawings, specifications, and details',
        duration: '2-3 weeks',
        deliverables: ['Construction document set'],
      },
    ],

    keyContacts: [
      {
        role: 'Structural Engineer',
        organization: 'Structural design consultant',
        purpose: 'Foundation and structural system design',
      },
      {
        role: 'Civil Engineer',
        organization: 'Civil site design firm',
        purpose: 'Grading, drainage, utilities, and site improvements',
      },
      {
        role: 'Geotechnical Engineer',
        organization: 'Geotechnical consultant',
        purpose: 'Foundation design support and construction observation',
      },
      {
        role: 'Landscape Architect',
        organization: 'Landscape design consultant',
        purpose: 'Site landscaping, screening, and aesthetics',
      },
      {
        role: 'Security Consultant',
        organization: 'Physical security specialist',
        purpose: 'Perimeter security and hardening design',
      },
    ],

    estimatedCosts: {
      total: '$150,000 - $500,000 (design only)',
      breakdown: [
        { item: 'Structural engineering design', cost: '$75,000 - $250,000' },
        { item: 'Civil engineering design', cost: '$50,000 - $200,000' },
        { item: 'Geotechnical design support', cost: '$15,000 - $30,000' },
        { item: 'Landscape architecture', cost: '$10,000 - $20,000' },
      ],
      notes: 'Construction costs: Structural $40-80/SF, Site development $500K-$3M depending on conditions',
    },

    timeline: {
      total: '8-12 weeks',
      phases: [
        { phase: 'Criteria development', duration: '1-2 weeks' },
        { phase: 'Schematic design', duration: '2-3 weeks' },
        { phase: 'Design development', duration: '3-4 weeks' },
        { phase: 'Construction documents', duration: '2-3 weeks' },
      ],
      factors: [
        'Site complexity and conditions',
        'Foundation type required',
        'Seismic design requirements',
        'Utility coordination complexity',
      ],
    },

    practicalTips: [
      'Design floors for 350 PSF minimum - future equipment will be heavier',
      'Plan for forklift access to all equipment - they will need replacement',
      'Coordinate foundation design closely with geotechnical engineer',
      'Include construction observation in geotechnical scope',
      'Plan positive drainage - water is the enemy of data centers',
      'Size stormwater systems for climate change projections',
      'Provide adequate clearances for heavy equipment delivery',
      'Design site for future expansion phases from day one',
      'Include adequate utility capacity and stub-outs for growth',
      'Security perimeter should be part of initial site design',
    ],

    commonMistakes: [
      'Underestimating floor load requirements',
      'Inadequate settlement control measures',
      'Poor coordination between structural and mechanical systems',
      'Insufficient clearances for equipment installation',
      'Not planning for equipment replacement access',
      'Undersized stormwater management',
      'Inadequate fire truck access and turnarounds',
      'Not coordinating underground utilities',
      'Insufficient site lighting for security',
      'Not planning for future expansion in site layout',
    ],

    faqs: [
      {
        question: 'What floor loading should I design for in data halls?',
        answer: 'Design for 350 PSF minimum for standard density data halls. High-density zones should be 400-500 PSF. Battery rooms typically require 400-600 PSF. These loads are higher than standard office/warehouse to accommodate future higher-density equipment.',
      },
      {
        question: 'Do I need deep foundations or can I use spread footings?',
        answer: 'Depends on geotechnical conditions. Spread footings work if adequate bearing capacity (>3000 PSF) and settlement can be controlled within limits (<1 inch total, <0.5 inch differential). Poor soils require deep foundations or ground improvement. Geotechnical engineer will recommend based on soil investigation.',
      },
      {
        question: 'How do seismic requirements affect data center design?',
        answer: 'Data centers are Risk Category III or IV, resulting in higher seismic design forces (importance factor 1.25-1.5). All equipment must be seismically anchored. In high seismic zones (California, Pacific NW), this significantly affects structural costs. Consider seismic isolation for critical facilities in SDC D+ zones.',
      },
      {
        question: 'What are the critical civil engineering considerations for data centers?',
        answer: 'Site drainage is critical - keep water away from buildings and below-grade spaces. Adequate heavy-duty access roads for equipment delivery. Underground utility capacity for full build-out. Security perimeter integrated with operations. Storm systems sized for 25-50 year events. Plan for future expansion phases.',
      },
      {
        question: 'How much should I budget for site development?',
        answer: 'Site development costs vary widely based on conditions. Budget $500K-$3M for typical site including grading, utilities, paving, landscaping, security fencing. Difficult sites with poor soils, high groundwater, or significant earthwork can exceed $5M. Get site-specific civil engineering estimate early.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 3.5: Security & Life Safety Design
  // ============================================================================
  {
    id: 'us-dc-3-5',
    phase: 3,
    checkpoint: 5,
    title: 'Security & Life Safety Design',
    estimatedDuration: '6-10 weeks',

    overview: `Security and life safety design protects both the physical infrastructure and the mission-critical data housed within your data center. This checkpoint covers physical security systems, access control, surveillance, fire protection, and life safety systems required by code and operational requirements.

Data centers require multi-layered security architecture addressing threats from physical intrusion, insider threats, and life safety events. Security design must balance stringent access control with operational efficiency, emergency egress with intrusion prevention, and monitoring capabilities with privacy considerations.

Fire protection is particularly critical given the concentration of high-value equipment and 24/7 operations. Modern data centers employ sophisticated early warning detection systems, clean agent suppression, and compartmentalization strategies that protect equipment while allowing safe evacuation. Coordination with electrical and mechanical systems is essential to ensure fire protection systems do not inadvertently cause outages.`,

    objectives: [
      'Design layered physical security architecture',
      'Specify access control systems for all security zones',
      'Design video surveillance and intrusion detection systems',
      'Design fire detection and suppression systems',
      'Ensure life safety compliance with building codes',
      'Plan emergency egress while maintaining security',
      'Design security operations center and monitoring infrastructure',
      'Coordinate security systems with building automation',
    ],

    requiredDocuments: [
      {
        name: 'Security Design Basis',
        description: 'Threat assessment and security requirements document',
        required: true,
      },
      {
        name: 'Access Control System Design',
        description: 'Multi-factor authentication and electronic access control architecture',
        required: true,
      },
      {
        name: 'Video Surveillance Design',
        description: 'Camera layout, recording, and monitoring system design',
        required: true,
      },
      {
        name: 'Fire Protection Plans',
        description: 'Sprinkler, detection, and suppression system drawings',
        required: true,
      },
      {
        name: 'Life Safety Plans',
        description: 'Egress, emergency lighting, fire alarm, and evacuation plans',
        required: true,
      },
      {
        name: 'SOC Design',
        description: 'Security Operations Center layout and system integration',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'NFPA 75',
        version: '2020',
        reference: 'Protection of Information Technology Equipment',
        summary: 'Fire protection requirements specific to data processing equipment',
      },
      {
        title: 'NFPA 72',
        version: '2022',
        reference: 'National Fire Alarm and Signaling Code',
        summary: 'Requirements for fire alarm and detection systems',
      },
      {
        title: 'NFPA 13',
        version: '2022',
        reference: 'Installation of Sprinkler Systems',
        summary: 'Design and installation standards for automatic sprinkler systems',
      },
      {
        title: 'TIA-942',
        version: '2017',
        reference: 'Security Requirements for Data Centers',
        summary: 'Physical security design standards for tiered facilities',
      },
    ],

    risks: [
      {
        title: 'Unauthorized Access',
        description: 'Inadequate access controls allow unauthorized entry to secure areas',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Multi-factor authentication for critical zones',
          'Mantraps at facility and zone entry points',
          'Continuous monitoring with 24/7 SOC',
          'Regular access audits and credential management',
        ],
      },
      {
        title: 'Fire Damage',
        description: 'Fire detection or suppression failures result in equipment damage or downtime',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Very early smoke detection (VESDA/HSSD)',
          'Pre-action sprinkler systems in data halls',
          'Clean agent suppression for critical equipment',
          'Compartmentalization limiting fire spread',
        ],
      },
      {
        title: 'Insider Threats',
        description: 'Authorized personnel abuse access to compromise systems or data',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Comprehensive video surveillance with retention',
          'Access logging and behavior analytics',
          'Two-person rule for critical operations',
          'Background checks and security awareness training',
        ],
      },
      {
        title: 'Life Safety vs Security Conflict',
        description: 'Security measures impede emergency egress',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Egress doors with crash bars (allow exit, no entry)',
          'Automatic door unlock on fire alarm',
          'Clear egress signage and lighting',
          'Regular life safety drills',
        ],
      },
    ],

    detailedContent: `## Physical Security Architecture

### Security Zone Design

**Perimeter (Public Zone):**
- Property boundary
- Fencing and vehicle barriers
- Perimeter intrusion detection
- External surveillance cameras
- Minimal restrictions

**Exterior (Controlled Zone):**
- Parking areas
- Exterior building envelope
- Loading docks
- Controlled access during business hours
- Video surveillance

**Building Entry (Restricted Zone):**
- Security checkpoint/reception
- Mantrap entry system
- Badge access required
- Video intercom for visitors
- Package screening

**Office Areas (Internal Zone):**
- Badge access required
- Video surveillance
- General employee access
- Separated from critical infrastructure

**Data Halls (Critical Zone):**
- Multi-factor authentication (badge + biometric)
- Mantrap entry
- Individual rack locking (optional)
- Comprehensive video surveillance
- Access logging and monitoring

**Critical Infrastructure (Highly Restricted):**
- UPS rooms, generator control
- Network meet-me rooms
- Security operations center
- Limited access list
- Enhanced monitoring

### Access Control Systems

**Credential Types:**
- Proximity cards (125kHz or 13.56MHz)
- Smart cards with PKI
- Biometric (fingerprint, iris, facial recognition)
- PIN codes (secondary factor)
- Mobile credentials (emerging)

**Multi-Factor Authentication:**
- Something you have (card)
- Something you are (biometric)
- Something you know (PIN)
- Two factors minimum for critical zones
- Three factors for highest security

**Access Control Infrastructure:**
- Electronic locks and card readers
- Controller panels (distributed or centralized)
- Access management software
- Integration with visitor management
- Audit logging and reporting

### Mantrap Design

**Purpose:**
- Prevent tailgating
- Single person verification
- Time delay for authentication
- Force chokepoint for monitoring

**Configuration:**
- Two doors with interlocked operation
- Interior dimensions 6' x 8' typical
- Weight sensors to detect multiple occupants
- Biometric reader in mantrap
- Video surveillance
- Duress buttons
- Clear sight lines for guards

### Video Surveillance

**Camera Types:**
- Fixed cameras for general surveillance
- PTZ (Pan-Tilt-Zoom) for monitoring large areas
- Thermal cameras for perimeter detection
- License plate recognition for vehicle access
- Analytics-enabled cameras

**Coverage Areas:**
- All entry points (exterior and interior)
- Data hall aisles and racks
- Critical infrastructure rooms
- Loading docks and service areas
- Parking areas and perimeter
- Elevators and stairwells

**Recording and Retention:**
- Minimum 90 days retention standard
- Higher resolution for critical areas
- Redundant recording (on-site + off-site)
- Searchable by time, location, event
- Integration with access control events

## Fire Protection Systems

### Detection Systems

**Very Early Smoke Detection (VESDA/HSSD):**
- Air sampling system
- Detects smoke before visible
- Multiple alarm thresholds (alert, action, fire)
- Standard for data halls
- Integrated with building automation

**Point Smoke Detectors:**
- Traditional ceiling-mounted detectors
- Ionization or photoelectric
- Required by code in most areas
- Backup to air sampling in critical areas

**Heat Detectors:**
- Fixed temperature or rate-of-rise
- Less sensitive than smoke detection
- Used where smoke detectors problematic
- Suitable for mechanical/electrical rooms

**Flame Detectors:**
- UV or IR sensors
- Fast response to open flame
- Used in generator rooms, fuel storage
- Supplementary to smoke detection

### Suppression Systems

**Pre-Action Sprinkler Systems:**
- Two-stage activation (detection + sprinkler)
- Prevents accidental water discharge
- Standard for data halls
- Dry pipe charged after detection alarm

**Clean Agent Suppression:**
- Gaseous agents (FM-200, Novec 1230, Inergen)
- No residue or water damage
- Suppresses fire without harming equipment
- Used in critical equipment rooms (UPS, etc.)
- Requires sealed room envelope

**Water Mist Systems:**
- Fine water droplets
- Less water damage than sprinklers
- Effective fire suppression
- Alternative to clean agents

**Traditional Wet Pipe Sprinklers:**
- Office areas, mechanical rooms
- Most reliable and cost-effective
- Not typically used in data halls

### Fire Suppression Strategy

**Data Halls:**
- VESDA air sampling detection
- Pre-action sprinkler system
- Clean agent in sub-floor/ceiling plenums
- Manual pull stations at exits
- Automatic shutdown of HVAC on alarm

**UPS/Electrical Rooms:**
- Smoke detection
- Clean agent suppression
- Avoid water in electrical areas

**Generator Rooms:**
- Flame and smoke detection
- Wet pipe sprinklers or foam
- Fuel spill containment

**Office/Support:**
- Smoke detection
- Wet pipe sprinklers
- Standard commercial fire protection

## Life Safety Systems

### Emergency Egress

**Exit Requirements:**
- Two means of egress minimum from each area
- Travel distance <200 feet to exit
- Exit discharge directly outside
- 44-inch minimum door width for high occupancy
- Panic hardware on egress doors

**Egress vs Security:**
- Egress doors allow exit (crash bar)
- Doors locked from exterior (no re-entry)
- Automatic unlock on fire alarm
- Fail-safe operation (unlocked on power loss)
- Emergency signage both sides

### Emergency Lighting and Power

**Emergency Lighting:**
- Battery-backed lighting in all egress paths
- 90-minute minimum duration
- 1 foot-candle minimum illumination
- Monthly testing and annual load test
- Photoluminescent exit signs

**Emergency Power:**
- Selective loads on UPS/generator
- Life safety systems on emergency power
- Egress lighting, fire alarm, access control
- Security systems, communications
- Minimum essential HVAC

### Fire Alarm System

**Fire Alarm Control Panel (FACP):**
- Addressable system (identifies specific device)
- Redundant power (utility + battery + generator)
- Annunciation panel at fire command center
- Integration with building automation
- Remote monitoring

**Notification Appliances:**
- Strobes and horns throughout facility
- Voice evacuation capability
- Coordinated with HVAC shutdown
- Separate zones for selective notification

### Compartmentalization

**Fire Barriers:**
- 2-hour rated walls between data halls
- 1-hour rated walls around electrical/mechanical
- Fire doors with automatic closers
- Penetration firestopping (cables, pipes)
- Limits fire spread, contains damage

**Smoke Barriers:**
- Compartmentalize areas for smoke control
- Coordinate with HVAC zones
- Automatic dampers in ductwork
- Maintain pressure differentials

## Security Operations Center (SOC)

### SOC Design

**Location:**
- Secure location within facility
- Visual access to main entry
- Emergency egress available
- Hardened against intrusion
- Separate HVAC zone

**Systems Integration:**
- Access control monitoring and management
- Video surveillance display and control
- Intrusion detection annunciation
- Fire alarm monitoring
- Building automation integration
- Environmental monitoring (temperature, humidity, water)

**Staffing:**
- 24/7/365 coverage
- Multiple monitors per operator
- Ergonomic workstations
- Rest area for overnight shifts
- Redundant communications

### Monitoring and Response

**Alarm Monitoring:**
- Real-time alert notification
- Alarm prioritization and routing
- Standard operating procedures
- Escalation protocols
- Incident logging and reporting

**Response Procedures:**
- Access control violations
- Perimeter intrusion attempts
- Fire and life safety events
- Environmental alarms
- Coordination with local authorities

## Additional Security Measures

### Visitor Management

**Process:**
- Pre-registration for scheduled visits
- Photo ID verification
- Temporary badge issuance
- Escort requirements
- Access logging
- Badge return and deactivation

**Visitor Areas:**
- Separate entrance (optional)
- Controlled holding area
- No view into critical areas
- Escort from entry to destination

### Asset Protection

**Equipment Tracking:**
- Asset tags and inventory system
- Serial number database
- Controlled receiving and disposition
- Tracking of equipment movements

**Media Handling:**
- Secure storage for backup media
- Chain of custody logging
- Destruction/disposal procedures
- Encryption requirements

### Vendor and Contractor Management

**Access Control:**
- Temporary credentials
- Escort requirements
- Work authorization and scheduling
- Background checks for regular vendors

**Work Supervision:**
- SOC notification of authorized work
- Video surveillance of work areas
- Equipment and tools tracking
- Post-work security verification`,

    stepByStep: [
      {
        step: 1,
        title: 'Develop Security Requirements',
        description: 'Conduct threat assessment and define security objectives',
        duration: '1-2 weeks',
        deliverables: ['Security design basis document'],
      },
      {
        step: 2,
        title: 'Design Security Zones and Access Control',
        description: 'Define security zones and access control architecture',
        duration: '2-3 weeks',
        deliverables: ['Zone plan', 'Access control diagrams'],
      },
      {
        step: 3,
        title: 'Design Surveillance System',
        description: 'Plan camera locations, recording, and monitoring systems',
        duration: '2-3 weeks',
        deliverables: ['Surveillance plans', 'Equipment specifications'],
      },
      {
        step: 4,
        title: 'Design Fire Detection Systems',
        description: 'Specify detection technology and layout for all areas',
        duration: '2-3 weeks',
        deliverables: ['Fire detection plans'],
      },
      {
        step: 5,
        title: 'Design Fire Suppression Systems',
        description: 'Design sprinkler and clean agent systems per NFPA standards',
        duration: '2-3 weeks',
        deliverables: ['Fire protection plans', 'Hydraulic calculations'],
      },
      {
        step: 6,
        title: 'Design Life Safety Systems',
        description: 'Plan egress, emergency lighting, and fire alarm systems',
        duration: '2-3 weeks',
        deliverables: ['Life safety plans', 'Egress analysis'],
      },
      {
        step: 7,
        title: 'Design SOC and Integration',
        description: 'Design security operations center and system integration',
        duration: '1-2 weeks',
        deliverables: ['SOC design', 'Integration diagrams'],
      },
    ],

    keyContacts: [
      {
        role: 'Security Consultant',
        organization: 'Physical security specialist',
        purpose: 'Overall security system design and threat assessment',
      },
      {
        role: 'Fire Protection Engineer',
        organization: 'Fire protection design specialist',
        purpose: 'Fire detection and suppression system design',
      },
      {
        role: 'Access Control Vendor',
        organization: 'Lenel, Software House, Genetec',
        purpose: 'Access control system design and integration',
      },
      {
        role: 'Video Surveillance Vendor',
        organization: 'Milestone, Genetec, Avigilon',
        purpose: 'Surveillance system design and equipment',
      },
      {
        role: 'Fire Alarm Vendor',
        organization: 'Notifier, Simplex, EST',
        purpose: 'Fire alarm system design and integration',
      },
    ],

    estimatedCosts: {
      total: '$100,000 - $400,000 (design only)',
      breakdown: [
        { item: 'Security system design', cost: '$40,000 - $150,000' },
        { item: 'Fire protection engineering', cost: '$40,000 - $150,000' },
        { item: 'Life safety consulting', cost: '$20,000 - $100,000' },
      ],
      notes: 'Construction costs: Security systems $500K-$2M, Fire protection $1-3M depending on facility size',
    },

    timeline: {
      total: '6-10 weeks',
      phases: [
        { phase: 'Requirements and threat assessment', duration: '1-2 weeks' },
        { phase: 'Schematic design', duration: '2-3 weeks' },
        { phase: 'Design development', duration: '2-3 weeks' },
        { phase: 'Construction documents', duration: '1-2 weeks' },
      ],
      factors: [
        'Security level requirements',
        'Fire protection complexity',
        'Integration requirements',
        'Code compliance reviews',
      ],
    },

    practicalTips: [
      'Multi-factor authentication is becoming standard - design for it from day one',
      'Video surveillance pays for itself - do not skimp on coverage or retention',
      'VESDA air sampling is worth the cost - catches fires before damage occurs',
      'Pre-action sprinklers are standard for data halls - plan for them',
      'Design SOC for 24/7 operations with multiple operators',
      'Balance security with operations - overly complex systems get bypassed',
      'Test, test, test - security and fire systems must work when needed',
      'Plan for visitor management - it is more complex than it appears',
      'Coordinate egress with security - they must work together',
      'Document all access control decisions and security procedures',
    ],

    commonMistakes: [
      'Single-factor authentication in critical areas',
      'Inadequate video coverage or retention',
      'Not planning for VESDA in data halls',
      'Security measures that impede emergency egress',
      'Undersized or poorly located SOC',
      'Inadequate visitor management process',
      'Not integrating security systems with building automation',
      'Insufficient staff training on security systems',
      'Not testing fire suppression systems properly',
      'Overlooking insider threat considerations',
    ],

    faqs: [
      {
        question: 'What level of physical security should I design for?',
        answer: 'Minimum for any data center: perimeter fencing, badge access to building and data halls, video surveillance with 90-day retention, mantraps at data hall entry. Enhanced security adds biometrics, vehicle barriers, armed guards, and higher levels of compartmentalization. Match security to data sensitivity and compliance requirements.',
      },
      {
        question: 'What fire suppression should I use in data halls?',
        answer: 'Industry standard is VESDA air sampling detection with pre-action sprinkler system. Clean agent suppression in sub-floor/ceiling plenums protects equipment. Pre-action requires fire detection before water enters pipes, preventing accidental discharge. This combination provides fast detection with minimal water damage risk.',
      },
      {
        question: 'How do I balance security with emergency egress?',
        answer: 'Use doors with panic hardware allowing exit without badge (crashbars) but preventing entry from exterior (locked). Doors automatically unlock on fire alarm. This allows rapid egress while maintaining security. Ensure clear signage and regular drills so occupants know egress routes.',
      },
      {
        question: 'What should I include in the Security Operations Center?',
        answer: 'Integrate all security systems: access control, video surveillance, intrusion detection, fire alarm, environmental monitoring. Design for 24/7 staffing with ergonomic workstations, multiple monitors, rest area. Locate for visibility to main entrance. Include redundant communications and power.',
      },
      {
        question: 'How long should I retain video surveillance recordings?',
        answer: 'Minimum 90 days for general areas. Critical areas (data halls, entry points) often retain 180+ days. Some compliance frameworks require 1+ years. Storage is cheap relative to investigative value. Plan adequate storage and backup. Consider off-site backup for disaster recovery.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 3.6: Sustainability & Efficiency Optimization
  // ============================================================================
  {
    id: 'us-dc-3-6',
    phase: 3,
    checkpoint: 6,
    title: 'Sustainability & Efficiency Optimization',
    estimatedDuration: '6-8 weeks',

    overview: `Sustainability and efficiency optimization focuses on minimizing environmental impact while maximizing operational efficiency of your data center. This checkpoint covers energy efficiency strategies, renewable energy integration, water conservation, waste reduction, and pursuing green building certifications.

Data centers are energy-intensive facilities consuming significant electricity for IT equipment and cooling. Improving energy efficiency directly reduces operating costs while meeting increasing corporate and customer sustainability commitments. Modern data centers target PUE (Power Usage Effectiveness) below 1.3, with best-in-class facilities achieving <1.2.

Beyond energy, water consumption for cooling, renewable energy procurement, and operational sustainability are increasingly important. Many hyperscale operators have committed to 100% renewable energy and carbon neutrality. This checkpoint addresses both design strategies for efficiency and operational frameworks for continuous improvement in sustainability performance.`,

    objectives: [
      'Optimize design for maximum energy efficiency and low PUE',
      'Design for integration of renewable energy sources',
      'Minimize water consumption in cooling systems',
      'Implement waste reduction and recycling programs',
      'Design for green building certification (LEED, Energy Star)',
      'Develop sustainability measurement and reporting framework',
      'Plan for carbon neutrality and renewable energy procurement',
      'Design for circular economy principles and equipment lifecycle management',
    ],

    requiredDocuments: [
      {
        name: 'Energy Model',
        description: 'Detailed energy consumption analysis and PUE projection',
        required: true,
      },
      {
        name: 'Renewable Energy Strategy',
        description: 'On-site generation, PPA options, and renewable energy roadmap',
        required: true,
      },
      {
        name: 'Water Consumption Analysis',
        description: 'Water use for cooling and conservation strategies',
        required: true,
      },
      {
        name: 'Sustainability Design Checklist',
        description: 'Green building features and certification pursuit plan',
        required: true,
      },
      {
        name: 'Waste Management Plan',
        description: 'Construction and operational waste reduction strategies',
        required: false,
      },
      {
        name: 'Carbon Footprint Assessment',
        description: 'Lifecycle carbon emissions and reduction targets',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'LEED for Data Centers',
        version: 'v4.1',
        reference: 'Leadership in Energy and Environmental Design',
        summary: 'Green building rating system with data center-specific credits',
        url: 'https://www.usgbc.org/leed',
      },
      {
        title: 'Energy Star for Data Centers',
        version: 'Current',
        reference: 'EPA Energy Star Program',
        summary: 'Energy performance benchmarking and certification program',
      },
      {
        title: 'ISO 50001',
        version: '2018',
        reference: 'Energy Management Systems',
        summary: 'International standard for systematic energy management',
      },
      {
        title: 'EU Code of Conduct',
        version: 'Current',
        reference: 'European Data Centre Energy Efficiency',
        summary: 'Best practices for data center energy efficiency',
      },
    ],

    risks: [
      {
        title: 'Underperforming Efficiency',
        description: 'Actual PUE significantly higher than design projections',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Conservative design assumptions in energy model',
          'Commission all systems to verify performance',
          'Implement comprehensive monitoring and measurement',
          'Continuous optimization program post-occupancy',
        ],
      },
      {
        title: 'Renewable Energy Cost/Availability',
        description: 'Renewable energy sources cost-prohibitive or unavailable',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Evaluate multiple renewable procurement strategies',
          'Consider portfolio of on-site and off-site renewables',
          'Negotiate long-term PPAs for cost certainty',
          'Prioritize locations with renewable energy access',
        ],
      },
      {
        title: 'Water Scarcity',
        description: 'Water-cooled systems face restrictions in drought-prone regions',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Design for water-efficient cooling technologies',
          'Use air-cooled systems in water-scarce regions',
          'Implement water recycling and treatment',
          'Plan for alternative cooling strategies',
        ],
      },
      {
        title: 'Greenwashing Perception',
        description: 'Sustainability claims not substantiated by actual performance',
        likelihood: 'low',
        impact: 'medium',
        mitigations: [
          'Third-party certification of sustainability claims',
          'Transparent reporting of actual performance data',
          'Continuous measurement and verification',
          'Align claims with recognized standards and frameworks',
        ],
      },
    ],

    detailedContent: `## Energy Efficiency Optimization

### PUE Optimization Strategies

**Power Usage Effectiveness (PUE):**
- PUE = Total Facility Power / IT Equipment Power
- Target: <1.3 for new facilities, <1.2 for best-in-class
- Components: Cooling (largest), UPS losses, lighting, electrical distribution

**Cooling System Efficiency:**
- Free cooling economizers (air-side or water-side)
- High return air temperature (80-85°F, ASHRAE A1)
- Hot or cold aisle containment
- Variable speed drives on all fans and pumps
- Right-sized equipment (avoid oversizing)
- Impact: 0.10-0.15 PUE improvement

**Electrical System Efficiency:**
- High-efficiency UPS systems (96%+ efficiency)
- ECO mode operation when appropriate
- Minimize transformation stages
- Low-resistance distribution (larger conductors)
- LED lighting with occupancy/daylight controls
- Impact: 0.03-0.05 PUE improvement

**IT Equipment Efficiency:**
- Higher server utilization through virtualization
- Energy-efficient servers (Energy Star certified)
- Workload optimization and consolidation
- Decommission unused equipment
- Impact: Reduces denominator, improving PUE

### Advanced Cooling Technologies

**Liquid Cooling for High Density:**
- 30-50% more efficient than air cooling for high-density loads
- Rear-door heat exchangers: Passive, 15-25kW racks
- Direct-to-chip: Active, 60-100kW racks
- Enables higher rack densities with lower PUE

**Adiabatic Cooling:**
- Evaporative pre-cooling in dry climates
- Extends economizer operating hours
- 15-25% cooling energy reduction in suitable climates
- Water consumption trade-off

**Thermal Energy Storage:**
- Ice storage for load shifting
- Reduces demand charges
- Enables smaller mechanical plant
- Increases first cost but can improve efficiency

### Climate-Optimized Design

**Cold Climate Strategies:**
- Maximize air-side economizer hours
- Design for low outside air temperatures
- Snow-melt systems for air intakes
- Freeze protection for water systems

**Hot/Dry Climate Strategies:**
- Adiabatic cooling
- Evaporative cooling towers
- Indirect evaporative cooling
- Shade structures for equipment

**Hot/Humid Climate Strategies:**
- Focus on mechanical efficiency
- Dehumidification strategies
- Water-side economizer (limited air-side benefit)
- Humidity management

## Renewable Energy Integration

### On-Site Renewable Generation

**Solar PV:**
- Roof-mounted or ground-mounted arrays
- Capacity: 10-30% of facility load typical
- Behind-the-meter or grid-connected
- 25-year lifespan, improving economics
- Typical cost: $1.50-2.50/watt installed

**Wind:**
- Utility-scale wind (>1MW turbines)
- Site-dependent (wind resource quality)
- Less common for on-site due to space/aesthetics
- More commonly procured via off-site PPA

**Fuel Cells:**
- Continuous baseload power
- Natural gas or hydrogen fueled
- High efficiency (>90% with heat recovery)
- Expensive ($4,000-7,000/kW)
- Used by some hyperscale operators

### Renewable Energy Procurement

**Power Purchase Agreements (PPA):**
- Long-term contract (10-25 years)
- Fixed price for renewable energy
- Can be on-site or off-site (virtual PPA)
- Provides cost certainty and renewable credits

**Renewable Energy Credits (RECs):**
- Purchase RECs separately from power
- Lowest cost option
- No impact on actual power consumed
- Some criticize as "greenwashing"

**Green Tariffs:**
- Utility programs offering renewable energy
- Simpler than PPA negotiation
- Limited availability
- May have premium pricing

**Community Solar:**
- Shared solar farm subscription
- Good for smaller facilities
- No on-site installation required
- Limited availability

### Carbon Neutrality Strategies

**Emission Scopes:**
- Scope 1: On-site fuel combustion (generators)
- Scope 2: Purchased electricity
- Scope 3: Supply chain, employee commuting, etc.

**Carbon Reduction Hierarchy:**
1. Reduce energy consumption (efficiency)
2. Procure renewable energy
3. Purchase carbon offsets (last resort)

**Net-Zero Carbon:**
- Balance emissions with renewables/offsets
- Increasingly expected by customers
- Consider lifecycle embodied carbon
- Set targets and track progress

## Water Conservation

### Cooling Water Consumption

**Water-Cooled Systems:**
- Evaporative cooling towers consume water
- Typical: 0.5-1.5 gallons per kWh of cooling
- Significant in large facilities
- Concern in drought-prone regions

**Water Use Effectiveness (WUE):**
- WUE = Annual Water Usage (liters) / IT Equipment Energy (kWh)
- Lower is better
- Typical: 1.0-2.0 L/kWh
- Best-in-class: <0.5 L/kWh

**Water Conservation Strategies:**
- Air-cooled systems (zero water consumption)
- Water treatment to increase cycles of concentration
- Rainwater/greywater for cooling tower makeup
- Closed-loop systems (minimal consumption)

### Alternative Cooling Approaches

**Air-Cooled Chillers:**
- No water consumption
- Lower efficiency than water-cooled
- Suitable for dry or water-scarce climates
- Higher operating cost but zero water use

**Hybrid Systems:**
- Air-cooled with adiabatic assist
- Minimal water use
- Better efficiency than dry air-cooled
- Balances water and energy

**Waterless Cooling Technologies:**
- Direct air economizer
- Immersion cooling (dielectric fluids)
- Emerging technologies (phase change materials)

## Green Building Certification

### LEED for Data Centers

**LEED Rating Levels:**
- Certified: 40-49 points
- Silver: 50-59 points
- Gold: 60-79 points
- Platinum: 80+ points

**Key Credit Categories:**
- Energy and Atmosphere (most relevant for DCs)
- Water Efficiency
- Materials and Resources
- Indoor Environmental Quality
- Sustainable Sites
- Innovation

**Data Center Specific Strategies:**
- Exceptional PUE (<1.3) earns energy credits
- Free cooling economizer strategies
- On-site renewable energy
- Water-efficient cooling
- Sustainable materials selection
- Waste diversion during construction

### Energy Star Certification

**Requirements:**
- Score 75+ on EPA's energy performance scale
- Based on PUE benchmarking
- Annual recertification required
- Demonstrates superior energy performance

**Benefits:**
- Third-party validation of efficiency
- Marketing value
- May qualify for incentives/rebates

## Operational Sustainability

### Continuous Measurement and Optimization

**Key Metrics:**
- PUE (Power Usage Effectiveness)
- WUE (Water Use Effectiveness)
- CUE (Carbon Usage Effectiveness)
- ERE (Energy Reuse Effectiveness)
- Server utilization rates
- Cooling system efficiency

**Monitoring Infrastructure:**
- Real-time energy monitoring
- Sub-metering by system and tenant
- Water flow metering
- Environmental sensors (temp, humidity)
- Integration with DCIM platform

**Optimization Programs:**
- Regular energy audits
- Continuous commissioning
- Operator training and engagement
- Technology refresh cycles
- Workload optimization

### Waste Reduction

**Construction Phase:**
- Waste diversion targets (>75%)
- Recycling of concrete, metals, wood
- Donation of salvaged materials
- Construction waste management plan

**Operational Phase:**
- Electronic waste recycling program
- Responsible disposal of batteries, lamps
- Data destruction and equipment remarketing
- Minimize packaging waste
- Composting and recycling programs

### Equipment Lifecycle Management

**Circular Economy Principles:**
- Design for disassembly and reuse
- Equipment refurbishment and resale
- Component harvesting for spare parts
- Responsible recycling when end-of-life

**Vendor Programs:**
- Take-back programs from manufacturers
- Certified e-waste recyclers
- Data sanitization and security
- Sustainability reporting

## Sustainability Reporting

### Reporting Frameworks

**GRI (Global Reporting Initiative):**
- Comprehensive sustainability reporting
- Energy, water, emissions, waste
- Stakeholder engagement

**CDP (Carbon Disclosure Project):**
- Climate change impacts
- Carbon emissions reporting
- Investor and customer requests

**GRESB (Real Estate):**
- Environmental performance benchmarking
- Investor-focused
- Improving scores affect asset valuation

### Transparency and Disclosure

**Publicly Report:**
- Actual PUE performance (not just design)
- Renewable energy percentage
- Water consumption
- Carbon emissions
- Waste diversion rates
- Progress against goals

**Third-Party Verification:**
- Audited sustainability reports
- Independent measurement and verification
- Certification programs
- Builds stakeholder trust`,

    stepByStep: [
      {
        step: 1,
        title: 'Develop Energy Model',
        description: 'Create detailed energy model projecting consumption and PUE',
        duration: '2-3 weeks',
        deliverables: ['Energy model', 'PUE projection'],
      },
      {
        step: 2,
        title: 'Optimize for Efficiency',
        description: 'Identify and implement efficiency measures to minimize PUE',
        duration: '2-3 weeks',
        deliverables: ['Efficiency measure analysis', 'Design optimization'],
      },
      {
        step: 3,
        title: 'Develop Renewable Energy Strategy',
        description: 'Evaluate on-site generation and procurement options',
        duration: '2-3 weeks',
        deliverables: ['Renewable energy plan', 'Financial analysis'],
      },
      {
        step: 4,
        title: 'Design Water Conservation Measures',
        description: 'Optimize cooling for water efficiency',
        duration: '1-2 weeks',
        deliverables: ['WUE projection', 'Water conservation plan'],
      },
      {
        step: 5,
        title: 'Plan for Green Certification',
        description: 'Identify target certification and required design features',
        duration: '1-2 weeks',
        deliverables: ['LEED/certification scorecard'],
      },
      {
        step: 6,
        title: 'Develop Sustainability Framework',
        description: 'Create measurement, monitoring, and reporting program',
        duration: '1-2 weeks',
        deliverables: ['Sustainability plan', 'Measurement and verification plan'],
      },
    ],

    keyContacts: [
      {
        role: 'Energy Modeler',
        organization: 'MEP engineer or specialized energy consultant',
        purpose: 'Detailed energy modeling and PUE projection',
      },
      {
        role: 'Sustainability Consultant',
        organization: 'LEED consultant or sustainability specialist',
        purpose: 'Green building certification and sustainability strategy',
      },
      {
        role: 'Renewable Energy Developer',
        organization: 'Solar/wind developers, energy brokers',
        purpose: 'On-site generation and PPA negotiation',
      },
      {
        role: 'Commissioning Authority',
        organization: 'Independent commissioning firm',
        purpose: 'Verify systems meet efficiency design intent',
      },
      {
        role: 'DCIM Vendor',
        organization: 'Data center infrastructure management software',
        purpose: 'Monitoring and optimization platform',
      },
    ],

    estimatedCosts: {
      total: '$50,000 - $200,000 (consulting and design)',
      breakdown: [
        { item: 'Energy modeling and analysis', cost: '$20,000 - $60,000' },
        { item: 'Sustainability consulting and LEED', cost: '$20,000 - $80,000' },
        { item: 'Renewable energy feasibility study', cost: '$10,000 - $40,000' },
        { item: 'Commissioning (design phase)', cost: '$10,000 - $50,000' },
      ],
      notes: 'On-site solar adds $1-3M for 1-2MW system. Efficiency measures often have <3 year payback.',
    },

    timeline: {
      total: '6-8 weeks',
      phases: [
        { phase: 'Energy modeling and baseline', duration: '2-3 weeks' },
        { phase: 'Efficiency optimization', duration: '2-3 weeks' },
        { phase: 'Renewable energy and sustainability strategy', duration: '2-3 weeks' },
      ],
      factors: [
        'Depth of energy modeling',
        'Green certification pursuit',
        'Renewable energy complexity',
        'Stakeholder engagement requirements',
      ],
    },

    practicalTips: [
      'PUE <1.3 should be minimum target for new facilities - it is achievable',
      'Economizer strategy is single biggest efficiency opportunity - do not skip it',
      'Renewable energy is increasingly table stakes - plan for it from day one',
      'Water use matters - expect increasing scrutiny in drought-prone regions',
      'Measure everything - you cannot optimize what you do not measure',
      'LEED certification differentiates your facility in competitive markets',
      'Lifecycle costs matter more than first costs for efficiency investments',
      'Engage sustainability consultant early in design, not as afterthought',
      'Report actual performance, not just design projections - transparency builds trust',
      'Continuous optimization post-occupancy is essential to maintain efficiency',
    ],

    commonMistakes: [
      'Focusing only on IT efficiency, ignoring infrastructure',
      'Not implementing economizer strategies in suitable climates',
      'Oversizing equipment, reducing part-load efficiency',
      'Not monitoring actual performance post-occupancy',
      'Greenwashing - claiming sustainability without actual performance',
      'Ignoring water consumption in water-scarce regions',
      'Not planning for renewable energy from design phase',
      'Pursuing certification credits that do not add real value',
      'Not commissioning systems to verify efficiency',
      'Treating sustainability as compliance exercise vs competitive advantage',
    ],

    faqs: [
      {
        question: 'What PUE should I target for a new data center?',
        answer: 'Target <1.3 PUE minimum for new facilities with good design. Best-in-class achieves 1.1-1.2 with economizer and optimization. Tier IV redundancy makes <1.3 harder but still achievable. PUE >1.5 indicates inefficient design. Industry average is 1.5-1.6, but you should beat that.',
      },
      {
        question: 'Should I invest in on-site solar or buy renewable energy credits?',
        answer: 'On-site solar provides both renewable energy and marketing value, with 6-10 year payback typical. RECs are cheapest ($1-5/MWh) but criticized as greenwashing. PPAs (on-site or off-site) provide cost certainty and stronger renewable claims than RECs. Portfolio approach combining multiple strategies often optimal.',
      },
      {
        question: 'Is LEED certification worth the cost and effort?',
        answer: 'LEED provides third-party validation of sustainability claims and can differentiate your facility. Cost is $50-150K for certification process. Value depends on customer requirements - many require LEED or equivalent. Pursuing LEED often improves design even if not formally certified.',
      },
      {
        question: 'How can I reduce water consumption in my data center?',
        answer: 'Use air-side economizer or air-cooled systems (zero water). If water-cooled, maximize cycles of concentration (5-10x), use rainwater/greywater for makeup, or consider hybrid air/water systems. WUE <1.0 L/kWh is achievable. Consider local water availability in site selection.',
      },
      {
        question: 'How do I report and track sustainability performance?',
        answer: 'Implement comprehensive metering (power, water, cooling). Calculate and report PUE, WUE monthly minimum. Track renewable energy percentage, carbon emissions, waste diversion. Use frameworks like GRI, CDP for reporting. Third-party verification builds credibility. Transparency on actual performance is critical.',
      },
    ],
  },
];

export default PHASE_3_CHECKPOINTS;
