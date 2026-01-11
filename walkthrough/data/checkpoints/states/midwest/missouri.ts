import { WalkthroughCheckpoint } from '../../../../types/index';

export const MISSOURI_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'missouri-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Missouri',
  estimatedDuration: '16-32 months',
  overview: `Missouri has emerged as a strategic Midwest data center hub, anchored by two major metropolitan markets—Kansas City and St. Louis—offering central US geographic positioning, competitive operational costs, dual utility options (Ameren Missouri and Evergy), and aggressive economic development incentives. The state's central location provides equitable latency to both coasts (25-40ms), making it ideal for content distribution, disaster recovery, and applications requiring geographic diversity. Missouri's moderate climate, abundant fiber connectivity through major transcontinental routes, and business-friendly regulatory environment create compelling economics for data center deployment.

Kansas City has established itself as a leading Midwest data center market with major facilities from Meta, Google, numerous colocation providers, and enterprise deployments. The city's reputation for fiber connectivity (Google Fiber originated here), pro-business local government, and central location drive continued growth. St. Louis offers complementary advantages: lower costs, strong enterprise market, proximity to major Midwest manufacturing and healthcare sectors, and available industrial sites with existing infrastructure. Both markets benefit from Missouri's Data Center Tax Exemption program, providing sales tax relief on qualifying equipment and electricity.

Missouri operates within multiple power grid territories: SPP (Southwest Power Pool) for western Missouri including Kansas City, MISO for eastern Missouri including St. Louis. This creates flexibility in site selection and grid access but requires understanding different interconnection processes. Utilities—Evergy (Kansas City) and Ameren Missouri (St. Louis)—have data center experience and offer economic development programs. The state's moderate climate reduces cooling costs compared to southern markets while avoiding extreme cold challenges of northern tier states.`,
  objectives: [
    'Understand Missouri Data Center Tax Exemption and qualifying requirements',
    'Navigate dual utility landscape: Evergy (Kansas City) vs Ameren Missouri (St. Louis)',
    'Assess SPP (Kansas City) vs MISO (St. Louis) grid interconnection processes',
    'Leverage central US geographic position for latency optimization',
    'Engage with Kansas City vs St. Louis market opportunities and incentives',
    'Work with Missouri Department of Economic Development (DED) on state incentives',
    'Comply with local incentive structures and community engagement requirements',
    'Capitalize on moderate climate for balanced cooling costs without extreme weather risks'
  ],
  requiredDocuments: [
    {
      name: 'Missouri Data Center Tax Exemption Certificate',
      description: 'Sales and use tax exemption for qualifying data center equipment and electricity under Missouri Revised Statutes 144.757',
      required: true
    },
    {
      name: 'Utility Service Agreement (Evergy or Ameren Missouri)',
      description: 'Power purchase agreement with serving utility including economic development rates',
      required: true
    },
    {
      name: 'SPP or MISO Interconnection Service Agreement',
      description: 'Grid connection agreement depending on location (SPP for western MO, MISO for eastern MO)',
      required: true
    },
    {
      name: 'Missouri Department of Natural Resources Permits',
      description: 'Air quality permits for backup generators and stormwater permits',
      required: true
    },
    {
      name: 'Local Tax Abatement Agreement',
      description: 'Chapter 100 industrial revenue bonds or other local property tax incentives',
      required: false
    },
    {
      name: 'Missouri DED Enhanced Enterprise Zone Certification',
      description: 'State tax credits for projects in designated enterprise zones',
      required: false
    },
    {
      name: 'Water and Sewer Service Agreements',
      description: 'Capacity confirmation and service agreements with municipal utilities',
      required: true
    }
  ],
  technicalStandards: [
    {
      title: 'Missouri Revised Statutes 144.757 - Data Center Tax Exemption',
      version: 'Current through 2025',
      reference: 'MO Rev Stat 144.757',
      summary: 'Sales and use tax exemptions for qualifying data center equipment, electricity, and other qualifying purchases. Requires minimum investment and job creation thresholds.',
      url: 'https://revisor.mo.gov/main/OneSection.aspx?section=144.757',
      organization: 'Missouri General Assembly',
      mandatory: true
    },
    {
      title: 'SPP Criteria - Transmission Planning',
      version: 'Current (2025)',
      reference: 'SPP-CRITERIA',
      summary: 'Southwest Power Pool transmission planning and interconnection requirements for western Missouri (Kansas City area)',
      url: 'https://www.spp.org',
      organization: 'Southwest Power Pool',
      mandatory: true
    },
    {
      title: 'MISO Business Practice Manual 015 - Resource Adequacy',
      version: 'Revision 30 (2025)',
      reference: 'MISO-BPM-015',
      summary: 'Grid operator requirements for eastern Missouri (St. Louis area)',
      url: 'https://www.misoenergy.org',
      organization: 'Midcontinent ISO',
      mandatory: true
    },
    {
      title: 'Missouri Energy Code',
      version: '2021 (based on IECC 2018)',
      reference: 'MO-EC-2021',
      summary: 'Energy efficiency requirements for commercial construction including data centers',
      organization: 'Missouri Department of Economic Development',
      mandatory: true
    },
    {
      title: 'International Building Code',
      version: 'IBC 2018 (adopted statewide with local amendments)',
      reference: 'IBC-2018-MO',
      summary: 'Building code adopted by most Missouri jurisdictions with local modifications',
      organization: 'International Code Council',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Severe Weather and Natural Disaster Exposure',
      description: 'Missouri sits in tornado alley with significant severe thunderstorm, ice storm, and flood risks. While rare, direct tornado strikes can destroy facilities. Summer heat/humidity stress cooling systems.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Conduct detailed severe weather risk assessment for specific sites',
        'Design tornado-resistant safe rooms and critical infrastructure protection',
        'Implement comprehensive severe weather monitoring and response protocols',
        'Site away from known tornado corridors and 100-year floodplains',
        'Uptime Institute Tier III or IV design for infrastructure resilience',
        'Comprehensive insurance including tornado, flood, and business interruption coverage'
      ],
      category: 'operational',
      costImpact: '$5-18M enhanced structural design; $2-4M annual insurance premium'
    },
    {
      title: 'Grid Interconnection Complexity Across SPP vs MISO Territories',
      description: 'Western Missouri (Kansas City) operates under SPP while eastern Missouri (St. Louis) uses MISO. Different interconnection processes, timelines, and cost structures create complexity for multi-site strategies.',
      likelihood: 'low',
      impact: 'medium',
      mitigations: [
        'Engage specialized transmission consultants with both SPP and MISO experience',
        'Understand interconnection queue processes for chosen territory before site commitment',
        'Budget appropriately: SPP typically $20-60M, MISO $25-75M for 100MW facility',
        'Timeline planning: both require 12-24 months but processes differ',
        'Consider behind-the-meter generation to reduce grid dependency',
        'Work closely with Evergy (SPP) or Ameren (MISO) on interconnection coordination'
      ],
      category: 'technical',
      costImpact: '$20-75M interconnection costs; 12-24 month timeline variability'
    },
    {
      title: 'Kansas City vs St. Louis Market Competition and Resource Allocation',
      description: 'Two major markets compete for state attention, utility investment, and workforce. Kansas City has established data center momentum; St. Louis working to catch up. Resource constraints can affect project support.',
      likelihood: 'low',
      impact: 'medium',
      mitigations: [
        'Engage Missouri DED early to understand current state priorities',
        'Play markets against each other constructively for best incentive packages',
        'Kansas City: leverage established ecosystem but expect more competition',
        'St. Louis: positioned as growth opportunity with potentially better incentives',
        'Consider both markets in site selection to maximize negotiating leverage',
        'Work with local economic development (KC EDC, St. Louis Development Corp) for municipal support'
      ],
      category: 'market',
      costImpact: 'Variable based on negotiation; can affect incentive values significantly'
    },
    {
      title: 'Data Center Tax Exemption Compliance and Audit Risk',
      description: 'Missouri\'s data center sales tax exemption has specific investment, job creation, and operational requirements. Non-compliance triggers recapture of exempted taxes plus penalties.',
      likelihood: 'low',
      impact: 'medium',
      mitigations: [
        'Maintain meticulous documentation of all exempt purchases',
        'Track job creation and investment milestones against statutory requirements',
        'Implement compliance monitoring systems from day one',
        'Engage Missouri tax counsel experienced in data center exemptions',
        'Plan conservatively assuming some exemptions may be challenged',
        'Build clawback provisions into financial models'
      ],
      category: 'regulatory',
      costImpact: 'Potential $10-40M+ if exemptions recaptured; compliance costs $200K-500K'
    },
    {
      title: 'Utility Rate Volatility and Fuel Cost Exposure',
      description: 'Missouri utilities have generation mix heavily weighted toward coal (declining) and natural gas. Fuel cost fluctuations and environmental compliance costs create rate volatility.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Negotiate long-term fixed-price contracts or price caps with utilities',
        'Diversify power risk through on-site generation (solar + storage, natural gas)',
        'Participate in demand response programs for cost reduction',
        'Model 6-10% annual rate escalation in financial projections',
        'Consider renewable PPAs for price certainty and sustainability',
        'Monitor Missouri Public Service Commission rate cases affecting data center customers'
      ],
      category: 'financial',
      costImpact: 'Rate volatility could add $3-8M annually; hedging strategies mitigate'
    }
  ],
  detailedContent: `# Missouri Data Center Development: Comprehensive Guide

## Market Overview

Missouri's data center market is defined by its two major metropolitan hubs—Kansas City and St. Louis—each offering distinct advantages while sharing the state's central US location, competitive costs, and business-friendly environment.

### Kansas City Market

Kansas City has established itself as a premier Midwest data center destination:

**Major Deployments**:
- Meta: Significant Kansas City presence
- Google: Multiple facilities leveraging central location
- QTS, CyrusOne, DataBank: Enterprise colocation
- Numerous enterprise facilities (financial services, healthcare, manufacturing)

**Advantages**:
- Exceptional fiber connectivity (10+ major carriers, extensive dark fiber)
- Google Fiber city (showcasing connectivity culture)
- Central US position: <40ms to both coasts
- Pro-business local government (streamlined permitting)
- Evergy utility with data center experience
- Strong tech ecosystem and startup culture

**Site Characteristics**:
- Land costs: $60,000-150,000/acre (varies by suburb)
- Available industrial parks with existing infrastructure
- Fiber-rich corridors along I-435, I-70
- Good water and sewer capacity

### St. Louis Market

St. Louis offers complementary strengths:

**Advantages**:
- Lower costs than Kansas City (20-30% savings on land, construction, labor)
- Strong enterprise customer base (Fortune 500 headquarters, manufacturing, healthcare)
- Ameren Missouri utility with grid capacity
- Available industrial sites (adaptive reuse opportunities)
- Mississippi River water access (cooling potential)
- Less data center competition than KC

**Characteristics**:
- Land costs: $40,000-100,000/acre
- Brownfield redevelopment opportunities (former industrial sites)
- Strong fiber connectivity (Chicago-Dallas routes)
- Growing tech sector (geospatial, healthcare IT, financial services)

**Strategic Positioning**: St. Louis markets itself as cost-effective alternative to Kansas City with comparable connectivity and stronger manufacturing/enterprise customer proximity.

## Central US Location Advantage

Missouri's geographic position provides unique value:

**Latency Profiles**:
- To Chicago: 10-15ms
- To Dallas: 12-18ms
- To Atlanta: 18-25ms
- To Denver: 15-22ms
- To Los Angeles: 35-45ms
- To New York: 30-40ms

**Use Cases Optimized for Missouri**:
- Content delivery networks (CDN) reaching entire US
- Disaster recovery and geographic redundancy
- Multi-region cloud deployments
- Gaming and interactive applications (equitable latency)
- Enterprise hybrid cloud (central between coasts)

## Utility Landscape

### Evergy (Kansas City)

**Service Territory**: Western Missouri including Kansas City metro, St. Joseph, Independence

**Generation Mix**: Natural gas (55%), coal (declining to 20%), wind (growing to 20%+), solar

**Data Center Track Record**: Served Meta, Google, major colocation providers

**Economic Development**:
- Customized rates for qualifying large loads
- Economic development incentives
- Renewable energy programs available

**Grid**: Southwest Power Pool (SPP) territory

**Interconnection**: SPP process; 12-20 months; costs $20-60M typical for 100MW

### Ameren Missouri (St. Louis)

**Service Territory**: Eastern and central Missouri including St. Louis metro, Columbia, Jefferson City

**Generation Mix**: Nuclear (Callaway plant - 12% of portfolio), natural gas, coal (declining), renewables (growing)

**Nuclear Advantage**: Callaway Nuclear Plant provides carbon-free baseload power; valuable for sustainability goals

**Economic Development**: Large customer programs, customized pricing, grid upgrade coordination

**Grid**: MISO territory

**Interconnection**: MISO DPP process; 12-24 months; costs $25-75M typical for 100MW

### SPP vs MISO Considerations

**SPP (Evergy/Kansas City)**:
- Generally faster interconnection (12-20 months)
- Lower typical transmission costs
- Less queue congestion than many MISO zones
- Wind-heavy generation portfolio (good for renewables)

**MISO (Ameren/St. Louis)**:
- More complex interconnection process
- Higher transmission costs in some areas
- Nuclear generation provides carbon-free baseload
- Larger overall market (15 states)

**Strategy**: Site selection should consider grid territory as factor but not sole determinant; both are workable.

## Missouri Data Center Tax Exemption

Primary state incentive (MO Rev Stat 144.757):

**Qualifying Requirements**:
- Minimum $1 million investment in qualifying data center equipment
- Minimum 5 new jobs created
- Facility must be primarily used for data center operations (servers, storage, networking)

**Exempted Items**:
- Computer servers, storage systems, networking equipment
- Cooling and HVAC equipment
- Electrical infrastructure (UPS, generators, switchgear, PDUs)
- Racks, cabling, physical security systems
- Electricity consumed by qualifying data center
- Sales tax on qualifying purchases

**Sales Tax Rates**: Missouri state (4.225%) + local (typically 1-4%) = 5-8% total; exemption applies to state portion plus potentially local

**Value**: For $400M facility, sales tax savings = $17-25M (state + local if participating)

**Compliance**: Annual reporting to Missouri DOR; documentation of exempt purchases; job/investment verification

### Enhanced Enterprise Zones

Additional incentives in designated economically distressed areas:
- State tax credits for new job creation
- Investment tax credits
- Training grants
- Infrastructure support

**Combined Value**: Can add $5-15M to overall incentive package

### Local Incentives

**Chapter 100 Bonds (Industrial Revenue Bonds)**:
- Tax-exempt financing for land, building, equipment
- Property tax abatement (typically 50-100% for 10-25 years)
- Requires local government approval

**Tax Increment Financing (TIF)**:
- Captures property tax increment for infrastructure
- Funds site improvements, utilities, public infrastructure
- Typical value: 30-60% of site development costs

**Typical Local Incentive Package**: $40-100M (NPV) for major facility

## Renewable Energy and Sustainability

### Evergy Renewable Programs (Kansas City)

**Evergy Renewables Direct**: Large customer renewable energy program
- Subscribe to dedicated wind/solar projects
- 100% renewable electricity matching available
- Premium: $7-12/MWh over standard rates

**Wind Resources**: Western Missouri/Kansas has excellent wind; Evergy operates/purchases from multiple wind farms

### Ameren Missouri Renewable Options (St. Louis)

**Renewable Choice**: Voluntary green pricing program
**Community Solar**: Subscription-based solar programs

**Nuclear**: Callaway Nuclear Plant provides carbon-free baseload
- Nuclear RECs available
- Valuable for 24/7 carbon-free claims

### Solar Opportunities

Both markets have improving solar economics:
- On-site rooftop or ground-mount solar
- Solar + battery storage for resilience
- Missouri net metering available (up to 100kW for most)

**Strategy**: Combine wind PPAs (low-cost, large-scale) with on-site solar+storage (resilience) and nuclear RECs (baseload) for comprehensive clean energy portfolio.

## Severe Weather Preparedness

Missouri's tornado and severe weather risk requires specialized design:

### Structural Hardening
- Reinforced concrete construction vs steel frame
- Tornado-resistant safe rooms for staff
- Impact-resistant exterior cladding
- Roof systems designed for uplift forces

### Operational Resilience
- Redundant utility feeds from diverse substations
- On-site generation with substantial fuel storage
- Diverse fiber entry points (spatially separated)
- Comprehensive weather monitoring and alert systems

### Site Selection Factors
- Avoid known tornado corridors (historical data analysis)
- Evaluate 100-year and 500-year flood zones
- Consider elevation and drainage
- Assess proximity to critical infrastructure (reduces restoration time)

### Insurance
- Comprehensive property coverage including tornado, wind, hail, flood
- Business interruption insurance
- Equipment breakdown coverage
- Typical cost: $2-4M annually for 100MW facility

## Site Selection: Kansas City vs St. Louis

### Choose Kansas City If:
- Fiber connectivity is paramount (10+ carriers, extensive dark fiber)
- Targeting content delivery or low-latency applications
- Prefer proven data center ecosystem with established supply chain
- Western US connectivity important (SPP grid extends to Colorado/New Mexico)
- Customer base in central/western US

### Choose St. Louis If:
- Cost optimization is primary driver (20-30% lower total costs)
- Targeting enterprise/colocation serving Midwest manufacturers, healthcare
- Nuclear-powered carbon-free energy valued for sustainability
- Eastern US connectivity priority (MISO grid, proximity to Chicago/Atlanta/Nashville)
- Brownfield adaptive reuse opportunities attractive

### Multi-Site Strategy
Many hyperscalers deploy in both markets:
- Geographic diversity for disaster recovery
- Load balancing across regions
- Leverages best of both markets
- Missouri DED supports statewide growth (not picking winners)

## Workforce and Talent

### Kansas City
- Metro population: 2.2M
- Strong tech sector (Cerner/Oracle Health, Garmin, Sprint/T-Mobile legacy)
- University of Missouri-Kansas City, University of Kansas (nearby)
- Competitive salaries but lower than coastal markets

**Salaries**:
- Data Center Manager: $85-115K
- Facilities Engineer: $68-92K
- HVAC Technician: $48-68K
- Network Engineer: $72-105K

### St. Louis
- Metro population: 2.8M
- Manufacturing/industrial workforce (electrical, mechanical skills)
- Washington University, St. Louis University, University of Missouri-St. Louis
- Lower salaries than Kansas City (5-10% less)

**Both Markets**:
- Missouri technical colleges offer data center programs
- Low unemployment creates competition for talent
- Training grants available through Missouri DED

## Permitting and Regulatory

### State Agencies

**Missouri Department of Economic Development (DED)**:
- Economic development incentives
- Site selection support
- Workforce training programs

**Missouri Department of Natural Resources (DNR)**:
- Air quality permits (backup generators)
- Stormwater permits (construction and industrial)
- Solid waste/hazardous materials

**Missouri Public Service Commission (PSC)**:
- Utility rate regulation
- May review large customer agreements
- Generally business-friendly

### Local Permitting

**Kansas City**: Streamlined permitting for economic development; dedicated team for major projects

**St. Louis**: More complex (city vs county jurisdictions); brownfield sites may have environmental considerations but also incentives

**Typical Timeline**:
- State incentives: 4-8 months
- Utility interconnection (SPP or MISO): 12-24 months
- Environmental permits: 4-8 months
- Local zoning/building: 3-6 months
- Construction: 14-20 months
- **Total**: 28-50 months from site ID to operations

## Cost Analysis: 100MW Missouri Facility

**Capital Costs**:
- Land (75-125 acres): $5-18M (varies KC vs STL)
- Building Shell (330,000 sf): $62-88M
- Power Infrastructure: $82-130M
- Cooling Systems: $46-72M
- IT Infrastructure: $175-275M (customer-provided in colo)
- Grid Interconnection (SPP or MISO): $20-75M
- Severe Weather Hardening: $8-15M
- Soft Costs: $30-48M

**Total CapEx**: $428-721M

**Incentives**:
- Data Center Sales Tax Exemption: $17-29M
- Local Property Tax Abatement: $40-90M (NPV)
- Enhanced Enterprise Zone Credits: $5-12M

**Net Cost**: $366-590M

**Annual OpEx**: $57-91M
- Electricity: $30-49M ($45-60/MWh blended)
- Personnel: $6-10M
- Maintenance: $8-13M
- Insurance (incl. severe weather): $3-5M
- Other: $10-14M

## Keys to Success in Missouri

1. **Leverage Central Location**: Position for nationwide reach and disaster recovery
2. **Engage Missouri DED Early**: State support facilitates local coordination
3. **Choose Market Strategically**: KC for connectivity; STL for costs
4. **Design for Severe Weather**: Tornado/storm resilience is not optional
5. **Understand SPP vs MISO**: Grid territory affects interconnection process
6. **Maximize Tax Exemption**: Document everything for compliance
7. **Build Local Partnerships**: Both KC and STL have strong local economic development support
8. **Plan for Moderate Climate**: Balance costs vs extreme cold (north) or heat (south)`,
  stepByStep: [],
  keyContacts: [
    {
      role: 'Missouri Department of Economic Development',
      organization: 'State of Missouri',
      purpose: 'State incentives, site selection, project coordination',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through completion',
      contactInfo: {
        website: 'https://ded.mo.gov',
        phone: '573-751-4962'
      }
    },
    {
      role: 'Evergy - Economic Development',
      organization: 'Evergy Inc.',
      purpose: 'Utility service for Kansas City area; SPP interconnection',
      contactType: 'utility',
      typicalEngagement: 'Power planning and service',
      contactInfo: {
        website: 'https://www.evergy.com',
        phone: '800-383-1183'
      }
    },
    {
      role: 'Ameren Missouri - Economic Development',
      organization: 'Ameren Corporation',
      purpose: 'Utility service for St. Louis area; MISO interconnection',
      contactType: 'utility',
      typicalEngagement: 'Power planning and service',
      contactInfo: {
        website: 'https://www.ameren.com/missouri',
        phone: '800-552-7583'
      }
    },
    {
      role: 'Southwest Power Pool (SPP)',
      organization: 'SPP',
      purpose: 'Grid operator for western Missouri',
      contactType: 'utility',
      typicalEngagement: 'Interconnection (Kansas City area)',
      contactInfo: {
        website: 'https://www.spp.org',
        phone: '501-614-3200'
      }
    },
    {
      role: 'MISO',
      organization: 'Midcontinent ISO',
      purpose: 'Grid operator for eastern Missouri',
      contactType: 'utility',
      typicalEngagement: 'Interconnection (St. Louis area)',
      contactInfo: {
        website: 'https://www.misoenergy.org',
        phone: '317-249-5400'
      }
    },
    {
      role: 'Kansas City Area Development Council',
      organization: 'KC EDC',
      purpose: 'Kansas City regional economic development',
      contactType: 'other',
      typicalEngagement: 'Site selection, local incentives',
      contactInfo: {
        website: 'https://www.kc.org',
        phone: '816-221-2121'
      }
    },
    {
      role: 'St. Louis Development Corporation',
      organization: 'SLDC',
      purpose: 'St. Louis regional economic development',
      contactType: 'other',
      typicalEngagement: 'Site selection, local incentives',
      contactInfo: {
        website: 'https://stldc.com',
        phone: '314-657-3700'
      }
    }
  ],
  estimatedCosts: {
    total: '$428M-$721M for 100MW (before incentives); $366M-$590M net cost',
    breakdown: [
      {
        item: 'Land (75-125 acres)',
        cost: '$5M-$18M',
        notes: 'Lower in St. Louis; higher in Kansas City'
      },
      {
        item: 'Building Shell',
        cost: '$62M-$88M',
        notes: 'Standard construction; moderate climate'
      },
      {
        item: 'Power Infrastructure',
        cost: '$82M-$130M',
        notes: 'N+1 or 2N redundancy'
      },
      {
        item: 'Cooling Systems',
        cost: '$46M-$72M',
        notes: 'Moderate climate; chilled water or DX'
      },
      {
        item: 'IT Infrastructure',
        cost: '$175M-$275M',
        notes: 'Customer-provided in colocation'
      },
      {
        item: 'Grid Interconnection',
        cost: '$20M-$75M',
        notes: 'SPP lower; MISO variable'
      },
      {
        item: 'Severe Weather Hardening',
        cost: '$8M-$15M',
        notes: 'Tornado resistance, redundant feeds'
      }
    ],
    notes: 'Central location provides latency advantages. Moderate climate balances costs. Severe weather design adds costs but critical for resilience.',
    currency: 'USD',
    lastUpdated: '2026-01-07'
  },
  timeline: {
    total: '28-50 months',
    phases: [
      {
        phase: 'Site Selection',
        duration: '2-4 months',
        notes: 'DED support available'
      },
      {
        phase: 'Grid Interconnection (SPP or MISO)',
        duration: '12-24 months',
        notes: 'Critical path'
      },
      {
        phase: 'State Incentives',
        duration: '4-8 months',
        notes: 'Sales tax exemption, enterprise zones'
      },
      {
        phase: 'Environmental Permits',
        duration: '4-8 months',
        notes: 'DNR air and stormwater'
      },
      {
        phase: 'Local Approvals',
        duration: '3-6 months',
        notes: 'Zoning, building, incentives'
      },
      {
        phase: 'Construction',
        duration: '14-20 months',
        notes: 'Moderate weather; potential delays from severe storms'
      }
    ],
    factors: [],
    criticalPath: [],
    parallelActivities: []
  },
  practicalTips: [],
  commonMistakes: [],
  faqs: [],
  regulatoryReferences: [],
  tags: [
    'missouri',
    'midwest',
    'Kansas-City',
    'St-Louis',
    'Evergy',
    'Ameren-Missouri',
    'SPP',
    'MISO',
    'central-US',
    'Meta',
    'Google'
  ],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Opus 4.5']
}];
