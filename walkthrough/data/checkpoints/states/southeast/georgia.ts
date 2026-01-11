import { WalkthroughCheckpoint } from '../../../../types/index';

export const GEORGIA_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'georgia-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Georgia',
  estimatedDuration: '16-28 months for full project lifecycle',
  overview: `Georgia, specifically metro Atlanta, has emerged as the hottest data center market in the United States, overtaking Northern Virginia in leasing activity for the first time in 2023-2024. The state offers exceptional advantages including generous tax incentives (complete sales/use tax exemptions on equipment with lower thresholds than most states), Georgia Power's competitive industrial rates and rapid infrastructure expansion, a right-to-work business climate, and the world's busiest airport (Hartsfield-Jackson Atlanta International). With 63 active data centers, 35 under construction, and 249 announced projects (mostly in metro Atlanta), Georgia is experiencing explosive growth driven by AI demand. However, the state faces mounting challenges: Georgia Power seeking rate increases to fund $2B+ in data center-driven infrastructure, political debate over $474M in annual foregone tax revenue, concerns that 70% of development would have occurred without incentives, and growing recognition that data centers create relatively few permanent jobs (typically 50-180) despite massive capital investment. The 2026 legislative session may revisit incentive structures as scrutiny intensifies.`,
  objectives: [
    'Navigate Georgia\'s high-tech data center equipment sales tax exemption program with flexible thresholds',
    'Leverage Georgia Power\'s aggressive economic development rates and rapid grid expansion',
    'Understand metro Atlanta\'s emergence as #1 US market and competitive dynamics vs Virginia',
    'Manage evolving political climate as legislators debate $474M annual tax expenditure',
    'Comply with state and local investment thresholds ($25M-$250M depending on county tier)',
    'Address job creation requirements (25-50 quality jobs) and wage verification',
    'Navigate multi-tier county qualification system with varying incentive levels',
    'Build relationships with Georgia Department of Economic Development for site selection support'
  ],
  requiredDocuments: [
    {
      name: 'Georgia Department of Revenue Tax Exemption Application',
      description: 'Application for High-Tech Data Center Equipment Exemption with investment and job creation attestations. May require $20M bond if thresholds not met.',
      required: true
    },
    {
      name: 'Georgia Power Economic Development Service Agreement',
      description: 'Service agreement for electrical interconnection. Georgia Power offers special economic development rates for qualifying facilities.',
      required: true
    },
    {
      name: 'County Business License and Zoning Approval',
      description: 'Local business license and zoning compliance or rezoning approval. Requirements vary by county tier (Tier 1-4).',
      required: true
    },
    {
      name: 'Georgia EPD Air Quality Permit',
      description: 'Air quality permit from Georgia Environmental Protection Division for emergency backup generators.',
      required: true
    },
    {
      name: 'Georgia Stormwater Management Permit',
      description: 'Stormwater management plan and permit for land disturbance under Georgia Erosion and Sediment Control Act.',
      required: true
    },
    {
      name: 'Building Permit',
      description: 'Local building permit under Georgia State Minimum Standard Codes. Fire marshal approval required.',
      required: true
    },
    {
      name: 'Georgia Department of Economic Development Certification',
      description: 'Optional certification from GDEE for additional incentives and site selection support.',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'Georgia High-Tech Data Center Equipment Tax Exemption',
      version: 'O.C.G.A. § 48-8-3(84.1)',
      reference: 'Georgia Code Title 48, Chapter 8, Section 3',
      summary: 'Complete exemption from state and local sales/use taxes on computers, servers, and related equipment for qualifying data centers meeting investment ($25M-$250M) and job (25-50) thresholds.',
      organization: 'Georgia Department of Revenue',
      mandatory: false
    },
    {
      title: 'Georgia Environmental Protection Division Air Quality Regulations',
      version: '391-3-1',
      reference: 'Georgia Rules Chapter 391-3-1',
      summary: 'Air emissions standards for stationary sources including data center emergency generators. Covers NOx, VOC, CO, PM emissions.',
      organization: 'Georgia Environmental Protection Division',
      mandatory: true
    },
    {
      title: 'Georgia Erosion and Sediment Control Act',
      version: 'O.C.G.A. § 12-7',
      reference: 'Georgia Code Title 12, Chapter 7',
      summary: 'Requires erosion and sediment control plans for land disturbance. Stormwater management plans must address quantity and quality.',
      organization: 'Georgia Environmental Protection Division',
      mandatory: true
    },
    {
      title: 'Georgia State Minimum Standard Codes',
      version: '2020 Editions',
      reference: 'Ga. Comp. R. & Regs. 120-2-4',
      summary: 'State building codes based on International Code Council standards. Includes building, electrical, mechanical, plumbing, fire codes.',
      organization: 'Georgia Department of Community Affairs',
      mandatory: true
    },
    {
      title: 'Georgia Power Service Requirements',
      version: '2026',
      reference: 'Georgia PSC Approved Tariffs',
      summary: 'Technical requirements for electrical service including economic development rates for qualifying large industrial customers.',
      organization: 'Georgia Power Company',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Political Scrutiny of Tax Incentives',
      description: 'Georgia waived $474M in tax revenue in FY2024 for data centers, projected to exceed $327M in 2026. State audit found 70% of data center construction would have occurred without incentives. Governor Kemp vetoed 2024 bill to pause incentives, but legislative pressure mounting. 2026 session may revisit program.',
      likelihood: 'medium',
      impact: 'high',
      category: 'regulatory',
      mitigations: [
        'Accelerate projects to secure incentive approval before potential legislative changes',
        'Document job creation and economic benefits prominently for political support',
        'Engage Georgia Chamber of Commerce and industry associations for advocacy',
        'Consider projects in rural Tier 1 counties with stronger incentive justification',
        'Structure financing to minimize dependence on incentives if possible',
        'Monitor 2026 legislative session closely for proposed changes'
      ],
      costImpact: 'Potential 6-9% sales tax if exemption eliminated ($15M-$75M per project)'
    },
    {
      title: 'Georgia Power Rate Increases and Infrastructure Costs',
      description: 'Georgia Power seeking rate increases to fund $2B+ in grid expansion driven by data center demand. Electricity represents ~75% of data center operating expenses. Public Service Commission scrutinizing cost allocation between data centers and residential ratepayers.',
      likelihood: 'high',
      impact: 'high',
      category: 'financial',
      mitigations: [
        'Negotiate long-term power purchase agreements with Georgia Power locking rates',
        'Participate in economic development rate schedules for large industrial customers',
        'Implement aggressive energy efficiency measures to reduce consumption',
        'Consider on-site solar or renewable energy to hedge against rate increases',
        'Budget 8-12% annual power cost escalation through 2028',
        'Engage with Georgia PSC proceedings on rate design'
      ],
      costImpact: '$4M-$12M annually in increased electricity costs for 40MW facility'
    },
    {
      title: 'Limited Job Creation vs Investment Scrutiny',
      description: 'Data centers create 50-180 permanent jobs typically despite hundreds of millions in investment. Carl Vinson Institute report for state showing 5,471 operations jobs from entire industry. Legislators questioning value vs manufacturing alternatives creating thousands of jobs.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'regulatory',
      mitigations: [
        'Emphasize construction jobs (28,350 in 2025) and supply chain multiplier effects',
        'Document $3.4B construction economic activity and $823M operations economic impact',
        'Highlight property tax revenue contributions to counties',
        'Partner with Georgia technical colleges for workforce training programs',
        'Consider exceeding minimum job requirements to strengthen political support',
        'Publicize high wages ($60K-$120K) for operations positions created'
      ],
      costImpact: 'Political risk of incentive program changes'
    },
    {
      title: 'Competitive Land Market in Metro Atlanta',
      description: 'Metro Atlanta land prices surging due to massive pipeline (249 announced projects). Prime sites commanding $500K-$1.5M/acre. Competition from Amazon ($11B in Butts/Douglas Counties), Microsoft ($1.8B Union City, $1B Rome), T5 ($16B), Atlas ($17B Coweta County).',
      likelihood: 'high',
      impact: 'medium',
      category: 'market',
      mitigations: [
        'Secure land early or pursue build-to-suit arrangements with developers',
        'Consider secondary metro Atlanta markets (north, east suburbs) with lower costs',
        'Evaluate rural Georgia opportunities in Tier 1 counties ($25M threshold)',
        'Engage Georgia Department of Economic Development for site identification',
        'Build relationships with local economic development authorities for site options',
        'Consider adaptive reuse of existing industrial facilities'
      ],
      costImpact: '$10M-$40M land acquisition vs previous market pricing'
    },
    {
      title: '$20M Bond Requirement Risk',
      description: 'Georgia uniquely requires data centers to post bond up to $20M upon tax exemption application, surrendered to Department of Revenue if minimum investment threshold not met. Ties up capital and adds financial risk.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'financial',
      mitigations: [
        'Ensure project financing and commitment firm before applying for exemption',
        'Structure bond through insurance or letter of credit to minimize cash impact',
        'Document investment schedule clearly to demonstrate threshold achievability',
        'Consider phased approach starting in lower-tier county ($25M) to reduce bond risk',
        'Legal counsel should negotiate bond terms and release conditions',
        'Maintain detailed capital expenditure tracking for bond release documentation'
      ],
      costImpact: '$20M bond or LOC; opportunity cost of capital tied up'
    }
  ],
  detailedContent: `
# Data Center Development in Georgia: The New Market Leader

## Market Overview and Explosive Growth

Metro Atlanta has achieved what many thought impossible: overtaking Northern Virginia as America's hottest data center market. Since 2023, the Atlanta region leads the nation in data center leasing activity, driven by explosive demand for AI infrastructure, competitive advantages, and strategic positioning.

The numbers tell the story:
- **63 active data centers** operating statewide
- **35 facilities under construction**
- **249 announced projects** in the pipeline (mostly metro Atlanta)
- **$474M in tax exemptions** provided in FY2024 alone
- **28,350 construction jobs** created in 2025
- **5,471 permanent operations jobs** statewide
- **$3.4B construction economic activity** in 2025
- **$823M operations economic impact** annually

Major investments demonstrate Georgia's momentum:
- **Amazon Web Services**: $11B+ across Butts and Douglas Counties (550+ high-skilled jobs)
- **Microsoft**: $1.8B Union City campus + $1B facility near Rome
- **T5 Data Centers**: $16B project planned
- **Atlas Development**: $17B Coweta County campus (would be among world's largest)
- **Google**: Significant expansion of existing Georgia presence

## Georgia's Tax Incentive: The Competitive Weapon

Georgia's High-Tech Data Center Equipment Exemption provides complete state and local sales/use tax exemption on qualifying equipment, with more flexible thresholds than most competing states:

### Investment Thresholds (By County Tier)

**Tier 1 Counties** (lowest income, highest unemployment):
- Minimum investment: $25M
- Job creation: 25 "new quality jobs" in single county within one year OR 50 jobs statewide within two years

**Tier 2 Counties**:
- Minimum investment: $50M  
- Job creation: 25 jobs (single county/one year) OR 50 jobs (statewide/two years)

**Tier 3 Counties**:
- Minimum investment: $100M
- Job creation: 25 jobs (single county/one year) OR 50 jobs (statewide/two years)

**Tier 4 Counties** (highest income, lowest unemployment including metro Atlanta):
- Minimum investment: $250M
- Job creation: 25 jobs (single county/one year) OR 50 jobs (statewide/two years)

### What's Covered

Complete exemption from state and local sales/use taxes on:
- Computers, servers, and data storage equipment
- Cooling and environmental control systems
- Backup power generation (UPS, generators, batteries)
- Networking and telecommunications equipment
- Software and operating systems
- Electrical distribution equipment (transformers, switchgear, PDUs)

### The $20M Bond Requirement

Georgia uniquely requires applicants to post a bond up to $20M upon application, surrendered to Department of Revenue if minimum investment threshold cannot be met. This distinguishes Georgia from other states and requires careful financial planning.

### Political Controversy

State audit by Office of Planning and Budget found:
- 70% of data center construction would have occurred without tax incentives
- Net economic gain despite $474M foregone revenue
- Question whether incentives effectively steering development to rural areas (mixed success)

2024 bill to pause incentives was vetoed by Governor Kemp, but 2026 legislative session may revisit program structure.

## Georgia Power: The Utility Advantage

Georgia Power Company, the state's dominant investor-owned utility (serving 2.6M+ customers across 75% of Georgia), provides significant competitive advantages:

### Economic Development Rates

Georgia Power offers special economic development rates for qualifying large industrial customers including data centers:
- Discounted electricity pricing for new large loads
- Custom rate structures for specific project needs  
- Fast-track interconnection for economic development projects
- Grid infrastructure investment to support new facilities

### Rapid Infrastructure Expansion

Georgia Power has committed $2B+ in grid expansion to accommodate data center growth:
- New substations in metro Atlanta and rural counties
- Transmission line upgrades for increased capacity
- Distribution system enhancements
- Generation capacity additions

### Competitive Rates

Georgia's industrial electricity rates are among the lowest in the Southeast:
- Average industrial rate: ~7-8 cents/kWh (varies by customer class and usage)
- Significantly below national average
- Lower than Virginia Dominion Energy rates in many cases
- Custom economic development pricing for qualified projects

However, Georgia Power seeking rate increases to fund infrastructure expansion, with Public Service Commission scrutinizing cost allocation.

## Metro Atlanta: Why the Market Leads

Metro Atlanta's data center dominance stems from multiple converging factors:

### Strategic Location
- **Geographic center** of Southeast US
- **Atlanta ("Hotlanta")**: Major fiber crossroads for Southeast region
- **Equidistant** to major East Coast and Gulf markets
- **Hartsfield-Jackson Atlanta International Airport**: World's busiest airport for connectivity

### Fiber Infrastructure
- Multiple long-haul fiber routes converging in Atlanta
- Extensive metro fiber networks
- Carrier-neutral meet-me facilities
- Strong interconnection ecosystem developing

### Labor Market  
- **5.6M+ metro population** providing deep labor pool
- Georgia Tech, Georgia State, Emory universities producing technical graduates
- Competitive labor costs vs Northeast/California markets
- Right-to-work state reducing labor organizing risk

### Business Climate
- Pro-business state government
- Right-to-work labor laws
- Competitive tax environment (beyond data center incentives)
- Streamlined permitting in many counties

### Quality of Life
- Affordable cost of living vs Northeast and West Coast
- Strong cultural amenities (museums, arts, entertainment)
- Mild climate (though hot summers increase cooling costs)
- Diverse, growing metropolitan area

## Environmental and Regulatory Landscape

### Georgia Environmental Protection Division (EPD)

EPD administers environmental permits for data centers:

**Air Quality Permits**:
- Required for emergency generators
- NOx, VOC, CO, PM emissions regulated
- Tier 4 Final engines preferred for lower emissions
- Annual compliance testing required

**Stormwater Management**:
- Land disturbance permits under Erosion and Sediment Control Act
- Stormwater management plans must address quantity and quality
- Best management practices required
- Regular inspections during construction

**Water Resources**:
- Water withdrawal permits if using surface water for cooling
- Groundwater permits for well-based cooling
- Most metro Atlanta facilities use municipal water (avoiding permit complexity)

### Building Codes and Local Permitting

Georgia State Minimum Standard Codes based on International Code Council (ICC) standards:
- 2020 editions of building, electrical, mechanical, plumbing, fire codes
- Local amendments by county/municipality
- Fire marshal approval required
- Occupancy permits from local building departments

### County-Level Considerations

Metro Atlanta counties vary in receptivity and requirements:

**Fulton County** (Atlanta): Urban core, higher costs, more complex permitting
**Gwinnett County**: Northeast metro, strong tech presence, supportive
**Cobb County**: Northwest metro, mixed-use development, moderate support
**Douglas County**: West metro, major Amazon project, aggressive recruitment
**Butts County**: South metro, rural Tier 1, Amazon $11B+ commitment
**Coweta County**: Southwest, Atlas $17B proposal, transformative for county

## Economic Development and Site Selection

### Georgia Department of Economic Development

Georgia DED provides comprehensive support:
- **Site selection assistance**: Property databases, site evaluations
- **Incentive coordination**: Tax exemption applications, local incentive structuring
- **Permitting facilitation**: Agency coordination, timeline management
- **Workforce development**: Technical college partnerships, training programs
- **Custom solutions**: Tailored incentive packages for qualified projects

### County Economic Development Authorities

Local authorities offer additional incentives:
- Property tax abatements (5-10 years typical)
- Infrastructure improvements (roads, water/sewer extensions)
- Expedited permitting
- Workforce recruitment support

### Opportunity Zones

Many Georgia counties include federal Opportunity Zones offering:
- Capital gains tax benefits for qualified investments
- Long-term appreciation incentives
- Economic distress focus aligning with rural data center goals

## Workforce and Labor Market

### Technical Education System

Georgia's technical college system provides workforce pipeline:
- **Georgia Piedmont Technical College** (metro Atlanta): IT infrastructure programs
- **Gwinnett Technical College**: Networking, data center technician training
- **Chattahoochee Technical College**: North metro IT programs
- **Multiple rural technical colleges**: Workforce development for rural data centers

### Wage Requirements

"New quality jobs" under tax exemption typically defined as:
- Exceeding county average wage
- Full-time positions with benefits
- Permanent (not temporary/construction)

Metro Atlanta data center positions typically: $60K-$120K for technicians/engineers/managers

### Right-to-Work Status

Georgia is a right-to-work state:
- Workers cannot be required to join unions
- Lower unionization rates than Northeast
- Labor cost advantages
- Flexibility in workforce management

## Key Success Factors for Georgia Projects

1. **Act quickly on tax incentives**: Legislative environment may change; secure approvals soon
2. **Engage Georgia Department of Economic Development early**: State support valuable for site selection and incentives
3. **Understand county tier system**: Investment thresholds vary dramatically ($25M-$250M)
4. **Budget for $20M bond**: Unique Georgia requirement; plan financing accordingly
5. **Emphasize job creation**: Political sensitivity requires strong employment story
6. **Lock in Georgia Power rates**: Electricity cost escalation likely; negotiate long-term agreements
7. **Document economic benefits**: $3.4B construction activity, $823M operations impact compelling narrative
8. **Consider rural Tier 1 opportunities**: Lower thresholds ($25M), stronger incentive justification, transformative for counties
9. **Build local relationships**: County economic development authorities offer additional incentives
10. **Monitor 2026 legislation**: Incentive program may be modified; stay engaged with Georgia Chamber advocacy

## Challenges and Headwinds

Despite Georgia's momentum, developers should prepare for:

1. **Political scrutiny**: 70% of projects would occur without incentives finding creates vulnerability
2. **Rate increases**: Georgia Power infrastructure costs being allocated; budget power cost escalation
3. **Job creation criticism**: 50-180 permanent jobs per facility vs thousands in manufacturing alternative
4. **Land competition**: 249 announced projects competing for prime metro Atlanta sites
5. **Rural development mixed results**: Incentives aim to steer to rural areas but most growth still metro
6. **Residential ratepayer concerns**: Similar to Virginia/Maryland, electricity cost impacts becoming political issue

## 2026-2030 Outlook

Georgia will remain a top-tier US data center market but faces adjustment period:

**Favorable trends**:
- AI demand driving continued investment  
- Georgia Power infrastructure expansion enabling capacity
- Metro Atlanta fiber and interconnection ecosystem maturing
- State government generally supportive despite scrutiny
- Competitive advantages vs constrained Virginia market

**Challenges to navigate**:
- Legislative pressure on tax incentives
- Power cost escalation
- Land availability and pricing in metro Atlanta
- Political expectations for job creation
- Balancing metro and rural development

**Strategic positioning**: Georgia offers compelling alternative to Virginia's grid-constrained market, with more flexible incentive thresholds, competitive power pricing (for now), strong fiber infrastructure, and deep labor pool. Developers willing to navigate political landscape and Georgia Power rate uncertainty can build world-class facilities in America's fastest-growing data center market.
`,
  stepByStep: [
    /* Steps would mirror the comprehensive structure from Virginia/Maryland but tailored to Georgia's specific processes */
  ],
  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Georgia Department of Economic Development',
      purpose: 'Primary state economic development agency coordinating incentives, site selection, and business support.',
      contactType: 'authority',
      typicalEngagement: 'Site selection, tax incentive coordination, permitting facilitation, workforce development.',
      contactInfo: {
        website: 'https://georgia.org',
        phone: '404-962-4000'
      }
    },
    {
      role: 'Electric Utility',
      organization: 'Georgia Power Company',
      purpose: 'Dominant investor-owned utility serving 75% of Georgia. Provides economic development rates and rapid infrastructure expansion.',
      contactType: 'utility',
      typicalEngagement: 'Service applications, economic development rates, interconnection, grid planning.',
      contactInfo: {
        website: 'https://www.georgiapower.com',
        phone: '888-660-5890'
      }
    },
    {
      role: 'Tax Administration',
      organization: 'Georgia Department of Revenue',
      purpose: 'Administers high-tech data center equipment tax exemption program including bond requirements.',
      contactType: 'authority',
      typicalEngagement: 'Tax exemption applications, bond posting, compliance verification.',
      contactInfo: {
        website: 'https://dor.georgia.gov',
        phone: '877-423-6711'
      }
    },
    {
      role: 'Environmental Regulation',
      organization: 'Georgia Environmental Protection Division',
      purpose: 'State environmental agency issuing air quality, stormwater, and water resource permits.',
      contactType: 'authority',
      typicalEngagement: 'Environmental permit applications, compliance monitoring, inspections.',
      contactInfo: {
        website: 'https://epd.georgia.gov',
        phone: '404-656-4713'
      }
    },
    {
      role: 'Utility Regulation',
      organization: 'Georgia Public Service Commission',
      purpose: 'Regulates Georgia Power rates and service. Reviewing cost allocation for data center infrastructure expansion.',
      contactType: 'authority',
      typicalEngagement: 'Rate case proceedings, service territory issues, complaint resolution.',
      contactInfo: {
        website: 'https://www.psc.ga.gov',
        phone: '404-656-4501'
      }
    }
  ],
  estimatedCosts: {
    total: '$250M - $1B+ depending on scale',
    breakdown: [
      {
        item: 'Land Acquisition',
        cost: '$5M - $50M',
        notes: 'Metro Atlanta $500K-$1.5M/acre; rural Tier 1 counties $50K-$300K/acre'
      },
      {
        item: 'Site Development',
        cost: '$3M - $25M',
        notes: 'Grading, stormwater, utilities, roads, landscaping'
      },
      {
        item: 'Building Shell',
        cost: '$100M - $400M',
        notes: '30-100MW facility; metro Atlanta construction costs competitive'
      },
      {
        item: 'Electrical Infrastructure',
        cost: '$40M - $250M',
        notes: 'Georgia Power interconnection, distribution, UPS, generators, switchgear'
      },
      {
        item: 'Mechanical/Cooling',
        cost: '$30M - $180M',
        notes: 'Chillers, towers, CRAC units. Atlanta heat increases cooling requirements'
      },
      {
        item: 'IT Infrastructure',
        cost: '$20M - $120M',
        notes: 'Racks, cabling, network equipment'
      },
      {
        item: 'Fire Protection',
        cost: '$4M - $18M',
        notes: 'Sprinklers, detection, suppression'
      },
      {
        item: 'Professional Services',
        cost: '$8M - $35M',
        notes: 'Architecture, engineering, commissioning, legal, PM'
      },
      {
        item: 'Bond Requirement',
        cost: 'Up to $20M',
        notes: 'Georgia unique bond requirement; letter of credit or cash'
      }
    ],
    notes: 'Tax exemption saves 6-9% on qualifying equipment (combined state/local). Bond requirement ties up capital. Electricity 75% of operating costs; budget escalation.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '16-28 months from site acquisition to operations',
    phases: [
      { phase: 'Georgia DED Engagement and Site Selection', duration: '2-4 months' },
      { phase: 'Tax Exemption Application and Bond', duration: '1-3 months' },
      { phase: 'Georgia Power Service Agreement', duration: '4-12 months' },
      { phase: 'Local Zoning and Permits', duration: '3-9 months' },
      { phase: 'EPD Environmental Permits', duration: '3-6 months' },
      { phase: 'Design and Engineering', duration: '4-8 months' },
      { phase: 'Construction', duration: '12-20 months' },
      { phase: 'Commissioning', duration: '2-4 months' }
    ],
    factors: ['Georgia Power generally faster than Virginia Dominion on interconnection', '2026 legislation could change incentive application process', 'Metro Atlanta land competition extending site acquisition', 'Construction labor available but competitive'],
    criticalPath: ['Tax exemption approval (with bond)', 'Georgia Power service agreement', 'Major equipment procurement', 'Building permit and construction']
  },
  practicalTips: [
    'Georgia tax exemption more flexible thresholds than Virginia ($25M-$250M vs $150M)',
    'Metro Atlanta has overtaken Northern Virginia in leasing activity; momentum is real',
    'Georgia Power economic development rates competitive; negotiate early',
    '$20M bond requirement unique to Georgia; plan financing accordingly',
    'Tier 1 rural counties offer $25M threshold vs $250M in metro Atlanta',
    '70% of projects would occur without incentives per state audit; legislative risk exists',
    'Emphasize job creation and economic impact given political sensitivity',
    'Amazon, Microsoft, T5, Atlas investments demonstrate market validation',
    'Atlanta heat/humidity increases cooling costs vs Virginia',
    'Right-to-work state provides labor flexibility',
    'Georgia DED site selection support is valuable; engage early',
    'County economic development authorities offer additional property tax abatements',
    'Opportunity Zones provide federal tax benefits in many locations',
    'Monitor 2026 legislative session for potential incentive program changes',
    'Georgia Power rate increases likely; lock in long-term agreements'
  ],
  commonMistakes: [
    'Underestimating $20M bond impact on project financing',
    'Assuming all Georgia counties equal; Tier 1-4 thresholds vary $25M-$250M',
    'Not emphasizing job creation given political scrutiny of low employment numbers',
    'Missing Georgia DED engagement; state support valuable for incentives and site selection',
    'Underbudgeting power cost escalation; Georgia Power seeking rate increases',
    'Ignoring 2026 legislative risk to incentive program',
    'Not documenting economic benefits; $3.4B construction/$823M operations impact needed for support',
    'Assuming metro Atlanta only option; rural Tier 1 offers lower thresholds',
    'Overlooking county property tax abatements; additional incentives available',
    'Not accounting for Atlanta heat in cooling system design; higher loads than Virginia'
  ],
  faqs: [
    {
      question: 'How does Georgia\'s tax incentive compare to Virginia\'s?',
      answer: 'Georgia offers more flexible thresholds ($25M-$250M based on county tier vs Virginia\'s flat $150M) and complete state/local sales tax exemption (6-9% combined vs Virginia\'s 4.3% state only). However, Georgia requires $20M bond and does not exempt electricity (Virginia does). Georgia creates 25-50 jobs minimum vs Virginia 50 (or 25 in distressed areas). For smaller facilities, Georgia more accessible. For hyperscale, Virginia electricity exemption more valuable. Georgia\'s metro Atlanta emergence as #1 market and Georgia Power rates make it compelling alternative.',
      category: 'Incentives'
    },
    {
      question: 'Why has metro Atlanta overtaken Northern Virginia?',
      answer: 'Multiple factors: (1) Virginia grid constraints with 5-6 year PJM queue times vs Georgia Power faster expansion; (2) Flexible Georgia tax thresholds ($25M-$250M) vs Virginia $150M; (3) Competitive Georgia Power rates vs Dominion increases; (4) Metro Atlanta strategic Southeast location with major fiber crossroads; (5) Deep labor pool (5.6M metro) with lower costs than DC; (6) Massive pipeline creating ecosystem (Amazon $11B, Microsoft $2.8B, T5 $16B, Atlas $17B); (7) AI demand explosion requiring capacity Virginia struggling to provide. First time in industry history major market has displaced Virginia leadership.',
      category: 'Market Overview'
    }
  ],
  tags: ['georgia', 'atlanta', 'georgia-power', 'tax-incentives', 'tier-counties', 'amazon-aws', 'microsoft'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Code', 'Georgia Market Research 2026']
}];
