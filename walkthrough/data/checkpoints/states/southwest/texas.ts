import { WalkthroughCheckpoint } from '../../../../types/index';

export const TEXAS_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'texas-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Texas',
  estimatedDuration: '6-12 months',
  overview: `Texas represents the second-largest data center market in the United States, offering unique advantages and critical challenges for hyperscale facilities. The state's independent ERCOT grid, business-friendly regulatory environment, and aggressive economic development programs make it highly attractive, but operators must navigate significant reliability concerns following Winter Storm Uri in February 2021, which exposed vulnerabilities in grid resilience. Major hubs include Dallas-Fort Worth (DFW), San Antonio, Houston, and Austin, each offering distinct power, connectivity, and real estate advantages.

The Texas electricity market operates under a deregulated structure within ERCOT (Electric Reliability Council of Texas), which manages 90% of the state's electric load but remains isolated from the broader U.S. grid. This independence provides competitive wholesale pricing but introduces reliability and interconnection risks. The collapse of Chapter 313 tax incentives in 2022 reshaped the economic landscape, though replacement programs and local incentives remain robust. Water scarcity, extreme heat (100°F+ summers), and increasing grid stress from rapid load growth present operational challenges requiring careful site selection and advanced cooling strategies.`,

  objectives: [
    'Understand ERCOT\'s unique grid structure, reliability risks, and interconnection requirements',
    'Navigate Texas economic development programs post-Chapter 313 expiration',
    'Evaluate major data center markets: DFW, San Antonio, Houston, Austin',
    'Address water scarcity and extreme heat challenges in cooling system design',
    'Secure competitive power pricing while managing volatility and reliability risks',
    'Leverage right-to-work labor environment and skilled workforce availability',
    'Understand Texas environmental permitting and water rights acquisition',
    'Develop risk mitigation for grid reliability events (Winter Storm Uri lessons)',
  ],

  requiredDocuments: [
    {
      name: 'ERCOT Interconnection Application',
      description: 'Required for all facilities connecting to the ERCOT grid. Process involves screening study, feasibility study, and impact study phases. Expect 12-18 month timeline.',
      required: true,
    },
    {
      name: 'Texas Air Quality Permit (TCEQ)',
      description: 'Required for emergency generators >50 HP or cooling towers. Texas Commission on Environmental Quality (TCEQ) reviews emissions, water discharge, and stormwater management.',
      required: true,
    },
    {
      name: 'Water Rights Permit or Purchase Agreement',
      description: 'Critical in water-scarce regions. May require groundwater district permits, surface water rights from TCEQ, or purchase agreements with local water utilities.',
      required: true,
    },
    {
      name: 'Chapter 380/381 Economic Development Agreement',
      description: 'Local tax abatements and incentives offered by cities and counties. Replaces former Chapter 313 state incentives. Negotiate with local economic development corporations.',
      required: false,
    },
    {
      name: 'Texas Data Center Sales Tax Exemption Application',
      description: 'Texas Tax Code §151.359 provides sales tax exemption for qualifying data center equipment. Must meet minimum investment and job creation thresholds ($250M investment).',
      required: false,
    },
    {
      name: 'Oncor/CenterPoint/AEP Texas Service Agreement',
      description: 'Transmission and distribution utility agreement for physical grid connection. Separate from ERCOT wholesale market participation.',
      required: true,
    },
    {
      name: 'Local Building Permits and Site Plan Approval',
      description: 'City/county building permits, zoning compliance, and site plan review. Timelines vary by jurisdiction but typically 3-6 months.',
      required: true,
    },
  ],

  technicalStandards: [
    {
      title: 'ERCOT Operating Guides',
      version: '2025',
      reference: 'ERCOT Nodal Operating Guides',
      summary: 'Mandatory technical requirements for all generation and load resources >1 MW connecting to ERCOT. Covers telemetry, controllability, frequency response, and operational protocols.',
      url: 'http://www.ercot.com/mktrules/guides',
      organization: 'ERCOT',
      mandatory: true,
    },
    {
      title: 'TCEQ Air Quality Standards (30 TAC Chapter 116)',
      version: 'Current',
      reference: '30 TAC §116',
      summary: 'Texas air emissions standards for stationary sources including diesel generators. Defines permit requirements, emission limits, and continuous monitoring obligations.',
      url: 'https://www.tceq.texas.gov/airquality/rules',
      organization: 'TCEQ',
      mandatory: true,
    },
    {
      title: 'TIA-942 Rated-4 Tier IV Design Standard',
      version: 'TIA-942-B',
      reference: 'ANSI/TIA-942-B',
      summary: 'Industry standard for fault-tolerant data center design. Critical for hyperscale facilities requiring 99.995% uptime in Texas climate extremes.',
      organization: 'TIA',
      mandatory: false,
    },
    {
      title: 'ASHRAE TC 9.9 Thermal Guidelines',
      version: '2021',
      reference: 'ASHRAE TC 9.9',
      summary: 'Data center environmental conditions. Particularly important in Texas given 100°F+ ambient temperatures and cooling efficiency requirements.',
      organization: 'ASHRAE',
      mandatory: false,
    },
    {
      title: 'Texas Water Code Chapter 36 (Groundwater Districts)',
      version: 'Current',
      reference: 'TX Water Code §36',
      summary: 'Governs groundwater conservation districts throughout Texas. Many regions require production permits and impose pumping limits critical for water-intensive cooling.',
      url: 'https://statutes.capitol.texas.gov/Docs/WA/htm/WA.36.htm',
      organization: 'Texas Legislature',
      mandatory: true,
    },
  ],

  risks: [
    {
      title: 'ERCOT Grid Reliability and Winter Storm Uri Risk',
      description: 'February 2021 Winter Storm Uri caused widespread grid collapse, leaving millions without power for days. ERCOT\'s isolated grid lacks interconnection capacity with neighboring regions, limiting emergency support. Extreme weather events (both winter and summer) stress grid capacity.',
      likelihood: 'medium',
      impact: 'critical',
      mitigations: [
        'Require N+2 or 2N generator redundancy with extended fuel storage (7-14 days minimum)',
        'Install onsite fuel storage with cold weather fuel additives and generator winterization',
        'Implement load shedding agreements with utility to avoid forced curtailment',
        'Consider onsite renewable generation (solar + storage) for grid independence',
        'Negotiate utility SLAs with reliability guarantees and financial penalties',
        'Deploy advanced UPS systems capable of extended runtime during grid instability',
      ],
      category: 'operational',
      costImpact: '$15M-30M additional infrastructure for N+2 generators and fuel storage',
    },
    {
      title: 'Water Scarcity and Groundwater Depletion',
      description: 'Texas faces severe water scarcity, particularly in Central and West Texas. Edwards Aquifer Authority and other groundwater districts impose strict pumping limits. Multi-year droughts reduce surface water availability. Water-intensive cooling poses sustainability and regulatory risks.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Prioritize air-cooled or hybrid cooling systems to minimize water consumption',
        'Secure long-term water rights or utility agreements before site acquisition',
        'Implement rainwater harvesting and gray water recycling systems',
        'Use high-efficiency evaporative cooling with advanced water treatment to maximize reuse',
        'Locate near wastewater treatment plants for recycled water access',
        'Budget for escalating water costs and potential usage restrictions',
      ],
      category: 'operational',
      costImpact: '$5M-15M for water-efficient cooling systems; ongoing water costs $500K-2M/year',
    },
    {
      title: 'ERCOT Interconnection Queue Delays',
      description: 'ERCOT faces massive interconnection queue backlogs due to renewable energy and load growth. Data center projects exceeding 100 MW may face 18-36 month interconnection studies and costly network upgrades. Queue position uncertainty delays project timelines.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Submit interconnection requests early in project planning (12-18 months before expected COD)',
        'Engage transmission owners (Oncor, CenterPoint, AEP Texas) pre-application to identify constraints',
        'Consider smaller phased builds (<100 MW) to accelerate interconnection',
        'Budget for network upgrade costs ($10M-50M+) identified in impact studies',
        'Maintain flexibility in site selection to pivot if interconnection costs prohibitive',
        'Explore behind-the-meter generation to reduce grid dependence',
      ],
      category: 'regulatory',
      costImpact: '$10M-50M+ network upgrade costs; 12-24 month timeline delays',
    },
    {
      title: 'Extreme Heat and Cooling Efficiency Challenges',
      description: 'Texas summers routinely exceed 100°F with high humidity in coastal regions. Extreme heat reduces cooling efficiency, increases PUE, and stresses electrical equipment. Heat waves coincide with peak ERCOT demand, driving electricity price spikes.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Design for ASHRAE A1-A4 temperature ranges with hot aisle containment',
        'Deploy indirect evaporative cooling or adiabatic systems for efficiency',
        'Oversize cooling infrastructure to handle 105°F+ design days',
        'Implement advanced DCIM for real-time thermal management',
        'Use liquid cooling for high-density racks to improve PUE',
        'Install solar shading and reflective roofing to reduce heat island effects',
      ],
      category: 'technical',
      costImpact: '$8M-20M for high-efficiency cooling; 0.2-0.3 PUE penalty in extreme heat',
    },
    {
      title: 'Post-Chapter 313 Tax Incentive Uncertainty',
      description: 'Texas Chapter 313 property tax abatements expired in 2022, eliminating a key economic incentive saving $100M+ over project lifetimes. Replacement programs vary by locality, creating uncertainty in proforma economics.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Negotiate Chapter 380/381 local incentive agreements with cities and counties',
        'Target jurisdictions with established data center incentive programs (e.g., Tarrant County, Hays County)',
        'Structure deals with performance-based milestones to secure long-term tax relief',
        'Evaluate Texas Data Center Sales Tax Exemption ($250M investment threshold)',
        'Consider reinvestment zones or tax increment financing (TIF) districts',
        'Model scenarios with reduced incentives to ensure project viability',
      ],
      category: 'financial',
      costImpact: '$50M-150M NPV loss over 10-15 years without Chapter 313 equivalents',
    },
    {
      title: 'ERCOT Price Volatility and Energy Cost Risk',
      description: 'ERCOT\'s energy-only market design lacks capacity payments, driving extreme price volatility during scarcity events. Real-time prices can spike to $5,000/MWh (market cap $9,000/MWh). Volatile hedge costs impact opex predictability.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Negotiate long-term fixed-price PPAs with renewable energy developers',
        'Deploy onsite solar + battery storage to reduce grid dependence during peak prices',
        'Implement load flexibility with workload migration to avoid scarcity pricing',
        'Purchase financial hedges (swaps, options) to cap exposure to price spikes',
        'Evaluate participation in ERCOT demand response programs for revenue opportunities',
        'Budget conservative electricity costs ($50-70/MWh average with volatility buffer)',
      ],
      category: 'financial',
      costImpact: '$10M-30M/year energy cost volatility; hedging costs 10-20% of energy budget',
    },
  ],

  detailedContent: `
# Texas Data Center Development: Comprehensive Guide

## Market Overview

Texas is the **second-largest data center market in the United States**, trailing only Northern Virginia. The state's explosive growth is driven by:

- **ERCOT's deregulated electricity market**: Competitive wholesale pricing averaging $30-50/MWh (pre-volatility)
- **Business-friendly climate**: No state income tax, minimal regulatory barriers, right-to-work labor laws
- **Strategic connectivity**: Major fiber routes, proximity to Mexico, international gateway status
- **Land availability**: Abundant low-cost land in Dallas-Fort Worth, San Antonio, Houston, Austin metro areas
- **Economic incentives**: Historically aggressive tax abatements (Chapter 313 expired 2022, replaced by local programs)

**Major data center markets:**
- **Dallas-Fort Worth (DFW)**: Largest market, 1+ GW capacity, QTS, DataBank, CyrusOne, EdgeCore mega-campuses
- **San Antonio**: Rapidly growing, cheaper land, Facebook/Meta presence, military IT adjacency
- **Austin**: Tech ecosystem, renewable energy access, skilled workforce, higher costs
- **Houston**: Energy industry demand, cheaper power, coastal humidity challenges

---

## ERCOT Grid: Unique Opportunities and Critical Risks

### The Texas Independent Grid

ERCOT manages **90% of Texas's electric load** but operates **isolated from the Eastern and Western Interconnections**. Only two small DC ties connect ERCOT to neighboring grids, providing negligible emergency support.

**Key characteristics:**
- **Deregulated wholesale market**: Energy-only design with no capacity payments, driving price volatility
- **Competitive pricing**: Historically $30-50/MWh average, among lowest in the U.S.
- **Renewable integration**: 30+ GW wind, 15+ GW solar, rapid clean energy growth
- **Reliability concerns**: Winter Storm Uri (Feb 2021) caused catastrophic failures, 4.5 million customers without power
- **Grid stress**: Summer peak demand exceeding 85 GW, narrow reserve margins (10-15%)

### Winter Storm Uri: Lessons Learned

In February 2021, Winter Storm Uri caused **widespread grid collapse** across Texas:
- **Power plant failures**: 52 GW of generation went offline due to frozen equipment, fuel shortages
- **Rolling blackouts**: 4.5 million customers lost power for days in sub-freezing temperatures
- **Economic damage**: $130 billion+ total economic impact, over 200 deaths
- **ERCOT reforms**: Weatherization mandates, reserve margin increases, market redesign debates

**Data center implications:**
- **N+2 generator redundancy** is now standard (2N preferred for hyperscale)
- **Extended fuel storage** (14+ days) to survive multi-day grid outages
- **Winterization requirements**: Cold weather fuel additives, generator heating systems
- **Onsite resilience**: Solar + battery storage to reduce grid dependence

---

## Economic Development and Tax Incentives

### Chapter 313 Expiration and Replacement Programs

**Texas Chapter 313** (Texas Tax Code §313) provided massive property tax abatements for data centers, saving $100M-200M+ over project lifetimes. The program **expired December 31, 2022**, fundamentally changing Texas's competitive position.

**Current incentive landscape:**
- **Chapter 380 Agreements** (cities): Sales tax rebates, development grants, infrastructure support
- **Chapter 381 Agreements** (counties): Property tax abatements, job training funds
- **Reinvestment Zones**: Tax increment financing (TIF) districts for infrastructure
- **Texas Data Center Sales Tax Exemption** (Tax Code §151.359): Exempts qualifying equipment if project exceeds $250M investment, creates 10+ jobs

**Top data center-friendly jurisdictions:**
- **Tarrant County (Fort Worth)**: Established Chapter 381 abatement program, 10-year 75-90% reductions
- **Hays County (San Marcos)**: Aggressive incentives, Facebook/Meta mega-campus
- **Williamson County (Austin area)**: Tech ecosystem, competitive abatements
- **Bexar County (San Antonio)**: Low-cost land, generous incentives, fiber connectivity

### Renewable Energy Incentives

Texas leads the nation in wind energy (30+ GW installed) and has rapidly growing solar capacity (15+ GW). Data centers can capitalize on:
- **Long-term PPAs**: Fixed-price renewable energy contracts at $20-35/MWh
- **Renewable Energy Zones (REZ)**: State-funded transmission lines connecting West Texas wind to load centers
- **Federal Investment Tax Credit (ITC)**: 30% for solar projects, potential direct pay

---

## Utility Landscape and Power Procurement

### Major Transmission and Distribution Utilities

- **Oncor Electric Delivery**: Largest T&D utility, serves DFW, 400+ transmission substations
- **CenterPoint Energy**: Houston metro, Gulf Coast, 2.7 million customers
- **AEP Texas**: West and South Texas, rural areas, interconnection to Mexico
- **Texas-New Mexico Power (TNMP)**: South and Central Texas
- **El Paso Electric**: Far West Texas, separate grid from ERCOT

### Power Procurement Strategies

**Retail Electric Providers (REPs)**: Data centers contract with competitive REPs for wholesale electricity supply:
- **Direct Energy Business**
- **NRG Energy**
- **Constellation Energy**
- **Just Energy**

**Long-term PPAs**: Hedge price volatility with 10-15 year fixed-price renewable energy contracts. Typical structures:
- **Wind PPAs**: $25-35/MWh, West Texas wind farms
- **Solar PPAs**: $20-30/MWh, declining with federal ITC
- **Hybrid PPAs**: Solar + battery storage for dispatchability

**Onsite generation**: Deploy solar + storage to reduce grid dependence and avoid ERCOT price spikes during scarcity events.

---

## Water Challenges: The Critical Constraint

### Water Scarcity and Groundwater Depletion

Texas faces **severe water scarcity**, particularly in Central and West Texas. Multi-year droughts, rapid population growth, and agricultural demand stress limited water resources.

**Key water challenges:**
- **Edwards Aquifer Authority (EAA)**: Strict pumping limits in San Antonio region
- **Groundwater conservation districts**: Many regions require production permits, impose caps
- **Surface water rights**: Colorado River, Rio Grande allocations oversubscribed
- **Drought severity**: 2011 drought cost Texas agriculture $7.6 billion
- **Water costs**: Escalating municipal water rates, scarcity pricing

### Cooling System Strategies

**Air-cooled chillers**: Eliminate water consumption but suffer efficiency penalties in 100°F+ heat. PUE impacts 0.2-0.3.

**Hybrid cooling**: Combine air-cooled and evaporative systems. Use dry cooling during mild weather, evaporative during extreme heat.

**Recycled water**: Partner with wastewater treatment plants for non-potable cooling water. San Antonio Water System (SAWS) offers recycled water at reduced rates.

**Rainwater harvesting**: Capture stormwater for cooling makeup water. Texas law encourages rainwater harvesting with tax exemptions.

**Advanced water treatment**: Maximize cooling tower cycles (8-12 cycles) with chemical treatment and filtration to reduce blowdown.

---

## Environmental Permitting

### Texas Commission on Environmental Quality (TCEQ)

TCEQ regulates air quality, water discharge, and hazardous waste. Key permits:

**Air Quality Permits**:
- **Standard Permit for Emergency Generators**: Required for backup generators >50 HP
- **Prevention of Significant Deterioration (PSD)**: For projects emitting >250 tons/year criteria pollutants
- **Title V Operating Permit**: For major sources exceeding federal thresholds

**Water Permits**:
- **Texas Pollutant Discharge Elimination System (TPDES)**: For cooling tower blowdown, wastewater discharge
- **Stormwater Permit**: Construction activities >1 acre require stormwater pollution prevention plan (SWPPP)

**Timeline**: Air permits 6-9 months, water permits 4-6 months. Public comment periods may extend timelines.

---

## Labor and Workforce

Texas is a **right-to-work state**, prohibiting mandatory union membership. This reduces labor costs and increases workforce flexibility.

**Skilled workforce availability**:
- **Data center technicians**: Growing talent pool in DFW, Austin, San Antonio
- **Electrical contractors**: Abundant due to oil & gas infrastructure experience
- **Construction trades**: Competitive labor market, lower wages than coastal states
- **Training programs**: Austin Community College, Lone Star College data center programs

**Typical wages**:
- **Data center technicians**: $55K-75K
- **Facilities engineers**: $80K-110K
- **Electricians**: $60K-85K
- **Construction labor**: $40K-60K

---

## Site Selection Criteria

### DFW Metro
- **Pros**: Largest market, fiber density, workforce, established data center ecosystem
- **Cons**: Higher land costs ($100K-200K/acre), grid congestion
- **Target areas**: Fort Worth (cheaper), Richardson/Plano (fiber hubs)

### San Antonio
- **Pros**: Low-cost land ($50K-100K/acre), incentives, water access (recycled water programs)
- **Cons**: Smaller talent pool, less fiber diversity
- **Target areas**: Near Loop 1604, Northeast Side near Facebook campus

### Austin
- **Pros**: Tech ecosystem, skilled workforce, renewable energy access
- **Cons**: Expensive land ($200K-400K/acre), higher labor costs, grid constraints
- **Target areas**: Manor, Pflugerville (cheaper suburbs)

### Houston
- **Pros**: Cheap power, industrial land, energy industry demand
- **Cons**: Coastal humidity, hurricane risk, lower fiber density
- **Target areas**: West Houston, Energy Corridor

---

## Conclusion

Texas offers unmatched economic advantages for data center development—competitive electricity costs, business-friendly regulation, abundant land, and aggressive incentives. However, operators must rigorously address **ERCOT grid reliability risks** (post-Winter Storm Uri), **water scarcity**, **extreme heat**, and **interconnection challenges**. Success requires N+2 redundancy, water-efficient cooling, proactive utility engagement, and careful site selection balancing cost and risk.
`,

  stepByStep: [
    {
      step: 1,
      title: 'Market Selection and Site Screening',
      description: 'Identify target metro area (DFW, San Antonio, Austin, Houston) based on power costs, fiber connectivity, land availability, workforce, and incentive programs. Screen sites for proximity to transmission substations, water access, and zoning compatibility.',
      duration: '2-4 weeks',
      deliverables: [
        'Metro area analysis report comparing DFW, San Antonio, Austin, Houston',
        'Site screening matrix with 5-10 candidate sites',
        'Utility service territory maps and transmission capacity analysis',
        'Preliminary incentive eligibility assessment (Chapter 380/381)',
      ],
      tips: [
        'Engage site selection consultants familiar with Texas data center market',
        'Prioritize sites near existing transmission substations to reduce interconnection costs',
        'Verify water availability early—groundwater districts can impose binding constraints',
      ],
      responsibilities: ['Real estate team', 'Engineering team', 'Economic development consultant'],
    },
    {
      step: 2,
      title: 'ERCOT Interconnection Pre-Application',
      description: 'Engage transmission owner (Oncor, CenterPoint, AEP Texas) to discuss interconnection feasibility before submitting formal ERCOT application. Identify potential network upgrade costs, timeline, and queue position.',
      duration: '1-2 months',
      deliverables: [
        'Pre-application meeting summary with transmission owner',
        'Conceptual interconnection design and cost estimate',
        'Network upgrade cost estimate ($10M-50M typical range)',
        'Interconnection timeline projection (12-24 months)',
      ],
      tips: [
        'Submit interconnection request 12-18 months before target COD to account for study delays',
        'Request expedited review if willing to fund impact study costs upfront',
        'Consider multiple sites simultaneously to maintain flexibility if one proves uneconomical',
      ],
      responsibilities: ['Engineering team', 'Transmission owner', 'ERCOT'],
      prerequisites: ['Site selection complete', 'Power requirements finalized (MW load)'],
    },
    {
      step: 3,
      title: 'Water Rights and Environmental Permitting',
      description: 'Secure water rights or utility service agreement for cooling water. Apply for TCEQ air quality permits for emergency generators and water discharge permits for cooling towers. Prepare stormwater pollution prevention plan (SWPPP).',
      duration: '6-9 months',
      deliverables: [
        'Groundwater district production permit or utility water agreement',
        'TCEQ air quality permit for emergency generators',
        'TPDES water discharge permit for cooling tower blowdown',
        'Stormwater permit and SWPPP',
      ],
      tips: [
        'Engage environmental consultants licensed in Texas (Professional Engineer or Qualified Environmental Professional)',
        'Budget 9-12 months for TCEQ permitting if public comment periods triggered',
        'Explore recycled water agreements with municipal utilities (cheaper, more sustainable)',
      ],
      responsibilities: ['Environmental consultant', 'TCEQ', 'Groundwater conservation district'],
      prerequisites: ['Site acquisition complete', 'Cooling system design finalized'],
    },
    {
      step: 4,
      title: 'Economic Development Negotiations',
      description: 'Negotiate Chapter 380/381 tax abatement agreements with city and county. Apply for Texas Data Center Sales Tax Exemption if project exceeds $250M investment. Structure performance-based milestones for incentive compliance.',
      duration: '3-6 months',
      deliverables: [
        'Chapter 380 agreement with city (sales tax rebates, grants)',
        'Chapter 381 agreement with county (property tax abatement)',
        'Texas Data Center Sales Tax Exemption certification',
        'Incentive compliance milestones (investment, jobs, timeline)',
      ],
      tips: [
        'Hire local economic development consultant with relationships in target jurisdiction',
        'Negotiate clawback protection if project delays prevent timely milestone achievement',
        'Benchmark incentives against competing sites to maximize leverage',
      ],
      responsibilities: ['Economic development team', 'City/county officials', 'Texas Comptroller'],
    },
    {
      step: 5,
      title: 'Power Procurement and PPA Execution',
      description: 'Select retail electric provider (REP) for competitive wholesale electricity supply. Negotiate long-term renewable energy PPA (wind or solar) to hedge ERCOT price volatility. Evaluate onsite solar + storage for grid independence.',
      duration: '2-4 months',
      deliverables: [
        'Retail electric provider service agreement',
        'Long-term renewable energy PPA (10-15 years, fixed price)',
        'Onsite solar + storage feasibility study and financial model',
        'Energy cost forecast with volatility scenarios',
      ],
      tips: [
        'Negotiate PPA floor price protection to avoid negative pricing during low-demand periods',
        'Structure onsite solar with federal ITC to reduce capital costs by 30%',
        'Budget conservative electricity costs ($50-70/MWh) to account for ERCOT volatility',
      ],
      responsibilities: ['Energy procurement team', 'REP', 'Renewable energy developer'],
      prerequisites: ['ERCOT interconnection application submitted', 'Load profile finalized'],
    },
    {
      step: 6,
      title: 'Design and Construction',
      description: 'Complete detailed engineering for power, cooling, and building systems. Design for Texas climate extremes (100°F+ heat, winter storms). Incorporate N+2 generator redundancy, extended fuel storage, and water-efficient cooling. Obtain building permits and break ground.',
      duration: '18-24 months',
      deliverables: [
        'Final engineering drawings (electrical, mechanical, architectural)',
        'N+2 generator design with 14-day fuel storage and winterization',
        'Water-efficient cooling system (air-cooled, hybrid, or high-cycle evaporative)',
        'Building permits and certificates of occupancy',
      ],
      tips: [
        'Oversize cooling systems to handle 105°F+ design days without efficiency loss',
        'Install generator cold-weather packages (fuel additives, heating systems) per ERCOT weatherization rules',
        'Use local contractors familiar with Texas data center construction (CyrusOne, QTS supply chains)',
      ],
      responsibilities: ['Engineering team', 'General contractor', 'MEP subcontractors'],
      prerequisites: ['All permits approved', 'Financing secured', 'ERCOT interconnection approved'],
    },
    {
      step: 7,
      title: 'Commissioning and ERCOT Testing',
      description: 'Commission all electrical, mechanical, and IT systems. Perform integrated systems testing (IST) including generator load testing, cooling failover, and UPS runtime validation. Complete ERCOT operational testing for grid interconnection.',
      duration: '3-6 months',
      deliverables: [
        'Integrated systems test (IST) report with pass/fail results',
        'Generator full-load testing and winterization validation',
        'ERCOT operational testing and certification for grid interconnection',
        'Commissioning report and facility acceptance',
      ],
      tips: [
        'Schedule ERCOT testing during mild weather to avoid grid stress events',
        'Conduct full-facility blackout test to validate generator N+2 redundancy',
        'Validate cooling system performance under simulated 100°F+ ambient conditions',
      ],
      responsibilities: ['Commissioning agent', 'MEP contractors', 'ERCOT', 'Transmission owner'],
    },
  ],

  keyContacts: [
    {
      role: 'ERCOT Interconnection Services',
      organization: 'Electric Reliability Council of Texas (ERCOT)',
      purpose: 'Manage interconnection queue, coordinate studies, approve grid connections for all load resources >1 MW',
      contactType: 'authority',
      typicalEngagement: 'Submit interconnection applications, coordinate feasibility and impact studies, resolve technical issues',
      contactInfo: {
        website: 'http://www.ercot.com',
        phone: '512-225-7000',
      },
    },
    {
      role: 'Oncor Electric Delivery',
      organization: 'Oncor (DFW Area T&D Utility)',
      purpose: 'Largest transmission and distribution utility in Texas, serves DFW metroplex. Physical grid connection and network upgrade coordination.',
      contactType: 'utility',
      typicalEngagement: 'Pre-application meetings, interconnection design, construction of transmission upgrades',
      contactInfo: {
        website: 'https://www.oncor.com',
        phone: '888-313-6862',
      },
    },
    {
      role: 'CenterPoint Energy',
      organization: 'CenterPoint Energy (Houston Area T&D Utility)',
      purpose: 'Transmission and distribution utility serving Houston metro and Gulf Coast. Interconnection services for South Texas data centers.',
      contactType: 'utility',
      typicalEngagement: 'Interconnection applications, service extensions, reliability coordination',
      contactInfo: {
        website: 'https://www.centerpointenergy.com',
        phone: '713-207-2700',
      },
    },
    {
      role: 'Texas Commission on Environmental Quality (TCEQ)',
      organization: 'TCEQ',
      purpose: 'State environmental regulator for air quality, water discharge, hazardous waste. Issues permits for generators, cooling towers, stormwater.',
      contactType: 'authority',
      typicalEngagement: 'Submit air quality permit applications, water discharge permits, compliance inspections',
      contactInfo: {
        website: 'https://www.tceq.texas.gov',
        phone: '512-239-1000',
      },
    },
    {
      role: 'Texas Economic Development Corporation',
      organization: 'Texas Economic Development & Tourism Office',
      purpose: 'State-level economic development support. Coordinate local incentives, workforce programs, site selection assistance.',
      contactType: 'authority',
      typicalEngagement: 'Incentive eligibility screening, local jurisdiction introductions, workforce training grants',
      contactInfo: {
        website: 'https://gov.texas.gov/business/page/texas-economic-development',
        phone: '512-463-2000',
      },
    },
    {
      role: 'Fort Worth Economic Development',
      organization: 'City of Fort Worth',
      purpose: 'Negotiate Chapter 380 agreements (sales tax rebates, grants), expedite permitting, infrastructure support for Tarrant County data centers.',
      contactType: 'authority',
      typicalEngagement: 'Chapter 380 negotiations, local permitting, utility coordination',
      contactInfo: {
        website: 'https://fortworthtexas.gov/departments/economic-development',
        phone: '817-392-2461',
      },
    },
    {
      role: 'Edwards Aquifer Authority (EAA)',
      organization: 'Edwards Aquifer Authority',
      purpose: 'Regulate groundwater withdrawals from Edwards Aquifer (San Antonio region). Issue production permits and enforce pumping limits.',
      contactType: 'authority',
      typicalEngagement: 'Groundwater production permit applications, annual reporting, conservation compliance',
      contactInfo: {
        website: 'https://www.edwardsaquifer.org',
        phone: '210-222-2204',
      },
    },
    {
      role: 'Renewable Energy Developer (Wind/Solar PPAs)',
      organization: 'NextEra Energy, Invenergy, EDP Renewables',
      purpose: 'Develop large-scale wind and solar projects in West Texas. Negotiate long-term PPAs for data center power procurement.',
      contactType: 'vendor',
      typicalEngagement: '10-15 year fixed-price PPA negotiations, project development coordination',
      contactInfo: {
        website: 'https://www.nexteraenergy.com',
      },
    },
    {
      role: 'Data Center Construction General Contractor',
      organization: 'DPR Construction, Turner Construction, Holder Construction',
      purpose: 'Design-build general contractors with Texas data center experience. Manage MEP subcontractors, local permitting, commissioning.',
      contactType: 'vendor',
      typicalEngagement: 'Design-build contracting, construction management, commissioning coordination',
    },
  ],

  estimatedCosts: {
    total: '$800M - $1.2B (500 MW hyperscale facility)',
    breakdown: [
      {
        item: 'Land Acquisition (100-200 acres)',
        cost: '$10M - $40M',
        notes: 'DFW: $100K-200K/acre; San Antonio: $50K-100K/acre; Austin: $200K-400K/acre',
      },
      {
        item: 'Building and Shell (600,000 sq ft)',
        cost: '$180M - $240M',
        notes: 'Raised floor, hot/cold aisle containment, seismic reinforcement for Texas wind loads',
      },
      {
        item: 'Electrical Infrastructure (500 MW)',
        cost: '$300M - $450M',
        notes: 'Includes dual substations, N+2 UPS systems, N+2 generators, switchgear, PDUs',
      },
      {
        item: 'Cooling Systems',
        cost: '$100M - $150M',
        notes: 'Air-cooled or hybrid cooling for water efficiency; oversized for 105°F+ design days',
      },
      {
        item: 'ERCOT Interconnection and Network Upgrades',
        cost: '$20M - $80M',
        notes: 'Transmission line extensions, substation upgrades, protection equipment (highly variable by site)',
      },
      {
        item: 'Water Infrastructure and Rights',
        cost: '$5M - $20M',
        notes: 'Groundwater permits, water pipeline extensions, recycled water agreements, storage tanks',
      },
      {
        item: 'Environmental Permitting and Mitigation',
        cost: '$3M - $8M',
        notes: 'TCEQ air/water permits, stormwater management, environmental consultant fees',
      },
      {
        item: 'IT Equipment (Servers, Networking, Storage)',
        cost: '$150M - $250M',
        notes: 'Customer-provided or co-location equipment (excluded from facility capex)',
      },
      {
        item: 'Fuel Storage (14-day supply for N+2 generators)',
        cost: '$10M - $20M',
        notes: 'Post-Winter Storm Uri resilience requirement; includes cold-weather fuel additives',
      },
      {
        item: 'Onsite Solar + Battery Storage (Optional)',
        cost: '$50M - $100M',
        notes: '50-100 MW solar, 50 MWh battery storage for grid independence and ERCOT price hedging',
      },
    ],
    notes: 'Costs assume 500 MW hyperscale facility with N+2 redundancy, water-efficient cooling, and post-Winter Storm Uri resilience standards. Network upgrade costs highly variable ($20M-80M range) based on site proximity to transmission infrastructure. Texas Data Center Sales Tax Exemption can save $50M+ on equipment purchases if $250M investment threshold met.',
    currency: 'USD',
    lastUpdated: '2025-Q1',
  },

  timeline: {
    total: '36-48 months (site acquisition to commissioning)',
    phases: [
      {
        phase: 'Site Selection and Acquisition',
        duration: '3-6 months',
        notes: 'Metro analysis, site screening, due diligence, purchase agreement',
      },
      {
        phase: 'ERCOT Interconnection Studies',
        duration: '12-24 months',
        notes: 'Screening study, feasibility study, impact study. Queue delays common. Can overlap with design.',
      },
      {
        phase: 'Permitting (TCEQ, Water Rights, Local)',
        duration: '6-12 months',
        notes: 'Air quality permits, water discharge permits, groundwater permits, building permits. Run in parallel.',
      },
      {
        phase: 'Economic Development Negotiations',
        duration: '3-6 months',
        notes: 'Chapter 380/381 agreements, sales tax exemption certification. Overlap with permitting.',
      },
      {
        phase: 'Detailed Design and Engineering',
        duration: '6-9 months',
        notes: 'Final electrical/mechanical/architectural drawings, value engineering, contractor bidding',
      },
      {
        phase: 'Construction',
        duration: '18-24 months',
        notes: 'Site prep, building shell, MEP installation, IT infrastructure. Longest phase.',
      },
      {
        phase: 'Commissioning and ERCOT Testing',
        duration: '3-6 months',
        notes: 'Integrated systems testing, generator load tests, ERCOT operational certification',
      },
    ],
    factors: [
      'ERCOT interconnection queue position and network upgrade complexity (12-24 month variance)',
      'Water rights availability—groundwater districts can delay projects 6-12 months',
      'TCEQ permit public comment periods (add 3-6 months if triggered)',
      'Extreme weather construction delays (summer heat, winter storms)',
      'Supply chain for long-lead electrical equipment (transformers, switchgear: 12-18 month lead times)',
    ],
    criticalPath: [
      'ERCOT interconnection approval (submit 12-18 months before target COD)',
      'Groundwater production permit or water utility agreement',
      'TCEQ air quality permit for generators',
      'Electrical equipment procurement (transformers, generators, UPS)',
    ],
    parallelActivities: [
      'Run TCEQ permitting parallel to ERCOT interconnection studies',
      'Negotiate economic development incentives during design phase',
      'Procure long-lead electrical equipment during permitting',
      'Begin site prep (grading, utilities) before building permits if local ordinances allow',
    ],
  },

  practicalTips: [
    'Submit ERCOT interconnection request 12-18 months before target commercial operation date (COD) to account for queue delays and network upgrade studies. Early submission provides queue position priority.',
    'Verify water availability BEFORE site acquisition. Groundwater districts and surface water rights can impose binding constraints. Budget time for permit applications.',
    'Design for N+2 generator redundancy with 14-day fuel storage as standard. Winter Storm Uri demonstrated ERCOT\'s vulnerability to multi-day grid outages.',
    'Oversize cooling systems to handle 105°F+ design day conditions without efficiency loss. Texas summer heat waves are frequent and prolonged.',
    'Negotiate Chapter 380 (city) and Chapter 381 (county) incentive agreements simultaneously to maximize leverage. Target jurisdictions with established data center programs.',
    'Engage transmission owner (Oncor, CenterPoint, AEP Texas) pre-application to identify interconnection costs and timeline. Avoid sites with prohibitive network upgrades.',
    'Budget conservative electricity costs ($50-70/MWh average) to account for ERCOT price volatility. Hedge with long-term renewable PPAs or onsite solar + storage.',
    'Explore recycled water agreements with municipal utilities for cooling makeup water. San Antonio Water System (SAWS) and others offer competitive rates.',
    'Winterize all outdoor equipment including generators, cooling towers, and fuel systems. ERCOT now mandates weatherization for critical infrastructure.',
    'Hire local construction contractors with Texas data center experience. They understand ERCOT, TCEQ, and local permitting nuances.',
    'Structure economic development agreements with flexible milestones to account for ERCOT interconnection delays. Negotiate clawback protection.',
    'Consider phased builds (<100 MW per phase) to accelerate ERCOT interconnection and spread capital risk across multiple cohorts.',
  ],

  commonMistakes: [
    'Underestimating ERCOT interconnection timeline and costs. Network upgrades can exceed $50M and delay projects 24+ months. Engage early.',
    'Ignoring water scarcity risk. Groundwater districts can deny permits or impose strict pumping limits. Secure water rights before finalizing site selection.',
    'Assuming Chapter 313 equivalents exist. The program expired in 2022. Local incentives (Chapter 380/381) vary widely—verify before committing.',
    'Designing for standard N+1 redundancy. Post-Winter Storm Uri, N+2 or 2N is Texas market standard for hyperscale facilities.',
    'Skipping generator winterization. February 2021 freeze proved critical. Budget for cold-weather fuel additives, heating systems, and insulation.',
    'Overlooking ERCOT price volatility. Energy-only market drives extreme price spikes during scarcity. Hedge with PPAs or onsite generation.',
    'Choosing sites far from transmission infrastructure. Interconnection costs escalate rapidly with distance. Target sites near existing substations.',
    'Failing to coordinate TCEQ permits with ERCOT interconnection. Run permitting parallel to avoid sequential delays adding 12+ months.',
    'Ignoring local politics in incentive negotiations. Economic development agreements require city council and county commissioner approval—build relationships.',
    'Underbudgeting cooling systems for extreme heat. Standard ASHRAE designs fail at 100°F+. Oversize capacity and budget PUE penalties.',
  ],

  faqs: [
    {
      question: 'What happened during Winter Storm Uri, and how does it impact data center design?',
      answer: 'In February 2021, Winter Storm Uri caused catastrophic grid failures across ERCOT. 52 GW of generation went offline due to frozen equipment and fuel supply failures, leaving 4.5 million Texans without power for days in sub-freezing temperatures. Over 200 people died and economic damage exceeded $130 billion. For data centers, this demonstrated ERCOT\'s vulnerability to extreme weather and grid isolation (no interstate interconnections for emergency support). Industry standard shifted from N+1 to N+2 or 2N generator redundancy, with 14-day fuel storage and comprehensive winterization (cold-weather fuel additives, generator heating, pipe insulation). ERCOT now mandates weatherization for critical infrastructure.',
      category: 'Risk Management',
    },
    {
      question: 'Is Texas still competitive for data centers after Chapter 313 expired?',
      answer: 'Yes, but economics shifted. Chapter 313 provided massive property tax abatements saving $100M-200M+ over project lifetimes. It expired December 31, 2022. However, local incentives remain robust. Cities offer Chapter 380 agreements (sales tax rebates, grants) and counties offer Chapter 381 agreements (property tax abatements). Jurisdictions like Tarrant County, Hays County, and Williamson County have established data center programs offering 10-year abatements of 75-90% property taxes. Texas also offers a Data Center Sales Tax Exemption (Tax Code §151.359) for projects exceeding $250M investment. Combined with cheap electricity, abundant land, and no state income tax, Texas remains highly competitive despite Chapter 313 loss.',
      category: 'Economic Development',
    },
    {
      question: 'How long does ERCOT interconnection take, and what are typical costs?',
      answer: 'ERCOT interconnection involves three study phases: screening study (1-2 months), feasibility study (3-6 months), and impact study (6-12 months). Total timeline typically 12-24 months depending on queue position and network complexity. Costs vary dramatically based on site proximity to transmission infrastructure. Sites near existing substations may have minimal upgrades ($5M-20M). Sites requiring new transmission lines, substation expansions, or protection upgrades can exceed $50M-80M. Submit interconnection requests 12-18 months before target COD and engage transmission owner (Oncor, CenterPoint, AEP Texas) pre-application to identify constraints.',
      category: 'Grid Connection',
    },
    {
      question: 'What are water availability constraints in Texas, and how do I address them?',
      answer: 'Texas faces severe water scarcity, particularly Central and West Texas. Groundwater conservation districts (e.g., Edwards Aquifer Authority in San Antonio) regulate pumping with strict production permits and annual caps. Multi-year droughts deplete surface water sources (Colorado River, Rio Grande). Data center cooling is water-intensive (evaporative cooling: 1-2 gallons/kWh). Mitigation strategies: (1) Use air-cooled or hybrid cooling to minimize water consumption, (2) Secure groundwater permits or utility agreements BEFORE site acquisition, (3) Partner with wastewater treatment plants for recycled water (San Antonio Water System offers competitive rates), (4) Implement rainwater harvesting, (5) Maximize cooling tower cycles (8-12) with advanced water treatment. Budget 6-12 months for water rights permitting.',
      category: 'Water Resources',
    },
    {
      question: 'How volatile are ERCOT electricity prices, and how do I hedge risk?',
      answer: 'ERCOT operates an energy-only market (no capacity payments), driving extreme price volatility. Average wholesale prices historically $30-50/MWh, but real-time prices spike to $5,000-9,000/MWh during scarcity events (heat waves, winter storms). August 2023 heat wave saw sustained $4,000+/MWh pricing. Hedge strategies: (1) Negotiate long-term renewable energy PPAs (wind $25-35/MWh, solar $20-30/MWh) with fixed pricing for 10-15 years, (2) Deploy onsite solar + battery storage to reduce grid dependence during price spikes, (3) Purchase financial hedges (swaps, options) to cap exposure, (4) Implement workload flexibility to shift load during scarcity pricing, (5) Budget conservative electricity costs ($50-70/MWh) with volatility buffer. Avoid pure spot market exposure.',
      category: 'Energy Costs',
    },
    {
      question: 'Which Texas metro area is best for data centers?',
      answer: 'Depends on priorities. **Dallas-Fort Worth (DFW)**: Largest market (1+ GW capacity), best fiber connectivity, deepest talent pool, established ecosystem (QTS, CyrusOne, EdgeCore). Higher land costs ($100K-200K/acre). **San Antonio**: Rapidly growing, cheapest land ($50K-100K/acre), aggressive incentives, recycled water programs, Facebook/Meta presence. Smaller talent pool. **Austin**: Tech ecosystem, skilled workforce, renewable energy access. Most expensive land ($200K-400K/acre), higher labor costs, grid constraints. **Houston**: Cheapest electricity, industrial land availability, energy industry demand. Coastal humidity (cooling challenges), hurricane risk, lower fiber density. Fort Worth (Tarrant County) often optimal for balance of incentives, cost, and infrastructure.',
      category: 'Site Selection',
    },
  ],

  regulatoryReferences: [
    {
      name: 'Texas Tax Code Chapter 380 (Economic Development Agreements - Cities)',
      type: 'state',
      citation: 'TX Tax Code §380',
      agency: 'Texas Legislature',
      url: 'https://statutes.capitol.texas.gov/Docs/TX/htm/TX.380.htm',
      description: 'Authorizes cities to offer sales tax rebates, grants, and development incentives to attract businesses. Data centers negotiate Chapter 380 agreements for economic development support.',
    },
    {
      name: 'Texas Tax Code Chapter 381 (Economic Development Agreements - Counties)',
      type: 'state',
      citation: 'TX Tax Code §381',
      agency: 'Texas Legislature',
      url: 'https://statutes.capitol.texas.gov/Docs/TX/htm/TX.381.htm',
      description: 'Authorizes counties to offer property tax abatements and incentives. Replacement for Chapter 313 at local level. Tarrant, Hays, Williamson counties have active data center programs.',
    },
    {
      name: 'Texas Data Center Sales Tax Exemption',
      type: 'state',
      citation: 'TX Tax Code §151.359',
      agency: 'Texas Comptroller',
      url: 'https://comptroller.texas.gov/taxes/sales/',
      description: 'Exempts qualifying data center equipment from sales tax if project exceeds $250M investment and creates 10+ jobs. Saves $50M+ on equipment purchases.',
    },
    {
      name: 'ERCOT Nodal Operating Guides',
      type: 'state',
      citation: 'ERCOT Operating Guides Section 1-22',
      agency: 'ERCOT',
      url: 'http://www.ercot.com/mktrules/guides',
      description: 'Mandatory technical requirements for all generation and load resources >1 MW connecting to ERCOT grid. Covers telemetry, controllability, frequency response, operational protocols.',
    },
    {
      name: 'Texas Administrative Code Title 30 Chapter 116 (Air Quality)',
      type: 'state',
      citation: '30 TAC §116',
      agency: 'TCEQ',
      url: 'https://www.tceq.texas.gov/airquality/rules',
      description: 'Texas air emissions standards for stationary sources including diesel emergency generators. Defines permit requirements, emission limits, continuous monitoring obligations.',
    },
    {
      name: 'Texas Water Code Chapter 36 (Groundwater Conservation Districts)',
      type: 'state',
      citation: 'TX Water Code §36',
      agency: 'Texas Legislature',
      url: 'https://statutes.capitol.texas.gov/Docs/WA/htm/WA.36.htm',
      description: 'Governs groundwater conservation districts throughout Texas. Authorizes production permits, pumping limits, and conservation requirements critical for data center water supply.',
    },
    {
      name: 'Texas Pollutant Discharge Elimination System (TPDES)',
      type: 'state',
      citation: '30 TAC §305',
      agency: 'TCEQ',
      url: 'https://www.tceq.texas.gov/permitting/wastewater',
      description: 'Texas implementation of federal Clean Water Act. Regulates cooling tower blowdown, wastewater discharge, and stormwater runoff from data centers.',
    },
  ],

  tags: ['texas', 'southwest', 'ercot', 'grid-reliability', 'winter-storm-uri', 'water-scarcity', 'chapter-313', 'economic-development', 'dallas', 'san-antonio', 'austin', 'houston', 'deregulated-market'],

  lastUpdated: '2025-01-07',

  contributors: ['Texas Data Center Market Analysis Team', 'ERCOT Grid Specialists', 'Environmental Permitting Consultants'],
}];
