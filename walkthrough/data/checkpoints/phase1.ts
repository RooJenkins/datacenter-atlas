/**
 * Phase 1: Market Analysis & Site Selection
 * 5 Checkpoints covering initial feasibility assessment
 */

import { WalkthroughCheckpoint } from '../../types/index';

export const PHASE_1_CHECKPOINTS: WalkthroughCheckpoint[] = [
  {
    id: 'us-dc-1-1',
    phase: 1,
    checkpoint: 1,
    title: 'Market Demand Assessment',
    estimatedDuration: '4-6 weeks',

    overview: `Market demand assessment is the foundational step in data center development, determining whether there is sufficient customer demand to justify the significant capital investment required. This checkpoint involves analyzing the target market's existing data center supply, understanding customer segments and their requirements, evaluating competitive dynamics, and projecting future demand growth.

A thorough market assessment examines both quantitative metrics (absorption rates, vacancy rates, pricing trends) and qualitative factors (customer preferences, technology trends, regulatory environment). The goal is to identify market gaps and opportunities that align with your development capabilities and investment criteria.

Key considerations include the mix of enterprise, cloud, and AI/ML workloads in the market, the presence and expansion plans of hyperscale operators, and the overall economic health of the region. Understanding latency requirements for different customer segments helps determine optimal site locations within the market.`,

    objectives: [
      'Quantify total addressable market size and growth projections',
      'Identify target customer segments and their specific requirements',
      'Analyze competitive landscape and market positioning opportunities',
      'Evaluate pricing dynamics and achievable rental rates',
      'Assess regulatory environment and potential barriers to entry',
      'Determine optimal facility size and phasing strategy',
      'Identify key demand drivers (cloud migration, AI/ML, edge computing)',
      'Validate investment thesis with market data',
    ],

    requiredDocuments: [
      {
        name: 'Market Research Report',
        description: 'Comprehensive analysis of the target market including supply/demand dynamics, competitive landscape, and growth projections',
        required: true,
      },
      {
        name: 'Customer Segmentation Analysis',
        description: 'Breakdown of potential customers by type, size, and requirements',
        required: true,
      },
      {
        name: 'Competitive Analysis Matrix',
        description: 'Detailed comparison of existing and planned competitive facilities',
        required: true,
      },
      {
        name: 'Demand Forecast Model',
        description: 'Quantitative model projecting market absorption over 5-10 years',
        required: true,
      },
      {
        name: 'Pricing Analysis',
        description: 'Market rate analysis for different product types and power densities',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'JLL Data Center Outlook',
        version: 'Annual Report',
        reference: 'Industry benchmark for market analysis',
        summary: 'Provides market-by-market analysis of supply, demand, pricing, and trends',
        url: 'https://www.jll.com/en/trends-and-insights/research/data-center-outlook',
      },
      {
        title: 'CBRE Data Center Solutions',
        version: 'Quarterly Reports',
        reference: 'Market intelligence platform',
        summary: 'Comprehensive market data including absorption, vacancy, and pricing',
      },
      {
        title: 'Cushman & Wakefield Data Center Advisory',
        version: 'Market Reports',
        reference: 'Supply pipeline tracking',
        summary: 'Tracks new construction and expansion projects by market',
      },
    ],

    risks: [
      {
        title: 'Market Oversupply',
        description: 'Significant new supply coming online could depress pricing and extend lease-up timelines',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Track competitive supply pipeline closely',
          'Consider pre-leasing strategies before construction',
          'Build flexibility into project phasing',
          'Target underserved market segments',
        ],
      },
      {
        title: 'Demand Concentration Risk',
        description: 'Over-reliance on hyperscale or single customer segment creates revenue volatility',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Diversify customer target mix',
          'Design flexible facilities serving multiple segments',
          'Build relationships across customer types',
        ],
      },
      {
        title: 'Economic Downturn',
        description: 'Recession could slow enterprise IT spending and delay cloud migration projects',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Focus on essential IT infrastructure',
          'Target credit-worthy customers',
          'Maintain conservative leverage',
        ],
      },
    ],

    detailedContent: `## Understanding Data Center Market Dynamics

### Market Structure

The data center market is typically segmented into several categories:

**By Customer Type:**
- **Hyperscale**: Large cloud providers (AWS, Azure, GCP) building massive facilities
- **Enterprise**: Corporate IT departments migrating to colocation
- **Retail Colocation**: Smaller deployments requiring managed services
- **Wholesale**: Large deployments by enterprises or cloud providers

**By Geography:**
- **Primary Markets**: Northern Virginia, Dallas, Phoenix, Chicago, Silicon Valley
- **Secondary Markets**: Denver, Atlanta, Portland, Salt Lake City
- **Emerging Markets**: Columbus, Reno, Nashville

### Key Market Metrics

**Supply Metrics:**
- Total inventory (MW of IT load)
- Under construction pipeline
- Planned/announced projects
- Age of existing stock

**Demand Metrics:**
- Net absorption (MW leased per period)
- Pre-leasing activity
- Customer expansion patterns
- Cloud provider deployment plans

**Pricing Metrics:**
- $/kW/month for different power densities
- Shell vs turn-key rates
- PPA pricing for power
- Construction cost trends

### Customer Segmentation

**Hyperscale Customers:**
- Requirements: 20-100+ MW, custom builds
- Decision drivers: Power cost, renewable energy, speed to market
- Lease terms: 10-15 years, credit-worthy

**Enterprise Customers:**
- Requirements: 500kW - 5MW typical
- Decision drivers: Connectivity, compliance, proximity
- Lease terms: 3-5 years, varied credit

**AI/ML Workloads:**
- Requirements: High density (40-100kW/rack), liquid cooling
- Decision drivers: GPU availability, power density support
- Growth rate: 30-50% annually

### Competitive Analysis Framework

When evaluating competitors, assess:

1. **Facility Quality**: Tier level, age, design
2. **Power Infrastructure**: Utility capacity, redundancy
3. **Connectivity**: Carrier count, latency to key endpoints
4. **Pricing**: Rate card, incentives, contract flexibility
5. **Customer Mix**: Concentration, credit quality
6. **Expansion Capacity**: Land, power, permits for growth
7. **Operator Reputation**: Track record, customer satisfaction

### Market Entry Strategies

**Greenfield Development:**
- Full control over design and specifications
- Higher risk, higher potential returns
- Requires significant capital and expertise

**Powered Shell Acquisition:**
- Reduces development timeline
- May limit design flexibility
- Can accelerate market entry

**Existing Facility Acquisition:**
- Immediate cash flow
- May require renovation/upgrade
- Established customer base

**Build-to-Suit:**
- Customer secured before construction
- Lower risk, lower returns
- Requires strong customer relationships`,

    stepByStep: [
      {
        step: 1,
        title: 'Define Target Market Geography',
        description: 'Select metropolitan areas or regions to evaluate based on initial screening criteria',
        duration: '1 week',
        deliverables: ['Target market shortlist'],
        tips: ['Start with markets you understand', 'Consider existing relationships'],
      },
      {
        step: 2,
        title: 'Gather Market Data',
        description: 'Collect supply/demand data, pricing information, and competitive intelligence',
        duration: '2-3 weeks',
        deliverables: ['Market data package'],
        tips: ['Use multiple data sources', 'Validate with local brokers'],
      },
      {
        step: 3,
        title: 'Analyze Supply Pipeline',
        description: 'Track all existing, under construction, and planned facilities in the market',
        duration: '1 week',
        deliverables: ['Supply analysis spreadsheet'],
      },
      {
        step: 4,
        title: 'Segment Customer Demand',
        description: 'Break down demand by customer type, size, and requirements',
        duration: '1-2 weeks',
        deliverables: ['Customer segmentation matrix'],
      },
      {
        step: 5,
        title: 'Build Demand Forecast Model',
        description: 'Create quantitative model projecting absorption and pricing',
        duration: '2 weeks',
        deliverables: ['Demand forecast model'],
        tips: ['Use conservative assumptions', 'Scenario test key variables'],
      },
      {
        step: 6,
        title: 'Validate with Market Participants',
        description: 'Interview brokers, customers, and industry experts to validate findings',
        duration: '1-2 weeks',
        deliverables: ['Interview notes', 'Validation summary'],
      },
      {
        step: 7,
        title: 'Prepare Market Assessment Report',
        description: 'Synthesize all analysis into comprehensive market report',
        duration: '1 week',
        deliverables: ['Final market assessment report'],
      },
    ],

    keyContacts: [
      {
        role: 'Data Center Broker',
        organization: 'JLL, CBRE, Cushman & Wakefield',
        purpose: 'Market intelligence and customer introductions',
      },
      {
        role: 'Industry Analyst',
        organization: 'Gartner, IDC, 451 Research',
        purpose: 'Demand forecasting and trend analysis',
      },
      {
        role: 'Economic Development Agency',
        organization: 'State/Local EDC',
        purpose: 'Incentive programs and site information',
      },
      {
        role: 'Utility Account Manager',
        organization: 'Local electric utility',
        purpose: 'Power availability and pricing',
      },
    ],

    estimatedCosts: {
      total: '$50,000 - $150,000',
      breakdown: [
        { item: 'Market research reports (subscription)', cost: '$15,000 - $50,000' },
        { item: 'Custom market study', cost: '$25,000 - $75,000' },
        { item: 'Broker engagement', cost: '$0 - $10,000' },
        { item: 'Travel and site visits', cost: '$10,000 - $15,000' },
      ],
      notes: 'Costs vary significantly based on scope and use of internal vs external resources',
    },

    timeline: {
      total: '4-6 weeks',
      phases: [
        { phase: 'Data gathering', duration: '2-3 weeks' },
        { phase: 'Analysis', duration: '1-2 weeks' },
        { phase: 'Validation and reporting', duration: '1-2 weeks' },
      ],
      factors: [
        'Availability of market data',
        'Number of markets being evaluated',
        'Internal resource availability',
      ],
    },

    practicalTips: [
      'Build relationships with multiple data center brokers for diverse perspectives',
      'Attend industry events (7x24 Exchange, DCD, Data Center World) to network and gather intelligence',
      'Talk to potential customers early to validate demand assumptions',
      'Consider hiring a consultant with deep market expertise for your first project',
      'Track hyperscale announcements closely - they often signal market direction',
      'Don\'t rely solely on published data - conduct primary research',
      'Visit competing facilities when possible to understand the competitive set',
      'Factor in construction timeline when projecting market conditions at delivery',
      'Consider secondary markets where competition may be less intense',
      'Build scenario models for different market outcomes',
    ],

    commonMistakes: [
      'Overestimating demand based on optimistic projections',
      'Underestimating competitive supply pipeline',
      'Ignoring upcoming market entrants',
      'Failing to segment customer demand properly',
      'Using stale market data',
      'Not validating assumptions with market participants',
      'Assuming pricing will remain stable',
      'Ignoring regulatory or incentive changes',
    ],

    faqs: [
      {
        question: 'How do I get reliable market data without expensive subscriptions?',
        answer: 'Build relationships with data center brokers who can share market insights. Attend industry events for networking and intelligence gathering. Economic development agencies often have useful data. Use SEC filings from public data center REITs for market commentary.',
      },
      {
        question: 'How far in advance should I be looking at market conditions?',
        answer: 'Given typical development timelines of 24-36 months, you should be forecasting 3-5 years out. Consider both current conditions and projected changes in supply, demand, and pricing over your development and lease-up period.',
      },
      {
        question: 'What absorption rate should I assume for a new facility?',
        answer: 'This varies significantly by market and facility type. Wholesale facilities often target 18-24 month lease-up, while retail colocation may take 3-5 years. Pre-leasing can accelerate this significantly. Use conservative assumptions for financial modeling.',
      },
      {
        question: 'How important is hyperscale demand vs enterprise?',
        answer: 'Hyperscale provides large, credit-worthy anchor tenants but at lower margins. Enterprise provides higher margins but smaller deals and longer sales cycles. Most successful projects have a mix. Consider your facility design and operational capabilities.',
      },
      {
        question: 'Should I focus on primary or secondary markets?',
        answer: 'Primary markets have proven demand but intense competition and higher land/power costs. Secondary markets may offer better economics but with less certain demand. Consider your risk tolerance and ability to attract customers to emerging markets.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 1.2: Site Identification & Screening
  // ============================================================================
  {
    id: 'us-dc-1-2',
    phase: 1,
    checkpoint: 2,
    title: 'Site Identification & Screening',
    estimatedDuration: '4-8 weeks',

    overview: `Site identification and screening is the process of finding and evaluating potential locations for your data center based on critical infrastructure requirements. This checkpoint involves developing site selection criteria, identifying candidate sites, and conducting preliminary screening to create a shortlist for detailed evaluation.

The most critical factors for data center sites are power availability, fiber connectivity, and development-ready zoning. Secondary factors include land cost, natural hazard exposure, labor availability, and incentive programs. Sites that fail on any critical factor should be eliminated regardless of other attributes.

Modern data center site selection increasingly considers sustainability factors including access to renewable energy, water availability for cooling, and grid carbon intensity. These factors affect both operational costs and customer requirements for carbon-neutral infrastructure.`,

    objectives: [
      'Define weighted site selection criteria aligned with project requirements',
      'Identify candidate sites through broker networks and direct outreach',
      'Conduct preliminary power availability assessment for each site',
      'Evaluate fiber connectivity options and latency requirements',
      'Screen sites for fatal flaws (zoning, hazards, access)',
      'Create scored shortlist of 3-5 sites for detailed evaluation',
      'Assess incentive opportunities in each jurisdiction',
      'Document site screening rationale and findings',
    ],

    requiredDocuments: [
      {
        name: 'Site Selection Criteria Matrix',
        description: 'Weighted scoring criteria for evaluating candidate sites',
        required: true,
      },
      {
        name: 'Candidate Site Database',
        description: 'Comprehensive list of all sites considered with key attributes',
        required: true,
      },
      {
        name: 'Site Screening Summary',
        description: 'Analysis of each candidate against selection criteria',
        required: true,
      },
      {
        name: 'Preliminary Power Assessment',
        description: 'Initial utility feedback on power availability at each site',
        required: true,
      },
      {
        name: 'Site Visit Reports',
        description: 'Documentation of physical site inspections',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'Uptime Institute Site Selection Guide',
        version: 'Current',
        reference: 'Best practices for data center site evaluation',
        summary: 'Framework for evaluating sites against reliability and resilience criteria',
      },
      {
        title: 'FEMA Flood Maps',
        version: 'Current FIRM',
        reference: 'Flood Insurance Rate Maps',
        summary: 'Official flood zone designations for site risk assessment',
      },
    ],

    risks: [
      {
        title: 'Power Availability',
        description: 'Insufficient utility capacity or long lead times for new service',
        likelihood: 'high',
        impact: 'critical',
        mitigations: [
          'Contact utility early in process for capacity confirmation',
          'Evaluate multiple substations and feed options',
          'Consider sites with existing infrastructure',
          'Assess timeline for utility upgrades if needed',
        ],
      },
      {
        title: 'Natural Hazards',
        description: 'Site exposed to flood, seismic, tornado, or hurricane risk',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Review FEMA flood maps and require flood-free sites',
          'Assess seismic risk using USGS data',
          'Consider historical weather patterns',
          'Evaluate insurance implications of site hazards',
        ],
      },
      {
        title: 'Fiber Connectivity',
        description: 'Limited carrier presence or high build-out costs',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Verify existing fiber routes to site',
          'Contact multiple carriers for service availability',
          'Evaluate latency to key network hubs',
          'Budget for last-mile fiber construction if needed',
        ],
      },
    ],

    detailedContent: `## Site Selection Criteria

### Critical Requirements (Must Have)

**Power:**
- Minimum utility capacity for full build-out
- Reasonable timeline for service (12-24 months)
- Competitive power rates
- Grid reliability history
- Multiple feed options preferred

**Connectivity:**
- Access to multiple fiber carriers
- Acceptable latency to target markets
- Diverse fiber routes available
- Meet-me points within reasonable distance

**Zoning:**
- Data center use permitted or obtainable
- Adequate height and FAR allowances
- Reasonable approval timeline
- Supportive local government

### Secondary Criteria (Preferred)

**Site Characteristics:**
- Adequate size for full build-out
- Appropriate topography (minimal grading)
- Good drainage and no flood risk
- Compatible neighboring uses

**Infrastructure:**
- Road access for heavy equipment
- Water and sewer availability
- Low natural hazard exposure
- Existing site improvements (grading, utilities)

**Economics:**
- Competitive land cost
- Favorable tax environment
- Available incentive programs
- Reasonable labor costs

### Scoring Methodology

Weight criteria based on project priorities:
- Critical factors: Pass/fail screening
- Secondary factors: Scored 1-10
- Calculate weighted total score
- Create ranked shortlist

## Site Sourcing Strategies

### Broker Networks
- Engage 2-3 commercial real estate brokers
- Specify detailed search criteria
- Request off-market opportunities
- Leverage broker relationships with landowners

### Direct Outreach
- Research industrial parks and business centers
- Contact economic development agencies
- Review published land listings
- Identify infill redevelopment opportunities

### Utility Partnerships
- Work with utility economic development teams
- Request sites with available capacity
- Explore utility-owned land opportunities
- Leverage utility incentive programs

## Preliminary Site Assessment

### Desktop Analysis
- Review aerial imagery and maps
- Check zoning and land use
- Assess flood zone status
- Research ownership and sales history

### Utility Inquiry
- Submit preliminary service requests
- Request capacity confirmation letters
- Understand upgrade requirements
- Get preliminary cost estimates

### Site Visit
- Walk the property and surroundings
- Document existing conditions
- Identify potential issues
- Meet with local officials if appropriate`,

    stepByStep: [
      {
        step: 1,
        title: 'Define Selection Criteria',
        description: 'Develop weighted criteria matrix based on project requirements',
        duration: '1 week',
        deliverables: ['Site selection criteria matrix'],
      },
      {
        step: 2,
        title: 'Engage Site Sourcing Team',
        description: 'Brief brokers and begin active site search',
        duration: '1-2 weeks',
        deliverables: ['Broker engagement letters', 'Search criteria packages'],
      },
      {
        step: 3,
        title: 'Compile Candidate Sites',
        description: 'Gather all potential sites meeting basic requirements',
        duration: '2-3 weeks',
        deliverables: ['Candidate site database'],
      },
      {
        step: 4,
        title: 'Conduct Desktop Screening',
        description: 'Eliminate sites with fatal flaws through research',
        duration: '1-2 weeks',
        deliverables: ['Screening elimination summary'],
      },
      {
        step: 5,
        title: 'Request Utility Information',
        description: 'Contact utilities for power availability at shortlisted sites',
        duration: '2-4 weeks',
        deliverables: ['Utility capacity letters'],
      },
      {
        step: 6,
        title: 'Conduct Site Visits',
        description: 'Physically inspect top candidate sites',
        duration: '1-2 weeks',
        deliverables: ['Site visit reports'],
      },
      {
        step: 7,
        title: 'Score and Rank Sites',
        description: 'Apply selection criteria to create final shortlist',
        duration: '1 week',
        deliverables: ['Scored site matrix', 'Shortlist recommendation'],
      },
    ],

    keyContacts: [
      {
        role: 'Commercial Real Estate Broker',
        organization: 'CBRE, JLL, Cushman & Wakefield',
        purpose: 'Site sourcing and market intelligence',
      },
      {
        role: 'Utility Economic Development',
        organization: 'Local electric utility',
        purpose: 'Power availability and incentives',
      },
      {
        role: 'Economic Development Agency',
        organization: 'State/County EDC',
        purpose: 'Site database and incentive programs',
      },
      {
        role: 'Fiber/Network Providers',
        organization: 'Zayo, Lumen, Crown Castle',
        purpose: 'Connectivity assessment',
      },
    ],

    estimatedCosts: {
      total: '$25,000 - $75,000',
      breakdown: [
        { item: 'Broker fees (if paid separately)', cost: '$0 - $25,000' },
        { item: 'Site visit travel', cost: '$10,000 - $25,000' },
        { item: 'Preliminary utility studies', cost: '$5,000 - $15,000' },
        { item: 'Desktop due diligence', cost: '$5,000 - $10,000' },
      ],
      notes: 'Most broker fees paid by seller at transaction; costs here are for search process',
    },

    timeline: {
      total: '4-8 weeks',
      phases: [
        { phase: 'Criteria development', duration: '1 week' },
        { phase: 'Site sourcing', duration: '2-3 weeks' },
        { phase: 'Screening and evaluation', duration: '2-3 weeks' },
        { phase: 'Shortlist finalization', duration: '1 week' },
      ],
    },

    practicalTips: [
      'Start with power - its the hardest constraint to solve',
      'Visit sites in person - photos and maps miss critical details',
      'Talk to neighbors about site history and potential issues',
      'Check multiple utilities if service territories overlap',
      'Consider future expansion needs, not just initial phase',
      'Evaluate multiple sites simultaneously to maintain options',
      'Document why sites were eliminated for future reference',
      'Dont fall in love with one site until due diligence complete',
    ],

    commonMistakes: [
      'Focusing on land cost over infrastructure availability',
      'Not verifying utility capacity early enough',
      'Underestimating fiber build-out costs for remote sites',
      'Ignoring zoning complexity until too late',
      'Selecting single site without backup options',
      'Not considering full build-out requirements',
    ],

    faqs: [
      {
        question: 'How many sites should be on my shortlist?',
        answer: 'Typically 3-5 sites allows adequate comparison while keeping due diligence costs manageable. Have at least 2 viable backups in case primary site falls through.',
      },
      {
        question: 'Should I prioritize greenfield or existing buildings?',
        answer: 'Greenfield offers design flexibility but longer timeline. Existing buildings (powered shells) can accelerate delivery but may constrain design. Consider your timeline requirements and design needs.',
      },
      {
        question: 'How important are incentives in site selection?',
        answer: 'Incentives can be significant (5-15% of project cost) but shouldnt drive site selection over infrastructure fundamentals. A site with better power availability is usually preferable to one with better incentives but power constraints.',
      },
      {
        question: 'What if no sites meet all my criteria?',
        answer: 'Prioritize critical requirements (power, connectivity, zoning) and be flexible on secondary factors. Consider expanding geographic search area or adjusting project parameters.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 1.3: Power Availability Analysis
  // ============================================================================
  {
    id: 'us-dc-1-3',
    phase: 1,
    checkpoint: 3,
    title: 'Power Availability Analysis',
    estimatedDuration: '4-6 weeks',

    overview: `Power availability analysis determines whether adequate electrical capacity exists to serve your data center and at what cost. This is often the most critical factor in site selection, as power constraints can make otherwise attractive sites infeasible or add years to development timelines.

The analysis evaluates the local utility's transmission and distribution infrastructure, identifies the nearest substations with available capacity, determines interconnection requirements and costs, and establishes timeline for service. For large facilities, this may involve detailed system impact studies and coordination with regional transmission organizations.

Power costs typically represent 50-70% of data center operating expenses, making utility rate structures and energy costs critical to long-term financial viability. Understanding power availability also informs decisions about on-site generation, renewable energy integration, and sustainability strategies.`,

    objectives: [
      'Determine utility capacity at candidate sites',
      'Identify required infrastructure upgrades and associated costs',
      'Understand interconnection process and timeline',
      'Evaluate utility rate structures and power costs',
      'Assess grid reliability and redundancy options',
      'Identify renewable energy and PPA opportunities',
      'Evaluate on-site generation requirements',
      'Document power strategy for each candidate site',
    ],

    requiredDocuments: [
      {
        name: 'Utility Capacity Letter',
        description: 'Formal confirmation of available capacity from utility',
        required: true,
      },
      {
        name: 'Preliminary Interconnection Study',
        description: 'Utility analysis of system impacts and required upgrades',
        required: true,
      },
      {
        name: 'Rate Schedule Analysis',
        description: 'Evaluation of applicable rate tariffs and estimated power costs',
        required: true,
      },
      {
        name: 'Power Cost Model',
        description: 'Financial model projecting electricity costs over facility life',
        required: true,
      },
      {
        name: 'Renewable Energy Assessment',
        description: 'Evaluation of on-site and off-site renewable options',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'FERC Order 2023',
        version: '2023',
        reference: 'Interconnection procedures for large generators',
        summary: 'Standardized interconnection study and agreement processes',
      },
      {
        title: 'IEEE 1547',
        version: '2018',
        reference: 'Interconnection of distributed resources',
        summary: 'Technical requirements for grid interconnection',
      },
    ],

    risks: [
      {
        title: 'Capacity Constraints',
        description: 'Insufficient utility capacity requires expensive upgrades or alternative solutions',
        likelihood: 'high',
        impact: 'critical',
        mitigations: [
          'Request capacity confirmation early in site selection',
          'Evaluate multiple substations and circuits',
          'Consider phased build-out matching utility capacity',
          'Assess on-site generation alternatives',
        ],
      },
      {
        title: 'Long Lead Times',
        description: 'Utility infrastructure upgrades delay project timeline',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Start utility engagement as early as possible',
          'Understand utility capital planning cycles',
          'Consider interim solutions during construction',
          'Negotiate milestones and commitments',
        ],
      },
      {
        title: 'Cost Escalation',
        description: 'Interconnection costs exceed initial estimates',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Get detailed cost estimates before site commitment',
          'Include contingency in project budget',
          'Negotiate cost sharing with utility',
          'Explore alternative feed configurations',
        ],
      },
    ],

    detailedContent: `## Understanding Utility Infrastructure

### Transmission vs Distribution

**Transmission (69kV+):**
- Long-distance bulk power delivery
- Connects power plants to substations
- Higher reliability but more complex interconnection
- Required for loads above ~50MW typically

**Distribution (4kV-35kV):**
- Local power delivery to customers
- More readily available for smaller loads
- Lower interconnection costs typically
- May have capacity limitations

### Substation Capacity

Key factors determining available capacity:
- Transformer ratings and loading
- Circuit capacity and configuration
- Existing customer loads
- Planned load growth in area
- Upgrade potential and timeline

### Grid Reliability Metrics

**SAIDI**: System Average Interruption Duration Index
**SAIFI**: System Average Interruption Frequency Index
**Request 5-year historical data from utility**

## Interconnection Process

### Small Generator (<20MW typically)

1. Submit application with load data
2. Utility conducts feasibility study (2-4 weeks)
3. Receive cost estimate and timeline
4. Execute service agreement
5. Construction and energization

### Large Generator (>20MW or transmission)

1. Submit interconnection request
2. Feasibility study (45-60 days)
3. System impact study (90-180 days)
4. Facilities study (90-180 days)
5. Interconnection agreement negotiation
6. Construction (12-36+ months)

### Timeline Considerations

Current market conditions have extended timelines:
- Distribution service: 12-24 months typical
- New substation: 24-48 months
- Transmission upgrades: 36-60+ months
- Plan accordingly and start early

## Power Cost Analysis

### Rate Components

**Demand Charges ($/kW/month):**
- Based on peak demand
- Often largest component for data centers
- May have ratchet provisions

**Energy Charges ($/kWh):**
- Based on actual consumption
- May vary by time of use
- Includes fuel adjustment clauses

**Other Charges:**
- Transmission/distribution riders
- Renewable energy fees
- Regulatory surcharges

### Cost Optimization Strategies

- Negotiate large power contracts
- Evaluate direct access options
- Consider time-of-use optimization
- Explore economic development rates
- Evaluate on-site generation economics`,

    stepByStep: [
      {
        step: 1,
        title: 'Identify Serving Utilities',
        description: 'Determine which utilities serve candidate sites',
        duration: '1 week',
        deliverables: ['Utility service area map'],
      },
      {
        step: 2,
        title: 'Submit Load Data',
        description: 'Provide preliminary load requirements to utilities',
        duration: '1 week',
        deliverables: ['Load letter to utilities'],
      },
      {
        step: 3,
        title: 'Request Capacity Information',
        description: 'Obtain capacity availability and preliminary cost estimates',
        duration: '2-4 weeks',
        deliverables: ['Utility capacity responses'],
      },
      {
        step: 4,
        title: 'Analyze Rate Structures',
        description: 'Review applicable tariffs and model power costs',
        duration: '1-2 weeks',
        deliverables: ['Rate analysis', 'Power cost model'],
      },
      {
        step: 5,
        title: 'Evaluate Reliability',
        description: 'Review historical outage data and redundancy options',
        duration: '1 week',
        deliverables: ['Reliability assessment'],
      },
      {
        step: 6,
        title: 'Document Power Strategy',
        description: 'Summarize findings and recommendations for each site',
        duration: '1 week',
        deliverables: ['Power availability report'],
      },
    ],

    keyContacts: [
      {
        role: 'Utility Account Manager',
        organization: 'Local electric utility',
        purpose: 'Primary point of contact for service requests',
      },
      {
        role: 'Utility Planning Engineer',
        organization: 'Local electric utility',
        purpose: 'Technical capacity and interconnection questions',
      },
      {
        role: 'Energy Consultant',
        organization: 'Specialized energy advisory firm',
        purpose: 'Rate analysis and procurement strategy',
      },
      {
        role: 'RTO/ISO',
        organization: 'Regional transmission organization',
        purpose: 'Transmission interconnection (large loads)',
      },
    ],

    estimatedCosts: {
      total: '$10,000 - $100,000 (studies only)',
      breakdown: [
        { item: 'Feasibility studies', cost: '$5,000 - $25,000' },
        { item: 'System impact study', cost: '$25,000 - $75,000' },
        { item: 'Energy consulting', cost: '$10,000 - $25,000' },
        { item: 'Facilities study', cost: '$25,000 - $100,000' },
      ],
      notes: 'Actual interconnection construction costs can be $5M-$50M+ depending on required upgrades',
    },

    timeline: {
      total: '4-6 weeks for initial analysis; 6-18 months for formal studies',
      phases: [
        { phase: 'Initial utility outreach', duration: '2-4 weeks' },
        { phase: 'Capacity confirmation', duration: '2-4 weeks' },
        { phase: 'Formal interconnection studies', duration: '6-12 months' },
        { phase: 'Agreement negotiation', duration: '2-3 months' },
      ],
    },

    practicalTips: [
      'Contact utilities before signing any purchase agreements',
      'Request capacity letters in writing - verbal commitments mean nothing',
      'Understand the difference between available and committed capacity',
      'Get timeline commitments as well as cost estimates',
      'Evaluate dual-feed options for reliability',
      'Consider phased development matching utility capacity',
      'Build relationships with utility planning teams',
      'Understand utility capital planning cycles and budget timing',
    ],

    commonMistakes: [
      'Assuming power is available without verification',
      'Underestimating interconnection timeline',
      'Not budgeting adequately for utility upgrades',
      'Ignoring rate structure impact on operating costs',
      'Starting utility engagement too late in process',
      'Not considering on-site generation alternatives',
    ],

    faqs: [
      {
        question: 'How long does utility interconnection take?',
        answer: 'Distribution service typically 12-24 months. New substations 24-48 months. Transmission upgrades 36-60+ months. Start utility engagement immediately upon identifying candidate sites.',
      },
      {
        question: 'Who pays for utility upgrades?',
        answer: 'Generally the customer pays for dedicated facilities and contributes to shared upgrades. Utilities may offer credits against future revenue. Negotiate aggressively - cost allocation varies significantly.',
      },
      {
        question: 'What power capacity should I request?',
        answer: 'Request full build-out capacity even if building in phases. Getting incremental capacity later is often harder than initial request. Allow for load growth and ensure headroom.',
      },
      {
        question: 'Should I consider on-site generation as primary power?',
        answer: 'On-site generation can solve capacity constraints but adds operational complexity and may face environmental permitting challenges. Most commonly used for backup power, not primary service.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 1.4: Network Connectivity Assessment
  // ============================================================================
  {
    id: 'us-dc-1-4',
    phase: 1,
    checkpoint: 4,
    title: 'Network Connectivity Assessment',
    estimatedDuration: '3-4 weeks',

    overview: `Network connectivity assessment evaluates the fiber infrastructure and carrier availability at candidate sites to ensure adequate bandwidth and latency for your data center's target applications. For colocation facilities, carrier-neutral connectivity is essential to attract diverse customer bases.

The assessment identifies existing fiber routes serving the area, evaluates latency to key network hubs and end users, determines carrier presence and service options, and estimates costs for last-mile connectivity if needed. Sites near major fiber routes and carrier hotels have significant advantages.

Modern data center connectivity requirements are evolving with AI/ML workloads requiring high-bandwidth, low-latency interconnections between facilities. Understanding both current and future connectivity requirements helps ensure sites can support emerging applications.`,

    objectives: [
      'Map existing fiber infrastructure serving candidate sites',
      'Identify carriers with presence in the area',
      'Evaluate latency to major network hubs and end-user markets',
      'Determine costs for last-mile fiber construction if needed',
      'Assess diverse path options for redundancy',
      'Understand carrier-neutral facility requirements',
      'Evaluate interconnection options with cloud providers',
      'Document connectivity strategy for each site',
    ],

    requiredDocuments: [
      {
        name: 'Fiber Route Survey',
        description: 'Map of existing fiber routes and carrier facilities in the area',
        required: true,
      },
      {
        name: 'Carrier Availability Matrix',
        description: 'Summary of carriers serving each candidate site',
        required: true,
      },
      {
        name: 'Latency Analysis',
        description: 'Round-trip latency measurements to key network points',
        required: true,
      },
      {
        name: 'Last-Mile Cost Estimates',
        description: 'Quotes for fiber construction to reach existing routes',
        required: false,
      },
      {
        name: 'Connectivity Strategy',
        description: 'Recommended approach for each candidate site',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'TIA-942',
        version: '2017',
        reference: 'Telecommunications Infrastructure Standard for Data Centers',
        summary: 'Defines requirements for entrance rooms, pathways, and network infrastructure',
      },
      {
        title: 'BICSI Data Center Design',
        version: '4th Edition',
        reference: 'BICSI-002',
        summary: 'Comprehensive data center design and implementation standards',
      },
    ],

    risks: [
      {
        title: 'Limited Carrier Presence',
        description: 'Few carriers serving the area limits customer options and increases costs',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Verify carrier presence before site commitment',
          'Evaluate cost to attract new carriers',
          'Consider carrier-neutral facility model',
          'Assess demand to justify carrier investment',
        ],
      },
      {
        title: 'Latency Limitations',
        description: 'Distance from network hubs creates latency issues for some applications',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Measure latency to key endpoints',
          'Understand customer latency requirements',
          'Consider edge deployment strategy',
          'Evaluate proximity to cloud on-ramps',
        ],
      },
      {
        title: 'Single Point of Failure',
        description: 'Lack of diverse fiber routes creates reliability risk',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Map all fiber entry points and routes',
          'Require physically diverse paths',
          'Consider wireless backup options',
          'Evaluate self-healing ring availability',
        ],
      },
    ],

    detailedContent: `## Connectivity Infrastructure

### Fiber Types

**Lit Services:**
- Carrier provides wavelengths or bandwidth
- Pay per Mbps/Gbps
- Lower capital but higher operating cost
- Carrier manages equipment

**Dark Fiber:**
- Customer leases physical fiber strands
- Customer provides transmission equipment
- Higher capital but lower per-bit cost
- Maximum control and scalability

**Wavelength Services:**
- Dedicated wavelengths on carrier network
- Fixed capacity increments
- Good for point-to-point connections
- Lower latency than shared services

### Carrier Categories

**Tier 1 Carriers:**
- Global networks with extensive peering
- AT&T, Verizon, Lumen, Zayo
- Typically anchor tenants in new facilities

**Regional Carriers:**
- Strong presence in specific markets
- Often competitive pricing
- May have unique routes

**Dark Fiber Providers:**
- Crown Castle, Zayo, regional providers
- Lease raw fiber infrastructure
- Important for long-term cost optimization

### Meet-Me Room Design

**Carrier-Neutral Model:**
- Open access for all carriers
- Cross-connect fees for revenue
- Attracts diverse customer base
- Industry standard for colocation

**Key Design Considerations:**
- Adequate space for carrier equipment
- Diverse entry points (minimum 2)
- Scalable cable management
- Security and access control

## Latency Considerations

### Latency Targets by Application

| Application | Target Latency |
|------------|---------------|
| Financial trading | <1ms |
| Real-time gaming | <20ms |
| Video conferencing | <100ms |
| Web applications | <100ms |
| Batch processing | Flexible |

### Measuring Latency

- Request traceroute data from carriers
- Conduct ping tests during site visits
- Consider time-of-day variations
- Evaluate both average and tail latency`,

    stepByStep: [
      {
        step: 1,
        title: 'Map Existing Infrastructure',
        description: 'Research fiber routes and carrier facilities in target area',
        duration: '1 week',
        deliverables: ['Fiber infrastructure map'],
      },
      {
        step: 2,
        title: 'Contact Carriers',
        description: 'Reach out to potential carriers for service availability',
        duration: '1-2 weeks',
        deliverables: ['Carrier availability responses'],
      },
      {
        step: 3,
        title: 'Measure Latency',
        description: 'Conduct latency tests to key network endpoints',
        duration: '1 week',
        deliverables: ['Latency test results'],
      },
      {
        step: 4,
        title: 'Get Last-Mile Quotes',
        description: 'Request construction costs for sites not on existing routes',
        duration: '1-2 weeks',
        deliverables: ['Last-mile cost estimates'],
      },
      {
        step: 5,
        title: 'Evaluate Diversity',
        description: 'Assess path diversity options for each site',
        duration: '1 week',
        deliverables: ['Diversity assessment'],
      },
      {
        step: 6,
        title: 'Document Strategy',
        description: 'Summarize connectivity findings and recommendations',
        duration: '1 week',
        deliverables: ['Connectivity assessment report'],
      },
    ],

    keyContacts: [
      {
        role: 'Fiber Carriers',
        organization: 'Zayo, Lumen, Crown Castle, regional providers',
        purpose: 'Service availability and pricing',
      },
      {
        role: 'Network Consultants',
        organization: 'Specialized network design firms',
        purpose: 'Infrastructure assessment and design',
      },
      {
        role: 'Cloud Providers',
        organization: 'AWS, Azure, GCP direct connect teams',
        purpose: 'Cloud on-ramp requirements',
      },
    ],

    estimatedCosts: {
      total: '$10,000 - $50,000 (assessment only)',
      breakdown: [
        { item: 'Fiber route survey', cost: '$5,000 - $15,000' },
        { item: 'Carrier outreach and quotes', cost: '$0 - $5,000' },
        { item: 'Network consulting', cost: '$5,000 - $20,000' },
        { item: 'Latency testing', cost: '$2,000 - $10,000' },
      ],
      notes: 'Last-mile fiber construction can cost $50-200 per foot depending on terrain',
    },

    timeline: {
      total: '3-4 weeks',
      phases: [
        { phase: 'Infrastructure mapping', duration: '1 week' },
        { phase: 'Carrier outreach', duration: '1-2 weeks' },
        { phase: 'Assessment and documentation', duration: '1-2 weeks' },
      ],
    },

    practicalTips: [
      'Proximity to carrier hotels significantly improves connectivity options',
      'Verify fiber route diversity - carriers often share conduit',
      'Consider long-term dark fiber economics vs lit services',
      'Plan meet-me room for 2x initial carrier count',
      'Cloud on-ramps becoming increasingly important for customers',
      'Latency matters more than bandwidth for many applications',
    ],

    commonMistakes: [
      'Assuming fiber availability without verification',
      'Underestimating last-mile construction costs',
      'Not verifying physical route diversity',
      'Ignoring latency requirements for target customers',
      'Building inadequate meet-me room capacity',
    ],

    faqs: [
      {
        question: 'How many carriers should serve my data center?',
        answer: 'For colocation, target minimum 5-10 carriers at opening, growing over time. Enterprise facilities may need only 2-3 for diversity. More carriers attract more customers.',
      },
      {
        question: 'Is dark fiber or lit service better?',
        answer: 'Dark fiber has lower long-term cost per bit but requires capital investment in optical equipment. For large, stable traffic volumes, dark fiber typically wins. For smaller or variable needs, lit services provide flexibility.',
      },
      {
        question: 'How important is cloud connectivity?',
        answer: 'Increasingly critical. Direct connect to major cloud providers (AWS, Azure, GCP) is expected by many customers. Proximity to cloud on-ramps or ability to offer direct cloud connections adds significant value.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 1.5: Preliminary Financial Modeling
  // ============================================================================
  {
    id: 'us-dc-1-5',
    phase: 1,
    checkpoint: 5,
    title: 'Preliminary Financial Modeling',
    estimatedDuration: '3-4 weeks',

    overview: `Preliminary financial modeling validates the economic viability of data center development at candidate sites before committing significant capital to detailed due diligence. This checkpoint involves developing pro forma projections for construction costs, operating expenses, and revenue to determine expected returns.

The financial model should capture site-specific factors including land cost, power pricing, construction costs, and incentive values while applying consistent assumptions for market rents, absorption rates, and operating margins. Sensitivity analysis helps understand which variables most impact returns.

Data center economics are highly sensitive to power costs (50-70% of OpEx), construction costs ($8-15M per MW), and lease-up timing. Understanding these drivers helps prioritize sites and structure deals appropriately.`,

    objectives: [
      'Develop pro forma financial model for each candidate site',
      'Estimate total development cost including land, construction, and soft costs',
      'Project operating expenses with site-specific power costs',
      'Model revenue based on market rents and absorption assumptions',
      'Calculate key return metrics (IRR, cash-on-cash, equity multiple)',
      'Conduct sensitivity analysis on key variables',
      'Compare sites on risk-adjusted return basis',
      'Support site selection and investment decisions',
    ],

    requiredDocuments: [
      {
        name: 'Development Pro Forma',
        description: 'Detailed financial model projecting costs, revenues, and returns',
        required: true,
      },
      {
        name: 'Construction Cost Estimate',
        description: 'Preliminary estimate of hard and soft construction costs',
        required: true,
      },
      {
        name: 'Operating Budget',
        description: 'Projected annual operating expenses by category',
        required: true,
      },
      {
        name: 'Sensitivity Analysis',
        description: 'Impact analysis of key variable changes on returns',
        required: true,
      },
      {
        name: 'Site Comparison Matrix',
        description: 'Side-by-side comparison of financial metrics by site',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'Uptime Institute Cost Model',
        version: 'Current',
        reference: 'Industry benchmark for data center costs',
        summary: 'Framework for estimating construction and operating costs by tier level',
      },
    ],

    risks: [
      {
        title: 'Cost Overruns',
        description: 'Actual construction costs exceed preliminary estimates',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Use current market data for cost estimates',
          'Include adequate contingency (15-25%)',
          'Validate with contractor input where possible',
          'Track cost trends and update regularly',
        ],
      },
      {
        title: 'Revenue Shortfall',
        description: 'Slower absorption or lower rents than projected',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Use conservative absorption assumptions',
          'Validate rents with market data',
          'Model downside scenarios',
          'Consider pre-leasing strategies',
        ],
      },
      {
        title: 'Power Cost Volatility',
        description: 'Energy prices increase beyond projections',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Model power cost sensitivity',
          'Consider PPA or hedging strategies',
          'Pass through provisions in leases',
          'Invest in efficiency measures',
        ],
      },
    ],

    detailedContent: `## Financial Model Structure

### Development Costs

**Land:**
- Purchase price or ground rent
- Closing costs
- Due diligence expenses

**Hard Costs:**
- Site work and civil
- Building shell
- MEP infrastructure
- Data center fit-out

**Soft Costs:**
- Design and engineering (8-12%)
- Permits and fees
- Legal and accounting
- Project management
- Financing costs
- Contingency (15-25%)

### Operating Expenses

**Power (50-70% of OpEx):**
- Utility charges (demand + energy)
- Power distribution losses
- Pass-through vs absorbed costs

**Labor (15-25%):**
- Critical facilities engineers
- Security personnel
- Management

**Maintenance (10-15%):**
- HVAC and electrical maintenance
- Generator service
- Building maintenance

**Other (5-10%):**
- Insurance
- Property taxes
- Administrative

### Revenue Model

**Revenue Streams:**
- Monthly recurring charges ($/kW)
- Cross-connect fees
- Remote hands services
- Power pass-through margin

**Key Assumptions:**
- Stabilized rental rate ($/kW/month)
- Absorption timeline (months to stabilization)
- Vacancy/collection loss (3-5%)
- Annual escalation (2-3%)

## Key Metrics

### Return Metrics

**Unlevered IRR:**
- Return on total project cost
- Ignores financing structure
- Useful for project comparison

**Levered IRR:**
- Return on equity investment
- Reflects actual investor returns
- Sensitive to leverage and terms

**Cash-on-Cash:**
- Annual cash return on equity
- Important for income investors
- Varies by project phase

**Equity Multiple:**
- Total distributions / equity invested
- Measures total return
- Typically target 2.0x+ over hold

### Industry Benchmarks

| Metric | Typical Range |
|--------|---------------|
| Development yield | 8-12% |
| Stabilized cap rate | 5-7% |
| Construction cost | $8-15M/MW |
| Operating margin | 40-60% |`,

    stepByStep: [
      {
        step: 1,
        title: 'Gather Cost Inputs',
        description: 'Compile site-specific cost data for each candidate',
        duration: '1 week',
        deliverables: ['Cost input assumptions'],
      },
      {
        step: 2,
        title: 'Build Financial Model',
        description: 'Develop pro forma model with standard structure',
        duration: '1 week',
        deliverables: ['Excel financial model'],
      },
      {
        step: 3,
        title: 'Input Site-Specific Data',
        description: 'Populate model with data for each candidate site',
        duration: '1 week',
        deliverables: ['Site-specific models'],
      },
      {
        step: 4,
        title: 'Conduct Sensitivity Analysis',
        description: 'Test key variable impacts on returns',
        duration: '1 week',
        deliverables: ['Sensitivity tables and charts'],
      },
      {
        step: 5,
        title: 'Compare and Recommend',
        description: 'Rank sites and develop investment recommendation',
        duration: '1 week',
        deliverables: ['Site comparison matrix', 'Investment memo'],
      },
    ],

    keyContacts: [
      {
        role: 'Cost Estimator',
        organization: 'General contractor or cost consultant',
        purpose: 'Construction cost estimates',
      },
      {
        role: 'Investment Analyst',
        organization: 'Internal finance team or advisor',
        purpose: 'Financial modeling and analysis',
      },
      {
        role: 'Market Research',
        organization: 'Data center broker or research firm',
        purpose: 'Market rents and absorption data',
      },
    ],

    estimatedCosts: {
      total: '$15,000 - $50,000',
      breakdown: [
        { item: 'Preliminary cost estimate', cost: '$10,000 - $25,000' },
        { item: 'Financial modeling', cost: '$5,000 - $15,000' },
        { item: 'Market data and research', cost: '$0 - $10,000' },
      ],
      notes: 'Costs vary based on internal capabilities and complexity of analysis',
    },

    timeline: {
      total: '3-4 weeks',
      phases: [
        { phase: 'Data gathering', duration: '1 week' },
        { phase: 'Model development', duration: '1-2 weeks' },
        { phase: 'Analysis and documentation', duration: '1 week' },
      ],
    },

    practicalTips: [
      'Use current construction cost data - costs change rapidly',
      'Power costs drive long-term economics more than construction costs',
      'Model conservative absorption - most projects lease slower than planned',
      'Include adequate contingency - data center projects rarely under-run budget',
      'Validate rents with recent comparable transactions',
      'Consider exit cap rate sensitivity on terminal value',
      'Model both wholesale and retail scenarios if applicable',
    ],

    commonMistakes: [
      'Using outdated construction cost data',
      'Overly aggressive absorption assumptions',
      'Underestimating soft costs and contingency',
      'Ignoring power cost variability',
      'Not modeling downside scenarios',
      'Comparing levered returns across different capital structures',
    ],

    faqs: [
      {
        question: 'What returns should I target for data center development?',
        answer: 'Typical unlevered IRR targets are 10-15% for development, with levered returns of 15-25%. Core/stabilized assets trade at 5-7% cap rates. Returns vary by risk level and market.',
      },
      {
        question: 'How much contingency should I include?',
        answer: 'For preliminary estimates, 20-25% contingency is appropriate. This can reduce to 10-15% as design progresses and costs are better defined. Never eliminate contingency entirely.',
      },
      {
        question: 'How do I estimate construction costs without detailed design?',
        answer: 'Use $/MW benchmarks from recent comparable projects. Current market is roughly $8-12M/MW for shell+core and $12-15M/MW for fully fitted. Adjust for local conditions and tier level.',
      },
      {
        question: 'Should I model incentives in my base case?',
        answer: 'Model incentives separately from base case returns. Show both with and without incentives to understand true project economics. Some investors view incentives as bonus rather than underwriting assumption.',
      },
    ],
  },
];

export default PHASE_1_CHECKPOINTS;
