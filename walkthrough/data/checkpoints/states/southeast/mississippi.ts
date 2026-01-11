import { WalkthroughCheckpoint } from '../../../../types/index';

export const MISSISSIPPI_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'mississippi-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Mississippi',
  estimatedDuration: '14-24 months for full project lifecycle',
  overview: `Mississippi represents a frontier market for data center development, offering the lowest operating costs in the Southeast US, aggressive economic development incentives through Mississippi Development Authority, and competitive electricity rates from Entergy Mississippi and TVA territory in northern counties. The state provides exceptional cost advantages including remarkably low land prices ($25K-$100K/acre in most markets), minimal labor costs, rock-bottom property taxes, and business-friendly regulatory environment with streamlined permitting. However, Mississippi faces significant market challenges: extremely limited fiber infrastructure outside Jackson metro area, very small technology ecosystem with minimal established data center presence, limited technical labor pool requiring extensive recruitment and training, and perception challenges regarding business climate and infrastructure. The state lacks validation from major hyperscale deployments, has no significant data center pipeline, and struggles with workforce education metrics. Mississippi is best suited for ultra-cost-sensitive workloads, disaster recovery sites, or strategic deployments where rock-bottom costs outweigh market limitations. The Mississippi Development Authority provides aggressive support including custom incentive packages, but projects must realistically assess market constraints and plan for significant infrastructure and workforce development investment. Not appropriate for most enterprise or hyperscale projects, but compelling for specific cost-optimized use cases.`,
  objectives: [
    'Navigate Mississippi Development Authority economic incentives and custom packages',
    'Leverage exceptionally low operating costs (lowest in Southeast)',
    'Understand limited fiber infrastructure and connectivity planning requirements',
    'Address small technical labor pool through recruitment and training programs',
    'Comply with business-friendly Mississippi regulatory environment',
    'Manage Entergy Mississippi or TVA service and competitive industrial rates',
    'Realistically assess market limitations and infrastructure gaps',
    'Determine if Mississippi cost advantages justify market constraints for specific use cases'
  ],
  requiredDocuments: [
    {
      name: 'Mississippi Development Authority Incentive Application',
      description: 'Application for state economic development incentives. MDA offers custom packages for qualifying projects including tax credits, exemptions, and workforce training.',
      required: false
    },
    {
      name: 'Entergy Mississippi or TVA Service Agreement',
      description: 'Electrical service agreement. Entergy Mississippi serves most of state; TVA serves northern tier counties. Both offer economic development rates.',
      required: true
    },
    {
      name: 'County Business License and Zoning Approval',
      description: 'Local business license and zoning compliance. Mississippi counties generally streamlined; economic development focus.',
      required: true
    },
    {
      name: 'Mississippi Department of Environmental Quality Air Permit',
      description: 'Air quality permit from MDEQ for emergency backup generators.',
      required: true
    },
    {
      name: 'Mississippi Stormwater Management Permit',
      description: 'NPDES permit for construction activities disturbing 1+ acres under Mississippi Pollutant Discharge Elimination System.',
      required: true
    },
    {
      name: 'Building Permit',
      description: 'Local building permit under Mississippi State Building Code. Fire marshal approval required.',
      required: true
    },
    {
      name: 'Mississippi Development Authority Certification',
      description: 'MDA certification for economic development projects. Provides access to state support and custom incentive structuring.',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'Mississippi Advantage Jobs Act',
      version: 'Miss. Code Ann. § 57-100-1 et seq.',
      reference: 'Mississippi Code Title 57, Chapter 100',
      summary: 'Provides tax incentives for capital investment and job creation. Credits, exemptions, and accelerated depreciation for qualifying projects.',
      organization: 'Mississippi Development Authority',
      mandatory: false
    },
    {
      title: 'Mississippi Air Emissions Regulations',
      version: 'Miss. Admin. Code 11-2',
      reference: 'Mississippi Administrative Code Title 11, Part 2',
      summary: 'Air emissions standards for stationary sources including data center emergency generators. NOx, VOC, CO, PM regulations.',
      organization: 'Mississippi Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'Mississippi Water Pollution Control Law',
      version: 'Miss. Code Ann. § 49-17-1 et seq.',
      reference: 'Mississippi Code Title 49, Chapter 17',
      summary: 'Stormwater management and NPDES permitting for construction and industrial discharges.',
      organization: 'Mississippi Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'Mississippi State Building Code',
      version: '2018 International Building Code',
      reference: 'Mississippi State Building Code Council',
      summary: 'State building code based on International Code Council standards. Local amendments minimal.',
      organization: 'Mississippi State Building Code Council',
      mandatory: true
    },
    {
      title: 'Entergy Mississippi Economic Development Rates',
      version: '2026',
      reference: 'Mississippi PSC Approved Tariffs',
      summary: 'Economic development electric rates for qualifying large industrial customers.',
      organization: 'Entergy Mississippi',
      mandatory: false
    }
  ],
  risks: [
    {
      title: 'Extremely Limited Fiber Infrastructure',
      description: 'Mississippi has minimal fiber infrastructure outside Jackson metro. Long-haul routes bypass state for Atlanta, Memphis, New Orleans, Dallas hubs. Rural Mississippi essentially unserved. Limited carrier presence; AT&T, CSpire (regional), scattered others. Building fiber routes expensive.',
      likelihood: 'high',
      impact: 'critical',
      category: 'technical',
      mitigations: [
        'Focus on Jackson metro for best (though still limited) fiber availability',
        'Budget $5M-$20M for fiber route extensions from major hubs (Memphis, Atlanta)',
        'Engage CSpire (Mississippi-based carrier) for in-state routes',
        'Consider hybrid architectures minimizing bandwidth requirements',
        'Plan 12-24 month fiber build timeline into project schedule',
        'Work with Mississippi Development Authority on broadband expansion programs',
        'Evaluate if use case justifies connectivity limitations and investment'
      ],
      costImpact: '$5M-$20M fiber infrastructure build; 12-24 month timeline extension'
    },
    {
      title: 'Very Limited Technical Labor Pool',
      description: 'Mississippi has smallest technology workforce in Southeast. Limited computer science programs; Mississippi State and Ole Miss produce small graduating classes. No established data center operations workforce. Must recruit from outside state or invest heavily in training.',
      likelihood: 'high',
      impact: 'high',
      category: 'operational',
      mitigations: [
        'Plan for extensive recruitment from Memphis, Birmingham, New Orleans, Atlanta markets',
        'Offer premium compensation (20-30% above market) to attract out-of-state talent',
        'Partner with Mississippi State University and Ole Miss for workforce pipeline',
        'Develop comprehensive training programs with Mississippi community college system',
        'Leverage remote management and automation to minimize on-site staffing',
        'Work with Mississippi Development Authority workforce development programs',
        'Consider build-operate-transfer model with experienced operator'
      ],
      costImpact: '$1M-$4M annually in premium wages; $500K-$2M training program development'
    },
    {
      title: 'No Market Validation or Ecosystem',
      description: 'Mississippi has no significant data center presence or pipeline. No hyperscale validation, limited vendor ecosystem, no specialized contractors. Essentially starting from zero. Market perception challenges regarding infrastructure and workforce.',
      likelihood: 'high',
      impact: 'medium',
      category: 'market',
      mitigations: [
        'Position as ultra-low-cost frontier market for specific use cases',
        'Target disaster recovery, backup, or cost-optimized workloads vs primary production',
        'Accept that vendor ecosystem will require Memphis/Atlanta contractors',
        'Build comprehensive business case emphasizing cost advantages (40-60% vs primary markets)',
        'Engage Mississippi Development Authority for political and community support',
        'Consider partnership with established operator for market credibility',
        'Realistic expectations: Mississippi not competing for hyperscale projects'
      ],
      costImpact: 'Higher contractor costs due to travel; limited competitive bidding'
    },
    {
      title: 'Tornado and Hurricane Risk',
      description: 'Mississippi faces dual severe weather threats: Dixie Alley tornadoes and Gulf Coast hurricanes. Coastal areas vulnerable to hurricane storm surge and wind. Inland areas tornado risk. 2011 tornadoes, 2005 Katrina, 2020 Laura demonstrated destructive potential.',
      likelihood: 'medium',
      impact: 'high',
      category: 'operational',
      mitigations: [
        'Design to FEMA safe room standards for tornado resistance',
        'Coastal locations require hurricane wind and flood design (avoid if possible)',
        'Reinforce critical infrastructure against severe weather',
        'Implement advanced weather monitoring and emergency response',
        'Ensure comprehensive insurance coverage including wind and flood',
        'Site selection away from coastal areas and highest-risk tornado zones',
        'Install backup systems and redundancy for weather-related outages'
      ],
      costImpact: '$4M-$15M enhanced structural design; higher insurance premiums'
    },
    {
      title: 'Limited Market Size and Growth Prospects',
      description: 'Mississippi has smallest economy in Southeast, limited population (3M), minimal technology sector, and slow growth. Data center demand limited to in-state requirements (very small). Market entirely dependent on out-of-state customers willing to accept Mississippi location.',
      likelihood: 'high',
      impact: 'medium',
      category: 'market',
      mitigations: [
        'Accept Mississippi as cost play, not market proximity play',
        'Target customers prioritizing costs over geography (disaster recovery, archival, backup)',
        'Position as geographic diversity alternative to concentrated Atlanta/Northern Virginia',
        'Emphasize cost advantages: 40-60% lower total costs vs primary markets',
        'Focus on cloud service providers seeking ultra-low-cost capacity',
        'Build business case around specific workloads suitable for Mississippi constraints',
        'Realistic growth expectations: slow, steady vs explosive pipeline'
      ],
      costImpact: 'Limited expansion opportunities; difficulty attracting diverse customer base'
    }
  ],
  detailedContent: `
# Data Center Development in Mississippi: The Frontier Market

## Market Overview and Reality Check

Mississippi represents the ultimate cost-optimized data center market in the Southeast: rock-bottom operating expenses, aggressive state incentives, and minimal regulatory friction. However, it also presents the region's most significant market challenges: limited fiber infrastructure, small technical workforce, no established ecosystem, and perception headwinds.

**Mississippi is not for every project.** It serves specific use cases where ultra-low costs justify market constraints.

### The Cost Advantage: Lowest in Southeast

Mississippi offers unmatched cost advantages:

**Land Costs**:
- Jackson metro: $50K-$150K/acre
- Secondary cities (Tupelo, Hattiesburg, Meridian): $30K-$100K/acre
- Rural Mississippi: $25K-$75K/acre
- **40-60% below Georgia/Virginia; 60-80% below Northern Virginia**

**Labor Costs**:
- Data center technicians: $40K-$60K
- Engineers: $65K-$85K
- Managers: $80K-$110K
- **20-35% below Atlanta/Nashville markets**

**Electricity Costs**:
- Entergy Mississippi industrial rates: 6.5-8.5 cents/kWh (varies)
- TVA territory (northern counties): 6-8 cents/kWh
- Among lowest in nation for large industrial loads

**Property Taxes**:
- Extremely low compared to other states
- Counties negotiate abatements readily
- Total occupancy costs dramatically lower

**Total Cost of Ownership**:
- 40-60% below Georgia/Virginia primary markets
- Compelling for cost-sensitive workloads

### The Market Challenges: Significant and Real

**Fiber Infrastructure**:
- Minimal long-haul routes through Mississippi
- Jackson has some connectivity; rest of state very limited
- Major routes bypass for Atlanta, Memphis, New Orleans, Dallas
- Fiber builds expensive ($5M-$20M) and time-consuming (12-24 months)

**Technical Workforce**:
- Very small technology labor pool
- Mississippi State University and Ole Miss produce limited CS/engineering graduates
- No established data center operations workforce
- Must recruit from Memphis, Birmingham, New Orleans, Atlanta
- Training infrastructure limited

**Market Ecosystem**:
- No significant data center presence or pipeline
- No hyperscale validation
- Limited vendor and contractor ecosystem
- Specialized data center contractors primarily Memphis/Atlanta-based
- No colocation market or interconnection ecosystem

**Perception**:
- Mississippi education and workforce metrics among lowest in nation
- Business climate perceptions (though improving)
- Infrastructure concerns (justified regarding fiber)

### Who Should Consider Mississippi?

Mississippi makes sense for:

1. **Ultra-cost-sensitive workloads**: Disaster recovery, backup, archival storage where costs paramount
2. **Geographic diversity**: Alternative to concentrated Atlanta/Virginia deployments
3. **Build-to-suit projects**: Hyperscale operators controlling entire stack and willing to invest in infrastructure
4. **Federal/government**: Where security and cost matter more than ecosystem
5. **Long-term cost optimization**: Operators with 10+ year horizon where cumulative cost savings justify upfront investment

Mississippi does NOT make sense for:

1. Enterprise colocation requiring extensive ecosystem
2. Low-latency applications requiring proximity to fiber hubs
3. Projects requiring large technical workforce immediately
4. Operators needing established vendor/contractor community
5. Applications requiring extensive interconnection

## Mississippi Development Authority: Your Primary Partner

MDA provides aggressive economic development support:

### Custom Incentive Packages

MDA structures tailored packages for qualifying projects:
- Tax credits and exemptions (capital investment, job creation)
- Workforce training grants
- Infrastructure assistance (roads, utilities)
- Expedited permitting coordination
- Site selection support

### Mississippi Advantage Jobs Act

Primary incentive program provides:
- Income tax credits for capital investment
- Sales tax exemptions on equipment (case-by-case)
- Property tax abatements (negotiated locally)
- Job creation credits
- Accelerated depreciation

### Workforce Development

MDA coordinates workforce programs:
- Mississippi community college system training
- Customized curriculum development
- Training grants for new employees
- Incumbent worker training support

### Infrastructure Support

MDA facilitates infrastructure improvements:
- Road and utility extensions
- Broadband expansion coordination
- Site development assistance

## Electricity: Entergy Mississippi vs TVA Territory

### Entergy Mississippi

Entergy Mississippi serves most of the state:

**Coverage**:
- Central, southern, and coastal Mississippi
- Jackson metro and Gulf Coast
- 450K+ customers

**Economic Development Rates**:
- Custom rates for qualifying large loads
- Competitive industrial pricing (6.5-8.5 cents/kWh range)
- Economic development incentive programs

**Grid Capacity**:
- Generally available; Mississippi not capacity-constrained
- Willing to invest for economic development projects
- Interconnection timelines reasonable

**Considerations**:
- Part of Entergy multi-state system
- Rate regulation by Mississippi Public Service Commission
- Hurricane risk management for Gulf Coast facilities

### Tennessee Valley Authority (TVA)

TVA serves northern Mississippi counties:

**Coverage**:
- Northern tier counties bordering Tennessee
- Tupelo area (largest city in TVA territory)
- Distributed through local municipal utilities and cooperatives

**Economic Development Rates**:
- Highly competitive industrial rates (6-8 cents/kWh)
- TVA aggressive in economic development
- Long-term rate stability emphasis

**Advantages**:
- Federal utility with economic development mission
- Strong industrial customer experience
- Generally most competitive rates in Mississippi

**Tupelo Market**:
- Largest city in Mississippi TVA territory (~38K population)
- Some manufacturing base
- Better fiber connectivity than rural Mississippi (but still limited)

## Jackson Metro: Mississippi's Best Market

Jackson, Mississippi's capital and largest metro (580K), offers best Mississippi data center location:

### Advantages

**Fiber Connectivity**:
- Best in state (though still limited vs other Southeast markets)
- AT&T, CSpire (Mississippi regional carrier), others
- Some long-haul routes through Jackson
- Connectivity to Memphis, New Orleans, Atlanta possible

**Labor Pool**:
- Largest in Mississippi
- Mississippi State University and Ole Miss alumni presence
- Some technology workforce from state government and financial services
- Easier recruitment from Memphis (210 miles), Birmingham (240 miles)

**Infrastructure**:
- Jackson-Medgar Wiley Evers International Airport
- Interstate access (I-20, I-55)
- Industrial sites available
- Utilities (water, sewer) adequate

**Business Services**:
- Capital city with professional services
- Banking and financial community
- Legal and accounting support

### Considerations

**Economic Challenges**:
- Jackson facing economic headwinds and population decline
- City infrastructure aging (water system issues)
- State government budget constraints

**Political Environment**:
- State-local political tensions
- Infrastructure investment debates

**Site Selection**:
- Consider suburban Jackson or Rankin County vs city proper
- Industrial parks outside city limits often better infrastructure

## Alternative Markets

### Tupelo (Northern Mississippi, TVA Territory)

**Advantages**:
- TVA territory with competitive rates
- Some manufacturing base and workforce
- Less expensive than Jackson
- Furniture manufacturing heritage provides industrial infrastructure

**Challenges**:
- Small market (38K city, 140K metro)
- Very limited fiber connectivity
- Small technical workforce
- 100+ miles from Memphis

### DeSoto County (Northern Mississippi, Memphis Suburbs)

**Advantages**:
- Memphis suburban counties (Southaven, Horn Lake, Olive Branch)
- Best fiber connectivity potential (proximity to Memphis)
- Access to Memphis labor pool (commuting)
- Growing residential population

**Challenges**:
- Higher costs than rest of Mississippi (Memphis influence)
- Still Mississippi constraints (workforce, ecosystem)
- Competition from Memphis proper and Tennessee

### Gulf Coast (Gulfport/Biloxi)

**Advantages**:
- Coastal location
- Tourism and gaming economy provides some infrastructure
- Military presence (Keesler Air Force Base)

**Challenges**:
- Hurricane risk (Katrina 2005 demonstrated vulnerability)
- Flood insurance expensive
- Limited fiber connectivity
- Not recommended for data centers due to weather risk

## Environmental and Regulatory Landscape

### Mississippi Department of Environmental Quality (MDEQ)

MDEQ administers environmental permits:

**Air Quality Permits**:
- Required for emergency generators
- NOx, VOC, CO, PM emissions regulated
- Generally streamlined process

**Stormwater Management**:
- NPDES permits for construction disturbing 1+ acres
- Stormwater management plans required
- Less complex than some states

**Water Resources**:
- Water withdrawal permits if needed
- Most facilities use municipal water

### Building Codes and Permitting

Mississippi State Building Code based on International Code Council:
- 2018 IBC editions
- Local amendments minimal
- Generally streamlined vs other states
- Tornado design requirements for structural hardening

### Permitting Timeline

Mississippi permitting typically faster than Georgia/Virginia:
- Less complex regulatory environment
- Smaller government agencies (faster response)
- Economic development priority
- 6-12 months typical for major permits

## Workforce Development Strategy

Given Mississippi's limited technical workforce, comprehensive strategy essential:

### University Partnerships

**Mississippi State University** (Starkville):
- Engineering and computer science programs
- Workforce pipeline development
- Research partnerships

**University of Mississippi** (Oxford):
- Computer science programs
- Business and engineering
- Alumni recruitment

### Community College System

Mississippi has 15 community colleges:
- Customized training programs available
- MDA coordinates workforce development
- Lower-cost training alternative

### Out-of-State Recruitment

Plan for significant recruitment beyond Mississippi:
- Memphis (closest major tech market)
- Birmingham, Alabama
- New Orleans, Louisiana
- Atlanta, Georgia (willing to relocate for opportunity)

### Compensation Strategy

Offer competitive compensation to attract talent:
- 20-30% premium over Mississippi market to attract from Memphis/Birmingham
- Still 10-20% below Atlanta/Nashville costs
- Relocation assistance for out-of-state hires
- Quality of life and cost of living advantages

## Key Success Factors for Mississippi Projects

1. **Realistic expectations about market constraints**: Fiber, workforce, ecosystem limitations real
2. **Budget for fiber infrastructure build**: $5M-$20M and 12-24 months typical
3. **Engage Mississippi Development Authority early**: State support critical for success
4. **Focus on Jackson metro for best connectivity**: Other markets even more challenging
5. **Develop comprehensive workforce strategy**: Recruitment and training investment required
6. **Emphasize cost advantages**: 40-60% savings vs primary markets justify investment
7. **Plan for Memphis/Atlanta contractors**: Limited local vendor ecosystem
8. **Design for severe weather**: Tornado hardening essential
9. **Build political and community support**: MDA helps navigate
10. **Target right use cases**: Disaster recovery, backup, cost-optimized workloads vs latency-sensitive production

## Challenges and Reality

1. **Fiber infrastructure**: Most significant barrier; expensive to address
2. **Technical workforce**: Small pool; recruitment and training required
3. **No market ecosystem**: Vendor, contractor, interconnection ecosystem absent
4. **Perception challenges**: Education and infrastructure metrics create headwinds
5. **Limited market size**: Slow growth prospects vs Georgia/Virginia
6. **Severe weather risk**: Tornadoes and hurricanes require hardening

## 2026-2030 Outlook

Mississippi will remain an ultra-low-cost frontier market:

**Stable positioning**:
- Cost advantages persistent (40-60% below primary markets)
- MDA continues aggressive economic development
- Entergy Mississippi and TVA competitive rates
- Business-friendly regulatory environment

**Infrastructure improvements**:
- Gradual fiber expansion (state broadband initiatives)
- Workforce development programs expanding
- But Mississippi still years behind Georgia/Virginia

**Market reality**:
- Not competing for hyperscale pipeline
- Slow, steady growth vs explosive development
- Niche market for cost-optimized deployments
- Geographic diversity and disaster recovery positioning

**Strategic fit**: Mississippi works for ultra-cost-sensitive projects where 40-60% cost savings justify infrastructure investment and market constraints. Not suitable for most enterprise or hyperscale projects, but compelling for disaster recovery, backup, archival storage, or operators with long-term cost optimization horizon willing to invest in fiber and workforce development. Realistic assessment of limitations essential.
`,
  stepByStep: [],
  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Mississippi Development Authority',
      purpose: 'Primary state economic development agency. Critical partner for Mississippi projects providing incentives, site selection, and infrastructure coordination.',
      contactType: 'authority',
      typicalEngagement: 'Custom incentive packages, site selection, workforce development, infrastructure support.',
      contactInfo: {
        website: 'https://www.mississippi.org',
        phone: '601-359-3449'
      }
    },
    {
      role: 'Electric Utility - Entergy Territory',
      organization: 'Entergy Mississippi',
      purpose: 'Investor-owned utility serving most of Mississippi. Provides economic development rates for qualifying projects.',
      contactType: 'utility',
      typicalEngagement: 'Service applications, economic development rates, interconnection.',
      contactInfo: {
        website: 'https://www.entergy-mississippi.com',
        phone: '800-368-3749'
      }
    },
    {
      role: 'Electric Utility - TVA Territory',
      organization: 'Tennessee Valley Authority',
      purpose: 'Federal utility serving northern Mississippi counties. Highly competitive industrial rates distributed through local utilities.',
      contactType: 'utility',
      typicalEngagement: 'Economic development rates, large load service.',
      contactInfo: {
        website: 'https://www.tva.com',
        phone: '865-632-2101'
      }
    },
    {
      role: 'Environmental Regulation',
      organization: 'Mississippi Department of Environmental Quality',
      purpose: 'State environmental agency issuing air quality, stormwater, and water permits.',
      contactType: 'authority',
      typicalEngagement: 'Environmental permit applications, compliance monitoring.',
      contactInfo: {
        website: 'https://www.mdeq.ms.gov',
        phone: '601-961-5171'
      }
    },
    {
      role: 'Jackson Economic Development',
      organization: 'Greater Jackson Chamber Partnership',
      purpose: 'Jackson metro economic development organization. Provides local support and incentives.',
      contactType: 'authority',
      typicalEngagement: 'Site selection, local incentives, business support.',
      contactInfo: {
        website: 'https://www.greaterjacksonms.com',
        phone: '601-948-7575'
      }
    },
    {
      role: 'Fiber Provider - Regional',
      organization: 'CSpire',
      purpose: 'Mississippi-based telecommunications carrier. Primary regional fiber provider for in-state routes.',
      contactType: 'vendor',
      typicalEngagement: 'Fiber connectivity, route planning, custom builds.',
      contactInfo: {
        website: 'https://www.cspire.com',
        phone: '855-277-4735'
      }
    }
  ],
  estimatedCosts: {
    total: '$180M - $700M depending on scale (plus fiber infrastructure)',
    breakdown: [
      {
        item: 'Land Acquisition',
        cost: '$1M - $10M',
        notes: 'Jackson $50K-$150K/acre; rural $25K-$75K/acre. Lowest in Southeast.'
      },
      {
        item: 'Site Development',
        cost: '$2M - $18M',
        notes: 'Grading, stormwater, utilities, roads'
      },
      {
        item: 'Fiber Infrastructure Build',
        cost: '$5M - $20M',
        notes: 'Major cost item for Mississippi. Route extensions from Memphis, Atlanta, New Orleans. 12-24 month timeline.'
      },
      {
        item: 'Building Shell',
        cost: '$75M - $320M',
        notes: '20-80MW facility; tornado hardening increases costs 8-12%'
      },
      {
        item: 'Electrical Infrastructure',
        cost: '$28M - $180M',
        notes: 'Entergy or TVA interconnection, distribution, UPS, generators'
      },
      {
        item: 'Mechanical/Cooling',
        cost: '$24M - $140M',
        notes: 'Chillers, towers, CRAC units'
      },
      {
        item: 'IT Infrastructure',
        cost: '$14M - $95M',
        notes: 'Racks, cabling, network equipment'
      },
      {
        item: 'Fire Protection',
        cost: '$3M - $14M',
        notes: 'Sprinklers, detection, suppression'
      },
      {
        item: 'Professional Services',
        cost: '$6M - $28M',
        notes: 'Architecture, engineering, commissioning. Memphis/Atlanta firms typical.'
      },
      {
        item: 'Workforce Development',
        cost: '$500K - $2M',
        notes: 'Training programs, recruitment. Mississippi workforce investment required.'
      }
    ],
    notes: 'Mississippi offers 40-60% lower costs vs Georgia/Virginia EXCEPT fiber infrastructure ($5M-$20M) which is major incremental expense. Total project still cost-competitive if fiber investment amortized. MDA incentives reduce effective costs further.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '14-24 months from site acquisition to operations (plus 12-24 months fiber build if required)',
    phases: [
      { phase: 'MDA Engagement and Site Selection', duration: '2-3 months' },
      { phase: 'Fiber Route Planning and Build', duration: '12-24 months (parallel with other activities)' },
      { phase: 'MDA Incentive Application', duration: '1-2 months' },
      { phase: 'Entergy or TVA Service Agreement', duration: '3-6 months' },
      { phase: 'Local Zoning and Permits', duration: '2-4 months' },
      { phase: 'MDEQ Environmental Permits', duration: '2-4 months' },
      { phase: 'Design and Engineering', duration: '4-8 months' },
      { phase: 'Construction', duration: '10-16 months' },
      { phase: 'Commissioning', duration: '2-4 months' }
    ],
    factors: ['Fiber build is critical path and longest timeline item', 'Mississippi permitting generally faster than Georgia/Virginia', 'Smaller market means less competition for resources', 'Construction labor available and low-cost'],
    criticalPath: ['Fiber infrastructure build and testing', 'Workforce recruitment and training', 'Major equipment procurement', 'Building permit and construction']
  },
  practicalTips: [
    'Mississippi is cost play, not ecosystem play; realistic expectations essential',
    'Budget $5M-$20M for fiber infrastructure and 12-24 month build timeline',
    'Jackson metro offers best (though still limited) fiber connectivity in state',
    'Land costs 40-80% below other Southeast markets; extraordinary savings',
    'TVA territory (northern Mississippi) typically most competitive electricity rates',
    'Mississippi Development Authority provides aggressive support; engage early',
    'Plan for out-of-state workforce recruitment; local technical pool very limited',
    'Tornado hardening non-negotiable; budget 8-12% structural premium',
    'Memphis/Atlanta contractors typical; limited local vendor ecosystem',
    'Target disaster recovery, backup, cost-optimized workloads vs latency-sensitive production',
    'Mississippi Advantage Jobs Act less generous than Georgia but still valuable',
    'DeSoto County (Memphis suburbs) offers proximity to Memphis labor and fiber',
    'Avoid Gulf Coast due to hurricane risk unless specific use case justifies',
    'CSpire (Mississippi carrier) important partner for in-state fiber routes',
    'Total cost of ownership 40-60% lower than Georgia/Virginia despite fiber investment'
  ],
  commonMistakes: [
    'Underestimating fiber infrastructure investment; $5M-$20M and 12-24 months real',
    'Assuming local technical workforce exists; must recruit from Memphis/Birmingham/Atlanta',
    'Not engaging Mississippi Development Authority; state support critical',
    'Expecting vendor ecosystem; Memphis/Atlanta contractors required',
    'Overlooking severe weather hardening; tornado risk significant',
    'Assuming all Mississippi markets equal; Jackson far ahead of rural areas',
    'Not planning comprehensive workforce development; training investment required',
    'Missing TVA territory opportunities; northern counties most competitive rates',
    'Trying to compete for hyperscale projects; Mississippi is cost/DR play',
    'Underestimating total timeline; fiber build extends project 12-24 months'
  ],
  faqs: [
    {
      question: 'When does Mississippi make sense for data center development?',
      answer: 'Mississippi works for ultra-cost-sensitive projects where 40-60% cost savings justify infrastructure investment: (1) Disaster recovery and backup sites; (2) Archival and cold storage; (3) Geographic diversity alternative to concentrated Atlanta/Virginia; (4) Build-to-suit hyperscale projects controlling entire stack; (5) Long-term cost optimization (10+ year horizon). Mississippi does NOT work for: enterprise colocation requiring ecosystem, low-latency applications, projects needing large immediate workforce, or deployments requiring extensive interconnection. Be realistic about market constraints.',
      category: 'Market Fit'
    },
    {
      question: 'What is the fiber infrastructure situation?',
      answer: 'Mississippi has minimal fiber infrastructure outside Jackson metro. Long-haul routes bypass state for Atlanta, Memphis, New Orleans, Dallas. Building fiber routes from these hubs costs $5M-$20M and takes 12-24 months. CSpire (Mississippi regional carrier) provides in-state routes but limited long-haul. Jackson has best connectivity but still constrained vs other markets. DeSoto County (Memphis suburbs) offers proximity to Memphis fiber. Budget significant fiber investment and timeline extension. Fiber infrastructure is single biggest Mississippi challenge and differentiator vs other Southeast states.',
      category: 'Infrastructure'
    },
    {
      question: 'How do we address the workforce challenge?',
      answer: 'Mississippi technical workforce very limited. Strategy: (1) Recruit from Memphis (210 miles), Birmingham (240 miles), New Orleans (190 miles from Jackson), Atlanta; (2) Offer 20-30% premium over Mississippi market to attract talent; (3) Partner with Mississippi State University and Ole Miss for pipeline; (4) Develop comprehensive training programs with community college system; (5) Work with MDA workforce development grants; (6) Leverage remote management and automation to minimize on-site staff; (7) Consider build-operate-transfer with experienced operator. Budget $1M-$4M annually in premium wages and $500K-$2M for training programs. Workforce development is multi-year commitment.',
      category: 'Workforce'
    }
  ],
  tags: ['mississippi', 'jackson', 'entergy', 'tva', 'mda', 'frontier-market', 'ultra-low-cost', 'fiber-build'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Code', 'Mississippi Market Research 2026']
}];
