import { WalkthroughCheckpoint } from '../../../../types/index';

export const SOUTH_CAROLINA_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'south-carolina-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in South Carolina',
  estimatedDuration: '18-28 months for full project lifecycle',
  region: 'USA',
  overview: `South Carolina offers an extremely competitive data center market combining aggressive economic incentives, low operating costs, business-friendly regulatory environment, and strategic Southeast location. The state has successfully competed for major facilities including Google (Berkeley County), Microsoft (Richland County), and significant colocation providers through comprehensive incentive packages that can dramatically reduce project costs. Key advantages include: sales tax exemption on data center equipment and electricity (6% state + 1-3% local), property tax incentives including Fee-in-Lieu of Taxes (FILOT) programs offering 25-year fixed assessments at 6% of value, corporate income tax credits and exemptions, very low electricity costs from Dominion Energy/Duke Energy/Santee Cooper (7-9 cents/kWh typical), aggressive state and local incentive negotiations, and lower labor costs than North Carolina. The South Carolina Department of Commerce actively courts data center development with streamlined processes and flexible incentive packaging. Major markets include the I-77 corridor (Rock Hill/Fort Mill near Charlotte), I-85 corridor (Greenville-Spartanburg Upstate), Columbia metro (state capital), and coastal areas (Charleston). South Carolina's nuclear power base (over 50% of generation) provides stable, low-cost electricity. The state competes effectively against North Carolina by offering lower total costs while maintaining good infrastructure and talent access.`,
  objectives: [
    'Navigate South Carolina\'s comprehensive data center incentive programs including sales tax exemptions',
    'Leverage Fee-in-Lieu of Taxes (FILOT) programs for 25-year property tax savings',
    'Secure power from Dominion/Duke/Santee Cooper with competitive rates and nuclear baseload',
    'Engage SC Department of Commerce for aggressive incentive packaging and coordination',
    'Understand county-specific incentive programs and multicounty industrial parks',
    'Capitalize on proximity to Charlotte metro (I-77 corridor) without North Carolina costs',
    'Navigate SC DHEC environmental permitting with generally streamlined processes',
    'Develop workforce strategy addressing smaller talent pool and lower-cost labor market'
  ],
  requiredDocuments: [
    {
      name: 'SC Department of Commerce Project Application',
      description: 'Application for state economic development support, incentive coordination, and project certification for data center benefits.',
      required: true
    },
    {
      name: 'Sales Tax Exemption Application',
      description: 'Application for sales and use tax exemption on data center equipment and electricity. Administered through SC Department of Revenue with Commerce coordination.',
      required: true
    },
    {
      name: 'Fee-in-Lieu of Taxes (FILOT) Agreement',
      description: 'Agreement with county for property tax incentive. Typical data center FILOT: 6% assessment ratio over 25 years with negotiated millage rate.',
      required: true
    },
    {
      name: 'Utility Service Application (Dominion/Duke/Santee Cooper)',
      description: 'Application for electrical service. Service territory varies by location: Dominion (low country/Charleston area), Duke (Upstate/Piedmont), Santee Cooper (portions of state as municipal/co-op supplier).',
      required: true
    },
    {
      name: 'County Zoning and Site Plan Approval',
      description: 'Site plan and zoning approval from county planning department. South Carolina has strong county-level land use control.',
      required: true
    },
    {
      name: 'SC DHEC Air Quality Permit',
      description: 'Air quality permit from SC Department of Health and Environmental Control for emergency generators.',
      required: true
    },
    {
      name: 'SC DHEC NPDES Stormwater Permit',
      description: 'Stormwater permit for construction and post-construction stormwater management.',
      required: true
    },
    {
      name: 'Job Development Credit (JDC) Application',
      description: 'Application for corporate income tax credit based on job creation (typically $1,500-$15,000 per new job depending on county tier).',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'SC Stormwater Management Regulations',
      version: '2026',
      reference: 'R.61-9.122-124',
      summary: 'NPDES stormwater program requirements for construction and post-construction stormwater management.',
      organization: 'SC Department of Health and Environmental Control',
      mandatory: true
    },
    {
      title: 'SC Air Pollution Control Regulations',
      version: '2026',
      reference: 'R.61-62',
      summary: 'Air quality standards for stationary sources including emergency generator emissions.',
      organization: 'SC DHEC Bureau of Air Quality',
      mandatory: true
    },
    {
      title: 'SC Building Codes',
      version: '2018 IBC/IFC (adopted)',
      reference: 'SC Code § 6-9-40',
      summary: 'State building code based on International Building Code and International Fire Code with SC amendments.',
      organization: 'SC Building Codes Council',
      mandatory: true
    },
    {
      title: 'Utility Service Requirements',
      version: '2026',
      reference: 'Utility Tariffs',
      summary: 'Technical requirements for electrical service from Dominion Energy, Duke Energy, or Santee Cooper depending on service territory.',
      organization: 'Dominion Energy / Duke Energy / Santee Cooper',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Smaller Talent Pool and Workforce Development Needs',
      description: 'South Carolina population of 5.2 million concentrated in a few metros. Technical talent pool smaller than North Carolina. Universities less prominent for engineering/CS (Clemson, USC are main). Brain drain to Charlotte, Atlanta, other large metros.',
      likelihood: 'high',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Recruit from Charlotte metro (I-77 corridor sites 20-40 minutes)',
        'Partner with Clemson University and University of South Carolina for pipeline',
        'Engage SC Technical College System for customized training programs',
        'Offer competitive compensation (15-25% premium over state average)',
        'Leverage readySC workforce recruitment and training program (state-funded)',
        'Develop apprenticeship programs with state support',
        'Consider remote operations for some positions',
        'Recruit from Atlanta, Charlotte, Raleigh-Durham for critical roles'
      ],
      costImpact: '15-25% compensation premium; $300K-$1.5M for training program development'
    },
    {
      title: 'Utility Service Territory Complexity',
      description: 'South Carolina has multiple utility service territories (Dominion, Duke, Santee Cooper, municipal utilities, electric cooperatives). Capacity, rates, and interconnection processes vary. Site selection requires careful utility due diligence.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'technical',
      mitigations: [
        'Identify utility service territory during initial site screening',
        'Engage applicable utility for capacity verification before commitment',
        'Compare rates and terms across service territories if multiple options',
        'Budget for potential infrastructure upgrades ($3M-$25M depending on location)',
        'Negotiate economic development rates through SC Commerce coordination',
        'Request system impact studies for large loads (20MW+)',
        'Consider on-site generation if utility constraints identified'
      ],
      costImpact: '$3M-$25M for utility infrastructure if upgrades required; rate variations affect OpEx'
    },
    {
      title: 'Hurricane and Coastal Storm Risk',
      description: 'South Carolina faces significant Atlantic hurricane risk, particularly coastal areas (Charleston, Myrtle Beach). Even inland areas can experience storm impacts. Power outages, flooding, wind damage potential.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Prefer inland locations (Columbia, Upstate, I-77 corridor) over coastal areas',
        'Design facilities to withstand 140+ mph wind loads per SC building code',
        'Specify extended generator fuel capacity (7-14 days) for hurricane outages',
        'Implement robust stormwater management and flood protection measures',
        'Elevate critical infrastructure above flood plain',
        'Secure comprehensive insurance including wind and flood coverage',
        'Develop detailed hurricane preparedness and response procedures',
        'Consider distributed generation or microgrids for enhanced resilience'
      ],
      costImpact: '$2M-$8M for enhanced resilience design; higher insurance costs in coastal zones'
    },
    {
      title: 'FILOT Agreement Negotiation Complexity',
      description: 'Fee-in-Lieu of Taxes agreements are highly negotiated and county-specific. Terms vary significantly: assessment ratio (typically 6% for data centers), millage rate, payment schedule, clawback provisions. Requires sophisticated legal and financial negotiation.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'financial',
      mitigations: [
        'Engage experienced SC legal counsel with FILOT negotiation expertise',
        'Understand county economic development priorities and leverage points',
        'Benchmark comparable data center FILOT deals in state',
        'Model multiple scenarios (assessment ratio, millage, term) for financial impact',
        'Negotiate clawback provisions carefully (job creation, investment thresholds)',
        'Coordinate with SC Department of Commerce for state-level support in negotiations',
        'Consider multicounty industrial park locations with standardized FILOT terms',
        'Ensure long-term financial benefit justifies upfront investment commitments'
      ],
      costImpact: 'FILOT terms determine property tax burden; poor negotiation can cost $5M-$50M+ over project life'
    },
    {
      title: 'Market Perception and Customer Acquisition',
      description: 'South Carolina less established data center market than North Carolina or Virginia. Requires customer education on SC advantages. Limited existing interconnection ecosystem compared to major markets.',
      likelihood: 'medium',
      impact: 'low',
      category: 'market',
      mitigations: [
        'Emphasize cost advantages and major operator validation (Google, Microsoft)',
        'Target cost-sensitive customers: disaster recovery, archive, content delivery',
        'Leverage Charlotte metro proximity for I-77 corridor sites',
        'Position as strategic alternative to congested/expensive NC and VA markets',
        'Pursue Uptime Institute and SOC 2 certifications for credibility',
        'Develop detailed case studies and financial comparisons',
        'Engage cloud providers for edge/regional deployment opportunities',
        'Build interconnection capabilities to major markets (Charlotte, Atlanta)'
      ],
      costImpact: 'Higher marketing/sales costs; longer initial customer acquisition cycles'
    }
  ],
  detailedContent: `
# Data Center Development in South Carolina: Aggressive Incentives and Low Costs

## Market Overview

South Carolina has aggressively positioned itself as a low-cost, high-incentive alternative to North Carolina and Virginia for data center development. The state's strategy combines comprehensive tax incentives, flexible economic development programs, competitive electricity rates from nuclear baseload generation, and pro-business regulatory environment.

**Major Market Validation:**
- **Google**: Large data center facility in Berkeley County (Charleston area)
- **Microsoft**: Significant investment in Richland County (Columbia area)
- **Aligned Data Centers, Cyxtera, others**: Established colocation presence

**Key Competitive Advantages:**
- **Sales tax exemption**: 6% state + 1-3% local on equipment and electricity
- **FILOT property tax incentives**: Typically 6% assessment ratio over 25 years (vs 10.5% standard)
- **Job Development Credits**: $1,500-$15,000 per new job (varies by county tier)
- **Low electricity costs**: 7-9 cents/kWh typical from nuclear/coal baseload
- **Aggressive negotiation**: SC Department of Commerce highly flexible on incentive packages
- **Lower costs**: Land, construction, labor all below North Carolina
- **readySC program**: State-funded workforce recruitment and training at no cost to employers

**Primary Markets:**

**I-77 Corridor (Rock Hill/Fort Mill):**
Near Charlotte metro, excellent for recruiting from NC talent pool while enjoying SC cost advantages and incentives.

**Upstate (Greenville-Spartanburg-Anderson):**
I-85 corridor, BMW and manufacturing ecosystem, Clemson University proximity, Duke Energy service.

**Columbia Metro (Midlands):**
State capital, University of South Carolina, central SC location, Dominion and SCE&G (now Dominion) service.

**Charleston Metro (Low Country):**
Coastal location with port access, Dominion Energy service, higher hurricane risk but growing tech sector.

## Comprehensive Incentive Programs

### Sales and Use Tax Exemption

South Carolina provides sales tax exemption for qualifying data centers:

**Exemption Coverage:**
- Computer equipment (servers, storage, networking)
- Electricity consumed in data center operations
- Software and licenses
- Cooling equipment (chillers, cooling towers, CRAC units)
- Electrical equipment (UPS, generators, switchgear, transformers)
- Eligible construction materials (portions of building)

**Tax Rate:**
6% state sales tax + local option sales tax (typically 1-3%) = 7-9% total exemption value

**Qualification Requirements:**
- **Minimum investment**: Typically $50M-$75M in qualifying property (negotiable)
- **Job creation**: Varies by county tier (Tier I: 10 jobs, Tier III/IV: 25 jobs typical)
- **Application**: Through SC Department of Commerce with Department of Revenue certification

**Value Example:**
$500M equipment investment × 8% effective rate = $40M savings

### Fee-in-Lieu of Taxes (FILOT) Program

South Carolina's FILOT program is one of the most valuable and flexible property tax incentives nationwide:

**Standard Property Tax:**
- Assessment ratio: 10.5% of fair market value for business personal property
- Real property: 6% assessment for agricultural, 10.5% for commercial/industrial
- Millage rates: Vary by county (typically 250-400 mills, or 25-40% of assessed value)
- **Effective rate**: ~2.6% to 4.2% of fair market value annually

**FILOT Terms (Typical Data Center Negotiation):**
- **Assessment ratio**: 6% of invested value (vs 10.5% standard) — negotiable
- **Term**: 20-30 years (typically 25 years for data centers)
- **Millage rate**: Fixed or negotiated cap
- **Investment credits**: Initial years may have reduced payments
- **Payment schedule**: Can be negotiated (e.g., 5-year ramp)

**Value Calculation:**

Standard property tax on $500M investment:
- Assessed value: $500M × 10.5% = $52.5M
- Annual tax (300 mills average): $52.5M × 30% = $15.75M annually

FILOT on $500M investment (6% assessment, 300 mills):
- Assessed value: $500M × 6% = $30M
- Annual tax: $30M × 30% = $9M annually
- **Annual savings: $6.75M**
- **25-year savings: $168.75M**

FILOT negotiations are highly county-specific. Engage experienced counsel and coordinate through SC Department of Commerce.

### Job Development Credits (JDC)

Corporate income tax credits for job creation:

**Credit Amounts (per job created):**
- **Tier I counties** (least developed): Up to $15,000 per job
- **Tier II counties**: $9,000 per job
- **Tier III counties**: $2,250 per job
- **Tier IV counties** (most developed): $1,500 per job

**Value:**
100 new jobs in Tier I county = $1.5M tax credit
100 new jobs in Tier IV county = $150K tax credit

Credits typically distributed over multiple years based on job maintenance.

### Corporate Income Tax Exemptions

South Carolina offers various corporate income tax benefits:
- **Exemption on electricity sold to manufacturers**: Data centers classified as manufacturers can benefit
- **Income tax moratorium**: Available in some circumstances for qualifying projects
- **Corporate income tax credits**: Various credits for capital investment, training, etc.

### readySC Workforce Training

Unique to South Carolina: **readySC provides free, customized workforce recruitment and training funded entirely by the state.**

**Services Provided:**
- Pre-employment screening and assessment
- Customized curriculum development
- Instructor-led training programs
- On-site training facilities if needed
- Training equipment and materials
- All costs borne by state (no charge to employer)

**Value:**
$500K-$3M in workforce development costs covered by state for typical data center project.

### Other Incentives

- **Infrastructure grants**: Site development, road improvements, utility extensions
- **Tax increment financing (TIF)**: Available in some jurisdictions
- **Enterprise Zone credits**: Additional benefits in designated zones
- **Port volume increase credit**: If logistics utilize SC ports

### Multicounty Industrial Parks

South Carolina pioneered multicounty industrial park concept:
- Multiple counties jointly develop industrial parks
- Standardized incentive terms negotiated in advance
- Streamlined approval processes
- Shared economic benefits
- Example: Carolina Research Park (York & Lancaster counties on I-77)

Multicounty parks can simplify FILOT negotiations and provide certainty.

## Power Infrastructure and Utilities

### Utility Landscape

South Carolina has multiple electric utility providers:

**Dominion Energy South Carolina (formerly SCE&G):**
- Serves Midlands (Columbia area), Low Country (Charleston area)
- Largest utility in state (~800,000 customers)
- Nuclear fleet: V.C. Summer Nuclear Station, participation in regional plants
- Natural gas generation
- Typical rates: 8-10 cents/kWh commercial

**Duke Energy Carolinas / Duke Energy Progress:**
- Serves Upstate (Greenville-Spartanburg), portions of Piedmont
- Same utilities serving North Carolina
- Nuclear and natural gas generation
- Typical rates: 8-10 cents/kWh commercial

**Santee Cooper (State-Owned Utility):**
- South Carolina Public Service Authority
- Supplies power to electric cooperatives and municipalities
- Nuclear (partnership in regional plants), coal, natural gas
- Wholesale supplier; retail through cooperatives/municipalities
- Competitive rates: 7-9 cents/kWh typical

**Electric Cooperatives:**
- 20 electric cooperatives statewide
- Purchase power from Santee Cooper or Duke Energy
- Serve rural areas primarily
- Rates and capabilities vary

**Municipal Utilities:**
- Several cities operate municipal electric utilities
- Examples: Greenville, Greer, Piedmont
- Purchase power from Santee Cooper or Duke
- Smaller service areas

### Power Cost Advantage

South Carolina benefits from nuclear baseload generation:
- Over 50% of generation from nuclear (V.C. Summer, Catawba, Oconee participation)
- Low fuel costs and stable pricing
- Among the lowest industrial electric rates in Southeast
- Large users can negotiate special rates through economic development programs

### Site Selection Utility Considerations

**Critical:**
Identify utility service territory during site screening. Verify capacity before commitment.

**Recommendations:**
- **Dominion territory** (Columbia, Charleston): Generally adequate capacity; coordinate early for large loads
- **Duke territory** (Upstate): Good capacity; leverage Duke's NC experience with data centers
- **Santee Cooper supply** (cooperatives/municipals): Verify retail provider capacity; may require infrastructure investment

Budget $3M-$25M for utility infrastructure upgrades depending on site and load size.

## Geographic Markets and Site Selection

### I-77 Corridor (Rock Hill/Fort Mill)

**Location:** Northern SC, immediately south of Charlotte, NC

**Advantages:**
- 20-30 minute commute to Charlotte metro
- Access to Charlotte talent pool without NC costs
- Good fiber infrastructure (proximity to Charlotte fiber hub)
- York County provides attractive FILOT terms
- Lower land costs than NC ($250K-$800K/acre vs $500K-$2M in NC)
- Duke Energy service

**Best For:** Projects valuing Charlotte proximity for talent and connectivity while maximizing cost savings

### Upstate (Greenville-Spartanburg-Anderson)

**Location:** I-85 corridor, northwest SC

**Advantages:**
- Largest SC metro area (~1M MSA population)
- Clemson University proximity (40 miles from Greenville)
- Strong manufacturing ecosystem (BMW, Michelin, others)
- Duke Energy service with good capacity
- Competitive land costs ($200K-$600K/acre)
- Greenville-Spartanburg Airport (GSP) provides air connectivity
- Growing tech sector

**Best For:** Projects prioritizing Upstate talent pool, manufacturing ecosystem, and SC cost advantages

### Columbia Metro (Midlands)

**Location:** Central SC, state capital

**Advantages:**
- State capital; strong government and university presence (USC)
- Central location for statewide operations
- Dominion Energy service
- Moderate land costs ($200K-$600K/acre)
- Less competitive than I-77 or Upstate
- Available industrial land
- Microsoft presence validates market

**Best For:** Projects valuing central SC location, state government relationships, USC talent

### Charleston Metro (Low Country)

**Location:** Coastal SC, Atlantic port

**Advantages:**
- Growing tech sector and quality of life attracts talent
- Port of Charleston (if logistics relevant)
- Dominion Energy service
- Google facility validates market
- Tourism and amenities aid recruitment

**Challenges:**
- Higher hurricane risk than inland locations
- Higher insurance costs
- Coastal flooding considerations
- More expensive than Midlands or Upstate

**Best For:** Projects prioritizing quality of life for recruitment or port logistics; hurricane resilience critical

## Environmental Regulations and SC DHEC

### SC Department of Health and Environmental Control (DHEC)

State environmental regulatory agency:

**Bureau of Air Quality:**
- Emergency generator air permits
- Construction permits for stationary sources
- Emissions inventory and compliance
- Timeline: 2-4 months typical for generator permits

**Bureau of Water:**
- NPDES stormwater permits (construction and post-construction)
- Industrial wastewater discharge permits
- Water withdrawal permits (if large volumes)
- Timeline: 3-6 months for stormwater permits

**Land and Waste Management:**
- Solid waste and hazardous materials management
- Underground storage tanks (diesel for generators)

### Permitting Approach

SC DHEC generally business-friendly and cooperative:
- Pro-economic development culture
- Pre-application meetings available and recommended
- Streamlined processes compared to some Southeast states
- Environmental compliance important but not overly burdensome

**Best Practices:**
- Submit complete applications to avoid delays
- Specify low-emission generators (Tier 4 if feasible)
- Implement green infrastructure for stormwater (bioretention, permeable pavement)
- Engage environmental consultant with SC DHEC experience
- Coordinate wetlands delineation if site has potential wetlands

## Workforce Development Strategy

### Talent Pool Challenges

South Carolina faces workforce challenges:
- Population 5.2 million (smaller than NC's 10.7M)
- Universities less prominent for engineering/CS than NC (NC State, Duke, UNC)
- Brain drain to Charlotte, Atlanta, Raleigh-Durham
- Manufacturing economy historically; tech sector smaller but growing

### Recruitment Strategies

**Regional Recruitment:**
- **I-77 corridor sites**: Recruit from Charlotte metro (20-40 minute commute)
- **Upstate sites**: Recruit from Greenville-Spartanburg metro, Clemson alumni, some Charlotte
- **Columbia sites**: Recruit from Columbia metro, USC, some Charlotte/Raleigh
- **Charleston sites**: Recruit from Charleston metro, quality of life advantage

**Universities:**
- **Clemson University**: Premier SC engineering school; strong partnerships available
- **University of South Carolina**: Columbia location; engineering and CS programs
- **College of Charleston**: Charleston area; smaller tech programs
- **South Carolina State University**: HBCU in Orangeburg; STEM programs

**Technical Colleges:**
- **SC Technical College System**: 16 colleges statewide
- Customizable employer training programs
- Data center technician programs at several colleges
- Coordinate through readySC program (free state-funded training)

### Compensation

South Carolina labor costs lower than North Carolina:
- Data center technicians: $40K-$65K (vs $50K-$80K NC)
- Network engineers: $65K-$100K (vs $80K-$120K NC)
- Facilities managers: $75K-$120K (vs $90K-$140K NC)

Offer 15-25% premium over state average to attract and retain top talent.

### readySC Program

**Leverage South Carolina's unique readySC program:**
- State funds entire recruitment and training process
- Customized curriculum for data center operations
- Pre-employment screening and assessment
- Instructor-led training programs
- No cost to employer
- Typical value: $500K-$3M for data center project

Engage readySC early in workforce planning.

## Key Success Factors

1. **Maximize FILOT negotiations**: Engage experienced counsel; negotiate aggressively for 6% assessment, long term, favorable millage
2. **Leverage SC Department of Commerce**: Highly supportive and flexible; engage early for comprehensive incentive packaging
3. **Verify utility service territory and capacity**: Critical during site selection
4. **Target I-77 corridor for Charlotte access**: Best of both worlds—SC incentives with Charlotte talent/connectivity
5. **Utilize readySC program**: Free, comprehensive workforce training is unique advantage
6. **Navigate hurricane risk**: Prefer inland sites; design for resilience in coastal areas
7. **Engage DHEC cooperatively**: Business-friendly agency; pre-application meetings recommended
8. **Benchmark comparable FILOT deals**: Understand market for negotiation leverage
9. **Consider multicounty industrial parks**: Streamlined incentives and approvals
10. **Position as NC/VA alternative**: Emphasize cost savings while maintaining quality infrastructure

South Carolina offers extraordinary incentive value and cost advantages for developers able to navigate workforce challenges and market perception.
  `,
  stepByStep: [
    { step: 1, title: 'Engage SC Department of Commerce', description: 'Initiate coordination for comprehensive incentive packaging and site selection support.', duration: '2-4 weeks', deliverables: ['Commerce consultation', 'Project overview', 'Preliminary incentive assessment', 'Site selection support', 'Utility coordination'], tips: ['SC Commerce highly flexible and supportive', 'Discuss sales tax exemption, FILOT, JDC, readySC', 'Request facilitation of county negotiations', 'Coordinate utility economic development rates'] },
    { step: 2, title: 'Site Selection and Market Choice', description: 'Select target market and evaluate specific sites with utility and incentive considerations.', duration: '2-6 months', deliverables: ['Market analysis', 'Site evaluation matrix', 'Utility territory identification and capacity verification', 'Preliminary FILOT terms from county', 'Fiber verification', 'Phase I ESA', 'Geotechnical investigation'], tips: ['I-77 corridor optimal for Charlotte talent access', 'Identify utility provider early; impacts costs and timeline', 'Engage county economic development for FILOT discussion', 'Prefer inland sites to minimize hurricane risk', 'Verify fiber carrier availability'] },
    { step: 3, title: 'FILOT Negotiation', description: 'Negotiate Fee-in-Lieu of Taxes agreement with county for long-term property tax savings.', duration: '2-6 months', deliverables: ['FILOT agreement term sheet', 'Final FILOT ordinance and agreement', 'County council approval', 'Clawback terms and investment/job commitments'], tips: ['Engage experienced SC legal counsel for FILOT negotiations', 'Target 6% assessment ratio over 25-30 years', 'Negotiate millage rate caps or fixed millage', 'Model multiple scenarios for financial impact', 'SC Commerce can provide state support in negotiations', 'Understand job creation and investment clawbacks carefully'] },
    { step: 4, title: 'Utility Interconnection', description: 'Secure electrical service from Dominion, Duke, or Santee Cooper-supplied provider.', duration: '12-24 months', deliverables: ['Utility service application', 'System impact study', 'Interconnection agreement', 'Infrastructure upgrades (if required)', 'Economic development rate negotiation'], tips: ['Engage utility during site selection', 'Large loads (20MW+) require system studies', 'Budget $3M-$25M for infrastructure if needed', 'Negotiate economic development rates through SC Commerce', 'Nuclear baseload provides stable, low-cost power'] },
    { step: 5, title: 'Sales Tax Exemption and JDC Applications', description: 'Apply for sales tax exemption and Job Development Credits.', duration: '1-3 months', deliverables: ['Sales tax exemption application and certificate', 'Job Development Credit application', 'Compliance documentation requirements'], tips: ['Coordinate through SC Department of Commerce', 'Do not make exempt purchases until certificate issued', 'JDC amount varies by county tier', 'Maintain detailed investment and employment records', 'Annual reporting required for compliance'] },
    { step: 6, title: 'County Land Use Approvals', description: 'Navigate county zoning, site plan, and special permit processes.', duration: '3-8 months', deliverables: ['Zoning approval or verification', 'Site plan approval', 'County planning commission recommendation', 'County council approval if required'], tips: ['SC counties generally supportive of economic development', 'Emphasize job creation and tax benefits', 'Coordinate with county economic development office', 'FILOT negotiation and land use approvals often concurrent', 'Traffic studies required for larger facilities'] },
    { step: 7, title: 'SC DHEC Environmental Permits', description: 'Obtain air quality, stormwater, and other environmental permits.', duration: '3-6 months', deliverables: ['Air quality permit for generators', 'NPDES stormwater permit', 'Erosion control plan', 'Water/sewer approvals'], tips: ['DHEC generally business-friendly', 'Pre-application meetings recommended', 'Specify low-emission generators', 'Green infrastructure encouraged for stormwater', 'Wetlands avoidance preferred', 'Submit complete applications'] },
    { step: 8, title: 'readySC Workforce Program', description: 'Engage readySC for state-funded workforce recruitment and training.', duration: '6-12 months (ongoing)', deliverables: ['readySC partnership agreement', 'Customized training curriculum', 'Pre-employment screening process', 'Training program delivery', 'Workforce recruitment support'], tips: ['readySC provides free, comprehensive training—unique advantage', 'Engage 12+ months before operations', 'Customized curriculum for data center operations', 'State funds all costs', 'Typical value $500K-$3M', 'Coordinate with Clemson, USC for advanced roles'] },
    { step: 9, title: 'Construction and Commissioning', description: 'Execute building permits, construction, and systems commissioning.', duration: '12-18 months', deliverables: ['Building permits', 'Construction completion', 'Utility service energization', 'Systems commissioning', 'Uptime/SOC 2 certifications', 'Certificate of occupancy'], tips: ['SC construction costs 15-25% below North Carolina', 'Engage contractors with SC experience', 'Hurricane resilience design for coastal sites', 'Equipment lead times (12-18 months) critical path', 'Pursue Uptime and SOC 2 for market credibility'] }
  ],
  keyContacts: [
    { role: 'State Economic Development', organization: 'South Carolina Department of Commerce', purpose: 'Primary economic development agency. Coordinates incentives, FILOT, sales tax exemption.', contactType: 'authority', typicalEngagement: 'Initial consultation through project completion. Comprehensive support.', contactInfo: { website: 'https://www.sccommerce.com', phone: '803-737-0400' } },
    { role: 'Electric Utility (Midlands/Low Country)', organization: 'Dominion Energy South Carolina', purpose: 'Electric utility serving Columbia, Charleston areas.', contactType: 'utility', typicalEngagement: 'Interconnection, power delivery, rate negotiations.', contactInfo: { website: 'https://www.dominionenergy.com/south-carolina', phone: '800-251-7234' } },
    { role: 'Electric Utility (Upstate)', organization: 'Duke Energy Carolinas / Duke Energy Progress', purpose: 'Electric utilities serving Upstate and portions of Piedmont.', contactType: 'utility', typicalEngagement: 'Interconnection, power delivery.', contactInfo: { website: 'https://www.duke-energy.com', phone: '800-777-9898' } },
    { role: 'State-Owned Utility', organization: 'Santee Cooper', purpose: 'State-owned utility supplying power to cooperatives and municipalities.', contactType: 'utility', typicalEngagement: 'Wholesale power supply coordination if cooperative/municipal service territory.', contactInfo: { website: 'https://www.santeecooper.com', phone: '843-761-8000' } },
    { role: 'Environmental Regulation', organization: 'SC Department of Health and Environmental Control (DHEC)', purpose: 'State environmental regulatory agency.', contactType: 'authority', typicalEngagement: 'Air quality, stormwater, water permits.', contactInfo: { website: 'https://scdhec.gov', phone: '803-898-3432' } },
    { role: 'Workforce Development', organization: 'readySC', purpose: 'State-funded workforce recruitment and training program.', contactType: 'other', typicalEngagement: 'Free customized training and recruitment. Unique SC advantage.', contactInfo: { website: 'https://readysc.org', phone: '803-896-5320' } },
    { role: 'University Partnership', organization: 'Clemson University', purpose: 'Premier SC engineering university.', contactType: 'other', typicalEngagement: 'Talent recruitment, training partnerships, research collaboration.', contactInfo: { website: 'https://www.clemson.edu', phone: '864-656-3311' } }
  ],
  estimatedCosts: {
    total: '$150M - $650M depending on size and market',
    breakdown: [
      { item: 'Land Acquisition (10-40 acres)', cost: '$2M - $25M', notes: 'I-77 corridor $250K-$800K/acre; Upstate/Columbia $200K-$600K/acre; Charleston $300K-$1M/acre. 15-40% below NC.' },
      { item: 'Site Development', cost: '$2M - $15M', notes: 'Coastal sites require enhanced stormwater and flood protection. Inland sites more straightforward.' },
      { item: 'Building Shell (per MW)', cost: '$2M - $4M per MW', notes: '30MW facility: $60M-$120M. Labor costs 15-25% below NC.' },
      { item: 'Electrical Infrastructure', cost: '$25M - $150M', notes: 'Add $3M-$25M if utility requires infrastructure upgrades.' },
      { item: 'Mechanical/Cooling', cost: '$20M - $120M', notes: 'Moderate climate; similar to NC requirements.' },
      { item: 'IT Infrastructure', cost: '$18M - $110M', notes: 'Sales tax exemption (8% effective) saves $1.4M-$8.8M on equipment.' },
      { item: 'Professional Services', cost: '$6M - $25M', notes: 'Lower costs than NC/VA markets.' },
      { item: 'Contingency', cost: '15-20%', notes: 'Adequate for SC market conditions.' }
    ],
    notes: 'SC offers lowest Southeast costs while maintaining quality infrastructure. Sales tax exemption saves ~8% on equipment ($40M on $500M). FILOT saves $5M-$10M+ annually on property taxes. Total incentive value can exceed $200M-$300M over project life.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '18-28 months from site acquisition to operations',
    phases: [
      { phase: 'SC Commerce Engagement and Site Selection', duration: '2-6 months' },
      { phase: 'FILOT Negotiation', duration: '2-6 months', notes: 'Can run concurrent with site selection' },
      { phase: 'Utility Interconnection', duration: '12-24 months', notes: 'Critical path' },
      { phase: 'County Land Use Approvals', duration: '3-8 months' },
      { phase: 'SC DHEC Environmental Permits', duration: '3-6 months', notes: 'Can run concurrent with county approvals' },
      { phase: 'Construction', duration: '12-18 months' },
      { phase: 'Commissioning', duration: '3-6 months' }
    ],
    factors: ['FILOT negotiations can be lengthy but highly valuable', 'Utility capacity verification critical', 'SC generally faster permitting than NC/VA', 'DHEC business-friendly'],
    criticalPath: ['Utility interconnection', 'FILOT negotiation', 'Equipment procurement']
  },
  practicalTips: [
    'FILOT negotiations are most valuable incentive; engage experienced SC counsel for maximum savings',
    'SC Department of Commerce highly flexible; leverage for comprehensive incentive packaging',
    'I-77 corridor provides Charlotte talent access with SC cost advantages',
    'readySC free workforce training worth $500K-$3M; unique SC advantage',
    'Verify utility service territory during site selection; impacts costs and capacity',
    'Sales tax exemption saves ~8% on equipment and electricity (~$40M on $500M project)',
    'Nuclear baseload provides stable, low-cost electricity (7-9 cents/kWh)',
    'SC construction costs 15-25% below North Carolina',
    'Prefer inland locations to minimize hurricane risk and insurance costs',
    'DHEC pre-application meetings recommended for streamlined approvals',
    'Benchmark comparable FILOT deals for negotiation leverage',
    'Google and Microsoft presence validates South Carolina market',
    'Target 6% assessment ratio and 25-30 year FILOT term',
    'Job Development Credits worth $1,500-$15,000 per job depending on county tier',
    'Clemson and USC provide primary university talent pipelines',
    'Lower labor costs than NC but smaller talent pool; plan regional recruitment',
    'Multicounty industrial parks offer standardized FILOT terms and streamlined approvals',
    'Negotiate economic development utility rates through SC Commerce coordination',
    'Design for 140+ mph wind loads in coastal areas; 130mph inland',
    'SC Technical College System provides data center technician training',
    'Position as low-cost alternative to NC/VA while maintaining quality',
    'Extended generator fuel capacity essential for hurricane preparedness',
    'Green infrastructure encouraged for stormwater; bioretention, permeable pavement',
    'Engage county economic development early in site selection process',
    'Total incentive value (FILOT, sales tax, JDC, readySC) can exceed $200M-$300M over project life'
  ],
  commonMistakes: [
    'Poor FILOT negotiation leaving significant value on table',
    'Not engaging SC Department of Commerce early for comprehensive support',
    'Assuming all utility providers equal; service territories have different capacities and rates',
    'Underestimating readySC value and not engaging early enough',
    'Overlooking I-77 corridor advantages for Charlotte access',
    'Not budgeting for hurricane resilience in coastal locations',
    'Making exempt purchases before sales tax exemption certificate issued',
    'Inadequate due diligence on county-specific FILOT precedents',
    'Not modeling multiple FILOT scenarios for financial impact',
    'Underestimating workforce recruitment challenges from smaller talent pool',
    'Failing to negotiate clawback provisions carefully in FILOT',
    'Not coordinating with county economic development during site selection',
    'Skipping DHEC pre-application meetings',
    'Overlooking multicounty industrial park options for streamlined approvals',
    'Not budgeting for utility infrastructure upgrades',
    'Assuming coastal sites acceptable without enhanced resilience design',
    'Inadequate legal counsel with SC FILOT experience',
    'Not leveraging SC Commerce for utility rate negotiations',
    'Underbudgeting for regional recruitment costs',
    'Failing to pursue Uptime and SOC 2 certifications for market credibility'
  ],
  faqs: [
    { question: 'What is South Carolina\'s FILOT program and why is it so valuable?', answer: 'Fee-in-Lieu of Taxes is SC property tax incentive allowing negotiated assessment ratio and millage over long term (typically 25-30 years). Standard SC business property tax: 10.5% assessment × ~300 mills = ~3.15% of value annually. FILOT for data centers typically: 6% assessment × negotiated millage = ~1.8% of value annually. For $500M project, saves ~$6.75M annually, $168M+ over 25 years. Terms are highly negotiated and county-specific. Requires experienced legal counsel. Coordinate through SC Department of Commerce for state support in negotiations.', category: 'Incentives' },
    { question: 'How does South Carolina compare to North Carolina for data centers?', answer: 'SC advantages: Lower total costs (land 30-50% less, construction 15-25% less, labor 15-25% less), more aggressive incentives (FILOT not available in NC, readySC free training unique), competitive electricity rates (7-9 cents SC vs 8-10 cents NC), less market competition. NC advantages: Stronger university talent (NC State, Duke, UNC superior to Clemson, USC), more established tech ecosystem (Research Triangle), better brand recognition, larger population/talent pool. Strategy: SC offers NC-level infrastructure at significantly lower costs; ideal for cost-sensitive deployments or as alternative to NC constraints. I-77 corridor sites access Charlotte talent while enjoying SC advantages.', category: 'Market Comparison' },
    { question: 'What is readySC and how valuable is it?', answer: 'readySC is state-funded workforce recruitment and training program unique to South Carolina. Provides at no cost to employer: pre-employment screening and assessment, customized curriculum development, instructor-led training programs, training facilities and equipment, recruitment support. State funds entire program. Typical value for data center project: $500K-$3M in workforce development costs covered. This is extraordinary advantage not available in most states. Engage readySC 12+ months before operations for customized data center operations training.', category: 'Incentives' }
  ],
  regulatoryReferences: [
    { name: 'SC Fee-in-Lieu of Taxes Statute', type: 'state', citation: 'SC Code § 12-44-30 et seq.', agency: 'SC Department of Commerce / County Councils', description: 'Authorizes FILOT agreements for economic development. Terms negotiated with counties.' },
    { name: 'SC Sales Tax Exemption for Data Centers', type: 'state', citation: 'SC Code § 12-36-2120', agency: 'SC Department of Revenue / SC Department of Commerce', description: 'Sales and use tax exemption for qualifying data center equipment and electricity.' },
    { name: 'SC Job Development Credit', type: 'state', citation: 'SC Code § 12-6-3360', agency: 'SC Department of Revenue', description: 'Corporate income tax credit for job creation. Amount varies by county tier.' }
  ],
  permitTypes: [
    { name: 'Utility Interconnection Agreement', agency: 'Dominion/Duke/Santee Cooper', timeline: '12-24 months', cost: '$3M-$25M (infrastructure dependent)', required: true },
    { name: 'FILOT Agreement', agency: 'County Council', timeline: '2-6 months', cost: 'Negotiated terms', required: true },
    { name: 'County Site Plan Approval', agency: 'County Planning', timeline: '3-8 months', cost: '$20K-$100K', required: true },
    { name: 'SC DHEC Air Quality Permit', agency: 'SC DHEC Bureau of Air Quality', timeline: '2-4 months', cost: '$10K-$30K', required: true },
    { name: 'SC DHEC NPDES Stormwater Permit', agency: 'SC DHEC Bureau of Water', timeline: '3-6 months', cost: '$15K-$50K', required: true },
    { name: 'Building Permit', agency: 'County/Municipal Building Department', timeline: '2-4 months', cost: '$50K-$250K', required: true }
  ],
  tags: ['south-carolina', 'filot', 'low-cost', 'dominion-energy', 'duke-energy', 'santee-cooper', 'readysc', 'incentives', 'google', 'microsoft', 'i-77-corridor'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Code', 'South Carolina Market Research 2026']
}];
