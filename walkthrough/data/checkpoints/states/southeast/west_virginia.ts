import { WalkthroughCheckpoint } from '../../../../types/index';

export const WEST_VIRGINIA_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'west-virginia-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in West Virginia',
  estimatedDuration: '18-30 months for full project lifecycle',
  region: 'USA',
  overview: `West Virginia presents a compelling value proposition for data center development centered on extremely low operating costs, aggressive economic incentives, and strategic East Coast location. The state offers some of the cheapest electricity in the United States (historically 5-7 cents/kWh industrial rates), proximity to major markets (Washington DC 200 miles, Pittsburgh 150 miles), access to the PJM Interconnection grid, and a pro-business government actively courting data center investment. West Virginia's economy has transitioned from coal dependence, and the state views data centers as critical economic diversification. Key advantages include the Manufacturing Investment Tax Credit (providing up to 80% of project cost in tax credits), sales and use tax exemptions for data center equipment, cheap and abundant coal-based electricity (though grid modernization ongoing), extensive fiber infrastructure from legacy telecommunications buildout, and low land and construction costs. However, challenges include workforce development needs in a smaller population state, legacy perception issues from coal economy, aging grid infrastructure requiring investment, and fewer established data center ecosystem participants compared to Virginia or Ohio. Microsoft, Cologix, and other operators have established facilities in West Virginia, validating the market. For cost-sensitive deployments prioritizing low OpEx, West Virginia merits serious consideration.`,
  objectives: [
    'Leverage West Virginia\'s extremely low electricity costs for operational savings',
    'Navigate and maximize Manufacturing Investment Tax Credit (up to 80% of project cost)',
    'Secure sales and use tax exemptions on data center equipment and electricity',
    'Coordinate with West Virginia Development Office for comprehensive incentive packaging',
    'Manage PJM interconnection with attention to local grid infrastructure capabilities',
    'Address workforce development through partnerships and training programs',
    'Capitalize on strategic location providing access to East Coast markets',
    'Evaluate FirstEnergy or AEP service territories for optimal power availability'
  ],
  requiredDocuments: [
    {
      name: 'West Virginia Development Office Incentive Application',
      description: 'Application for Manufacturing Investment Tax Credit, sales tax exemptions, and other state incentives. WVDO coordinates economic development support.',
      required: true
    },
    {
      name: 'Manufacturing Investment Tax Credit Application',
      description: 'Application for up to 80% of qualified capital investment as state tax credit. Requires minimum investment thresholds and job creation commitments.',
      required: true
    },
    {
      name: 'Utility Service Application (FirstEnergy or AEP)',
      description: 'Application for electrical service from Mon Power/Potomac Edison (FirstEnergy) or Appalachian Power (AEP). Verify service territory and capacity.',
      required: true
    },
    {
      name: 'County Commission Site Plan and Zoning Approval',
      description: 'Site plan and zoning approval from county commission. West Virginia has county-level land use control.',
      required: true
    },
    {
      name: 'West Virginia DEP Air Quality Permit',
      description: 'Air quality permit from West Virginia Department of Environmental Protection for emergency generators.',
      required: true
    },
    {
      name: 'Stormwater Permit',
      description: 'West Virginia National Pollutant Discharge Elimination System (NPDES) stormwater permit for construction and operations.',
      required: true
    },
    {
      name: 'PJM Interconnection Queue Application',
      description: 'Interconnection application through PJM regional transmission organization.',
      required: true
    },
    {
      name: 'Sales and Use Tax Exemption Certificate',
      description: 'Certificate from West Virginia State Tax Department for sales tax exemption on qualifying data center equipment.',
      required: true
    }
  ],
  technicalStandards: [
    {
      title: 'West Virginia Stormwater Regulations',
      version: '2026',
      reference: 'WV Code 22-26; 47 CSR 30',
      summary: 'NPDES stormwater program requirements for construction and post-construction stormwater management.',
      organization: 'West Virginia Department of Environmental Protection',
      mandatory: true
    },
    {
      title: 'West Virginia Air Pollution Control Regulations',
      version: '2026',
      reference: '45 CSR 13, 45 CSR 14',
      summary: 'Air quality standards for stationary sources including emergency generator emissions.',
      organization: 'West Virginia DEP Division of Air Quality',
      mandatory: true
    },
    {
      title: 'West Virginia State Building Code',
      version: '2021 IBC/IFC',
      reference: '87 CSR 1',
      summary: 'State building code based on International Building Code and International Fire Code.',
      organization: 'West Virginia State Fire Marshal',
      mandatory: true
    },
    {
      title: 'PJM Manual 14D',
      version: 'Revision 44',
      reference: 'Generator Operational Requirements',
      summary: 'PJM standards for generator interconnection and grid operations.',
      url: 'https://www.pjm.com/library/manuals.aspx',
      organization: 'PJM Interconnection LLC',
      mandatory: true
    },
    {
      title: 'FirstEnergy/AEP Service Requirements',
      version: '2026',
      reference: 'Utility Tariffs',
      summary: 'Electric service technical requirements for respective utility territories.',
      organization: 'FirstEnergy (Mon Power/Potomac Edison) or Appalachian Power (AEP)',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Workforce Development Requirements',
      description: 'West Virginia population of 1.8 million and coal economy transition creates workforce challenges. Limited local talent pool for specialized data center technical roles. Brain drain to larger metro areas reduces available talent.',
      likelihood: 'high',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Partner with West Virginia University and Marshall University for pipeline',
        'Engage BridgeValley Community & Technical College for training programs',
        'Utilize West Virginia Development Office workforce recruitment support',
        'Recruit from Pittsburgh, Washington DC, Columbus for critical roles',
        'Offer competitive compensation (20-30% premium) to attract and retain talent',
        'Develop apprenticeship programs with state support',
        'Implement remote operations capabilities where feasible',
        'Partner with coal transition workforce retraining programs'
      ],
      costImpact: '20-30% compensation premium; $500K-$2M for training program development'
    },
    {
      title: 'Grid Infrastructure Modernization Needs',
      description: 'West Virginia electric grid infrastructure includes aging assets requiring modernization. Coal plant retirements and transition to gas/renewables creates uncertainty. Some areas may require transmission upgrades for large data center loads.',
      likelihood: 'medium',
      impact: 'high',
      category: 'technical',
      mitigations: [
        'Engage utility early for capacity verification and infrastructure assessment',
        'Target sites near existing transmission substations with adequate capacity',
        'Budget for potential utility infrastructure cost-sharing',
        'Evaluate on-site generation or battery storage options',
        'Coordinate with PJM on regional transmission planning',
        'Consider phased development aligned with grid improvements',
        'Monitor coal plant retirement schedules and replacement generation'
      ],
      costImpact: '$5M-$40M for utility infrastructure upgrades if required; timeline delays possible'
    },
    {
      title: 'Market Perception and Customer Acquisition',
      description: 'West Virginia legacy perception as coal state may create market challenges despite cost advantages. Less established data center ecosystem means fewer existing customers and interconnection opportunities.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'market',
      mitigations: [
        'Emphasize cost savings and strategic East Coast location in marketing',
        'Highlight Microsoft, Cologix validation of market',
        'Target cost-sensitive customers: backup/DR, archive, content delivery',
        'Pursue certifications (Uptime, SOC 2) for market credibility',
        'Position as economic development story supporting coal transition',
        'Leverage proximity to Virginia for interconnection opportunities',
        'Develop case studies demonstrating successful operations',
        'Engage cloud providers for edge/regional deployments'
      ],
      costImpact: 'Higher customer acquisition costs; longer sales cycles initially'
    },
    {
      title: 'Energy Transition and Environmental Policy Uncertainty',
      description: 'West Virginia energy mix heavily coal-based (over 90% historically). Federal and corporate ESG policies drive renewable energy requirements. Transition creates power cost and availability uncertainty long-term.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'regulatory',
      mitigations: [
        'Negotiate long-term power agreements with pricing mechanisms',
        'Monitor renewable energy development in West Virginia',
        'Evaluate on-site solar or renewable procurement options',
        'Design flexibility for fuel source changes',
        'Participate in utility integrated resource planning processes',
        'Budget for potential carbon costs or renewable energy requirements',
        'Position renewable energy investments as economic development contribution'
      ],
      costImpact: 'Potential 20-40% power cost increases if renewables required; transition timeline uncertain'
    },
    {
      title: 'Manufacturing Investment Tax Credit Realization',
      description: 'While offering up to 80% of project cost in tax credits, utilization depends on West Virginia tax liability. Credit transferability and monetization options affect value. Credit realization may span multiple years.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'financial',
      mitigations: [
        'Structure entities to optimize West Virginia tax liability for credit utilization',
        'Explore tax credit monetization through sale or transfer if permitted',
        'Model credit realization over extended timeline (5-10 years)',
        'Engage tax advisor on optimal structure for credit capture',
        'Negotiate with WVDO on credit terms and conditions',
        'Do not depend on immediate credit realization for project viability',
        'Consider credit as long-term benefit rather than immediate capital offset'
      ],
      costImpact: 'Credit value dependent on tax liability and realization timeline; discount value for time value of money'
    },
    {
      title: 'Topography and Site Constraints',
      description: 'West Virginia mountainous terrain creates site challenges. Limited flat, developable land in some areas. Topography affects construction costs, stormwater management, and fiber routing.',
      likelihood: 'medium',
      impact: 'low',
      category: 'technical',
      mitigations: [
        'Target river valleys with flatter terrain (Ohio River, Kanawha River valleys)',
        'Focus on I-79 and I-64 corridors with better developable sites',
        'Budget for site development and grading costs in mountainous areas',
        'Engage civil engineer early for topographic assessment',
        'Evaluate former industrial sites with existing grading',
        'Design stormwater management for steep slopes if necessary',
        'Consider building design accommodating sloped sites'
      ],
      costImpact: '$2M-$10M additional site development costs for challenging topography'
    }
  ],
  detailedContent: `
# Data Center Development in West Virginia: Low-Cost East Coast Alternative

## Market Overview

West Virginia offers one of the most compelling cost value propositions for data center development in the United States. The state combines extremely low electricity costs (historically 5-7 cents/kWh industrial rates, among the cheapest in the nation), aggressive tax incentives including the Manufacturing Investment Tax Credit (up to 80% of project cost), sales tax exemptions, strategic East Coast location, and abundant fiber infrastructure from legacy telecommunications buildout.

West Virginia's economy has undergone significant transition from coal dominance, and state leadership views data center development as critical economic diversification. This creates a highly supportive business climate with streamlined permitting, responsive agencies, and comprehensive incentive programs.

**Key Market Drivers:**
- **Extremely low electricity costs**: 5-7 cents/kWh industrial (vs 8-12 cents typical East Coast)
- **Manufacturing Investment Tax Credit**: Up to 80% of qualified capital investment
- **Sales tax exemptions**: Equipment and electricity exempt from 6% state sales tax
- **Strategic location**: 200 miles from Washington DC, 150 miles from Pittsburgh, 250 miles from Columbus
- **PJM grid access**: Part of regional transmission organization
- **Abundant fiber**: Legacy telecom infrastructure provides connectivity
- **Low operating costs**: Land, construction, labor all significantly below East Coast markets

**Market Validation:**
- **Microsoft**: Operating major data center facility in West Virginia
- **Cologix**: Established data center presence
- **Multiple smaller operators**: Validating market for regional deployments

## Why West Virginia: The Cost Advantage

### Electricity Costs

West Virginia offers some of the nation's cheapest electricity:

**Historical Industrial Rates:**
- 5-7 cents/kWh typical industrial rates
- Significantly below Northern Virginia (8-10 cents), New Jersey (10-12 cents)
- Coal-based generation (90%+ historically) provides low fuel costs
- Large industrial customers can negotiate favorable rates

**Power Sources:**
- **Coal generation**: Historically dominant, provides low-cost baseload
- **Natural gas**: Increasing share as coal retires
- **Hydroelectric**: Some renewable capacity from dams
- **Energy transition**: Shift toward gas and renewables ongoing but gradual

**Long-Term Considerations:**
Energy transition and potential carbon policies may increase future costs. Negotiate long-term power agreements with pricing mechanisms and monitor renewable energy development.

### Manufacturing Investment Tax Credit

West Virginia's Manufacturing Investment Tax Credit is among the most generous in the United States:

**Credit Structure:**
- **Up to 80% of qualified capital investment** as state corporate net income tax credit
- Minimum thresholds: Typically $50M+ investment, 25-50+ jobs depending on county
- Credit earned annually over project life
- Credits may be carried forward (subject to state tax liability)

**Qualifying Investments:**
- Manufacturing equipment (servers, storage, network equipment qualify as "manufacturing")
- Buildings and real property supporting manufacturing
- Pollution control equipment
- Infrastructure directly supporting manufacturing operations

**Important Considerations:**
- Credit utilization depends on West Virginia tax liability
- Realization may span multiple years as credits are earned and applied
- Consult tax advisor on optimal entity structure for credit capture
- Negotiate terms with West Virginia Development Office during application

**Value:**
For a $500M data center project, potential credit could reach $400M over project life. However, actual realization depends on tax liability and timeline. Conservative modeling assumes 50-70% effective value after time value of money discounting.

### Sales and Use Tax Exemptions

West Virginia provides sales tax exemption for data center equipment:

**Exempt Items:**
- Computer equipment (servers, storage, networking)
- Electrical equipment (UPS, switchgear, transformers, generators)
- Cooling equipment (chillers, cooling towers, air handlers)
- Software licenses
- Electricity consumption for data center operations

**Tax Rate:**
West Virginia state sales tax is 6%, plus local taxes in some jurisdictions (typically 0-1%). Exemption saves approximately 6-7% on qualifying purchases.

**Process:**
Apply for exemption certificate through West Virginia State Tax Department. Coordinate with West Virginia Development Office for inclusion in incentive package.

**Value:**
For $300M equipment investment, exemption saves approximately $18M-$21M.

### Combined Incentive Value

**Example Project: $500M Data Center, 30 MW**

- Manufacturing Investment Tax Credit: $250M-$400M (over time, present value $150M-$250M)
- Sales tax exemption: $18M-$30M (immediate)
- Low electricity costs: $5M-$10M annual savings vs higher-cost markets
- Total 10-year NPV: $200M-$350M+ in incentives and cost savings

This extraordinary value proposition compensates for workforce challenges and market perception issues.

## Power Infrastructure and Utilities

### Utility Service Territories

West Virginia is served by two primary utilities:

**Mon Power / Potomac Edison (FirstEnergy)**
- Serves northern and eastern West Virginia
- Part of FirstEnergy Corp system
- Interconnected with PJM
- Service areas include Morgantown, Martinsburg, Clarksburg

**Appalachian Power (AEP)**
- Serves southern and western West Virginia
- Part of American Electric Power system
- PJM territory
- Service areas include Charleston, Huntington, Beckley

**Site Selection Consideration:**
Verify utility service territory during site selection. Capacity and infrastructure quality vary by location.

### PJM Interconnection

West Virginia is part of PJM Interconnection:
- Regional transmission organization coordinating 13 states
- Access to wholesale capacity and energy markets
- Interconnection queue process similar to other PJM states
- Typical queue times: 18-36 months (faster than Northern Virginia, slower than some Midwest markets)

### Grid Infrastructure Considerations

**Challenges:**
- Some aging transmission infrastructure requiring modernization
- Coal plant retirements create generation capacity changes
- Rural areas may have limited transmission capacity
- Large loads (30MW+) may require infrastructure upgrades

**Best Practices:**
- Engage utility during site selection for capacity verification
- Request transmission system impact study early
- Budget for potential infrastructure cost-sharing ($5M-$40M range)
- Target sites near existing substations with adequate capacity
- Consider I-64 and I-79 corridors with better infrastructure

## Geographic Advantages and Connectivity

### Strategic East Coast Location

West Virginia location provides access to major markets:
- **Washington DC**: ~200 miles east
- **Pittsburgh**: ~150 miles north
- **Columbus, OH**: ~250 miles northwest
- **Charlotte, NC**: ~300 miles south
- **Philadelphia**: ~350 miles east

**Latency:**
- Sub-10ms to Pittsburgh and Washington DC
- Sub-20ms to Columbus, Philadelphia, Charlotte
- Suitable for regional deployments, disaster recovery, edge computing

### Fiber Connectivity

West Virginia benefits from extensive fiber infrastructure:
- **Legacy telecom**: Historical telecommunications buildout provides backbone
- **Interstate routes**: I-79, I-64, I-77 corridors have fiber infrastructure
- **Carrier presence**: Major carriers maintain routes through West Virginia connecting East Coast markets
- **Frontier Communications**: Significant in-state presence
- **Limited density**: Not comparable to Northern Virginia but adequate for most deployments

**Recommendation:**
Verify carrier availability and route diversity during site selection. Target sites along major interstate corridors for best connectivity.

## Economic Development Support

### West Virginia Development Office (WVDO)

Primary state economic development agency:
- Coordinates all state incentive programs
- Provides site selection support
- Facilitates permitting and agency coordination
- Negotiates incentive packages
- Highly responsive and motivated to attract data center investment

### Available Incentives and Programs

**Manufacturing Investment Tax Credit:**
Up to 80% of qualified investment (described above)

**Sales and Use Tax Exemption:**
6-7% exemption on qualifying equipment and electricity

**Workforce Development:**
- Customized training programs through state colleges
- Incumbent worker training grants
- New employee training support
- Coordination with BridgeValley Community & Technical College

**Infrastructure Support:**
- Road and utility infrastructure grants for qualifying projects
- Site development assistance in some counties
- Broadband infrastructure support in underserved areas

**Property Tax Abatement:**
- Some counties offer property tax abatements for economic development
- Negotiate with county commission during site selection

### Negotiated Packages

West Virginia has flexibility to negotiate comprehensive incentive packages for large projects. Engage WVDO early with project scope to develop customized proposal.

## Workforce Development Challenges and Solutions

### West Virginia Labor Market

**Challenges:**
- Population of 1.8 million (small for state)
- Coal economy transition creates retraining needs
- Brain drain: Young educated workers leave for larger metros
- Limited existing data center talent pool
- Rural geography disperses population

**Advantages:**
- Lower labor costs than East Coast metros
- Strong work ethic and loyalty
- Motivated workforce seeking new opportunities post-coal
- Less competitive labor market than major metros

### Workforce Development Strategy

**Education Partnerships:**
- **West Virginia University (Morgantown)**: Engineering, computer science programs; research partnership opportunities
- **Marshall University (Huntington)**: STEM programs
- **BridgeValley Community & Technical College**: Customizable technical training programs; state support for employer partnerships

**Recruitment:**
- Recruit critical roles from Pittsburgh, Washington DC, Columbus
- Offer relocation assistance and competitive compensation (20-30% premium over national average)
- Leverage remote work for some positions
- Develop apprenticeship programs for entry-level roles

**Training Programs:**
- Partner with BridgeValley for customized data center technician training
- Apply for state workforce development grants
- Develop internal training and advancement paths
- Engage coal transition retraining programs for qualified candidates

**Compensation Expectations:**
- Data center technicians: $45K-$70K
- Network engineers: $70K-$110K
- Facilities managers: $80K-$130K
- Premium of 20-30% over national average to attract and retain

## Site Selection Considerations

### Recommended Locations

**I-64 Corridor (Charleston to Huntington):**
- **Advantages**: Appalachian Power service, Kanawha River valley (flatter terrain), state capital area (Charleston), fiber routes
- **Cities**: Charleston, Huntington, Nitro
- **Best for**: Southern WV locations, AEP power territory

**I-79 Corridor (Morgantown to Charleston):**
- **Advantages**: Connects Pittsburgh to Charleston, WVU proximity (Morgantown), Mon Power/FirstEnergy service, fiber infrastructure
- **Cities**: Morgantown, Fairmont, Clarksburg
- **Best for**: Northern WV locations, Pittsburgh market access

**Eastern Panhandle (I-81 Corridor):**
- **Advantages**: Closest to Washington DC metro, Potomac Edison service, better fiber density, flatter terrain
- **Cities**: Martinsburg, Charles Town
- **Best for**: DC market access, Northern Virginia proximity

**Ohio River Valley:**
- **Advantages**: Flatter terrain, river access for cooling (if permitted), proximity to Ohio markets
- **Cities**: Wheeling, Weirton, Parkersburg
- **Best for**: Ohio market access, flat sites

### Site Selection Criteria

1. **Utility capacity verification** - Confirm with FirstEnergy or AEP before commitment
2. **Fiber availability** - Verify carrier presence and route diversity
3. **Topography** - Prefer valleys and corridors over mountainous areas
4. **Interstate access** - I-64, I-79, I-77, I-81 proximity for logistics
5. **Workforce access** - Proximity to Morgantown, Charleston, Huntington for talent
6. **Zoning** - County-level land use; coordinate with county commission
7. **Water access** - If evaporative cooling, confirm water availability

## Environmental Regulations

### West Virginia Department of Environmental Protection (DEP)

**Division of Air Quality:**
- Emergency generator air permits
- Emissions inventory reporting
- NOx, VOC, particulate standards
- Typical timeline: 2-4 months

**Division of Water and Waste Management:**
- NPDES stormwater permits (construction and post-construction)
- Water withdrawal permits if applicable
- Wastewater discharge permits if applicable
- Typical timeline: 3-6 months

### Permitting Approach

West Virginia DEP is generally cooperative and business-friendly:
- Pre-application meetings recommended
- Submit complete applications to avoid delays
- Environmental compliance less stringent than some East Coast states (but still must meet federal standards)
- Engage environmental consultant familiar with West Virginia regulations

## Construction Considerations

### West Virginia Construction Market

**Characteristics:**
- Lower labor costs than East Coast metros (20-30% below Northern Virginia)
- Adequate contractor availability for most projects
- May need to import specialized trades (electrical, mechanical) from Pittsburgh or Columbus
- Union presence varies: stronger in northern counties, less in southern counties
- Equipment lead times similar to national market (12-18 months for major items)

**Recommended Approach:**
- Engage general contractors with West Virginia and regional experience
- Pre-qualify mechanical and electrical contractors early
- Plan for labor from regional markets for specialized work
- Budget 10-15% contingency for rural site challenges

### Building Code

West Virginia State Building Code based on 2021 International Building Code and International Fire Code:
- State Fire Marshal oversees administration
- County building officials conduct inspections
- Less stringent than some states but meets national standards
- Wind loads and seismic requirements moderate

## Competitive Positioning

### West Virginia Value Proposition

**Best For:**
- Cost-sensitive deployments prioritizing low OpEx
- Disaster recovery and backup facilities
- Archive and cold storage
- Content delivery and edge computing for East Coast
- Companies with West Virginia tax liability to utilize credits

**Less Suited For:**
- Hyperscale deployments requiring maximum ecosystem density
- Financial trading requiring ultra-low latency to NYC
- Projects requiring extensive local interconnection options
- Customers prioritizing established market presence over cost

### Competitive Comparison

**West Virginia vs Northern Virginia:**
- WV advantages: Much lower costs (electricity, land, construction), aggressive incentives, faster permitting
- WV disadvantages: Limited ecosystem, fewer interconnection options, workforce challenges
- Best strategy: Use both—primary in Virginia for ecosystem, secondary in WV for cost efficiency

**West Virginia vs Ohio:**
- WV advantages: Lower electricity costs, more aggressive incentives, less competitive market
- WV disadvantages: Smaller talent pool, less established market, infrastructure gaps
- Consider both based on specific site and utility assessment

## Key Success Factors

1. **Maximize incentive value**: Engage WVDO early for comprehensive package negotiation
2. **Verify utility capacity**: Do not assume; confirm site-specific power availability with FirstEnergy or AEP
3. **Workforce strategy**: Develop comprehensive recruitment and training approach acknowledging challenges
4. **Site selection**: Target valleys and interstate corridors for better terrain and infrastructure
5. **Tax structure**: Optimize entity structure for Manufacturing Investment Tax Credit utilization
6. **Long-term power planning**: Negotiate power agreements considering energy transition
7. **Market positioning**: Emphasize cost savings and East Coast strategic location
8. **Ecosystem development**: Build relationships with limited existing market participants
9. **Regulatory engagement**: Leverage business-friendly agencies for streamlined approvals
10. **Economic development narrative**: Position project as coal transition economic diversification

West Virginia offers extraordinary cost advantages for operators able to navigate workforce challenges and market perception. For the right projects, the state delivers among the best value propositions in the United States.
  `,
  stepByStep: [
    {
      step: 1,
      title: 'Engage West Virginia Development Office',
      description: 'Initiate contact with WVDO to discuss project, incentive eligibility, and comprehensive support package.',
      duration: '2-4 weeks',
      deliverables: [
        'Initial WVDO consultation',
        'Project overview presentation',
        'Manufacturing Investment Tax Credit preliminary assessment',
        'Incentive package proposal from WVDO',
        'Introduction to utility and county contacts'
      ],
      tips: [
        'WVDO is highly motivated to attract data centers; leverage their support',
        'Discuss all available incentives: tax credits, sales tax exemption, workforce, infrastructure',
        'Request site selection assistance and utility introductions',
        'Emphasize job creation to maximize support and incentives'
      ]
    },
    {
      step: 2,
      title: 'Site Selection and Utility Coordination',
      description: 'Evaluate sites considering power availability, topography, fiber, and workforce access. Verify utility capacity.',
      duration: '2-6 months',
      deliverables: [
        'Site evaluation matrix',
        'Utility capacity confirmation from FirstEnergy or AEP',
        'Topographic survey and geotechnical investigation',
        'Fiber carrier availability verification',
        'Phase I Environmental Assessment',
        'County zoning verification'
      ],
      tips: [
        'Prioritize I-64, I-79, or Eastern Panhandle sites for infrastructure and access',
        'Engage utility immediately for capacity verification',
        'Assess topography early; mountainous terrain increases costs',
        'Verify fiber availability; not all areas have diverse routes',
        'Coordinate with county commission on zoning and land use'
      ]
    },
    {
      step: 3,
      title: 'Utility Interconnection and PJM Queue',
      description: 'Submit interconnection application, secure PJM queue position, establish power delivery timeline.',
      duration: '18-36 months',
      deliverables: [
        'Utility interconnection application submitted',
        'PJM queue position',
        'System impact study',
        'Interconnection agreement',
        'Infrastructure upgrade plan (if required)',
        'Long-term power purchase agreement negotiation'
      ],
      tips: [
        'Apply for queue position upon site control',
        'Budget for potential infrastructure upgrades ($5M-$40M)',
        'Negotiate long-term power pricing to lock in low rates',
        'Discuss demand response or interruptible rate options for savings',
        'Monitor coal plant retirements and replacement generation plans'
      ]
    },
    {
      step: 4,
      title: 'Manufacturing Investment Tax Credit Application',
      description: 'Submit formal application for Manufacturing Investment Tax Credit through WVDO.',
      duration: '2-4 months',
      deliverables: [
        'Tax credit application submitted',
        'Investment and job creation commitments documented',
        'Tax credit approval and terms',
        'Entity structure optimization for credit utilization',
        'Compliance reporting requirements'
      ],
      tips: [
        'Engage tax advisor on optimal entity structure for credit capture',
        'Understand credit earning timeline and utilization requirements',
        'Do not assume immediate credit realization; model over 5-10 years',
        'Negotiate favorable terms with WVDO',
        'Explore credit monetization options if West Virginia tax liability limited'
      ]
    },
    {
      step: 5,
      title: 'County Land Use Approvals',
      description: 'Obtain county commission zoning and site plan approvals.',
      duration: '3-8 months',
      deliverables: [
        'County zoning approval or verification',
        'Site plan approval from county commission',
        'Traffic study (if required)',
        'Economic impact presentation to county',
        'Local permits and approvals'
      ],
      tips: [
        'West Virginia counties generally supportive of economic development',
        'Emphasize job creation and tax revenue benefits',
        'Engage county commission early with project overview',
        'Negotiate property tax abatement if available',
        'County processes vary; work with WVDO for facilitation'
      ]
    },
    {
      step: 6,
      title: 'Environmental Permits (DEP)',
      description: 'Obtain required permits from West Virginia Department of Environmental Protection.',
      duration: '3-6 months',
      deliverables: [
        'Air quality permit for generators',
        'NPDES stormwater permit',
        'Water withdrawal permit (if applicable)',
        'Erosion and sediment control plan',
        'DEP compliance approvals'
      ],
      tips: [
        'DEP generally business-friendly and cooperative',
        'Pre-application meetings recommended',
        'Specify low-emission generators for smoother approval',
        'Stormwater management critical in mountainous terrain',
        'Submit complete applications to avoid delays'
      ]
    },
    {
      step: 7,
      title: 'Workforce Development Planning',
      description: 'Develop comprehensive workforce recruitment and training strategy.',
      duration: '6-12 months (ongoing)',
      deliverables: [
        'Partnership with BridgeValley Community & Technical College',
        'Customized training program development',
        'Recruitment plan for regional markets',
        'Workforce development grant applications',
        'Apprenticeship program design',
        'Compensation structure'
      ],
      tips: [
        'Start workforce planning early; recruitment takes time in West Virginia',
        'Leverage state workforce development grants',
        'Plan to recruit critical roles from Pittsburgh, DC, Columbus',
        'Offer competitive compensation (20-30% premium) and relocation support',
        'Engage coal transition workforce programs for candidates'
      ]
    },
    {
      step: 8,
      title: 'Building Permits and Construction',
      description: 'Obtain building permits and execute construction.',
      duration: '12-18 months',
      deliverables: [
        'Building permit issuance',
        'Foundation and structural construction',
        'Utility service installation',
        'MEP systems',
        'IT infrastructure',
        'Fire protection',
        'Certificate of occupancy'
      ],
      tips: [
        'Engage contractors with West Virginia experience',
        'Plan for regional labor for specialized trades',
        'Budget 10-15% contingency for rural site challenges',
        'Coordinate utility energization with construction schedule',
        'Equipment lead times (12-18 months) are critical path item'
      ]
    },
    {
      step: 9,
      title: 'Commissioning and Operations',
      description: 'Commission systems, achieve certifications, launch operations.',
      duration: '3-6 months',
      deliverables: [
        'Systems commissioning and testing',
        'Uptime Institute certification (if pursued)',
        'SOC 2 Type II certification (if colocation)',
        'Operations staff trained',
        'Customer onboarding',
        'Operations documentation'
      ],
      tips: [
        'Uptime certification adds market credibility',
        'Pursue SOC 2 for enterprise customer requirements',
        'Operations staff should be hired 6+ months before completion',
        'Plan for iterative testing and optimization',
        'Develop case studies demonstrating successful operations for marketing'
      ]
    }
  ],
  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'West Virginia Development Office',
      purpose: 'Primary state economic development agency. Administers Manufacturing Investment Tax Credit and coordinates all incentives.',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project completion. Incentive negotiation and coordination.',
      contactInfo: {
        website: 'https://www.wvcommerce.org',
        phone: '304-558-2234'
      }
    },
    {
      role: 'Electric Utility (Northern/Eastern WV)',
      organization: 'Mon Power / Potomac Edison (FirstEnergy)',
      purpose: 'Electric utility serving northern and eastern West Virginia.',
      contactType: 'utility',
      typicalEngagement: 'Interconnection, power delivery, service agreements.',
      contactInfo: {
        website: 'https://www.firstenergycorp.com',
        phone: '888-544-4877'
      }
    },
    {
      role: 'Electric Utility (Southern/Western WV)',
      organization: 'Appalachian Power (AEP)',
      purpose: 'Electric utility serving southern and western West Virginia.',
      contactType: 'utility',
      typicalEngagement: 'Interconnection, power delivery, service agreements.',
      contactInfo: {
        website: 'https://www.appalachianpower.com',
        phone: '800-956-4237'
      }
    },
    {
      role: 'Regional Grid Operator',
      organization: 'PJM Interconnection LLC',
      purpose: 'Regional transmission organization.',
      contactType: 'authority',
      typicalEngagement: 'Queue management, transmission planning.',
      contactInfo: {
        website: 'https://www.pjm.com',
        phone: '610-666-8980'
      }
    },
    {
      role: 'Environmental Regulation',
      organization: 'West Virginia Department of Environmental Protection',
      purpose: 'State environmental regulatory agency.',
      contactType: 'authority',
      typicalEngagement: 'Air quality, stormwater, water permits.',
      contactInfo: {
        website: 'https://dep.wv.gov',
        phone: '304-926-0499'
      }
    },
    {
      role: 'Workforce Development',
      organization: 'BridgeValley Community & Technical College',
      purpose: 'Community college providing customized workforce training.',
      contactType: 'other',
      typicalEngagement: 'Training program development, workforce partnerships.',
      contactInfo: {
        website: 'https://www.bridgevalley.edu',
        phone: '304-205-6600'
      }
    }
  ],
  estimatedCosts: {
    total: '$120M - $500M depending on size',
    breakdown: [
      {
        item: 'Land Acquisition (10-40 acres)',
        cost: '$500K - $4M',
        notes: 'West Virginia land very affordable: $50K-$150K/acre typical. Significantly below East Coast markets.'
      },
      {
        item: 'Site Development',
        cost: '$2M - $12M',
        notes: 'Higher if mountainous terrain requires extensive grading. Valleys and corridors less expensive.'
      },
      {
        item: 'Building Shell (per MW)',
        cost: '$2M - $4M per MW',
        notes: '30MW facility: $60M-$120M. Labor costs 20-30% below Northern Virginia.'
      },
      {
        item: 'Electrical Infrastructure',
        cost: '$25M - $120M',
        notes: 'Add $5M-$40M if utility infrastructure upgrades required.'
      },
      {
        item: 'Mechanical/Cooling',
        cost: '$20M - $100M',
        notes: 'Lower cooling costs due to moderate climate.'
      },
      {
        item: 'IT Infrastructure',
        cost: '$15M - $80M',
        notes: 'Sales tax exemption saves 6-7% (~$1M-$5M+ on equipment).'
      },
      {
        item: 'Professional Services',
        cost: '$5M - $20M',
        notes: 'Lower costs than major metro markets.'
      },
      {
        item: 'Contingency',
        cost: '10-15% of construction',
        notes: 'Lower contingency acceptable given cost environment.'
      }
    ],
    notes: 'West Virginia offers lowest total costs in East Coast region. Manufacturing Investment Tax Credit (up to 80% of project over time) and sales tax exemption provide extraordinary incentive value.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '18-30 months from site acquisition to operations',
    phases: [
      {
        phase: 'WVDO Engagement and Site Selection',
        duration: '2-6 months'
      },
      {
        phase: 'Utility Interconnection and PJM Queue',
        duration: '18-36 months',
        notes: 'Critical path. Faster than Northern Virginia.'
      },
      {
        phase: 'County and State Permitting',
        duration: '3-8 months',
        notes: 'Generally streamlined and supportive.'
      },
      {
        phase: 'Construction',
        duration: '12-18 months'
      },
      {
        phase: 'Commissioning',
        duration: '3-6 months'
      }
    ],
    factors: ['Utility capacity verification critical', 'Topography affects site development timeline', 'Workforce recruitment should start early'],
    criticalPath: ['Utility interconnection', 'Workforce recruitment and training', 'Equipment procurement']
  },
  practicalTips: [
    'Manufacturing Investment Tax Credit is extraordinary value; engage tax advisor on optimal structure',
    'Verify utility capacity early; some areas require infrastructure investment',
    'Target I-64, I-79, or Eastern Panhandle for best infrastructure and access',
    'Start workforce development 12+ months before operations; recruitment challenging',
    'Negotiate long-term power agreements to lock in low electricity costs',
    'WVDO is highly motivated; leverage their support throughout process',
    'Sales tax exemption saves 6-7%; coordinate with state tax department',
    'West Virginia construction costs 20-30% below Northern Virginia',
    'Position project as coal transition economic development for maximum support',
    'Engage FirstEnergy or AEP during site selection',
    'Assess topography; mountainous sites increase development costs',
    'Fiber availability varies; verify carrier presence',
    'County commissions generally supportive; emphasize economic benefits',
    'DEP is business-friendly; engage early and cooperatively',
    'Budget for regional labor recruitment for specialized trades',
    'Energy transition ongoing; monitor coal retirements and renewable development',
    'Microsoft and Cologix presence validates market',
    'Market to cost-sensitive customers: DR, archive, content delivery',
    'Pursue Uptime and SOC 2 certifications for market credibility',
    'Plan 5-10 year timeline for Manufacturing Investment Tax Credit realization',
    'Partner with BridgeValley for customized workforce training',
    'Lower operating costs compensate for workforce and market challenges',
    'Engage coal transition workforce retraining programs',
    'West Virginia offers best cost value proposition in East Coast region',
    'Build relationships with state and county officials; accessibility is excellent'
  ],
  commonMistakes: [
    'Underestimating workforce development requirements',
    'Assuming immediate Manufacturing Investment Tax Credit realization',
    'Not verifying utility capacity before site commitment',
    'Overlooking topography impact on site development costs',
    'Failing to negotiate long-term power agreements',
    'Not engaging WVDO early for comprehensive incentive packaging',
    'Underbudgeting for regional labor recruitment',
    'Ignoring fiber availability verification',
    'Not planning for energy transition impacts on future power costs',
    'Assuming all West Virginia sites equal; infrastructure varies significantly',
    'Skipping pre-application meetings with DEP',
    'Not optimizing tax structure for credit utilization',
    'Inadequate workforce training budget and timeline',
    'Overlooking county property tax abatement opportunities',
    'Failing to position as economic development/coal transition story',
    'Not budgeting for utility infrastructure cost-sharing',
    'Underestimating market perception challenges',
    'Skipping entity structure optimization for incentives',
    'Not developing comprehensive recruitment strategy',
    'Failing to engage tax advisor early on credit monetization options'
  ],
  faqs: [
    {
      question: 'What is West Virginia\'s Manufacturing Investment Tax Credit?',
      answer: 'West Virginia\'s Manufacturing Investment Tax Credit provides up to 80% of qualified capital investment as state corporate net income tax credit. For data centers, servers and equipment qualify as "manufacturing." A $500M project could generate $400M in credits over project life. However, credit utilization depends on West Virginia tax liability, and realization spans multiple years as credits are earned and applied. Conservative modeling assumes 50-70% effective value after discounting for time value of money. Requires minimum investment (typically $50M+) and job creation. Coordinate with West Virginia Development Office for terms.',
      category: 'Incentives'
    },
    {
      question: 'How cheap is West Virginia electricity?',
      answer: 'West Virginia offers some of the nation\'s lowest electricity costs at 5-7 cents/kWh for industrial customers (historically). This compares to 8-10 cents in Northern Virginia and 10-12 cents in New Jersey. Coal-based generation (90%+ historically) provides low fuel costs. Large data centers can negotiate favorable long-term rates. However, energy transition toward natural gas and renewables may increase future costs. Negotiate long-term power purchase agreements with pricing mechanisms to lock in advantages.',
      category: 'Power and Costs'
    },
    {
      question: 'What are the workforce challenges in West Virginia?',
      answer: 'West Virginia has population of only 1.8 million, coal economy transition, brain drain of educated workers to larger metros, and limited existing data center talent pool. Mitigation strategies: (1) Partner with West Virginia University, Marshall University, BridgeValley Community & Technical College for pipeline and training; (2) Recruit critical roles from Pittsburgh, Washington DC, Columbus; (3) Offer 20-30% compensation premium and relocation support; (4) Develop apprenticeship programs; (5) Leverage state workforce development grants; (6) Engage coal transition retraining programs. Start workforce planning 12+ months before operations.',
      category: 'Workforce'
    }
  ],
  regulatoryReferences: [
    {
      name: 'West Virginia Manufacturing Investment Tax Credit',
      type: 'state',
      citation: 'WV Code §11-13Q',
      agency: 'West Virginia Development Office',
      description: 'Tax credit providing up to 80% of qualified capital investment.'
    },
    {
      name: 'West Virginia Sales Tax Exemption for Data Centers',
      type: 'state',
      citation: 'WV Code §11-15',
      agency: 'West Virginia State Tax Department',
      description: 'Sales tax exemption for qualifying data center equipment and electricity.'
    }
  ],
  permitTypes: [
    {
      name: 'Utility Interconnection Agreement',
      agency: 'FirstEnergy or AEP / PJM',
      timeline: '18-36 months',
      cost: '$5M-$40M (infrastructure dependent)',
      required: true
    },
    {
      name: 'County Site Plan Approval',
      agency: 'County Commission',
      timeline: '3-8 months',
      cost: '$15K-$75K',
      required: true
    },
    {
      name: 'DEP Air Quality Permit',
      agency: 'WV Department of Environmental Protection',
      timeline: '2-4 months',
      cost: '$10K-$25K',
      required: true
    },
    {
      name: 'NPDES Stormwater Permit',
      agency: 'WV DEP',
      timeline: '3-6 months',
      cost: '$15K-$40K',
      required: true
    },
    {
      name: 'Building Permit',
      agency: 'State Fire Marshal / County',
      timeline: '2-4 months',
      cost: '$40K-$200K',
      required: true
    }
  ],
  tags: ['west-virginia', 'low-cost', 'manufacturing-tax-credit', 'pjm', 'coal-transition', 'firstenergy', 'aep', 'incentives'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Code', 'West Virginia Market Research 2026']
}];
