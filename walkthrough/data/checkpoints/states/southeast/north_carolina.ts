import { WalkthroughCheckpoint } from '../../../../types/index';

export const NORTH_CAROLINA_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'north-carolina-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in North Carolina',
  estimatedDuration: '20-32 months for full project lifecycle',
  region: 'USA',
  overview: `North Carolina represents one of the premier data center markets in the Southeast United States, anchored by the Research Triangle (Raleigh-Durham-Chapel Hill) technology ecosystem, aggressive economic incentives including comprehensive sales tax exemptions, excellent fiber infrastructure, competitive Duke Energy power rates, and a business-friendly regulatory environment. The state has successfully attracted major data center investments from Apple (massive $1B+ campus in Research Triangle), Google (presence in multiple markets), Meta/Facebook, and numerous colocation providers. North Carolina's competitive advantages include the state's sales and use tax exemption for data centers (equivalent to 6.75-7% savings on equipment and electricity), strong university ecosystem (Duke, UNC, NC State) producing technical talent, strategic East Coast location with moderate climate, Duke Energy's reliable service across most of the state, and pro-business state government with streamlined permitting. The 2023 expansion of the data center sales tax exemption program demonstrates continued political support. Key markets include the Research Triangle, Charlotte metro (banking/finance hub), Triad region (Greensboro-Winston-Salem-High Point), and emerging markets in western North Carolina. Duke Energy serves most data center markets with generally adequate capacity and reasonable rates (8-10 cents/kWh typical commercial). North Carolina combines Virginia-level ecosystem advantages with lower costs and less grid congestion.`,
  objectives: [
    'Navigate North Carolina\'s comprehensive sales and use tax exemption for data centers',
    'Leverage Research Triangle technology ecosystem and talent pool',
    'Secure Duke Energy power with verification of capacity in target markets',
    'Understand and comply with NC Department of Environmental Quality air and water permits',
    'Capitalize on university partnerships (NC State, Duke, UNC) for workforce development',
    'Engage NC Department of Commerce for economic development incentive packaging',
    'Evaluate primary markets: Research Triangle, Charlotte, Triad, western NC',
    'Navigate county-level land use approvals and foster local support'
  ],
  requiredDocuments: [
    {
      name: 'NC Department of Commerce Coordination',
      description: 'Engagement with North Carolina Department of Commerce for economic development support, incentive coordination, and site selection assistance.',
      required: true
    },
    {
      name: 'Sales and Use Tax Exemption Application',
      description: 'Application for North Carolina data center sales tax exemption covering equipment, electricity, and related purchases. Requires minimum investment and job creation thresholds.',
      required: true
    },
    {
      name: 'Duke Energy Service Application',
      description: 'Application for electrical service from Duke Energy Carolinas or Duke Energy Progress (covers most NC data center markets). Verify capacity before commitment.',
      required: true
    },
    {
      name: 'County Site Plan and Zoning Approval',
      description: 'Site plan review and zoning approval from county planning department. Wake County (Raleigh area) and Mecklenburg County (Charlotte) most likely jurisdictions.',
      required: true
    },
    {
      name: 'NC DEQ Air Quality Permit',
      description: 'Air quality permit from NC Department of Environmental Quality for emergency backup generators.',
      required: true
    },
    {
      name: 'NC DEQ Stormwater Permit',
      description: 'NPDES stormwater permit for construction and post-construction stormwater management.',
      required: true
    },
    {
      name: 'Water and Sewer Service Agreements',
      description: 'Agreements with local water/sewer utility for service. Research Triangle and Charlotte have adequate municipal capacity.',
      required: true
    },
    {
      name: 'NC Utilities Commission Approval (if applicable)',
      description: 'For large loads, Duke Energy may require NC Utilities Commission review of special rate structures or infrastructure investments.',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'NC Stormwater Management Requirements',
      version: '2026',
      reference: '15A NCAC 02H .1000',
      summary: 'Comprehensive stormwater quality and quantity requirements for land development.',
      organization: 'NC Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'NC Air Quality Regulations',
      version: '2026',
      reference: '15A NCAC 02D',
      summary: 'Air quality standards for stationary sources including emergency generator emissions.',
      organization: 'NC DEQ Division of Air Quality',
      mandatory: true
    },
    {
      title: 'NC Building Code',
      version: '2024 NC Building Code',
      reference: 'Based on 2018 IBC/IFC',
      summary: 'State building code with North Carolina amendments.',
      organization: 'NC Department of Insurance',
      mandatory: true
    },
    {
      title: 'Duke Energy Service Requirements',
      version: '2026',
      reference: 'Duke Energy Tariffs NC',
      summary: 'Technical requirements for electrical service, interconnection, metering.',
      organization: 'Duke Energy Carolinas / Duke Energy Progress',
      mandatory: true
    },
    {
      title: 'NC Sedimentation Pollution Control Act',
      version: '2026',
      reference: 'G.S. 113A-50 et seq.',
      summary: 'Erosion and sedimentation control requirements for land-disturbing activities.',
      organization: 'NC DEQ Land Quality Section',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Duke Energy Capacity and Queue Management',
      description: 'While Duke Energy generally maintains adequate capacity, rapid data center growth in Research Triangle and Charlotte creates potential constraints. Large loads (30MW+) may require infrastructure studies and upgrades. Not as severe as Northern Virginia but requires verification.',
      likelihood: 'medium',
      impact: 'high',
      category: 'technical',
      mitigations: [
        'Engage Duke Energy during site selection for capacity confirmation',
        'Request system impact study for loads over 20MW',
        'Consider emerging markets (western NC, Triad) with less load growth',
        'Budget for potential substation upgrades or dedicated infrastructure',
        'Apply for interconnection early upon site control',
        'Evaluate distributed generation or demand response options',
        'Target sites near existing transmission substations'
      ],
      costImpact: '$5M-$30M for utility infrastructure if major upgrades required; 6-18 month timeline impact'
    },
    {
      title: 'Competition for Sites in Research Triangle',
      description: 'Research Triangle data center market is highly competitive. Apple\'s massive investment, Google presence, and other major operators drive land prices higher. Prime sites in Wake County increasingly scarce.',
      likelihood: 'high',
      impact: 'medium',
      category: 'market',
      mitigations: [
        'Act quickly on suitable sites; market moves fast',
        'Consider adjacent counties (Durham, Chatham, Johnston) for lower costs',
        'Evaluate Charlotte market as alternative with strong finance/banking demand',
        'Target Triad region for available land at lower prices',
        'Explore western North Carolina emerging markets',
        'Consider adaptive reuse or build-to-suit partnerships',
        'Engage commercial real estate brokers with data center specialization'
      ],
      costImpact: 'Research Triangle land $500K-$2M/acre; Charlotte $300K-$1M/acre; Triad $200K-$600K/acre'
    },
    {
      title: 'Sales Tax Exemption Compliance Requirements',
      description: 'North Carolina sales tax exemption requires minimum $75M investment over 3 years and creation of at least 20 jobs. Compliance monitoring and annual reporting required. Failure to meet thresholds results in recapture of exempted taxes plus interest.',
      likelihood: 'low',
      impact: 'high',
      category: 'regulatory',
      mitigations: [
        'Ensure project meets minimum thresholds before applying for exemption',
        'Maintain detailed investment and employment records for compliance',
        'Submit timely annual reports to NC Department of Revenue',
        'Structure project timeline to meet 3-year investment requirement',
        'Budget conservatively to ensure $75M threshold achieved',
        'Engage tax advisor on compliance requirements and record-keeping',
        'Do not make exempt purchases until exemption certificate issued'
      ],
      costImpact: 'Recapture of exempted taxes plus 5% interest annually if non-compliant; potential $5M-$50M+ liability'
    },
    {
      title: 'Hurricane and Coastal Storm Risk',
      description: 'Eastern North Carolina faces hurricane risk from Atlantic storms. While most data center markets (Research Triangle, Charlotte, Triad) are inland and less vulnerable, severe weather events can cause power outages and flooding.',
      likelihood: 'low',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Design facilities to withstand 130+ mph wind loads per NC building code',
        'Specify extended generator fuel capacity for multi-day power outages',
        'Implement comprehensive stormwater management and flood protection',
        'Prefer inland markets (Research Triangle, Charlotte, Triad) over coastal locations',
        'Secure adequate insurance coverage including wind and flood',
        'Develop emergency operations procedures for severe weather',
        'Consider distributed generation or battery storage for grid resilience'
      ],
      costImpact: '$1M-$5M for enhanced resilience measures; higher insurance premiums in coastal areas'
    },
    {
      title: 'Environmental Permitting Complexity',
      description: 'North Carolina DEQ has comprehensive environmental regulations. Air quality, stormwater, sedimentation control, and water permits all required. Jordan Lake watershed (Research Triangle) has additional nutrient restrictions. Permitting can take 6-12 months.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'regulatory',
      mitigations: [
        'Engage environmental consultant with NC DEQ experience early',
        'Conduct pre-application meetings with DEQ for guidance',
        'Submit complete permit applications to avoid review delays',
        'Budget adequate timeline for environmental review (6-12 months)',
        'Jordan Lake watershed requires additional nutrient controls; design accordingly',
        'Specify low-emission generators for smoother air permit approval',
        'Implement green infrastructure for stormwater (bioretention, permeable pavement)',
        'Coordinate wetlands delineation if site has potential wetlands'
      ],
      costImpact: '$200K-$800K in environmental permitting and studies; 6-12 month timeline'
    },
    {
      title: 'Talent Competition from Tech Sector',
      description: 'Research Triangle tech ecosystem creates competitive labor market. Apple, Google, Cisco, IBM, SAS, Red Hat, and numerous startups compete for technical talent. Wage pressure and recruitment challenges.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Partner with NC State, Duke, UNC for recruitment pipeline',
        'Offer competitive compensation packages (10-20% market premium)',
        'Leverage co-op and internship programs with universities',
        'Engage community colleges for data center technician training',
        'Develop strong employer brand emphasizing career development',
        'Consider remote/hybrid work for some positions',
        'Build relationships with university career services offices',
        'Participate in NC Department of Commerce workforce programs'
      ],
      costImpact: '10-20% compensation premium over national average; higher turnover risk'
    }
  ],
  detailedContent: `
# Data Center Development in North Carolina: Research Triangle and Beyond

## Market Overview

North Carolina has emerged as a premier Southeast data center market, successfully competing with Virginia for major hyperscale and enterprise deployments. The state's combination of technology ecosystem strength (Research Triangle), aggressive incentives (sales tax exemption), excellent talent (major universities), reliable and reasonably priced power (Duke Energy), and business-friendly government creates compelling value proposition.

**Major Market Validation:**
- **Apple**: $1B+ data center campus in Research Triangle; one of company's largest facilities
- **Google**: Multi-market presence in North Carolina
- **Meta/Facebook**: Significant investment in state
- **Aligned Data Centers, QTS, Switch, others**: Major colocation providers established or expanding

**Key Markets:**

**Research Triangle (Raleigh-Durham-Chapel Hill):**
- Technology ecosystem with 300+ tech companies
- World-class universities: NC State, Duke, UNC-Chapel Hill
- Apple's massive campus validates market
- Excellent fiber infrastructure
- Duke Energy Progress service territory
- Most competitive market; higher costs but best ecosystem

**Charlotte Metro:**
- Major banking and financial services hub
- Bank of America, Wells Fargo, Truist headquarters
- Financial services demand for secure, low-latency hosting
- Duke Energy Carolinas service
- Lower costs than Research Triangle
- Strong fiber connectivity

**Triad (Greensboro-Winston-Salem-High Point):**
- Central NC location
- Lower costs and available land
- Duke Energy service
- Good fiber infrastructure
- Emerging data center market
- Strategic I-40 and I-85 corridor location

**Western North Carolina (Asheville region):**
- Cooler climate (lower cooling costs)
- Fiber routes along I-40
- Lower real estate costs
- Smaller market but growing
- Duke Energy and smaller municipal utilities

## Sales and Use Tax Exemption

North Carolina's data center sales tax exemption is comprehensive and valuable:

**Exemption Coverage:**
- **Computer equipment**: Servers, storage, networking (6.75% state + local sales tax)
- **Software**: Licensed or purchased software
- **Electricity**: Power consumption for data center operations
- **Cooling equipment**: Chillers, cooling towers, air handlers, refrigerants
- **Electrical equipment**: UPS systems, generators, switchgear, transformers
- **Building materials**: For portions of building housing exempt equipment (limited)

**Qualification Requirements:**
- **Minimum investment**: $75 million over 3-year period in qualifying property
- **Job creation**: At least 20 new full-time jobs (no wage requirement specified but must be bona fide)
- **Application**: Pre-certification from NC Department of Commerce required before purchases
- **Compliance**: Annual reporting to NC Department of Revenue demonstrating thresholds met

**Exemption Value:**
For a $500M data center equipment investment:
- State sales tax exemption (6.75%): ~$33.75M saved
- Local sales tax exemption (varies, typically 2-2.25%): ~$10M-$11M saved
- **Total savings: $43M-$45M**

Additionally, electricity exemption saves ~6.75% on ongoing power costs, worth $2M-$5M+ annually for large facilities.

**Compliance Critical:**
Failure to meet $75M investment or 20 job thresholds results in recapture of all exempted taxes plus 5% interest annually. Maintain meticulous records and ensure project scope meets requirements.

## Duke Energy and Power Infrastructure

### Duke Energy Service Territory

Duke Energy serves most North Carolina data center markets:

**Duke Energy Carolinas:**
- Serves western NC including Charlotte metro
- Service area: Charlotte, Asheville, western counties
- Generation mix: Natural gas, nuclear, coal (declining), renewables (growing)

**Duke Energy Progress:**
- Serves eastern NC including Research Triangle
- Service area: Raleigh, Durham, Chapel Hill, eastern counties
- Generation mix: Nuclear, natural gas, coal (declining), renewables

### Power Rates and Availability

**Commercial/Industrial Rates:**
- Typical large commercial: 8-10 cents/kWh
- Special contracts for very large loads may achieve 7-9 cents/kWh
- Competitive with Southeast average; lower than Northeast, higher than coal-heavy states

**Capacity:**
Duke Energy generally maintains adequate capacity but experiencing data center growth:
- Research Triangle seeing increased load applications
- Charlotte metro also experiencing growth
- Large loads (30MW+) may require system studies and infrastructure upgrades
- Not as constrained as Northern Virginia but verification essential

**Interconnection Process:**
- Submit service application with load specifications
- Duke conducts capacity assessment and system impact study
- Typical timeline: 12-24 months for large loads
- May require cost-sharing for substation or transmission upgrades ($5M-$30M range)
- Early engagement during site selection critical

**Renewable Energy:**
Duke Energy increasing renewable portfolio:
- Solar development significant in NC (state ranks #2-3 nationally for solar)
- Offshore wind development planned
- Customer renewable energy programs available
- Green tariff options for renewable energy procurement

### Grid Reliability

Duke Energy maintains good reliability metrics:
- Generally better than national average
- Nuclear baseload provides stable supply
- Hurricane risk requires robust emergency response procedures
- Most data center markets inland; less coastal storm impact

## Research Triangle Technology Ecosystem

### Universities and Talent Pipeline

**NC State University (Raleigh):**
- Premier engineering and computer science programs
- 36,000+ students
- Strong industry partnerships and research collaboration
- Data center technical training programs
- Centennial Campus research park adjacent

**Duke University (Durham):**
- Top-tier research university
- Engineering and computer science excellence
- Smaller but highly selective talent pool

**UNC-Chapel Hill:**
- Flagship state university
- Computer science and information science programs
- 30,000+ students

**Community Colleges:**
- Wake Technical Community College: Data center technician programs
- Multiple community colleges statewide offer technical training
- Customizable employer training partnerships

### Tech Industry Presence

Research Triangle Park and broader region:
- 300+ technology companies
- Major employers: IBM, Cisco, SAS, Red Hat, Lenovo, Pendo
- Apple data center campus: Massive validation
- Google presence
- Thriving startup ecosystem

**Implications:**
- Excellent talent pool for technical positions
- Competitive labor market requiring strong compensation
- Rich ecosystem for partnerships and vendor relationships
- Higher costs than other NC markets but justified by talent access

## Charlotte: Banking and Finance Hub

Charlotte metro is second-largest banking center in United States (after NYC):
- **Bank of America**: Headquarters
- **Wells Fargo**: Major East Coast operations hub
- **Truist**: Headquarters (BB&T + SunTrust merger)
- Numerous other financial institutions

**Data Center Opportunities:**
- Financial services demand for secure, compliant hosting
- Low-latency connectivity requirements for trading and transactions
- Disaster recovery and business continuity needs
- Hybrid cloud connectivity to major cloud providers

**Charlotte Advantages:**
- Strong economic base and demand drivers
- Lower costs than Research Triangle
- Excellent fiber connectivity
- Duke Energy Carolinas service
- Available industrial land
- Strong talent pool (finance and tech)

## Economic Development Support

### NC Department of Commerce

Primary state economic development agency:
- **Site selection assistance**: Helps identify and evaluate sites
- **Incentive coordination**: Packages available state and local incentives
- **Workforce development**: Connects employers with training resources
- **Permitting facilitation**: Coordinates state agency interactions
- **Sales tax exemption**: Pre-certifies data center projects

### Available Incentives

**Sales and Use Tax Exemption:**
Most significant incentive (6.75% state + local on equipment and electricity)

**Job Development Investment Grant (JDIG):**
- Discretionary cash grant for job creation in targeted industries
- Typically 10-15% of new payroll over 12 years for Tier 3 counties (most prosperous)
- Higher percentages for Tier 1-2 counties (less prosperous)
- Requires significant job creation (typically 50+ for Tier 3, lower for Tier 1-2)
- Data centers may qualify if substantial operations workforce

**One North Carolina Fund:**
- Discretionary grant for major economic development projects
- Infrastructure support, site development, training
- Requires significant capital investment and job creation
- Awarded by NC Commerce Secretary with approval

**Utility Rate Incentives:**
- Duke Energy economic development rates for qualifying projects
- Typically 5-15% discount for limited period
- Coordinate with NC Department of Commerce

**Local Incentives:**
- County and municipal property tax abatements (varies by jurisdiction)
- Infrastructure grants or fee waivers
- Expedited permitting in some counties
- Negotiate during site selection

## Environmental Regulations and NC DEQ

### NC Department of Environmental Quality (DEQ)

Comprehensive environmental regulatory agency:

**Division of Air Quality:**
- Emergency generator permits
- Title V operating permits (if thresholds exceeded)
- Emissions inventory reporting
- Timeline: 3-6 months for generator permits

**Division of Energy, Mineral, and Land Resources:**
- Erosion and sedimentation control plans
- Stormwater permits (NPDES for construction and post-construction)
- Dam safety (if stormwater detention facilities meet thresholds)
- Timeline: 4-8 months for stormwater permits

**Division of Water Resources:**
- NPDES permits for any wastewater discharges
- Water withdrawal permits (if large volumes)
- 401 Water Quality Certification (if wetlands/streams impacted)

### Jordan Lake Watershed

Research Triangle area includes portions of Jordan Lake watershed with special requirements:
- **Nutrient management**: Nitrogen and phosphorus restrictions
- **Stormwater controls**: Enhanced treatment for nutrient removal
- **Higher design standards**: May require sand filters, bioretention, or other advanced treatment
- **Cost impact**: 20-40% higher stormwater infrastructure costs

### Wetlands and Streams

North Carolina has extensive wetlands protection:
- State and federal jurisdiction overlaps
- 401 Water Quality Certification required from NC DEQ
- 404 Permit required from U.S. Army Corps of Engineers
- Avoidance strongly preferred; mitigation expensive

**Best Practice:**
Conduct wetlands delineation during due diligence before site commitment.

## Site Selection Considerations

### Wake County (Research Triangle)

**Advantages:**
- Premier technology ecosystem
- Best university access for talent
- Apple, Google presence validates market
- Excellent fiber infrastructure
- Strong economic base

**Challenges:**
- Most expensive land ($500K-$2M/acre)
- Competitive site market
- Jordan Lake watershed stormwater requirements
- Higher construction costs

**Best For:**
Hyperscale or enterprise facilities prioritizing ecosystem access and talent

### Mecklenburg County (Charlotte)

**Advantages:**
- Financial services demand drivers
- Lower costs than Research Triangle
- Strong fiber connectivity
- Duke Energy Carolinas service
- Available industrial land

**Challenges:**
- Urban market with higher costs than rural areas
- Growing data center competition

**Best For:**
Financial services colocation, enterprise hybrid cloud, regional deployments

### Triad (Guilford, Forsyth, Davidson Counties)

**Advantages:**
- Lower land costs ($200K-$600K/acre)
- Available sites
- Good fiber infrastructure (I-40/I-85 corridors)
- Less competitive than Research Triangle/Charlotte
- Duke Energy service

**Challenges:**
- Smaller talent pool than major metros
- Less established data center ecosystem
- Requires more customer education/marketing

**Best For:**
Cost-conscious deployments, disaster recovery, regional edge

### Western NC (Buncombe County/Asheville area)

**Advantages:**
- Cooler climate (lower cooling costs)
- Mountain scenery (quality of life for recruitment)
- Lower costs
- I-40 fiber routes

**Challenges:**
- Smaller market and talent pool
- More remote from major East Coast cities
- Topography can complicate site development

**Best For:**
Niche deployments prioritizing climate/cooling costs

## Permitting Process and Timeline

### Typical Sequence

**Phase 1: Pre-Development (2-6 months)**
- NC Department of Commerce engagement
- Site selection and due diligence
- Sales tax exemption pre-certification application
- Duke Energy capacity verification
- Pre-application meetings with county and DEQ

**Phase 2: County Approvals (4-9 months)**
- Rezoning (if needed)
- Site plan review and approval
- Special use permits (if required)
- County planning board and commissioners

**Phase 3: State Environmental Permits (6-12 months)**
- NC DEQ air quality permit (generators)
- NC DEQ stormwater permit
- Erosion and sedimentation control plan
- Water/sewer approvals

**Phase 4: Utility Coordination (12-24 months)**
- Duke Energy interconnection agreement
- System impact studies
- Infrastructure design and construction
- Service energization

**Phase 5: Construction (12-20 months)**
- Building permits
- Construction execution
- Commissioning and startup

**Total Timeline:**
20-32 months typical (Research Triangle may be 24-32 months; Triad/western NC may be 20-28 months)

## Competitive Positioning

### North Carolina vs Virginia

**NC Advantages:**
- Comparable sales tax exemption without Virginia's grid constraints
- Lower costs (land, construction)
- Less congested market and permitting
- Strong universities and talent
- Charlotte financial services market unique

**VA Advantages:**
- More established ecosystem and interconnection density
- Federal government proximity
- Maximum fiber diversity

**Best Strategy:**
North Carolina offers Virginia-level benefits with less congestion and lower costs. Excellent primary market or strategic complement to Virginia presence.

### North Carolina vs South Carolina

**NC Advantages:**
- Stronger university talent pipeline
- More established tech ecosystem (Research Triangle)
- Better transportation infrastructure
- Larger markets and economic base

**SC Advantages:**
- More aggressive incentive programs in some cases
- Lower labor costs
- Less competitive market

**Assessment:**
North Carolina higher quality market; South Carolina lower costs. Choose based on priorities.

## Key Success Factors

1. **Sales tax exemption critical**: Ensure project meets $75M/20 job thresholds before applying
2. **Duke Energy capacity verification**: Confirm before site commitment
3. **Choose market strategically**: Research Triangle for ecosystem, Charlotte for finance, Triad for costs
4. **University partnerships**: Leverage NC State, Duke, UNC for talent pipeline
5. **Environmental planning**: Budget adequate timeline for DEQ permitting (6-12 months)
6. **Jordan Lake watershed**: If Research Triangle, plan for enhanced stormwater requirements
7. **Competitive compensation**: Research Triangle requires 10-20% premium for talent
8. **NC Department of Commerce**: Engage early for comprehensive support and coordination
9. **Local relationships**: County support important; emphasize economic benefits
10. **Long-term power planning**: Negotiate Duke Energy agreements; consider renewable options

North Carolina offers exceptional combination of ecosystem strength, incentives, talent, and infrastructure. Premier Southeast market for data center development.
  `,
  stepByStep: [
    {
      step: 1,
      title: 'Engage NC Department of Commerce',
      description: 'Initiate coordination with state economic development agency for incentives, site selection support, and agency coordination.',
      duration: '2-4 weeks',
      deliverables: ['Initial Commerce consultation', 'Project overview presentation', 'Sales tax exemption pre-certification application', 'Incentive package proposal', 'Utility and county contacts'],
      tips: ['NC Commerce highly supportive of data center development', 'Sales tax exemption pre-certification required before exempt purchases', 'Request site selection assistance and market intelligence', 'Discuss JDIG and other discretionary incentives if significant job creation']
    },
    {
      step: 2,
      title: 'Site Selection and Market Choice',
      description: 'Select target market (Research Triangle, Charlotte, Triad, western NC) and identify specific sites.',
      duration: '2-6 months',
      deliverables: ['Market analysis', 'Site evaluation matrix', 'Duke Energy capacity confirmation', 'Fiber verification', 'Phase I ESA', 'Wetlands delineation', 'Geotechnical investigation'],
      tips: ['Research Triangle best ecosystem but most expensive', 'Charlotte strong for financial services customers', 'Triad and western NC offer cost advantages', 'Engage Duke Energy early for capacity verification', 'Jordan Lake watershed (Research Triangle) has additional stormwater requirements']
    },
    {
      step: 3,
      title: 'Duke Energy Interconnection',
      description: 'Submit service application, complete system studies, execute interconnection agreement.',
      duration: '12-24 months',
      deliverables: ['Service application', 'System impact study', 'Interconnection agreement', 'Infrastructure upgrades (if required)', 'Service timeline'],
      tips: ['Apply upon site control', 'Large loads (30MW+) may require infrastructure investment', 'Budget $5M-$30M for upgrades if required', 'Negotiate economic development rates through NC Commerce', 'Discuss renewable energy options if ESG important']
    },
    {
      step: 4,
      title: 'County Land Use Approvals',
      description: 'Navigate county rezoning, site plan, and special use permit processes.',
      duration: '4-9 months',
      deliverables: ['Rezoning (if needed)', 'Site plan approval', 'Special use permit (if required)', 'County planning board recommendation', 'County commissioners approval'],
      tips: ['Wake County (Research Triangle) most sophisticated process', 'Emphasize job creation and tax revenue benefits', 'Engage local officials and community early', 'Traffic studies typically required for larger facilities', 'Negotiate local incentives during process']
    },
    {
      step: 5,
      title: 'NC DEQ Environmental Permits',
      description: 'Obtain comprehensive environmental permits from North Carolina Department of Environmental Quality.',
      duration: '6-12 months',
      deliverables: ['Air quality permit (generators)', 'Stormwater permit (construction and post-construction)', 'Erosion/sedimentation control plan', 'Water quality certifications', 'Water/sewer approvals'],
      tips: ['Pre-application meetings with DEQ recommended', 'Jordan Lake watershed requires enhanced nutrient controls', 'Green infrastructure encouraged for stormwater', 'Specify low-emission generators', 'Wetlands avoidance strongly preferred', 'Submit complete applications to avoid delays']
    },
    {
      step: 6,
      title: 'Sales Tax Exemption Finalization',
      description: 'Complete sales tax exemption certification process with NC Department of Revenue.',
      duration: '1-2 months',
      deliverables: ['Final exemption certificate', 'Compliance documentation requirements', 'Annual reporting procedures'],
      tips: ['Do not make exempt purchases until certificate issued', 'Maintain detailed investment records for compliance', 'Annual reports required to NC Department of Revenue', 'Failure to meet $75M/20 job thresholds results in tax recapture plus interest', 'Engage tax advisor on record-keeping requirements']
    },
    {
      step: 7,
      title: 'Workforce Development',
      description: 'Establish university and community college partnerships for recruitment and training.',
      duration: '6-12 months (ongoing)',
      deliverables: ['Partnership agreements with NC State/Duke/UNC', 'Community college training programs', 'Recruitment plan', 'Compensation structure', 'Co-op/internship programs'],
      tips: ['Start workforce planning early', 'Research Triangle highly competitive for talent', 'Offer 10-20% compensation premium in competitive markets', 'Leverage university career services offices', 'Consider co-op programs for pipeline development', 'Engage NC Commerce workforce development resources']
    },
    {
      step: 8,
      title: 'Construction and Commissioning',
      description: 'Execute building permits, construction, and systems commissioning.',
      duration: '12-20 months',
      deliverables: ['Building permits', 'Construction completion', 'Duke Energy service energization', 'Systems commissioning', 'Uptime/SOC 2 certifications', 'Certificate of occupancy'],
      tips: ['Engage contractors with NC experience', 'Research Triangle labor costs 10-20% above Triad/western NC', 'Equipment lead times (12-18 months) critical path', 'Coordinate Duke energization with construction schedule', 'Pursue Uptime and SOC 2 certifications for market credibility']
    }
  ],
  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'North Carolina Department of Commerce',
      purpose: 'Primary economic development agency. Administers sales tax exemption pre-certification and coordinates incentives.',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project completion. Incentive coordination and support.',
      contactInfo: { website: 'https://www.nccommerce.com', phone: '919-814-4600' }
    },
    {
      role: 'Electric Utility',
      organization: 'Duke Energy Carolinas / Duke Energy Progress',
      purpose: 'Electric utilities serving North Carolina data center markets.',
      contactType: 'utility',
      typicalEngagement: 'Interconnection, system studies, power delivery.',
      contactInfo: { website: 'https://www.duke-energy.com', phone: '800-777-9898' }
    },
    {
      role: 'Environmental Regulation',
      organization: 'NC Department of Environmental Quality',
      purpose: 'State environmental regulatory agency.',
      contactType: 'authority',
      typicalEngagement: 'Air quality, stormwater, water permits.',
      contactInfo: { website: 'https://deq.nc.gov', phone: '877-623-6748' }
    },
    {
      role: 'Workforce Development',
      organization: 'NC State University / Duke University / UNC-Chapel Hill',
      purpose: 'Major research universities providing talent pipeline.',
      contactType: 'other',
      typicalEngagement: 'Recruitment partnerships, training, research collaboration.',
      contactInfo: { website: 'https://www.ncsu.edu / https://duke.edu / https://www.unc.edu' }
    },
    {
      role: 'Community College Training',
      organization: 'Wake Technical Community College',
      purpose: 'Community college with data center technical training programs.',
      contactType: 'other',
      typicalEngagement: 'Customized training, workforce development.',
      contactInfo: { website: 'https://www.waketech.edu', phone: '919-866-5000' }
    }
  ],
  estimatedCosts: {
    total: '$200M - $700M depending on size and market',
    breakdown: [
      { item: 'Land Acquisition (10-40 acres)', cost: '$5M - $40M', notes: 'Research Triangle $500K-$2M/acre; Charlotte $300K-$1M/acre; Triad $200K-$600K/acre' },
      { item: 'Site Development', cost: '$3M - $18M', notes: 'Jordan Lake watershed (Research Triangle) requires enhanced stormwater (20-40% higher costs)' },
      { item: 'Building Shell (per MW)', cost: '$2.5M - $4.5M per MW', notes: '30MW facility: $75M-$135M. Research Triangle 10-20% above Triad costs.' },
      { item: 'Electrical Infrastructure', cost: '$30M - $180M', notes: 'Add $5M-$30M if Duke Energy requires infrastructure upgrades' },
      { item: 'Mechanical/Cooling', cost: '$25M - $140M', notes: 'Moderate climate reduces cooling requirements vs. Deep South' },
      { item: 'IT Infrastructure', cost: '$20M - $120M', notes: 'Sales tax exemption (6.75% state + local) saves $1.5M-$10M+ on equipment' },
      { item: 'Professional Services', cost: '$8M - $30M', notes: 'Architecture, engineering, environmental, legal, commissioning' },
      { item: 'Contingency', cost: '15-20%', notes: 'Higher for Research Triangle market' }
    ],
    notes: 'Sales tax exemption saves 6.75% state + ~2% local on equipment and electricity (~$44M-$45M on $500M equipment investment). Research Triangle highest costs but best ecosystem.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '20-32 months from site acquisition to operations',
    phases: [
      { phase: 'NC Commerce Engagement and Site Selection', duration: '2-6 months' },
      { phase: 'Duke Energy Interconnection', duration: '12-24 months', notes: 'Critical path' },
      { phase: 'County Land Use Approvals', duration: '4-9 months' },
      { phase: 'NC DEQ Environmental Permits', duration: '6-12 months', notes: 'Can run concurrent with county approvals' },
      { phase: 'Construction', duration: '12-20 months' },
      { phase: 'Commissioning', duration: '3-6 months' }
    ],
    factors: ['Duke Energy capacity verification critical', 'Jordan Lake watershed adds stormwater complexity', 'Research Triangle most competitive market', 'Environmental permitting timeline varies by complexity'],
    criticalPath: ['Duke Energy interconnection', 'Environmental permits', 'Equipment procurement']
  },
  practicalTips: [
    'Sales tax exemption worth $40M-$45M on $500M project; ensure $75M/20 job thresholds met',
    'Duke Energy capacity verification essential before site commitment',
    'Research Triangle best ecosystem but most expensive; Charlotte and Triad offer cost advantages',
    'Partner with NC State, Duke, UNC for talent pipeline',
    'Jordan Lake watershed (Research Triangle) requires enhanced stormwater treatment',
    'NC Department of Commerce highly supportive; engage early',
    'Financial services demand in Charlotte creates colocation opportunity',
    'Specify low-emission generators for smoother DEQ air permit',
    'Green infrastructure encouraged for stormwater; bioretention, permeable pavement',
    'Wetlands delineation critical early step; avoidance strongly preferred',
    'Competitive labor market in Research Triangle; offer 10-20% premium',
    'Apple, Google presence validates North Carolina market',
    'Negotiate Duke Energy economic development rates through NC Commerce',
    'Local property tax abatements available in some counties; negotiate during site selection',
    'JDIG grants available for significant job creation projects',
    'Pre-application meetings with DEQ recommended',
    'Research Triangle 10-20% higher construction costs than Triad',
    'Sales tax exemption requires annual compliance reporting; maintain meticulous records',
    'Triad region offers available land and lower costs with good fiber',
    'Western NC cooler climate reduces cooling costs',
    'Duke Energy renewable energy programs available for ESG goals',
    'Hurricane risk moderate for inland markets; design for resilience',
    'Wake Technical Community College offers data center training programs',
    'Engage commercial real estate brokers with data center specialization',
    'North Carolina offers Virginia-level benefits with less congestion and lower costs'
  ],
  commonMistakes: [
    'Underestimating sales tax exemption compliance requirements',
    'Not verifying Duke Energy capacity before site commitment',
    'Overlooking Jordan Lake watershed stormwater requirements in Research Triangle',
    'Assuming all NC markets equivalent; Research Triangle/Charlotte/Triad very different',
    'Making exempt purchases before sales tax exemption certificate issued',
    'Inadequate environmental permitting timeline; DEQ review takes 6-12 months',
    'Not engaging NC Department of Commerce early for coordination',
    'Underbudgeting for talent competition in Research Triangle',
    'Skipping wetlands delineation during due diligence',
    'Not negotiating Duke Energy economic development rates',
    'Overlooking local incentive opportunities with counties',
    'Inadequate Jordan Lake nutrient control design',
    'Failing to partner with universities for recruitment',
    'Not maintaining detailed investment records for sales tax compliance',
    'Underestimating Research Triangle land costs and competition',
    'Skipping pre-application meetings with DEQ',
    'Not budgeting for potential Duke infrastructure upgrades',
    'Overlooking Charlotte financial services market opportunity',
    'Inadequate stormwater design for NC requirements',
    'Not planning workforce development early enough'
  ],
  faqs: [
    {
      question: 'What is North Carolina\'s data center sales tax exemption?',
      answer: 'NC provides comprehensive sales and use tax exemption covering computer equipment, software, electricity, cooling equipment, electrical equipment, and portions of building materials. Exemption rate is 6.75% state plus local (typically 2-2.25%), totaling ~$44M-$45M saved on $500M equipment investment. Requires $75M minimum investment over 3 years and creation of at least 20 new full-time jobs. Pre-certification from NC Department of Commerce required before purchases. Annual compliance reporting to NC Department of Revenue mandatory. Failure to meet thresholds results in recapture of exempted taxes plus 5% annual interest.',
      category: 'Incentives'
    },
    {
      question: 'How does the Research Triangle compare to Charlotte and Triad for data centers?',
      answer: 'Research Triangle (Raleigh-Durham-Chapel Hill): Best technology ecosystem, world-class universities (NC State, Duke, UNC), Apple/Google validation, excellent fiber, highest costs ($500K-$2M/acre land), most competitive market, Jordan Lake watershed stormwater requirements, best for ecosystem-prioritizing hyperscale/enterprise. Charlotte: Financial services hub (Bank of America, Wells Fargo, Truist), lower costs than Research Triangle, strong fiber, good talent, best for financial services colocation and enterprise. Triad (Greensboro-Winston-Salem-High Point): Lowest costs ($200K-$600K/acre), available land, good fiber (I-40/I-85 corridors), smaller talent pool, best for cost-conscious deployments and disaster recovery.',
      category: 'Market Comparison'
    },
    {
      question: 'What are Duke Energy\'s capabilities for data center loads?',
      answer: 'Duke Energy Carolinas (western NC/Charlotte) and Duke Energy Progress (eastern NC/Research Triangle) generally maintain adequate capacity but experiencing data center growth. Typical commercial rates 8-10 cents/kWh; special contracts for very large loads may achieve 7-9 cents. Large loads (30MW+) require system impact studies and may need infrastructure upgrades ($5M-$30M cost-sharing). Interconnection timeline typically 12-24 months for large facilities. Not as constrained as Northern Virginia but verification essential during site selection. Duke increasing renewable portfolio (solar, offshore wind); customer green tariff options available. Engage Duke during site selection for capacity confirmation.',
      category: 'Power and Utilities'
    }
  ],
  regulatoryReferences: [
    {
      name: 'NC Data Center Sales Tax Exemption',
      type: 'state',
      citation: 'N.C. Gen. Stat. § 105-164.3',
      agency: 'NC Department of Commerce / NC Department of Revenue',
      description: 'Sales and use tax exemption for qualifying data centers meeting investment and job thresholds.'
    },
    {
      name: 'NC Stormwater Management Requirements',
      type: 'state',
      citation: '15A NCAC 02H .1000',
      agency: 'NC Department of Environmental Quality',
      description: 'Comprehensive stormwater quality and quantity management requirements.'
    }
  ],
  permitTypes: [
    { name: 'Duke Energy Interconnection Agreement', agency: 'Duke Energy Carolinas/Progress', timeline: '12-24 months', cost: '$5M-$30M (infrastructure dependent)', required: true },
    { name: 'County Site Plan Approval', agency: 'County Planning Department', timeline: '4-9 months', cost: '$30K-$150K', required: true },
    { name: 'NC DEQ Air Quality Permit', agency: 'NC DEQ Division of Air Quality', timeline: '3-6 months', cost: '$15K-$40K', required: true },
    { name: 'NC DEQ Stormwater Permit', agency: 'NC DEQ', timeline: '4-8 months', cost: '$25K-$80K', required: true },
    { name: 'Building Permit', agency: 'County/Municipal Building Department', timeline: '2-4 months', cost: '$60K-$300K', required: true }
  ],
  tags: ['north-carolina', 'research-triangle', 'charlotte', 'duke-energy', 'sales-tax-exemption', 'nc-state', 'apple', 'google'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Code', 'North Carolina Market Research 2026']
}];
