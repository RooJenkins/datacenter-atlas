import { WalkthroughCheckpoint } from '../../../../types/index';

export const RHODE_ISLAND_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'rhode-island-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Rhode Island',
  estimatedDuration: '18-24 months',
  overview: `Rhode Island, despite being the smallest US state by area, offers unique advantages for data center development including competitive incentive programs, proximity to Boston and Providence markets, improving renewable energy profile, and streamlined permitting compared to neighboring Massachusetts. The state operates within ISO New England with electricity rates moderate for the region (13-15 cents/kWh). Rhode Island's Rebuild Rhode Island Tax Credit program provides nation-leading 30% tax credit on qualified development costs, making economics compelling despite small size. Governor Daniel McKee (Democrat) emphasizes economic development with Commerce RI offering aggressive recruitment. Primary regulatory oversight from Rhode Island Department of Environmental Management (DEM) and Energy Facility Siting Board for large projects. Rhode Island's challenges include very limited land availability, smallest workforce in region, aging infrastructure requiring upgrades, and environmental constraints (Narragansett Bay protection, wetlands, historic preservation). The state's Block Island Wind Farm demonstrates renewable energy commitment. Best suited for smaller facilities (10-30 MW) serving southern New England market, colocation providers, or edge deployments.`,
  objectives: [
    'Leverage Rebuild Rhode Island Tax Credit (30% of qualified costs)',
    'Navigate Energy Facility Siting Board process for facilities >40 MW thermal',
    'Understand DEM environmental permitting including Freshwater Wetlands Act',
    'Assess utility landscape dominated by National Grid with limited alternatives',
    'Evaluate limited industrial land availability in small state',
    'Plan workforce strategy in smallest state population with Providence and URI partnerships',
    'Navigate municipal approvals in state with strong home rule tradition',
    'Understand Narragansett Bay protection requirements and stormwater standards'
  ],
  requiredDocuments: [
    {
      name: 'Energy Facility Siting Board Application',
      description: 'Required for facilities with thermal output >40 MW (backup generators). Comprehensive review of environmental, community, and economic impacts. Administered by EFSB.',
      required: false
    },
    {
      name: 'DEM Freshwater Wetlands Permit',
      description: 'Required for any activities within 200 ft (riverbank wetlands) or 100 ft (other wetlands) of jurisdictional wetlands. Rhode Island has strict wetlands protection.',
      required: true
    },
    {
      name: 'DEM Water Quality Certification',
      description: 'Required for projects with federal permits (Section 404, Section 10). Rhode Island reviews for state water quality standards compliance.',
      required: true
    },
    {
      name: 'Air Pollution Control Permit',
      description: 'Required from DEM for backup generators. Rhode Island part of Northeast Ozone Transport Region with strict standards.',
      required: true
    },
    {
      name: 'Rhode Island Pollutant Discharge Elimination System (RIPDES) Permit',
      description: 'Required for stormwater discharge. Enhanced requirements for Narragansett Bay watershed.',
      required: true
    },
    {
      name: 'Local Zoning and Development Plan Review',
      description: 'Municipal planning board and zoning board approvals. Rhode Island municipalities have strong home rule authority.',
      required: true
    },
    {
      name: 'Building Permit',
      description: 'State building code enforced at local level. Commercial buildings require plan review.',
      required: true
    }
  ],
  technicalStandards: [
    {
      title: 'Rhode Island State Building Code',
      version: '2018 IBC/IRC with RI amendments',
      reference: 'RI Building Code Commission',
      summary: 'Based on 2018 International Building Code with Rhode Island modifications. Enforced at municipal level. Energy code based on 2018 IECC.',
      organization: 'RI Building Code Standards Committee',
      mandatory: true
    },
    {
      title: 'DEM Stormwater Design and Installation Rules',
      version: '2015',
      reference: 'RI DEM Stormwater Manual',
      summary: 'Comprehensive stormwater management standards. Enhanced requirements for Narragansett Bay watershed for nitrogen and phosphorus reduction.',
      organization: 'RI Department of Environmental Management',
      mandatory: true
    },
    {
      title: 'Freshwater Wetlands Rules',
      version: 'Current',
      reference: 'RIDEM Freshwater Wetlands Rules',
      summary: 'Protects freshwater wetlands with 200-ft (riverbank) or 100-ft (other) buffer zones. Avoidance preferred, strict mitigation requirements.',
      organization: 'RI Department of Environmental Management',
      mandatory: true
    },
    {
      title: 'ISO New England Operating Procedures',
      version: 'Current',
      reference: 'ISO-NE Tariff',
      summary: 'Regional grid reliability and interconnection standards. Large loads participate in capacity and energy markets.',
      url: 'https://www.iso-ne.com',
      organization: 'ISO New England',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Severely Limited Land Availability',
      description: 'Rhode Island is smallest state (1,214 sq mi) with highest population density in New England. Industrial-zoned land extremely limited. Competing uses for scarce land (housing, commercial, conservation). Brownfield sites most realistic option.',
      likelihood: 'high',
      impact: 'critical',
      mitigations: [
        'Focus on brownfield redevelopment (incentives available, numerous sites)',
        'Consider smaller footprint, multi-story designs',
        'Evaluate sites in former industrial areas (Providence, Pawtucket, Warwick)',
        'Work with Commerce RI for site identification assistance',
        'Consider shared infrastructure with existing industrial users',
        'Smaller facility sizing (10-30 MW vs 50+ MW)'
      ],
      category: 'regulatory',
      costImpact: 'Land scarcity drives prices to $150-400K/acre'
    },
    {
      title: 'Very Limited Workforce',
      description: 'Rhode Island smallest population in New England (~1.1M). Limited tech sector outside Providence. Competition from Boston, Hartford, NYC for talent. Brain drain to larger markets.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Site within Providence metro for workforce access',
        'Partnerships with University of Rhode Island, Brown, Rhode Island College',
        'Recruitment from Boston/NYC with lower cost of living pitch',
        'Premium compensation competitive with larger markets',
        'Remote work options where feasible',
        'Training programs with Community College of Rhode Island',
        'Quality of life marketing (coastal location, culture)'
      ],
      category: 'operational',
      costImpact: '$2-4M enhanced recruitment and training'
    },
    {
      title: 'Aging Infrastructure and Capacity Constraints',
      description: 'National Grid infrastructure built for declining industrial base, now stressed by growth. Limited transmission capacity. Substation upgrades common. Natural gas constraints affect backup power.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Early National Grid engagement (18+ months)',
        'Site near existing industrial load and substations',
        'Budget for transmission upgrades ($5-15M)',
        'Consider distributed/modular approach vs single large facility',
        'Fuel oil backup generators if natural gas unavailable',
        'Energy efficiency to minimize load (target PUE <1.3)'
      ],
      category: 'technical',
      costImpact: '$5-15M for infrastructure upgrades'
    },
    {
      title: 'Environmental Constraints',
      description: 'Narragansett Bay watershed protection (nutrient reduction), extensive wetlands, coastal development restrictions, contaminated brownfield sites common.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Comprehensive environmental due diligence',
        'Closed-loop cooling to minimize water use and discharge',
        'Advanced stormwater treatment for nutrient reduction',
        'Wetlands avoidance during site selection',
        'Brownfield liability assessment and protections',
        'Phase II ESA for all sites given industrial history'
      ],
      category: 'regulatory',
      costImpact: '$500K-2M environmental compliance and remediation'
    },
    {
      title: 'Municipal Politics and Community Opposition',
      description: 'Small state means intense scrutiny. Community opposition can mobilize quickly. Historic preservation interests strong. Environmental groups active on Narragansett Bay issues.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Early community engagement and transparency',
        'Local benefits emphasis (jobs, tax revenue for small communities)',
        'Environmental stewardship demonstration',
        'Work with Commerce RI for political relationships',
        'Consider communities with existing industrial base',
        'High-quality design respecting local character'
      ],
      category: 'regulatory',
      costImpact: '6-12 month delay potential'
    }
  ],
  detailedContent: `# Data Center Development in Rhode Island: Comprehensive Guide

## Regulatory Environment - Streamlined Compared to MA

Rhode Island offers significantly faster permitting than Massachusetts despite similar environmental standards. No state-level comprehensive environmental review equivalent to MEPA. Permitting project-specific through RI DEM.

### Energy Facility Siting Board (EFSB)
Potential trigger for large data centers. EFSB jurisdiction: facilities with **thermal output >40 MW**. Large backup generator installations may trigger. Review includes:
- Environmental impacts
- Energy needs and alternatives
- Community effects
- Economic impacts

**Timeline**: 9-12 months if triggered. However, most data centers structure to avoid threshold.

### Department of Environmental Management (DEM)
Primary environmental regulator administering:
- Freshwater Wetlands Act
- Water Quality Certification
- RIPDES (stormwater/wastewater)
- Air pollution control
- Waste management

DEM permitting typically 6-9 months vs 18-24 in Massachusetts. Pre-application meetings encouraged.

### Municipal Approvals
Rhode Island municipalities have strong home rule. Planning boards control development approvals. Zoning boards issue special permits. Process 3-6 months typical for commercial projects.

## Rebuild Rhode Island Tax Credit - Nation-Leading Incentive

Rhode Island's flagship economic development program offers **30% tax credit** on qualified development costs, among most generous in nation.

**Key Features**:
- 30% tax credit on hard and soft costs (construction, equipment, professional fees)
- Minimum project: $5M investment and 10 full-time jobs
- Transferable (can sell to other RI taxpayers if can't use)
- Competitive application to Commerce RI
- Performance-based with milestones

**Example**: $100M data center could receive $30M tax credit over project life.

**Additional Criteria**:
- Demonstration of economic benefit to Rhode Island
- "But for" test - project wouldn't proceed without incentive
- Compliance with prevailing wage for construction
- LEED certification or equivalent preferred

### Other Incentives
- **Sales Tax Exemption**: Manufacturing and data processing equipment exempt from 7% sales tax
- **Qualified Jobs Incentive**: $2,500-7,500 per employee for 10 years (new jobs)
- **Exemption from Business Corporation Tax**: First-year incentive for qualifying businesses
- **I-195 Redevelopment District**: Special tax incentives for parcels in Providence district

## Utility Landscape - National Grid Dominant

### National Grid
Sole electric utility serving all of Rhode Island. UK-owned, also serves Massachusetts.

**Characteristics**:
- Complete state coverage
- Rates: 13-15 ¢/kWh for large commercial (mid-range for New England)
- Infrastructure generally adequate in Providence metro, limited in rural areas
- Aging infrastructure with ongoing upgrades
- Natural gas distribution also under National Grid (limited capacity)

**Interconnection**: ISO-NE standard process, 12-18 months for large loads. National Grid large customer team supports interconnection.

### ISO New England Market Participation
Rhode Island fully integrated into ISO-NE:
- Forward Capacity Market (FCM) participation for demand response
- Energy market participation
- Ancillary services opportunities
- Renewable energy procurement through regional market

### Renewable Energy Profile
**Current Mix** (~90% natural gas, limited in-state generation):
- Block Island Wind Farm (30 MW offshore) - first US offshore wind
- Limited solar (growing under Renewable Energy Standard)
- No large hydro or biomass

**Renewable Energy Standard**: 38% renewable by 2035 with annual increases. Large customers can participate through RECs or PPAs.

**Offshore Wind Pipeline**: Multiple projects planned (South Fork Wind, Revolution Wind). Rhode Island committed to renewable energy transition.

**Implication**: Data centers can procure renewable energy through regional market or PPAs. Block Island wind demonstrates state commitment to clean energy.

## Political Climate - Pro-Business Democrat

### Governor Daniel McKee (Democrat)
Assumed office 2021, elected 2022. Former CEO/businessman with pro-economic development approach:
- Emphasis on business growth and job creation
- Infrastructure investment priority
- Workforce development initiatives
- Balanced approach to environmental protection and economic growth

### Democratic Legislature
General Assembly (House and Senate) controlled by Democrats. Priorities:
- Economic development (especially post-COVID recovery)
- Renewable energy transition
- Workforce development
- Infrastructure modernization

**Commerce RI** actively recruits businesses with competitive incentive packages. State recognizes need for economic diversification beyond traditional sectors.

### Small State Dynamics
Rhode Island's small size creates unique political environment:
- Direct access to senior officials and legislators
- Relationships matter significantly
- Decisions can move quickly with support
- But opposition can mobilize rapidly
- State economic development as jobs creator valued

## Limited Land and Infrastructure

### Land Availability Challenge
Rhode Island extremely limited industrial land:
- Population density 1,061/sq mi (2nd highest US)
- Protected land (forests, parks, conservation)
- Residential development pressure
- Coastal restrictions

**Realistic Options**:
1. **Brownfield sites**: Former industrial properties in Providence, Pawtucket, Warwick, Woonsocket. Numerous opportunities with tax credits and liability protections.
2. **Industrial parks**: Limited availability, competitive
3. **Redevelopment opportunities**: Underutilized commercial/industrial properties
4. **I-195 Redevelopment District**: Former highway land in Providence with incentives

**Land Costs**: $150-400K/acre in industrial areas, scarcity drives prices.

### Infrastructure Constraints
- Transmission capacity limited in rural areas
- Substation upgrades common for large loads
- Natural gas constraints affect backup generator fuel
- Fiber infrastructure good in Providence metro, limited rural
- Road access variable - I-95 corridor best

## Small Workforce Requires Strategy

### Population and Labor Market
**Population**: ~1.1M (smallest in New England)
**Unemployment**: ~3-4% (tight market)
**Workforce**: Limited tech sector outside Providence

### Educational Institutions
- **Brown University**: Ivy League in Providence, computer science program
- **University of Rhode Island**: Engineering, CS programs in Kingston
- **Rhode Island College**: Education-focused, limited tech
- **Community College of Rhode Island**: Distributed campuses, technical programs
- **Johnson & Wales University**: Business/hospitality focused

Pipeline limited vs larger states. Competition from Boston, Hartford, NYC for graduates.

### Economic Base
- Healthcare (major employers: Lifespan, Care New England)
- Education (Brown, URI, hospitals)
- Tourism and hospitality
- Defense (Naval Station Newport, Electric Boat proximity)
- Declining manufacturing

Limited tech ecosystem outside Providence. Some cybersecurity focus (Naval War College).

### Workforce Strategy
Given limitations:
- Site in Providence metro for access
- Recruitment from Boston/NYC (1-2 hour commute or relocation)
- Premium compensation (15-25% above local market)
- Educational partnerships 18+ months pre-operations
- Remote work for positions allowing
- Quality of life marketing (coastal, culture, lower cost than Boston)

## Environmental Considerations

### Narragansett Bay Protection
Narragansett Bay is ecological and economic centerpiece. Strict protection:
- Nutrient reduction requirements (nitrogen, phosphorus)
- Enhanced stormwater treatment in watershed
- Monitoring and reporting
- Public scrutiny of development

**Implication**: Advanced stormwater systems required, closed-loop cooling preferred.

### Wetlands Protection
Freshwater Wetlands Act jurisdiction:
- 200-ft buffer for riverbank wetlands
- 100-ft buffer for other wetlands
- Perimeter wetlands special protection
- Strict mitigation requirements (2:1 or 3:1)

DEM administers with emphasis on avoidance.

### Brownfields Legacy
Rhode Island's industrial history created numerous contaminated sites:
- Opportunity for redevelopment with incentives
- Phase II ESA essential
- Liability protections available under Brownfield Program
- Tax credits up to 25% of remediation costs

Many prime sites have environmental issues but manageable with proper due diligence.

## Permitting Timeline - Faster Than Neighbors

### Typical Timeline (18-24 months)
1. **Site selection** (3-4 months)
2. **Environmental studies** (4-6 months)
3. **DEM permits** (6-9 months): Wetlands, RIPDES, Air
4. **Municipal approvals** (4-8 months)
5. **Building permit** (2-3 months)
6. **Utility interconnection** (12-18 months, parallel)

**Significant Advantage**: No MEPA-equivalent saves 12-18 months vs Massachusetts.

### Pre-Application Strategy
- Meet with DEM program managers before formal applications
- Municipal pre-application with planning board
- National Grid early engagement for capacity assessment
- Commerce RI coordination for political support

### Acceleration
Rhode Island smaller bureaucracy means:
- Faster response times
- Direct access to decision makers
- Flexibility in approach
- But limited staff resources
`,
  stepByStep: [
    {
      step: 1,
      title: 'Site Selection in Constrained Market',
      description: 'Identify suitable site in Rhode Island\'s limited industrial land market. Focus on brownfield redevelopment opportunities in Providence metro area.',
      duration: '4-6 months',
      deliverables: [
        'Site evaluation matrix (brownfields, industrial parks, redevelopment)',
        'National Grid capacity assessment',
        'Environmental constraints screening (wetlands, contamination)',
        'Workforce accessibility analysis (Providence metro focus)',
        'Fiber verification (Zayo, Crown Castle, lightTower)',
        'Commerce RI coordination and site assistance',
        'Preliminary Rebuild RI tax credit feasibility'
      ],
      tips: [
        'Brownfield sites offer best availability plus tax credits (25% remediation)',
        'Providence, Pawtucket, Warwick have former industrial sites',
        'I-195 Redevelopment District offers special incentives',
        'Consider smaller footprint (10-30 MW) vs typical 50+ MW',
        'Site near I-95 corridor for access',
        'National Grid capacity limited - verify early',
        'Phase II ESA essential given industrial legacy'
      ]
    },
    {
      step: 2,
      title: 'Commerce RI Engagement and Rebuild RI Application',
      description: 'Engage with Commerce RI for site assistance, political coordination, and Rebuild Rhode Island tax credit application. Early engagement critical for competitive process.',
      duration: '3-6 months',
      deliverables: [
        'Commerce RI project consultation',
        'Rebuild RI tax credit application',
        'Economic impact analysis demonstrating benefit',
        'Job creation and investment commitments',
        '"But for" justification',
        'Prevailing wage compliance plan',
        'LEED or sustainability certification commitment',
        'Tax credit approval and agreement'
      ],
      tips: [
        'Rebuild RI is competitive - strong application essential',
        'Commerce RI very responsive and helpful - engage early',
        '30% tax credit worth significant effort ($30M on $100M project)',
        'Economic impact analysis should show job creation, tax revenue, multiplier effects',
        'Prevailing wage required for construction with Rebuild RI',
        'LEED or equivalent strengthens application',
        'Transferable tax credit attractive to investors if can\'t use directly'
      ]
    },
    {
      step: 3,
      title: 'Environmental Assessment and DEM Pre-Application',
      description: 'Conduct environmental studies and engage DEM before formal permit applications. Rhode Island smaller scale allows direct agency access.',
      duration: '4-6 months',
      deliverables: [
        'Phase I & II ESA (Phase II critical given brownfields)',
        'Wetlands delineation',
        'Traffic impact study',
        'Stormwater design with nutrient reduction (Narragansett Bay watershed)',
        'Air quality analysis for generators',
        'Pre-application meetings with DEM programs',
        'Municipal planning board pre-consultation'
      ],
      tips: [
        'Phase II ESA essential - assume contamination on former industrial sites',
        'Wetlands common - comprehensive delineation early',
        'Narragansett Bay watershed requires enhanced nutrient controls',
        'DEM staff accessible - pre-application meetings valuable',
        'Brownfield liability assessment if contamination found',
        'Rhode Island consultants know DEM (Fuss & O\'Neill, GZA, Tetra Tech)'
      ]
    },
    {
      step: 4,
      title: 'DEM Environmental Permits',
      description: 'Obtain required permits from DEM including wetlands, RIPDES, air quality. Rhode Island process streamlined vs Massachusetts.',
      duration: '6-9 months',
      deliverables: [
        'Freshwater Wetlands permit (if within buffer zones)',
        'Water Quality Certification',
        'RIPDES permit for stormwater',
        'Air pollution control permit for generators',
        'Stormwater pollution prevention plan',
        'Erosion and sediment control plan'
      ],
      tips: [
        'Complete applications expedite review - DEM limited staff',
        'Wetlands avoidance preferred; if unavoidable, 2:1 or 3:1 mitigation',
        'RIPDES enhanced requirements for Narragansett Bay watershed',
        'Tier 4 generators preferred for air permitting',
        'Closed-loop cooling simplifies water permits',
        'DEM permitting 6-9 months typical vs 12-18 in MA'
      ]
    },
    {
      step: 5,
      title: 'Municipal Planning and Zoning Approvals',
      description: 'Obtain local approvals from planning board and zoning board. Rhode Island municipalities have strong home rule but process typically faster than large MA cities.',
      duration: '4-8 months',
      deliverables: [
        'Planning board development plan review',
        'Zoning board special permits if required',
        'Design review (if applicable)',
        'Traffic and access approvals',
        'Building permit application',
        'Fire marshal preliminary review'
      ],
      tips: [
        'Rhode Island municipalities smaller, less bureaucracy than MA cities',
        'Planning boards typically part-time volunteers',
        'Public hearings generate community input - engage proactively',
        'Emphasize job creation and tax benefits for small communities',
        'Traffic mitigation for local roads important',
        'Providence and Warwick most sophisticated planning departments'
      ]
    },
    {
      step: 6,
      title: 'National Grid Interconnection',
      description: 'Complete utility interconnection process including ISO-NE studies and National Grid infrastructure. Early engagement critical given capacity constraints.',
      duration: '12-18 months total',
      deliverables: [
        'Interconnection application to National Grid',
        'ISO-NE feasibility, system impact, and facilities studies',
        'Interconnection agreement execution',
        'Transmission upgrade design and construction coordination',
        'Substation equipment procurement',
        'Service agreements and rate structures'
      ],
      tips: [
        'National Grid capacity limited in many areas - early engagement essential',
        'Budget $5-15M for infrastructure upgrades',
        'Natural gas limited - diesel or fuel oil backup may be necessary',
        'Providence metro has best infrastructure',
        'ISO-NE studies cannot be accelerated - 12 months minimum',
        'Coordinate construction timing with utility infrastructure'
      ]
    },
    {
      step: 7,
      title: 'Workforce Development in Small Market',
      description: 'Develop workforce strategy recognizing Rhode Island\'s limited talent pool. Educational partnerships and out-of-state recruitment essential.',
      duration: '12-18 months',
      deliverables: [
        'Partnerships with URI, Brown, CCRI',
        'Recruitment strategy targeting Boston/NYC',
        'Relocation packages and incentives',
        'Training curriculum and programs',
        'Compensation benchmarking (competitive with larger markets)',
        'Quality of life marketing materials',
        'Remote work policies where feasible'
      ],
      tips: [
        'Rhode Island workforce very limited - plan for out-of-state recruitment',
        'URI and Brown provide engineering pipeline but small',
        'CCRI for operations and technical roles',
        'Boston 1 hour, NYC 3 hours - target relocation with lower cost of living',
        'Premium compensation required (15-25% above RI market)',
        'Coastal location and culture attractive for recruitment',
        'Newport, coastal communities offer quality of life'
      ]
    }
  ],
  keyContacts: [
    {
      role: 'Economic Development & Incentives',
      organization: 'Commerce Rhode Island',
      purpose: 'Rebuild RI tax credit, site assistance, business recruitment, political coordination',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project completion and incentive compliance',
      contactInfo: {
        website: 'https://commerceri.com',
        phone: '(401) 278-9100'
      }
    },
    {
      role: 'Environmental Permitting',
      organization: 'RI Department of Environmental Management',
      purpose: 'Wetlands, RIPDES, air quality, water quality permits and compliance',
      contactType: 'authority',
      typicalEngagement: 'Pre-application through ongoing monitoring',
      contactInfo: {
        website: 'https://dem.ri.gov',
        phone: '(401) 222-4700'
      }
    },
    {
      role: 'Energy Facility Siting',
      organization: 'RI Energy Facility Siting Board',
      purpose: 'Review of large energy facilities (>40 MW thermal) if triggered',
      contactType: 'authority',
      typicalEngagement: 'Application through approval if jurisdictional',
      contactInfo: {
        website: 'https://energy.ri.gov/efsb',
        phone: '(401) 574-9100'
      }
    },
    {
      role: 'Electric and Gas Utility',
      organization: 'National Grid',
      purpose: 'Sole electric and gas utility for all Rhode Island',
      contactType: 'utility',
      typicalEngagement: 'Feasibility through ongoing service',
      contactInfo: {
        website: 'https://www.nationalgrid.com/rhode-island',
        phone: '(800) 322-3223'
      }
    },
    {
      role: 'Grid Operator',
      organization: 'ISO New England',
      purpose: 'Regional grid operations, interconnection studies, markets',
      contactType: 'authority',
      typicalEngagement: 'Large load interconnection and market participation',
      contactInfo: {
        website: 'https://www.iso-ne.com',
        phone: '(413) 540-4200'
      }
    },
    {
      role: 'Telecommunications',
      organization: 'Zayo Group',
      purpose: 'Fiber connectivity throughout Rhode Island',
      contactType: 'vendor',
      typicalEngagement: 'Site evaluation through service',
      contactInfo: {
        website: 'https://www.zayo.com'
      }
    },
    {
      role: 'Environmental Consulting',
      organization: 'Fuss & O\'Neill',
      purpose: 'Environmental permitting, wetlands, engineering - strong RI presence',
      contactType: 'consultant',
      typicalEngagement: 'Environmental studies through compliance',
      contactInfo: {
        website: 'https://www.fando.com'
      }
    },
    {
      role: 'Workforce Development',
      organization: 'University of Rhode Island',
      purpose: 'Engineering and CS programs, primary talent pipeline',
      contactType: 'other',
      typicalEngagement: 'Recruitment and educational partnerships',
      contactInfo: {
        website: 'https://www.uri.edu',
        phone: '(401) 874-1000'
      }
    }
  ],
  estimatedCosts: {
    total: '$165-245M for 50 MW facility',
    breakdown: [
      {
        item: 'Land acquisition and brownfield remediation',
        cost: '$3-8M',
        notes: 'Scarcity drives prices; brownfield remediation adds $1-3M but offset by tax credits'
      },
      {
        item: 'Site development',
        cost: '$6-10M',
        notes: 'Enhanced stormwater for Narragansett Bay watershed'
      },
      {
        item: 'Transmission infrastructure',
        cost: '$5-15M',
        notes: 'National Grid upgrades likely required'
      },
      {
        item: 'Building shell (100,000 sq ft)',
        cost: '$22-32M',
        notes: 'Prevailing wage with Rebuild RI adds ~15-20% to labor'
      },
      {
        item: 'Power systems',
        cost: '$38-54M',
        notes: 'UPS, generators, switchgear, distribution'
      },
      {
        item: 'Cooling systems',
        cost: '$20-34M',
        notes: 'Closed-loop preferred for water discharge limits'
      },
      {
        item: 'Fire suppression',
        cost: '$5-9M',
        notes: 'Pre-action systems'
      },
      {
        item: 'IT infrastructure',
        cost: '$32-55M',
        notes: 'Client-dependent'
      },
      {
        item: 'Professional fees and permitting',
        cost: '$3-6M',
        notes: 'Significantly less than MA but Phase II ESA adds cost'
      },
      {
        item: 'Contingency (12%)',
        cost: '$18-27M',
        notes: 'Infrastructure upgrades, environmental issues'
      }
    ],
    notes: 'Rebuild RI 30% tax credit ($30M+ on $100M project) is game-changer for economics. Sales tax exemption saves ~$3.5M on $50M equipment (7%). Land scarcity and infrastructure constraints add costs. Best suited for smaller facilities (10-30 MW) where land requirements manageable.',
    currency: 'USD',
    lastUpdated: '2024-Q4'
  },
  timeline: {
    total: '42-52 months from site identification to operations',
    phases: [
      {
        phase: 'Site selection and brownfield assessment',
        duration: '6-9 months',
        notes: 'Extended due to limited availability and environmental assessment'
      },
      {
        phase: 'Rebuild RI and incentive applications',
        duration: '4-6 months',
        notes: 'Competitive process, concurrent with other activities'
      },
      {
        phase: 'DEM environmental permits',
        duration: '6-9 months',
        notes: 'Faster than MA, no comprehensive review requirement'
      },
      {
        phase: 'Municipal approvals',
        duration: '4-8 months',
        notes: 'Planning and zoning boards, concurrent with DEM where possible'
      },
      {
        phase: 'Utility interconnection',
        duration: '12-18 months',
        notes: 'Parallel process, National Grid capacity assessment critical'
      },
      {
        phase: 'Design and procurement',
        duration: '6-8 months',
        notes: 'Final engineering, equipment orders'
      },
      {
        phase: 'Construction',
        duration: '18-22 months',
        notes: 'Site, shell, MEP, commissioning'
      }
    ],
    factors: [
      'No comprehensive state environmental review (MEPA equivalent) saves 12-18 months',
      'Limited land availability extends site search',
      'Brownfield sites require Phase II ESA and potential remediation',
      'National Grid capacity constraints may extend utility timeline',
      'Rebuild RI competitive process but worth effort for 30% credit',
      'Small state bureaucracy generally faster than MA/CT'
    ],
    criticalPath: [
      'Site identification in constrained market',
      'Utility interconnection and infrastructure upgrades',
      'Brownfield remediation if required',
      'Long-lead equipment procurement'
    ]
  },
  practicalTips: [
    'Rebuild RI 30% tax credit is nation-leading - worth significant effort and worth application',
    'Commerce RI very supportive - engage early for site assistance and political relationships',
    'Brownfield sites offer best land availability plus 25% remediation tax credit',
    'Consider smaller facility (10-30 MW) given land constraints and market size',
    'National Grid early engagement essential - capacity limited, upgrades take time',
    'No MEPA-equivalent review saves 12-18 months vs Massachusetts - major advantage',
    'Providence metro area required for workforce and infrastructure access',
    'Phase II ESA mandatory given industrial history - budget for remediation',
    'Narragansett Bay watershed requires enhanced nutrient controls - closed-loop cooling preferred',
    'Sales tax exemption (7%) on equipment automatic - $3.5M on $50M',
    'Prevailing wage required with Rebuild RI - adds 15-20% to construction labor',
    'Small state means direct access to officials - relationships matter significantly',
    'Workforce very limited - recruitment from Boston/NYC essential with relocation packages',
    'I-95 corridor offers best access and infrastructure',
    'LEED or sustainability certification strengthens Rebuild RI application and community support'
  ],
  commonMistakes: [
    'Underestimating land availability constraints - start site search early',
    'Not budgeting for National Grid infrastructure upgrades - common and expensive',
    'Skipping Phase II ESA on apparent clean sites - industrial legacy pervasive',
    'Overlooking Rebuild RI tax credit application requirements - competitive and detailed',
    'Not engaging Commerce RI early - missing political support and resources',
    'Assuming workforce available locally - must recruit from larger markets',
    'Inadequate Narragansett Bay nutrient controls - enhanced treatment required',
    'Not structuring to avoid Energy Facility Siting Board if possible - adds 9-12 months',
    'Underestimating prevailing wage impact with Rebuild RI - significant cost adder',
    'Single fiber carrier - limited options, redundancy critical',
    'Not considering smaller facility sizing - 50+ MW may be unrealistic given constraints',
    'Overlooking brownfield tax credits - can offset significant remediation costs',
    'Inadequate wetlands assessment - common and strictly regulated',
    'Not budgeting for natural gas constraints - may require diesel/oil backup',
    'Assuming fast municipal approvals - small boards can be slow despite good intentions'
  ],
  faqs: [
    {
      question: 'What is Rebuild Rhode Island and how valuable is it?',
      answer: 'Rebuild Rhode Island offers nation-leading 30% transferable tax credit on qualified development costs (hard construction, equipment, professional fees) for projects meeting minimum thresholds ($5M investment, 10 jobs). For $100M data center, credit worth $30M over project life. Competitive application to Commerce RI requires demonstrating economic benefit, "but for" justification (project wouldn\'t happen without incentive), and compliance with prevailing wage and sustainability standards (LEED preferred). Credit is transferable if can\'t use directly against RI tax liability - attractive to investors. Combined with 7% sales tax exemption ($3.5M on $50M equipment), total incentives $33M+. Worth significant effort and professional assistance for application.',
      category: 'Costs & Economics'
    },
    {
      question: 'How do we handle Rhode Island\'s severe land constraints?',
      answer: 'Rhode Island extremely limited industrial land (smallest state, high density, protected areas). Strategies: (1) **Brownfield redevelopment** - former industrial sites in Providence, Pawtucket, Warwick offer best availability plus 25% remediation tax credit; (2) **Smaller footprint** - consider 10-30 MW vs typical 50+ MW to reduce land needs; (3) **Multi-story designs** - vertical construction where feasible; (4) **I-195 Redevelopment District** - special Providence parcels with incentives; (5) **Commerce RI assistance** - state can identify sites and facilitate acquisitions; (6) **Shared infrastructure** - co-locate with existing industrial users. Expect to pay $150-400K/acre in industrial areas. Phase II ESA essential - assume environmental issues on former industrial sites but manageable with proper assessment and Brownfield Program protections.',
      category: 'Site Selection'
    },
    {
      question: 'How does permitting compare to Massachusetts?',
      answer: 'Rhode Island significantly faster than MA despite similar environmental standards. Key difference: **No comprehensive state environmental review** (no MEPA equivalent) saves 12-18 months. RI permitting is project-specific through DEM: Wetlands (4-6 mo), RIPDES (4-6 mo), Air (3-4 mo), plus municipal approvals (4-8 mo). Total state permitting 6-9 months vs 18-24+ in MA. Energy Facility Siting Board (>40 MW thermal) adds 9-12 months but most data centers structure to avoid. Timeline advantage: 18-24 months total permitting vs 30-36 in MA. However, smaller DEM staff means pre-application consultation valuable and complete applications essential. Overall, permitting is RI competitive advantage vs neighbors.',
      category: 'Permitting'
    },
    {
      question: 'What about National Grid capacity and infrastructure?',
      answer: 'National Grid serves all of Rhode Island (electric and gas) but infrastructure has limitations. Built for declining industrial base, now stressed by growth. Challenges: (1) Limited transmission capacity outside Providence metro; (2) Substation upgrades often required for large loads; (3) Natural gas constraints limit backup generator fuel options. Strategies: (1) Early National Grid engagement (18+ months pre-construction); (2) Site near existing industrial load and substations; (3) Budget $5-15M for transmission upgrades; (4) Diesel or fuel oil backup generators if gas unavailable; (5) Distributed/modular approach vs single large facility. Providence metro has best infrastructure. Rural areas may have prohibitive upgrade costs. National Grid large customer team helpful but infrastructure reality must be addressed in site selection and budget.',
      category: 'Infrastructure'
    },
    {
      question: 'How do we build workforce in smallest state?',
      answer: 'Rhode Island workforce severely limited (~1.1M population, smallest in New England, limited tech sector outside Providence). Required strategy: (1) **Out-of-state recruitment** - target Boston (1 hour) and NYC (3 hours) with relocation packages; (2) **Premium compensation** - 15-25% above RI market to compete with larger metros; (3) **Educational partnerships** - URI (engineering), Brown (computer science), CCRI (operations) starting 18+ months pre-operations; (4) **Quality of life marketing** - coastal location, culture, lower cost than Boston; (5) **Remote work** - for positions allowing it given constraints; (6) **Training programs** - assume need to develop vs hire experienced. Expect higher recruitment costs ($2-4M) but emphasize lifestyle (Newport, coastal communities, culture). Small talent pool is reality - plan accordingly with patience and resources.',
      category: 'Workforce'
    },
    {
      question: 'What are the environmental challenges in Rhode Island?',
      answer: 'Key environmental challenges: (1) **Narragansett Bay protection** - enhanced nutrient controls (nitrogen, phosphorus) for stormwater in watershed, closed-loop cooling preferred; (2) **Wetlands** - Freshwater Wetlands Act with 200-ft (riverbank) or 100-ft (other) buffers, strict mitigation (2:1 to 3:1) if unavoidable; (3) **Brownfield legacy** - industrial history means contamination common, requires Phase II ESA and potential remediation (but 25% tax credit available); (4) **Limited water resources** - small state with competing uses, water conservation critical. Mitigation: Comprehensive due diligence during site selection, advanced stormwater treatment, wetlands avoidance, brownfield liability protections, closed-loop/air cooling. DEM responsive but standards rigorous. Budget $500K-2M for environmental compliance and potential remediation.',
      category: 'Permitting'
    },
    {
      question: 'Is Rhode Island suitable for large data centers?',
      answer: 'Rhode Island best suited for **small to medium facilities (10-30 MW)** vs hyperscale 50+ MW due to: (1) Limited land availability; (2) Workforce constraints; (3) Utility capacity limitations; (4) Small market size. However, compelling for right projects: (1) **Rebuild RI 30% tax credit** is nation-leading; (2) **Fast permitting** vs MA (save 12-18 months); (3) **Proximity to Boston market** (1 hour); (4) **Renewable energy transition** commitment; (5) **Pro-business government**. Ideal for: Colocation serving southern New England, enterprise facilities, edge deployments, phase 1 of larger regional strategy. Not ideal for: Hyperscale, workforce-intensive operations, projects requiring abundant cheap land/power. Compare to: MA for market access, NH for costs/speed, CT for balance. RI is niche opportunity, not mainstream choice.',
      category: 'Site Selection'
    },
    {
      question: 'What are electricity costs and renewable energy options?',
      answer: 'National Grid rates 13-15 ¢/kWh for large commercial, mid-range for New England (lower than MA 15-17 ¢/kWh, higher than ME 10-12 ¢/kWh). RI has limited in-state generation (~90% natural gas imports), making it vulnerable to regional market prices. However, renewable energy growing: Block Island Wind (30 MW offshore, first in US), offshore wind pipeline (South Fork, Revolution Wind projects), Renewable Energy Standard (38% by 2035). Data centers can procure renewable energy through: (1) ISO-NE regional market RECs; (2) PPAs with offshore wind developers; (3) On-site solar (SMART-like program); (4) National Grid renewable programs. RI committed to clean energy transition - aligns with data center sustainability goals. Rates not lowest but renewable access improving significantly.',
      category: 'Costs & Economics'
    }
  ],
  regulatoryReferences: [
    {
      name: 'Rebuild Rhode Island Tax Credit',
      type: 'state',
      citation: 'RI Gen. Laws § 42-64.20',
      agency: 'Commerce Rhode Island',
      url: 'https://commerceri.com/finance-incentives/rebuild-ri-tax-credit/',
      description: '30% transferable tax credit on qualified development costs for projects meeting investment and job creation thresholds. Competitive application process.'
    },
    {
      name: 'Freshwater Wetlands Act',
      type: 'state',
      citation: 'RI Gen. Laws § 2-1-18 to 2-1-25',
      agency: 'RI Department of Environmental Management',
      description: 'Protects freshwater wetlands with 200-ft (riverbank) or 100-ft (other) buffer zones. Avoidance preferred, mitigation required for impacts.'
    },
    {
      name: 'Rhode Island Pollutant Discharge Elimination System',
      type: 'state',
      citation: 'RIPDES Rules',
      agency: 'RI Department of Environmental Management',
      description: 'State stormwater and wastewater discharge permit program. Enhanced requirements for Narragansett Bay watershed.'
    },
    {
      name: 'Air Pollution Control Regulations',
      type: 'state',
      citation: 'RI DEM Air Pollution Control Regulation No. 9',
      agency: 'RI Department of Environmental Management',
      description: 'Regulates air emissions including backup generators. Part of Northeast Ozone Transport Region.'
    },
    {
      name: 'Energy Facility Siting Act',
      type: 'state',
      citation: 'RI Gen. Laws § 42-98',
      agency: 'RI Energy Facility Siting Board',
      description: 'Reviews energy facilities with thermal output >40 MW. Comprehensive environmental and community impact assessment.'
    }
  ],
  stateSpecificNotes: [
    {
      state: 'rhode_island',
      requirements: [
        'Energy Facility Siting Board review for thermal output >40 MW (large backup generators)',
        'DEM Freshwater Wetlands permit for activities within buffer zones',
        'RIPDES permit for stormwater with enhanced requirements in Narragansett Bay watershed',
        'Air pollution control permit for backup generators',
        'Water Quality Certification for projects with federal permits',
        'Municipal planning board development plan review',
        'Zoning board special permits if required',
        'State building code (2018 IBC) enforced locally',
        'Prevailing wage required if using Rebuild RI tax credit',
        'ISO New England interconnection procedures for large loads'
      ],
      incentives: [
        'Rebuild Rhode Island: 30% transferable tax credit on qualified development costs',
        'Sales tax exemption (7%) for manufacturing and data processing equipment',
        'Qualified Jobs Incentive: $2,500-7,500 per employee for 10 years',
        'Brownfield tax credit: up to 25% of remediation costs',
        'I-195 Redevelopment District: special tax incentives in Providence',
        'Exemption from Business Corporation Tax (first year)',
        'Renewable energy incentives for on-site generation',
        'Municipal TIF available in some communities'
      ],
      agencies: [
        'Commerce Rhode Island - economic development, Rebuild RI administration',
        'RI Department of Environmental Management - all environmental permits',
        'RI Energy Facility Siting Board - large energy facility review',
        'Municipal planning and zoning boards - local development approvals',
        'RI Building Code Standards Committee - building code',
        'RI Department of Labor and Training - workforce programs'
      ],
      notes: 'Rhode Island offers nation-leading Rebuild RI 30% tax credit and significantly faster permitting than Massachusetts (no MEPA equivalent saves 12-18 months). However, severe land constraints, smallest workforce in New England, and National Grid infrastructure limitations make it best suited for smaller facilities (10-30 MW) vs hyperscale. Brownfield redevelopment offers best land availability with additional tax credits. Governor McKee and Commerce RI very pro-business and supportive. Providence metro essential for workforce and infrastructure. Best for colocation, enterprise facilities, or edge deployments serving southern New England market where Rebuild RI economics and permitting speed offset constraints.'
    }
  ],
  tags: ['northeast', 'rhode-island', 'rebuild-ri-tax-credit', 'brownfields', 'iso-ne', 'small-state', 'fast-permitting'],
  lastUpdated: '2024-01-07',
  contributors: ['Commerce RI Data', 'National Grid Information', 'DEM Regulatory Research']
}];
