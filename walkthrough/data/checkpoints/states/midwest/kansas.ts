import { WalkthroughCheckpoint } from '../../../../types/index';

export const KANSAS_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'kansas-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Kansas',
  estimatedDuration: '14-28 months',
  overview: `Kansas has emerged as a strategic Midwest data center location, anchored by the Kansas City metro area's western suburbs (particularly Lenexa and Olathe) which have attracted major hyperscale deployments from Google, Meta, and Panasonic. The state's central U.S. geography provides low latency to both coasts, competitive electricity costs in the 6-8 cents/kWh range from Evergy (the state's dominant investor-owned utility), and aggressive economic development incentives through programs like the High Performance Incentive Program (HPIP).

The Kansas City metropolitan area straddles the Kansas-Missouri border, with the Kansas suburbs (Johnson County) offering particular advantages: business-friendly government, strong fiber connectivity from multiple carriers, access to the broader KC metro workforce (~2.3 million), and established data center ecosystem. Google's massive Council Bluffs facility just across the Missouri River has created a clustering effect, with Meta following suit in Kansas City, Kansas. Panasonic's Lenexa facility further validates the market.

Evergy, formed from the merger of Westar Energy and Kansas City Power & Light, serves most of Kansas including the Kansas City metro and dominates the state's utility landscape. The company operates a diversified generation portfolio (wind ~40%, coal ~30%, natural gas ~25%, nuclear ~5%) and has been supportive of data center development through economic development rates and renewable energy programs. Kansas' wind resources are exceptional—the state ranks 4th nationally for installed wind capacity with over 7,500 MW operational and excellent capacity factors (40-45%).

Kansas offers several incentive programs: the High Performance Incentive Program (HPIP) provides 95-100% property tax abatement for 10 years on qualifying data centers, sales tax exemptions on equipment purchases, and potential income tax credits. Local governments supplement with additional abatements and expedited permitting. The state's regulatory environment through the Kansas Corporation Commission is generally supportive of economic development while maintaining ratepayer protections.

However, developers must navigate significant tornado risk (Kansas is in the heart of Tornado Alley with some of the nation's highest tornado frequencies), extreme temperature swings (summer highs 95-105°F, winter lows -5°F to -15°F), and political dynamics around utility costs as data center demand impacts residential ratepayers. Water availability is increasingly constrained in parts of the state, particularly western Kansas. For developers seeking central U.S. positioning, established hyperscale market validation, and strong renewable energy credentials, Kansas—particularly the KC metro suburbs—offers compelling opportunities.`,
  objectives: [
    'Navigate Kansas High Performance Incentive Program (HPIP) for 95-100% property tax abatement',
    'Engage Evergy for competitive power rates (6-8 cents/kWh) and renewable wind PPAs',
    'Leverage Kansas City metro\'s fiber infrastructure and established data center ecosystem',
    'Access exceptional wind resources (7,500+ MW installed, 40-45% capacity factors) for renewable commitments',
    'Design facilities for extreme tornado risk (F4/F5 resistance) and temperature swings',
    'Partner with Kansas Department of Commerce for site selection and incentive optimization',
    'Evaluate Johnson County (Lenexa, Olathe) for proximity to existing hyperscale facilities',
    'Understand Southwest Power Pool (SPP) grid interconnection requirements'
  ],
  requiredDocuments: [
    {
      name: 'High Performance Incentive Program (HPIP) Application',
      description: 'Application to Kansas Department of Commerce for 95-100% property tax exemption on qualifying data center facilities (minimum $250M investment, 50 FTE jobs).',
      required: true
    },
    {
      name: 'Sales Tax Exemption Certificate',
      description: 'Certificate from Kansas Department of Revenue for sales tax exemption on data processing equipment and energy purchases.',
      required: true
    },
    {
      name: 'Local Property Tax Abatement Agreement',
      description: 'Supplemental local abatements negotiated with city and county beyond HPIP state benefits.',
      required: false
    },
    {
      name: 'Evergy Service Agreement',
      description: 'Power purchase agreement with Evergy including rates, capacity commitments, and renewable energy options.',
      required: true
    },
    {
      name: 'Southwest Power Pool (SPP) Interconnection Agreement',
      description: 'Required for large facilities (typically >25MW) for grid interconnection studies and transmission service.',
      required: true
    },
    {
      name: 'Renewable Energy Purchase Agreement (PPA)',
      description: 'Optional long-term contract with wind farms for clean energy supply to meet corporate sustainability goals.',
      required: false
    },
    {
      name: 'Environmental Permits',
      description: 'Kansas Department of Health and Environment permits for air quality (backup generators), water usage, and stormwater management.',
      required: true
    },
    {
      name: 'Local Building and Zoning Permits',
      description: 'City or county approvals for construction, including enhanced tornado-resistant design review.',
      required: true
    }
  ],
  technicalStandards: [
    {
      title: 'Kansas High Performance Incentive Program (HPIP)',
      version: 'Current through 2025',
      reference: 'K.S.A. 79-201x',
      summary: 'State law providing 95-100% property tax exemption for 10 years on qualifying data centers investing $250M+ and creating 50+ FTE jobs.',
      url: 'https://www.kansascommerce.gov/program/high-performance-incentive-program/',
      organization: 'Kansas Department of Commerce',
      mandatory: true
    },
    {
      title: 'Southwest Power Pool (SPP) Planning Criteria',
      version: 'Current Standards',
      reference: 'SPP Criteria',
      summary: 'Regional transmission organization standards for grid interconnection, planning, and operations in Kansas.',
      url: 'https://www.spp.org',
      organization: 'Southwest Power Pool',
      mandatory: true
    },
    {
      title: 'Kansas Building Code',
      version: '2018 International Building Code',
      reference: 'Based on IBC 2018',
      summary: 'State building code governing commercial construction. Enhanced wind resistance requirements common in tornado-prone areas.',
      organization: 'Kansas Department of Labor',
      mandatory: true
    },
    {
      title: 'ICC 500: ICC/NSSA Standard for Storm Shelters',
      version: '2020',
      reference: 'ICC 500-2020',
      summary: 'Design and construction standards for storm shelters and tornado-resistant facilities. Strongly recommended for critical data center infrastructure.',
      organization: 'International Code Council / NSSA',
      mandatory: false
    },
    {
      title: 'ASHRAE 90.1: Energy Standard for Buildings',
      version: '2019',
      reference: 'ASHRAE 90.1-2019',
      summary: 'Energy efficiency standards for commercial buildings.',
      organization: 'ASHRAE',
      mandatory: false
    },
    {
      title: 'Uptime Institute Tier Standards',
      version: 'Tier III/IV',
      reference: 'UI-TIER',
      summary: 'Industry reliability and redundancy certifications for mission-critical facilities.',
      organization: 'Uptime Institute',
      mandatory: false
    }
  ],
  risks: [
    {
      title: 'Extreme Tornado Risk',
      description: 'Kansas is in the heart of Tornado Alley with some of the nation\'s highest tornado frequencies. F4 and F5 tornadoes (200-300+ mph winds) occur with meaningful probability, creating catastrophic damage risks.',
      likelihood: 'high',
      impact: 'critical',
      mitigations: [
        'Design facilities to ICC 500 storm shelter standards or F4/F5 tornado resistance (250+ mph wind)',
        'Use reinforced concrete tilt-up construction with enhanced anchoring and roof tie-downs',
        'Install impact-resistant roofing and exterior cladding',
        'Bury all critical fiber and power feeds to protect from tornado damage',
        'Implement sophisticated weather monitoring with automated shutdown protocols',
        'Develop comprehensive tornado emergency response plans with safe rooms for personnel',
        'Site facilities away from historically high-risk tornado corridors when possible',
        'Maintain robust insurance coverage including wind and debris damage'
      ],
      category: 'operational',
      costImpact: '$3-8M additional capital for tornado-resistant design; significantly higher insurance premiums'
    },
    {
      title: 'Extreme Temperature Swings and Cooling Challenges',
      description: 'Kansas experiences both extreme summer heat (95-105°F) and cold winters (-5°F to -15°F), creating complex cooling design requirements and higher energy consumption than moderate climates.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Design hybrid cooling systems: economizers for winter/shoulder seasons, mechanical cooling for summer peaks',
        'Use thermal storage or pre-cooling strategies to shift load away from summer peak periods',
        'Implement advanced control systems to optimize economizer usage during shoulder seasons',
        'Specify equipment rated for full temperature range (-20°F to 110°F)',
        'Budget for higher cooling costs than northern states; target PUE 1.30-1.40',
        'Consider evaporative cooling with adequate water supply for summer efficiency',
        'Install shade structures or reflective roofing to reduce solar heat gain'
      ],
      category: 'technical',
      costImpact: '$2-4M additional cooling capital; $500K-1M higher annual electricity vs cold-climate states'
    },
    {
      title: 'Water Scarcity in Western Kansas',
      description: 'Western Kansas relies heavily on the declining Ogallala Aquifer. Water rights are increasingly constrained, creating risks for evaporative cooling systems requiring significant water consumption.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Prioritize eastern Kansas (Kansas City metro, Wichita) with better water availability',
        'Design closed-loop or air-cooled systems to minimize water consumption if siting in western Kansas',
        'Conduct detailed water availability assessment and secure water rights early',
        'Implement water recycling and treatment for maximum efficiency',
        'Engage Kansas Department of Agriculture - Division of Water Resources early for permits',
        'Consider rainwater harvesting or alternative water sources',
        'Budget for higher capital costs for water-efficient cooling technologies'
      ],
      category: 'regulatory',
      costImpact: '$3-7M additional capital for water-efficient cooling; potential project cancellation if water unavailable'
    },
    {
      title: 'Ratepayer Backlash and Utility Cost Concerns',
      description: 'As data centers drive electricity demand growth, Kansas residential ratepayers and regulators are scrutinizing utility cost allocation and potential rate increases, similar to issues in Ohio and other states.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Negotiate transparent cost allocation with Evergy that protects residential ratepayers',
        'Commit to funding or cost-sharing transmission infrastructure upgrades',
        'Engage Kansas Corporation Commission proactively to demonstrate economic benefits',
        'Develop robust community benefits packages emphasizing job creation and tax revenue',
        'Structure long-term PPAs that lock in rates and reduce volatility',
        'Consider behind-the-meter generation to reduce grid dependency',
        'Partner with Evergy on renewable energy investments that benefit all ratepayers'
      ],
      category: 'regulatory',
      costImpact: '$5-15M in community benefits; $10-50M in transmission infrastructure cost-sharing'
    },
    {
      title: 'Grid Interconnection Delays Through SPP',
      description: 'Southwest Power Pool interconnection queue has grown significantly with wind farm and data center development. Studies and upgrades can take 18-36 months with uncertain costs.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'File SPP interconnection application immediately upon site control',
        'Budget $50-200M for transmission upgrades depending on location',
        'Build 24-36 month interconnection timeline into project schedule',
        'Consider sites near existing high-voltage substations (345kV) to reduce upgrade costs',
        'Explore behind-the-meter co-location with existing generation to bypass queue',
        'Engage Evergy early to coordinate transmission planning',
        'Monitor SPP reform initiatives that may streamline processes'
      ],
      category: 'technical',
      costImpact: '$50-200M transmission upgrade costs; 6-12 month delays vs optimistic timeline'
    },
    {
      title: 'Competition for Prime Sites in KC Metro',
      description: 'Johnson County (Lenexa, Olathe) has seen significant data center activity (Google, Meta, Panasonic), creating competition for remaining sites with good fiber, power, and zoning.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Expand search to adjacent Kansas counties (Wyandotte, Miami, Leavenworth)',
        'Consider Wichita as alternative market with lower costs and less competition',
        'Engage real estate brokers early for land control on suitable sites',
        'Be prepared for premium land pricing ($75-150K/acre in prime KC areas)',
        'Evaluate Missouri side of KC metro for additional options',
        'Partner with developers on spec sites in business parks',
        'Act decisively when suitable sites identified; competition moves quickly'
      ],
      category: 'operational',
      costImpact: '$3-8M premium land costs; 2-6 month delays finding suitable sites'
    },
    {
      title: 'Political Risk: Changing Incentive Landscape',
      description: 'Kansas has periodically debated modifying or eliminating HPIP and other economic development incentives due to budget pressures and concerns about corporate tax breaks.',
      likelihood: 'low',
      impact: 'high',
      mitigations: [
        'Secure written HPIP agreements before breaking ground',
        'Include force majeure clauses for changes in tax policy',
        'Build financial models assuming 50% of incentives may be reduced in out-years',
        'Diversify portfolio across multiple states to reduce single-state policy risk',
        'Maintain strong job creation and economic impact to preserve political support',
        'Engage Kansas Chamber of Commerce and business associations for advocacy',
        'Monitor legislative sessions closely for proposed changes'
      ],
      category: 'regulatory',
      costImpact: 'Potential loss of $20-50M in incentive value if HPIP modified or eliminated'
    }
  ],
  detailedContent: `# Kansas Data Center Development: Comprehensive Guide

## Market Overview: The Kansas City Data Center Cluster

Kansas has established itself as a legitimate data center market, driven primarily by the Kansas City metropolitan area which straddles the Kansas-Missouri border. The Kansas side (Johnson County suburbs of Lenexa, Olathe, and surrounding areas) has emerged as the focal point for hyperscale development.

### Why Kansas City?

**Central U.S. Geography**: Kansas City sits at the geographic center of the continental U.S., providing roughly equal latency to East and West Coast major markets. Chicago ~7-9ms, Dallas ~7-9ms, Denver ~10-12ms, Atlanta ~15-18ms. This "flyover country" positioning is strategic for distributed architectures requiring central hubs.

**Hyperscale Validation**: Google, Meta, and Panasonic have collectively invested billions in the KC metro, validating the market and creating network effects. Google's Council Bluffs facility (just across the river in Iowa) was one of their first major U.S. data centers; Meta followed with Kansas City, Kansas facility; Panasonic built in Lenexa.

**Fiber Convergence**: Kansas City is a major fiber crossroads with multiple long-haul routes connecting to Chicago, Dallas, Denver, and West Coast. Carriers include Zayo, Lumen (CenturyLink), Google (owns dark fiber), and regional providers.

**Metro Scale and Workforce**: KC metro population of ~2.3 million provides adequate labor pool. Sprint (now T-Mobile) legacy created deep telecom/IT workforce. Financial services (Commerce Bank, UMB) and logistics (UPS Worldport nearby) provide additional technical talent.

**Business-Friendly Kansas Suburbs**: Johnson County (Kansas side) offers lower taxes than Missouri, more predictable business environment, and aggressive economic development support through entities like Lenexa Economic Development Council.

### Beyond Kansas City: Wichita and Rural Options

**Wichita**: Kansas' largest city (~390K metro) offers lower costs, adequate fiber, and supportive local government. Boeing, Spirit AeroSystems, and Koch Industries provide industrial/technical workforce. Good secondary market for regional or cost-focused facilities.

**Rural Kansas**: Very low land costs and abundant wind resources but minimal fiber and workforce. Suitable only for hyperscale batch processing or wind-collocated facilities with minimal latency sensitivity.

## Evergy: The Dominant Utility

Evergy was formed in 2018 from the merger of Westar Energy (Kansas' largest utility) and Kansas City Power & Light (KC metro provider). This created a powerhouse serving ~1.6 million customers across Kansas and Missouri.

### Service Territory and Capabilities

**Coverage**: Most of Kansas including Kansas City metro, Wichita, Topeka, Lawrence
**Generation Capacity**: ~10,000 MW across diverse portfolio
**Generation Mix**:
- Wind: ~40% (4,000+ MW, growing)
- Coal: ~30% (declining as plants retire)
- Natural Gas: ~25% (combined cycle and peakers)
- Nuclear: ~5% (Wolf Creek Generating Station)

**Grid**: Operates in Southwest Power Pool (SPP) territory with access to regional wholesale markets

### Evergy's Data Center Approach

Evergy has experience with large loads from aerospace (Boeing/Spirit) and industrial sectors, and increasingly from data centers. The utility offers:

**Economic Development Rates**: Customized tariffs for qualifying large loads with capacity commitments
**Renewable Energy Programs**: Wind PPAs and green tariff options for customers seeking 100% renewable matching
**Transmission Planning**: Coordination with SPP for interconnection and necessary upgrades
**Flexibility**: As investor-owned utility with Kansas Corporation Commission oversight, can negotiate structured agreements

**Strategy for Developers**: Engage Evergy 12-18 months before target online date. Discuss load profile, growth trajectory, renewable energy requirements, and transmission needs. Evergy is motivated to land large loads but increasingly careful about cost allocation given regulatory scrutiny. Structure agreements that demonstrate shared transmission investment and ratepayer protection.

### Electricity Costs

**Industrial Rates**: 6-8 cents/kWh for large loads, competitive with Midwest but higher than ultra-low-cost markets (North Dakota, Wyoming)
**Capacity Charges**: SPP capacity costs have increased (though not as dramatically as PJM); factor into total costs
**Renewable Wind PPAs**: Available at $0.025-0.045/kWh for long-term contracts; Kansas' excellent wind resources make this economically attractive

**Example**: 20MW facility at 80% utilization = ~140M kWh annually at $0.07/kWh blended rate = $9.8M annual electricity cost (higher than North Dakota's $3.5M but reasonable for central US location)

## Kansas Wind Energy: A Major Asset

Kansas ranks 4th nationally for installed wind capacity with over 7,500 MW operational and among the best wind resources in the U.S.

### Wind Characteristics

**Capacity Factors**: 40-45% average, among the highest in nation
**Geographic Concentration**: Western and central Kansas have strongest resources; eastern Kansas (KC metro) has moderate resources
**Development Pipeline**: Thousands of additional MW in various stages of development

### Implications for Data Centers

**Renewable Energy Commitments**: Hyperscalers with 100% renewable targets can credibly achieve this in Kansas through wind PPAs
**Cost Competitiveness**: Wind PPAs at $0.025-0.045/kWh compete favorably with conventional generation
**24/7 Matching Challenges**: Wind generation doesn't match 24/7 data center load profile, requiring either portfolio approach (wind + storage + conventional) or accepting annual matching vs hourly matching
**Co-Location Opportunities**: Potential to site facilities near wind farms for behind-the-meter arrangements, though transmission to load centers may still be needed

**Strategy**: For developers with renewable mandates, Kansas wind is a strategic asset. Structure long-term PPAs (15-20 years) that lock in low pricing while meeting sustainability goals. Work with Evergy or directly with wind developers.

## High Performance Incentive Program (HPIP): Kansas' Key Attraction

Kansas' flagship data center incentive, HPIP provides aggressive property tax relief for qualifying facilities.

### Eligibility Criteria

**Minimum Investment**: $250 million over 3-5 years
**Minimum Employment**: 50 full-time equivalent (FTE) jobs
**Facility Type**: Data centers, headquarters, or other high-performance facilities
**Application**: Through Kansas Department of Commerce with approval by Legislature (required for >$1B projects)

### Benefits

**Property Tax Exemption**: 95-100% exemption for 10 years on all property (real and personal)
**Sales Tax Exemption**: Exemption on purchases of data processing equipment and electricity/gas used in operations
**Timing**: Exemptions begin upon completion of minimum investment threshold

### Value Proposition

For a $500M facility (typical 50-75MW hyperscale):
- **Property Taxes Saved**: $75-125M over 10 years (assuming 1.5-2.5% effective rate without HPIP)
- **Sales Tax Saved**: $25-35M (5% state + local sales tax on ~$500M qualifying equipment/energy purchases)
- **Total HPIP Value**: $100-160M

This makes Kansas competitive with Iowa, Ohio, and other aggressive incentive states.

### Considerations

**Legislative Approval**: Projects >$1B require legislative approval, adding 6-12 months to timeline and political risk
**Job Commitments**: 50 FTE threshold is higher than some states but manageable for large facilities
**Clawback Provisions**: Failing to maintain minimum investment or employment triggers recapture
**Political Scrutiny**: HPIP has periodic legislative debates around modification or elimination; lock in agreements early

## Site Selection: Johnson County and Beyond

### Lenexa / Olathe (Johnson County)

**The Prime Market**: Established cluster with Google, Meta, Panasonic
**Advantages**:
- Best fiber connectivity in Kansas
- Proximity to existing hyperscale facilities (network effects, supply chain)
- Strong local government support (Lenexa Economic Development Council, Olathe Chamber)
- Access to KC metro workforce
- Evergy service with transmission capacity
- Business-friendly regulatory environment

**Disadvantages**:
- Higher land costs ($75-150K/acre vs $20-40K elsewhere in Kansas)
- Competition for remaining suitable sites
- Increased public scrutiny due to existing data center concentration

**Best For**: Hyperscale facilities, enterprise colocation, cloud on-ramps, projects benefiting from cluster effects

### Kansas City, Kansas (Wyandotte County)

**Emerging Market**: Meta facility validates; lower costs than Johnson County
**Advantages**:
- Lower land costs than Lenexa/Olathe ($40-80K/acre)
- Good fiber access
- Evergy service
- HPIP eligible
- KC metro workforce access

**Disadvantages**:
- Historically higher crime, lower quality of life than Johnson County (perception issue for staff)
- Less established data center ecosystem

**Best For**: Cost-focused hyperscale, facilities prioritizing affordability over premium location

### Wichita

**Kansas' Largest City**: ~390K metro population
**Advantages**:
- Significantly lower land costs ($25-50K/acre)
- Adequate fiber from multiple carriers
- Evergy service with capacity
- Aerospace/industrial workforce (Boeing, Spirit, Koch)
- Supportive local government
- Less competition than KC

**Disadvantages**:
- Less fiber diversity and capacity than KC
- Smaller tech talent pool
- More distant from major markets (Chicago ~600 miles)

**Best For**: Regional facilities, backup/DR, cost-optimized operations, serving Great Plains/Southwest markets

### Rural Kansas

**Ultra-Low Cost**: $5-20K/acre land
**Advantages**:
- Minimal costs
- Abundant wind resources for co-location
- Evergy or rural electric cooperative service

**Disadvantages**:
- Limited to no fiber (requires major buildout $10-30M)
- No local workforce (must relocate or remote manage)
- Potential transmission constraints
- Logistics and isolation challenges

**Best For**: Hyperscale batch processing, Bitcoin mining, wind-collocated facilities with minimal latency requirements

## Climate and Facility Design

### Temperature Extremes

**Summer**: Highs 90-105°F, lows 70-80°F, extreme humidity during July-August
**Winter**: Highs 35-45°F, lows -5°F to -15°F, occasional wind chills -20°F to -30°F
**Spring/Fall**: Moderate but variable; rapid temperature swings common

**Free Cooling Potential**: ~4,000-4,500 hours annually at <65°F ambient (45-50% of year), less than cold-climate states but meaningful

**PUE Target**: 1.30-1.40 annual average (higher than cold states due to summer heat, lower than hot states due to moderate winters)

### Tornado-Resistant Design

**Critical Requirement**: ICC 500 storm shelter standards or equivalent F4/F5 resistance (250+ mph winds)

**Design Elements**:
- Reinforced concrete tilt-up construction (minimum 8-12 inch walls)
- Enhanced roof anchorage with continuous tie-down systems
- Impact-resistant glazing or no windows on critical areas
- Buried fiber and power feeds
- Safe rooms for personnel rated to F5 standards
- Automated weather monitoring and shutdown systems

**Cost Premium**: 15-25% over standard construction ($3-8M for typical facility) but non-negotiable given tornado risk

### Optimal Cooling Approach

**Hybrid Strategy**:
- Air-side economizers for winter and shoulder seasons (~45-50% of hours)
- Mechanical cooling (chillers) for summer peaks
- Evaporative or adiabatic pre-cooling for mid-range conditions (if water available)

**Avoid**: Relying too heavily on economizers given summer extremes; design for full mechanical cooling capacity

**Water Considerations**: Evaporative cooling effective but requires adequate water supply; assess availability early

## Workforce and Talent

**KC Metro Advantages**:
- Sprint (T-Mobile) legacy provides telecom/IT talent
- Financial services (Commerce Bank, UMB, many insurance companies) offer operations/security professionals
- Logistics/distribution (UPS, FedEx, Amazon) provide facilities management talent

**Education Partners**:
- University of Kansas (Lawrence): Engineering, CS
- Kansas State University (Manhattan): Engineering, IT
- University of Missouri-Kansas City: Computer science, cybersecurity
- Johnson County Community College: Technical programs (HVAC, electrical)

**Typical 20MW Staffing**: 10-15 FTEs, annual payroll $1.1-1.6M

**Recruitment Strategy**: Draw from KC metro tech sector, offer competitive compensation (10-15% premium over local market to attract quality), emphasize lower cost of living vs coastal cities`,
  stepByStep: [
    {
      step: 1,
      title: 'Market Selection and Site Identification',
      description: 'Evaluate Kansas markets (KC metro, Wichita, rural) and identify candidate sites aligned with connectivity, workforce, and tornado risk tolerance.',
      duration: '1-2 months',
      deliverables: [
        'Shortlist of 3-5 sites with preliminary due diligence',
        'Fiber connectivity assessment',
        'Tornado risk analysis for each site',
        'Initial meetings with Kansas Department of Commerce'
      ],
      tips: [
        'Johnson County (Lenexa/Olathe) is premium market but competitive; consider Wyandotte County or Wichita for lower costs',
        'Assess fiber capacity from multiple carriers; don\'t assume availability',
        'Evaluate tornado history and proximity to high-risk corridors',
        'Engage Kansas Commerce early for free site selection support and HPIP guidance'
      ],
      prerequisites: [
        'Defined power and space requirements',
        'Tornado risk tolerance and structural budget established',
        'Connectivity requirements documented'
      ]
    },
    {
      step: 2,
      title: 'Evergy Engagement and Power Planning',
      description: 'Initiate utility discussions, assess transmission capacity, and explore renewable wind PPA options.',
      duration: '2-4 months',
      deliverables: [
        'Evergy rate proposals and economic development terms',
        'SPP interconnection preliminary assessment',
        'Wind PPA proposals and pricing',
        'Transmission upgrade cost estimates',
        'Long-term power supply strategy'
      ],
      tips: [
        'Evergy is experienced with large loads; negotiate economic development rates proactively',
        'File SPP interconnection application early; process takes 18-36 months',
        'Request wind PPA proposals to meet renewable energy targets',
        'Budget $50-200M for transmission upgrades depending on site',
        'Address ratepayer cost allocation transparently in negotiations'
      ],
      prerequisites: [
        'Site shortlist identified',
        'Load profile developed',
        'Renewable energy goals defined'
      ]
    },
    {
      step: 3,
      title: 'HPIP Application and Incentive Structuring',
      description: 'Apply for High Performance Incentive Program and other state/local incentives.',
      duration: '4-8 months (longer if legislative approval required)',
      deliverables: [
        'HPIP application submitted to Kansas Department of Commerce',
        'Sales tax exemption certificate obtained',
        'Local property tax supplemental abatement agreements (if applicable)',
        'Legislative approval secured (if project >$1B)',
        'Financial model incorporating incentive value'
      ],
      tips: [
        'HPIP requires $250M minimum investment and 50 FTE jobs; ensure commitments are achievable',
        'Projects >$1B require legislative approval; engage government relations team and plan 6-12 month process',
        'Document all qualifying expenditures meticulously for compliance',
        'Negotiate supplemental local abatements to stack on top of HPIP',
        'Build clawback risk into financial models'
      ],
      prerequisites: [
        'Site selection finalized',
        'Investment and employment projections confirmed',
        'Board authorization for commitments'
      ]
    },
    {
      step: 4,
      title: 'Tornado-Resistant Design and Engineering',
      description: 'Complete facility design with ICC 500 storm shelter standards or F4/F5 tornado resistance.',
      duration: '4-6 months',
      deliverables: [
        '100% construction drawings with tornado-resistant specifications',
        'Structural engineering certification for 250+ mph wind resistance',
        'Impact-resistant roofing and cladding specifications',
        'Weather monitoring and emergency response systems design',
        'Major equipment procurement (generators, UPS, chillers)',
        'Buried fiber and power feed design'
      ],
      tips: [
        'Budget 15-25% capital premium for tornado-resistant construction',
        'Use reinforced concrete tilt-up with enhanced anchoring (8-12 inch walls minimum)',
        'Specify F5-rated safe rooms for personnel',
        'Bury all critical utilities to protect from tornado damage',
        'Design automated weather monitoring with shutdown protocols',
        'Work with structural engineers experienced in tornado-prone regions'
      ],
      prerequisites: [
        'Permits approved or on track',
        'Tornado risk budget allocated',
        'HPIP approved or in final stages'
      ]
    },
    {
      step: 5,
      title: 'Permitting and Community Approvals',
      description: 'Obtain environmental, building, and zoning permits while conducting community engagement.',
      duration: '4-6 months',
      deliverables: [
        'Kansas DHEH environmental permits (air, water, stormwater)',
        'Building permits with enhanced structural review',
        'Zoning approvals',
        'Water rights secured (if evaporative cooling)',
        'Community benefit documentation'
      ],
      tips: [
        'Kansas permitting is generally business-friendly; 4-6 month timeline typical',
        'Enhanced structural design may require additional review time',
        'Water permits critical if using evaporative cooling; engage early',
        'Conduct community outreach emphasizing jobs, taxes, and economic impact',
        'Address ratepayer concerns proactively in public forums'
      ],
      prerequisites: [
        'Site acquired',
        'Design complete',
        'HPIP approved'
      ]
    },
    {
      step: 6,
      title: 'Construction and Commissioning',
      description: 'Execute tornado-resistant construction and commission systems for Kansas climate extremes.',
      duration: '16-22 months',
      deliverables: [
        'Completed tornado-resistant facility',
        'All systems commissioned and tested',
        'Tornado emergency protocols established and drilled',
        'Weather monitoring systems operational',
        'Energized service from Evergy',
        'Certificate of occupancy'
      ],
      tips: [
        'Plan outdoor work to avoid severe weather season (March-June)',
        'Test all systems under extreme temperature conditions',
        'Conduct tornado emergency drills with full staff',
        'Verify structural integrity with third-party inspection',
        'Coordinate closely with Evergy on service installation',
        'Commission weather monitoring and automated shutdown systems thoroughly'
      ],
      prerequisites: [
        'All permits approved',
        'Equipment procured',
        'Financing closed',
        'SPP interconnection on schedule'
      ]
    },
    {
      step: 7,
      title: 'Operations and Optimization',
      description: 'Ramp operations, optimize energy efficiency, and maintain HPIP compliance and community relationships.',
      duration: '3-6 months',
      deliverables: [
        'Fully operational facility',
        'PUE optimization (target 1.30-1.40)',
        'HPIP compliance reporting established',
        'Tornado response procedures validated',
        'Community engagement program ongoing'
      ],
      tips: [
        'Monitor weather continuously during tornado season',
        'Optimize economizer usage during shoulder seasons',
        'Maintain detailed HPIP compliance documentation',
        'Report economic impact (jobs, taxes) to community annually',
        'Review insurance coverage and adjust based on operational experience',
        'Join local business associations and maintain government relationships'
      ],
      prerequisites: [
        'Facility commissioned',
        'Staff hired and trained',
        'Customers onboarded (if colocation)',
        'Weather systems tested'
      ]
    }
  ],
  keyContacts: [
    {
      role: 'Kansas Department of Commerce - Business Development',
      organization: 'State of Kansas',
      purpose: 'Economic development support, HPIP administration, site selection assistance',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through HPIP application and ongoing compliance',
      contactInfo: {
        website: 'https://www.kansascommerce.gov',
        phone: '785-296-3481'
      }
    },
    {
      role: 'Evergy - Economic Development',
      organization: 'Evergy, Inc.',
      purpose: 'Power provider for most of Kansas including KC metro and Wichita; economic development rates and renewable energy',
      contactType: 'utility',
      typicalEngagement: 'Power planning, interconnection, and long-term service',
      contactInfo: {
        website: 'https://www.evergy.com',
        phone: '888-471-5275'
      }
    },
    {
      role: 'Southwest Power Pool (SPP) - Interconnection',
      organization: 'Southwest Power Pool',
      purpose: 'Regional transmission organization managing grid interconnection and transmission planning',
      contactType: 'utility',
      typicalEngagement: 'Interconnection studies and agreements for large loads',
      contactInfo: {
        website: 'https://www.spp.org',
        phone: '501-614-3200'
      }
    },
    {
      role: 'Lenexa Economic Development Council',
      organization: 'City of Lenexa',
      purpose: 'Local economic development for Lenexa area (Google, Panasonic facilities)',
      contactType: 'authority',
      typicalEngagement: 'Site selection, local incentives, permitting coordination',
      contactInfo: {
        website: 'https://www.lenexa.com/business',
        phone: '913-477-7500'
      }
    },
    {
      role: 'Greater Kansas City Chamber of Commerce',
      organization: 'KC Chamber',
      purpose: 'Regional economic development and business advocacy',
      contactType: 'authority',
      typicalEngagement: 'Regional site selection and business support',
      contactInfo: {
        website: 'https://www.kcchamber.com',
        phone: '816-221-2424'
      }
    },
    {
      role: 'Kansas Corporation Commission',
      organization: 'State of Kansas',
      purpose: 'Regulates Evergy and other utilities; oversees rates and service quality',
      contactType: 'authority',
      typicalEngagement: 'Monitoring utility proceedings affecting large loads',
      contactInfo: {
        website: 'https://kcc.ks.gov',
        phone: '785-271-3100'
      }
    }
  ],
  estimatedCosts: {
    total: '$105M - $175M for 20MW facility (before incentives); $80M - $140M after HPIP',
    breakdown: [
      {
        item: 'Land and Site (50-100 acres)',
        cost: '$3M - $10M',
        notes: '$75-150K/acre in Johnson County; $25-50K elsewhere'
      },
      {
        item: 'Building (75,000 sq ft)',
        cost: '$18M - $32M',
        notes: 'Tornado-resistant construction (ICC 500) adds 15-25% premium'
      },
      {
        item: 'Power Infrastructure',
        cost: '$20M - $30M',
        notes: 'Utility service, switchgear, UPS, generators'
      },
      {
        item: 'Cooling Systems',
        cost: '$12M - $20M',
        notes: 'Hybrid economizers + mechanical for summer extremes'
      },
      {
        item: 'IT Infrastructure',
        cost: '$40M - $60M',
        notes: 'Often customer-provided in colocation'
      },
      {
        item: 'Transmission Upgrades (SPP)',
        cost: '$5M - $15M',
        notes: 'Highly variable by location; can reach $50-200M in constrained areas'
      },
      {
        item: 'Soft Costs',
        cost: '$8M - $16M',
        notes: 'Engineering, legal, permitting, financing'
      },
      {
        item: 'HPIP Property Tax Exemption (10 years)',
        cost: '($15M) - ($25M)',
        notes: '95-100% exemption on $100-150M total property'
      },
      {
        item: 'Sales Tax Exemption',
        cost: '($7M) - ($12M)',
        notes: '5-7% on qualifying equipment and energy'
      },
      {
        item: 'Annual Operating Costs',
        cost: '$9M - $14M/year',
        notes: 'Electricity ($6-9M), staff, maintenance, taxes, insurance'
      }
    ],
    notes: 'Costs for 20MW facility. Tornado-resistant construction adds 15-25% capital premium but is non-negotiable. HPIP incentives ($20-35M) offset premium and improve economics. Higher electricity costs than cold-climate states but reasonable for central US.',
    currency: 'USD',
    lastUpdated: '2026-01-07'
  },
  timeline: {
    total: '26-40 months from site identification to operations',
    phases: [
      {
        phase: 'Site Selection and Market Assessment',
        duration: '1-2 months'
      },
      {
        phase: 'Evergy Engagement and Power Planning',
        duration: '2-4 months'
      },
      {
        phase: 'HPIP Application (add 6-12 months if legislative approval required)',
        duration: '4-8 months'
      },
      {
        phase: 'Tornado-Resistant Design',
        duration: '4-6 months'
      },
      {
        phase: 'Permitting',
        duration: '4-6 months'
      },
      {
        phase: 'SPP Interconnection (parallel with other activities)',
        duration: '18-36 months'
      },
      {
        phase: 'Construction',
        duration: '16-22 months'
      },
      {
        phase: 'Commissioning',
        duration: '3-6 months'
      }
    ],
    criticalPath: [
      'HPIP approval (especially if legislative approval required for >$1B)',
      'SPP interconnection and transmission upgrades',
      'Tornado-resistant design and construction',
      'Severe weather construction scheduling'
    ]
  },
  practicalTips: [
    'Budget 15-25% capital premium for tornado-resistant construction upfront. This is non-negotiable in Kansas and cheaper than retrofitting or catastrophic loss.',
    'File SPP interconnection application immediately. 18-36 month timeline is critical path; budget $50-200M for transmission upgrades.',
    'Leverage Kansas wind resources for renewable commitments. 7,500+ MW installed capacity with 40-45% capacity factors enables credible 100% renewable claims.',
    'Engage Evergy early and transparently. Address ratepayer cost allocation concerns proactively to smooth regulatory approval.',
    'Secure HPIP agreement in writing before breaking ground. Legislative changes could modify future programs; lock in 10-year property tax exemption.',
    'Design hybrid cooling for temperature extremes. Kansas requires both winter-capable economizers and robust summer mechanical cooling.',
    'Prioritize Johnson County for premium market benefits or Wichita for cost optimization. Don\'t compromise on tornado resistance regardless of location.',
    'Join KC data center ecosystem. Google, Meta, Panasonic presence creates supply chain, workforce, and network effects worth leveraging.',
    'Plan construction around severe weather. Avoid March-June outdoor work when tornado and severe thunderstorm risk peaks.',
    'Maintain robust insurance. Tornado, hail, and wind damage risks justify comprehensive coverage despite premium costs.',
    'Monitor Kansas Corporation Commission proceedings. Utility rate cases and cost allocation decisions impact long-term economics.',
    'Build community relationships. HPIP creates public accountability; demonstrate economic benefits proactively.',
    'Test tornado emergency procedures thoroughly. Personnel safety and business continuity depend on practiced response.',
    'Consider water-efficient cooling. Western Kansas has Ogallala Aquifer constraints; even eastern Kansas should minimize consumption.',
    'Leverage central US geography in marketing. Equidistant latency to coasts is strategic differentiator for distributed architectures.'
  ],
  commonMistakes: [
    'Underestimating tornado risk. Skimping on structural design to save 15-25% capital creates catastrophic failure risk. Build to ICC 500 standards.',
    'Inadequate transmission budgeting. Assuming $5-10M for SPP upgrades when reality is $50-200M destroys financial models.',
    'Ignoring summer heat in cooling design. Overrelying on economizers without adequate mechanical backup leads to summer failures.',
    'Skipping water availability assessment. Western Kansas Ogallala depletion creates permitting barriers and long-term supply risks.',
    'Treating HPIP as guaranteed. Legislative debates periodically threaten program; lock in agreements early and build models with incentive risk.',
    'Overlooking ratepayer politics. Large loads face scrutiny on cost allocation; failing to address proactively creates regulatory opposition.',
    'Inadequate legislative engagement for >$1B projects. HPIP legislative approval requires 6-12 months and political relationships.',
    'Underestimating Johnson County land costs. Prime KC areas command $75-150K/acre premiums; budget accordingly or expand search.',
    'Neglecting workforce recruitment. KC metro talent pool is adequate but competitive; passive hiring strategies fail.',
    'Skipping severe weather construction planning. Building during March-June tornado season creates safety risks and delays.',
    'Inadequate insurance coverage. Tornado damage, hail, wind create losses; skimping on coverage to save premiums is penny-wise, pound-foolish.',
    'Ignoring fiber capacity constraints. Assuming KC metro has unlimited fiber creates bandwidth bottlenecks; assess carrier capacity early.',
    'Treating all Kansas locations equally. Johnson County, Wichita, and rural areas have vastly different risk/return profiles.',
    'Overlooking community engagement. HPIP makes projects publicly visible; community opposition can derail permits and incentives.'
  ],
  faqs: [
    {
      question: 'How significant is tornado risk for Kansas data centers?',
      answer: 'Tornado risk is high and must be taken seriously. Kansas averages 96 tornadoes annually (4th most in US) with F4/F5 tornadoes occurring regularly. However, risk is manageable with proper design: (1) Build to ICC 500 storm shelter standards or 250+ mph wind resistance; (2) Use reinforced concrete construction (8-12 inch walls minimum) with enhanced roof anchoring; (3) Bury critical fiber and power feeds; (4) Install sophisticated weather monitoring and automated shutdown systems; (5) Design F5-rated safe rooms for personnel. Capital premium is 15-25% ($3-8M for typical facility) but prevents catastrophic loss. Google, Meta, and Panasonic have successfully operated in KC area for years with proper design.',
      category: 'Risk Management'
    },
    {
      question: 'What is the High Performance Incentive Program (HPIP) and how valuable is it?',
      answer: 'HPIP is Kansas\' flagship data center incentive providing 95-100% property tax exemption for 10 years plus sales tax exemption on equipment and energy. Requirements: $250M minimum investment, 50 FTE jobs, approval by Kansas Commerce (>$1B requires legislative approval). For $500M facility: Property tax savings $75-125M (10 years), Sales tax savings $25-35M, Total value $100-160M. This makes Kansas competitive with Iowa, Ohio. Important: Secure written agreement before construction; program faces periodic legislative scrutiny. Build financial models with 50% incentive risk over facility lifetime.',
      category: 'Incentives'
    },
    {
      question: 'How do Kansas electricity costs compare and what are renewable energy options?',
      answer: 'Evergy industrial rates: 6-8 cents/kWh for large loads, competitive with Midwest but higher than ultra-low states (North Dakota 5-6 cents). For 20MW at 80% utilization: ~$9.8M annually at 7 cents/kWh. However, Kansas has exceptional wind resources: 7,500+ MW installed (4th nationally), 40-45% capacity factors. Wind PPAs available at $0.025-0.045/kWh for long-term contracts, enabling both cost savings and 100% renewable commitments. Generation mix: Wind ~40%, Coal ~30%, Gas ~25%, Nuclear ~5%. Strategy: Negotiate economic development rates with Evergy and structure wind PPAs for sustainability goals.',
      category: 'Power and Utilities'
    },
    {
      question: 'Should I locate in Johnson County (Lenexa/Olathe) or consider alternatives?',
      answer: 'Johnson County is premium Kansas market: Google, Meta, Panasonic presence validates; best fiber; strongest workforce access; established ecosystem. Land costs $75-150K/acre. Alternative options: (1) Wyandotte County (Kansas City, KS): Lower costs ($40-80K/acre), adequate fiber, Meta facility proves viability; (2) Wichita: Significantly cheaper ($25-50K/acre), adequate infrastructure, less competition, good for regional or cost-focused; (3) Rural Kansas: Ultra-low costs but requires major fiber buildout, minimal workforce. Choose based on requirements: Johnson County for premium positioning, Wichita for cost optimization, rural only for hyperscale batch processing.',
      category: 'Site Selection'
    }
  ],
  regulatoryReferences: [
    {
      name: 'Kansas High Performance Incentive Program (HPIP)',
      type: 'state',
      citation: 'K.S.A. 79-201x',
      agency: 'Kansas Department of Commerce',
      url: 'https://www.kansascommerce.gov/program/high-performance-incentive-program/',
      description: 'State law providing 95-100% property tax exemption for 10 years on qualifying data centers with $250M+ investment and 50+ FTE jobs.'
    },
    {
      name: 'Southwest Power Pool (SPP) Criteria',
      type: 'federal',
      citation: 'SPP Planning Criteria',
      agency: 'Southwest Power Pool',
      url: 'https://www.spp.org',
      description: 'Regional transmission organization standards for grid planning and interconnection in Kansas.'
    },
    {
      name: 'ICC 500: Standard for Storm Shelters',
      type: 'industry',
      citation: 'ICC 500-2020',
      agency: 'International Code Council / NSSA',
      url: 'https://www.iccsafe.org',
      description: 'Design and construction standards for tornado-resistant facilities and storm shelters.'
    },
    {
      name: 'Kansas Building Code',
      type: 'state',
      citation: 'Based on 2018 International Building Code',
      agency: 'Kansas Department of Labor',
      description: 'State building code governing commercial construction with local amendments for wind resistance.'
    }
  ],
  tags: [
    'kansas',
    'midwest',
    'kansas-city',
    'lenexa',
    'olathe',
    'tornado-alley',
    'hpip',
    'evergy',
    'wind-energy',
    'renewable-energy',
    'google',
    'meta',
    'spp',
    'central-us',
    'hyperscale'
  ],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Opus 4.5']
}];
