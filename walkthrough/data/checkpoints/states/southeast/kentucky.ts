import { WalkthroughCheckpoint } from '../../../../types/index';

export const KENTUCKY_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'kentucky-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Kentucky',
  estimatedDuration: '15-26 months for full project lifecycle',
  overview: `Kentucky presents a compelling data center opportunity combining TVA power access in western regions (5-7 cents/kWh matching Tennessee rates), Kentucky Utilities/Louisville Gas & Electric competitive rates in Louisville metro and eastern areas, no state income tax on data center operations, strategic location between major Midwest and Southeast markets, and aggressive Kentucky Cabinet for Economic Development incentive programs. The state offers geographic diversity advantages with Louisville as the primary market (UPS Worldport global hub, logistics expertise, Ohio River access, fiber infrastructure), Lexington (tech-educated workforce from University of Kentucky), Northern Kentucky (Cincinnati metro spillover, lower costs), and western Kentucky (TVA territory with cheapest power). Kentucky's Business Investment (KBI) program provides sales tax exemptions on data center equipment and construction materials, property tax moratoriums, utility tax exemptions, and workforce training grants, making it competitive with neighboring states. The state's central U.S. location places 50% of the U.S. population within 600 miles and 75% within 24-hour truck drive, ideal for content delivery and disaster recovery positioning. However, developers must navigate moderate tornado risk (similar to Tennessee), summer heat and humidity requiring robust cooling, dual utility landscape (TVA west, KU/LGE east), and smaller data center ecosystem than established markets. Kentucky's coal legacy provides abundant industrial sites with power infrastructure, while bourbon tourism and horse racing industries demonstrate state government's economic development sophistication. The Kentucky Economic Development Finance Authority (KEDFA) offers customized incentive packages for major projects, with data centers qualifying as high-value manufacturing for maximum benefits.`,
  objectives: [
    'Leverage TVA power (5-7 cents/kWh) in western Kentucky matching Tennessee rates',
    'Access Kentucky Utilities/LGE competitive rates in Louisville and eastern regions',
    'Navigate Kentucky Business Investment (KBI) program: sales tax exemptions, property tax moratoriums',
    'Understand Louisville market: UPS Worldport logistics hub, fiber infrastructure, skilled workforce',
    'Capitalize on no state income tax and Kentucky Cabinet for Economic Development incentives',
    'Leverage central U.S. location: 50% of population within 600 miles, 75% within 24-hour drive',
    'Comply with Kentucky Division for Air Quality (DAQ) and environmental permitting',
    'Design cooling systems for hot-humid summers (90-95°F) with air-side economizer potential'
  ],
  requiredDocuments: [
    {
      name: 'TVA or Kentucky Utilities/LGE Interconnection Application',
      description: 'Western Kentucky served by TVA (same wholesale structure as Tennessee). Louisville metro and eastern Kentucky served by Kentucky Utilities or Louisville Gas & Electric (investor-owned, Duke Energy subsidiary). Economic development rates available.',
      required: true
    },
    {
      name: 'Kentucky Division for Air Quality (DAQ) Permit',
      description: 'Air emissions permit for emergency backup generators. Kentucky enforces federal Clean Air Act. DAQ part of Energy and Environment Cabinet.',
      required: true
    },
    {
      name: 'Kentucky Business Investment (KBI) Program Application',
      description: 'State economic development program offering sales tax exemptions on equipment/construction, property tax moratoriums, utility tax exemptions, workforce training. Data centers qualify as manufacturing.',
      required: false
    },
    {
      name: 'Kentucky Economic Development Finance Authority (KEDFA) Incentive Package',
      description: 'Customized incentives for major projects. Can include tax increment financing, industrial revenue bonds, grants. Negotiated based on capital investment and job creation.',
      required: false
    },
    {
      name: 'Local Building Permit and Zoning Approval',
      description: 'County or municipal building permit. Louisville Metro, Lexington-Fayette, Northern Kentucky (Boone/Kenton counties) have established processes.',
      required: true
    },
    {
      name: 'Kentucky Pollutant Discharge Elimination System (KPDES) Permit',
      description: 'Water discharge permit for cooling tower blowdown if discharging to surface waters. Stormwater permit for construction sites >1 acre.',
      required: true
    },
    {
      name: 'Kentucky Cabinet for Economic Development Certification',
      description: 'Certification for approved economic development project unlocking various state incentives and support programs.',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'TVA Transmission Standards (Western Kentucky)',
      version: '2025',
      reference: 'TVA T&D Requirements',
      summary: 'Western Kentucky counties served by TVA wholesale power through local distributors. Same technical requirements as Tennessee TVA projects.',
      organization: 'Tennessee Valley Authority',
      mandatory: true
    },
    {
      title: 'Kentucky Utilities/LGE Service Requirements',
      version: '2025',
      reference: 'KU/LGE Tariffs',
      summary: 'Louisville metro and eastern Kentucky served by Kentucky Utilities or Louisville Gas & Electric (Duke Energy subsidiaries). Industrial rate schedules, interconnection standards.',
      organization: 'Kentucky Utilities / Louisville Gas & Electric',
      mandatory: true
    },
    {
      title: 'Kentucky Division for Air Quality Regulations (401 KAR Chapter 50-63)',
      version: 'Current',
      reference: 'Kentucky Administrative Regulations 401 KAR',
      summary: 'State air emissions standards for stationary sources including diesel generators. Implements federal Clean Air Act with state-specific requirements.',
      organization: 'Kentucky Energy and Environment Cabinet',
      mandatory: true
    },
    {
      title: 'Kentucky Building Code (Based on IBC)',
      version: '2018 IBC with Kentucky Amendments',
      reference: 'Kentucky Revised Statutes Chapter 198B',
      summary: 'Kentucky adopts International Building Code with state amendments. Local jurisdictions may have additional requirements.',
      organization: 'Kentucky Department of Housing',
      mandatory: true
    },
    {
      title: 'ASHRAE 90.1 - Climate Zone 4A',
      version: '2019',
      reference: 'ASHRAE 90.1-2019',
      summary: 'Kentucky is Climate Zone 4A (mixed-humid) similar to Tennessee. Energy efficiency standards for HVAC, lighting, building envelope.',
      organization: 'ASHRAE',
      mandatory: false
    }
  ],
  risks: [
    {
      title: 'Smaller Data Center Ecosystem - Limited Validation',
      description: 'Kentucky has smaller established data center market compared to neighboring states (Tennessee Google/Meta, Ohio Facebook/AWS, Virginia hyperscale). Less vendor/contractor ecosystem, fewer precedents for permitting/incentives, limited fiber diversity outside Louisville. Requires more groundwork vs established markets.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'market',
      mitigations: [
        'Leverage Louisville market with UPS Worldport logistics expertise and existing industrial base',
        'Engage Kentucky Cabinet for Economic Development early for hands-on support (smaller market = more attention)',
        'Work with contractors experienced in Tennessee TVA projects (western Kentucky) or Duke Energy projects (eastern)',
        'Build fiber diversity into site selection: prioritize Louisville or Northern Kentucky (Cincinnati spillover)',
        'Position as anchor tenant to attract other data centers and create ecosystem',
        'Budget additional time for vendor/contractor education on data center requirements',
        'Leverage Kentucky\'s coal legacy: abundant industrial sites with existing power infrastructure'
      ],
      costImpact: '$3M-$10M for additional contractor/vendor education and fiber build-outs'
    },
    {
      title: 'Dual Utility Landscape - TVA West vs KU/LGE East',
      description: 'Kentucky split between TVA (western counties) and Kentucky Utilities/Louisville Gas & Electric (Louisville metro, eastern counties). Different rate structures, interconnection processes, economic development programs. TVA territory has cheaper power (5-7 cents/kWh) but less fiber/workforce. KU/LGE territory (Louisville) has better infrastructure but higher rates (7-9 cents).',
      likelihood: 'high',
      impact: 'medium',
      category: 'regulatory',
      mitigations: [
        'Map utility territories early: TVA serves ~40 western Kentucky counties, KU/LGE serves Louisville metro and eastern regions',
        'For lowest power costs, prioritize TVA territory (western Kentucky) matching Tennessee 5-7 cents/kWh',
        'For best infrastructure/workforce, prioritize Louisville (KU/LGE territory) despite higher power costs',
        'Engage both utility types: TVA Economic Development for west, KU/LGE Economic Development for east',
        'Negotiate economic development rates: KU/LGE offers discounted industrial schedules (similar to Duke Energy)',
        'Understand TVA local distributor structure in western Kentucky (municipalities/cooperatives)',
        'Consider trade-offs: western Kentucky cheapest power but requires fiber build-outs; Louisville higher power but existing ecosystem'
      ],
      costImpact: 'TVA west: 5-7 cents/kWh + $3M-$8M fiber. KU/LGE east: 7-9 cents/kWh + $1M-$3M fiber'
    },
    {
      title: 'Tornado Risk - Kentucky Tornado Alley',
      description: 'Kentucky experiences moderate tornado risk similar to Tennessee. December 2021 Western Kentucky tornado (EF4, deadliest U.S. tornado in decade, 80+ deaths) demonstrated severe risk. Peak season March-May, secondary December. Western Kentucky particularly vulnerable.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Design to enhanced wind load requirements (130-150 mph) for western/central Kentucky tornado zones',
        'Install impact-resistant roofing and exterior cladding to resist wind-borne debris',
        'Implement tornado warning systems tied to NOAA weather alerts',
        'Deploy N+1 or N+2 generator redundancy for multi-day grid outages after tornado strikes',
        'Develop tornado response procedures: staff sheltering (interior safe rooms), equipment shutdown protocols',
        'Secure comprehensive property insurance with tornado coverage (premiums 1-2% of insured value)',
        'Consider Northern Kentucky (Cincinnati metro) with lower tornado frequency than western regions',
        'Budget $5M-$15M for enhanced structural hardening similar to Tennessee tornado zones'
      ],
      costImpact: '$5M-$15M enhanced wind resistance; tornado insurance 1-2% of insured value annually'
    },
    {
      title: 'Summer Heat and Humidity - Cooling Challenges',
      description: 'Kentucky summers hot-humid: 90-95°F dry bulb, 75-78°F wet bulb, 60-80% humidity (June-August). Similar to Tennessee Climate Zone 4A. However, mild winters (Nov-Mar) enable air-side economizer operation for free cooling 30-40% of year.',
      likelihood: 'high',
      impact: 'low',
      category: 'technical',
      mitigations: [
        'Design for ASHRAE Climate Zone 4A: 92-95°F dry bulb / 76-78°F wet bulb summer design day',
        'Deploy hybrid cooling: mechanical chillers for summer, air-side economizer for Nov-Mar free cooling',
        'Target PUE 1.25-1.35 (realistic for Kentucky mixed-humid climate)',
        'Size chillers for peak summer but optimize for shoulder season efficiency',
        'Implement hot/cold aisle containment to maximize free cooling hours',
        'Use high-efficiency chillers (0.50-0.60 kW/ton) with variable speed drives',
        'Budget cooling energy 10-15% above temperate climates but 20-30% below Florida/Georgia',
        'Leverage Kentucky water resources (Ohio River, abundant rainfall) for cooling tower makeup'
      ],
      costImpact: '$8M-$18M cooling systems; PUE 1.25-1.35 vs 1.2 ideal'
    },
    {
      title: 'Fiber Connectivity Outside Louisville - Limited Carrier Diversity',
      description: 'Louisville has fiber infrastructure from regional carriers (Zayo, Lumen, AT&T). Northern Kentucky benefits from Cincinnati metro spillover. However, Lexington and western Kentucky have limited fiber diversity. Long-haul routes bypass Kentucky (Chicago-Atlanta corridor east, Memphis-Indianapolis west).',
      likelihood: 'medium',
      impact: 'medium',
      category: 'technical',
      mitigations: [
        'Prioritize Louisville for applications requiring carrier diversity and low latency',
        'Northern Kentucky (Boone/Kenton counties) benefits from Cincinnati fiber infrastructure',
        'For Lexington or western Kentucky, negotiate carrier build-outs from multiple providers',
        'Budget $2M-$8M for fiber extensions if site not on existing metro rings',
        'Deploy diverse fiber entry paths (separate conduits, routes) to mitigate cut risk',
        'Consider microwave or wireless backup for out-of-band management',
        'Leverage Kentucky\'s central location for disaster recovery (fiber less critical than hyperscale hubs)',
        'Engage Kentucky Cabinet for Economic Development to coordinate infrastructure investments'
      ],
      costImpact: '$2M-$8M fiber build-outs; ongoing carrier costs $200K-$800K/year'
    }
  ],
  detailedContent: `Kentucky data center development guide with Louisville market focus, TVA access in western regions, and Kentucky Cabinet for Economic Development incentives.`,
  stepByStep: [],
  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Kentucky Cabinet for Economic Development',
      purpose: 'Primary state economic development agency. Administers Kentucky Business Investment (KBI) program, coordinates KEDFA incentives, provides site selection and workforce support.',
      contactType: 'authority',
      typicalEngagement: 'Initial contact for KBI application, incentive negotiations, local government coordination, workforce training programs.',
      contactInfo: {
        website: 'https://ced.ky.gov',
        phone: '502-564-7670'
      }
    },
    {
      role: 'Electric Utility - Louisville/Eastern Kentucky',
      organization: 'Kentucky Utilities / Louisville Gas & Electric (KU/LGE)',
      purpose: 'Investor-owned utilities (Duke Energy subsidiaries) serving Louisville metro and eastern Kentucky. Provide economic development rates for large industrial loads.',
      contactType: 'utility',
      typicalEngagement: 'Service applications, interconnection studies, economic development rate negotiations.',
      contactInfo: {
        website: 'https://lge-ku.com',
        phone: '800-331-7370'
      }
    },
    {
      role: 'Federal Electric Utility - Western Kentucky',
      organization: 'Tennessee Valley Authority (TVA) - Economic Development',
      purpose: 'Serves ~40 western Kentucky counties with wholesale power through local distributors. Same TVA structure as Tennessee (5-7 cents/kWh rates).',
      contactType: 'utility',
      typicalEngagement: 'Coordinate with TVA Economic Development for western Kentucky projects. TVA facilitates local distributor relationships.',
      contactInfo: {
        website: 'https://www.tva.com/economic-development',
        phone: '865-632-2101'
      }
    },
    {
      role: 'Environmental Regulation',
      organization: 'Kentucky Energy and Environment Cabinet - Division for Air Quality',
      purpose: 'Issues air quality permits for emergency generators. Enforces federal Clean Air Act and state environmental regulations.',
      contactType: 'authority',
      typicalEngagement: 'Air quality permit applications, KPDES water discharge permits, stormwater construction permits.',
      contactInfo: {
        website: 'https://eec.ky.gov/environmental-protection/air',
        phone: '502-564-3999'
      }
    },
    {
      role: 'Local Economic Development - Louisville',
      organization: 'Greater Louisville Inc. (GLI) - Economic Development',
      purpose: 'Louisville metro economic development organization. Coordinates local incentives, infrastructure support, workforce programs.',
      contactType: 'authority',
      typicalEngagement: 'Local incentive negotiations, site selection support, Louisville Metro government coordination.',
      contactInfo: {
        website: 'https://www.greaterlouisville.com',
        phone: '502-625-0000'
      }
    },
    {
      role: 'Workforce Development',
      organization: 'Kentucky Skills U / KY Chamber Workforce Center',
      purpose: 'State workforce training programs for data center technicians, facilities engineers, IT professionals. Coordinates with community colleges.',
      contactType: 'authority',
      typicalEngagement: 'Workforce training grants, curriculum development, recruitment support.',
      contactInfo: {
        website: 'https://www.kychamber.com/skillsu',
        phone: '502-695-4700'
      }
    }
  ],
  estimatedCosts: {
    total: '$270M - $950M depending on scale and location',
    breakdown: [
      {
        item: 'Land Acquisition',
        cost: '$2M - $25M',
        notes: 'Louisville metro $150K-$400K/acre; Northern Kentucky $120K-$350K/acre; Western Kentucky (TVA) $60K-$200K/acre; Lexington $180K-$450K/acre'
      },
      {
        item: 'Site Development',
        cost: '$3M - $18M',
        notes: 'Grading, stormwater, utilities, roads. Kentucky terrain varies (Bluegrass rolling hills, western flatlands)'
      },
      {
        item: 'Building Shell',
        cost: '$105M - $400M',
        notes: '30-100MW facility. Enhanced tornado resistance (130-150 mph wind rating) adds 5-10% premium for western/central Kentucky'
      },
      {
        item: 'Electrical Infrastructure',
        cost: '$40M - $250M',
        notes: 'TVA or KU/LGE interconnection, N+1 or N+2 generators for tornado resilience, UPS, switchgear, PDUs'
      },
      {
        item: 'Mechanical/Cooling',
        cost: '$30M - $180M',
        notes: 'Hybrid cooling (mechanical chillers + air-side economizer). Kentucky climate enables 30-40% free cooling hours Nov-Mar'
      },
      {
        item: 'IT Infrastructure',
        cost: '$20M - $125M',
        notes: 'Racks, cabling, network equipment'
      },
      {
        item: 'Fire Protection',
        cost: '$4M - $19M',
        notes: 'Sprinklers, detection, suppression systems'
      },
      {
        item: 'Professional Services',
        cost: '$8M - $35M',
        notes: 'Architecture, engineering, commissioning, legal, project management'
      },
      {
        item: 'Fiber Build-Out (if required)',
        cost: '$2M - $8M',
        notes: 'For sites outside Louisville/Northern Kentucky requiring carrier extensions. Louisville has existing fiber infrastructure.'
      }
    ],
    notes: 'Kentucky Business Investment (KBI) program offers sales tax exemptions on equipment and construction materials (6% state + local), saving $20M-$60M. Property tax moratoriums available through KEDFA. Western Kentucky TVA territory: 5-7 cents/kWh power (matching Tennessee) but requires fiber investment. Louisville KU/LGE territory: 7-9 cents/kWh but existing infrastructure. No state income tax on data center operations. Total cost of ownership competitive with Tennessee, lower than Virginia/Georgia.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '15-26 months from site acquisition to operations',
    phases: [
      { phase: 'Kentucky Cabinet for Economic Development Engagement', duration: '1-3 months' },
      { phase: 'TVA or KU/LGE Interconnection Application', duration: '9-15 months' },
      { phase: 'Kentucky DAQ Air Quality and KPDES Permits', duration: '4-8 months' },
      { phase: 'Kentucky Business Investment (KBI) Application', duration: '2-4 months' },
      { phase: 'KEDFA Incentive Package Negotiations', duration: '3-6 months' },
      { phase: 'Design and Engineering', duration: '5-9 months' },
      { phase: 'Construction', duration: '13-20 months' },
      { phase: 'Commissioning', duration: '2-4 months' }
    ],
    factors: ['TVA interconnection (western Kentucky) similar timeline to Tennessee: 9-15 months', 'KU/LGE interconnection (eastern Kentucky) comparable to Duke Energy: 10-16 months', 'Kentucky DAQ permitting straightforward: 4-8 months for air quality', 'Smaller market means hands-on state support but less contractor ecosystem', 'Tornado season March-May may affect construction scheduling'],
    criticalPath: ['Utility interconnection approval (TVA or KU/LGE)', 'Kentucky DAQ air quality permit', 'Building permit approval', 'Long-lead electrical equipment (transformers, generators)']
  },
  practicalTips: [
    'Western Kentucky TVA territory: 5-7 cents/kWh matching Tennessee (cheapest power in state)',
    'Louisville metro (KU/LGE): 7-9 cents/kWh but better infrastructure, workforce, fiber',
    'Kentucky Business Investment (KBI): sales tax exemption saves $20M-$60M on equipment/construction',
    'No state income tax on data center operations (Kentucky eliminated corporate income tax for qualifying manufacturers)',
    'Central U.S. location: 50% of population within 600 miles, 75% within 24-hour truck drive',
    'Engage Kentucky Cabinet for Economic Development early; smaller market = more personalized support',
    'Louisville UPS Worldport provides logistics expertise and industrial workforce pool',
    'Northern Kentucky benefits from Cincinnati metro spillover (fiber, workforce, lower costs)',
    'Design hybrid cooling: Kentucky Climate Zone 4A enables 30-40% air-side economizer hours',
    'Target PUE 1.25-1.35 (realistic for Kentucky mixed-humid climate)',
    'Budget enhanced tornado resistance (130-150 mph) for western/central Kentucky',
    'December 2021 Western Kentucky EF4 tornado demonstrated severe risk; N+2 generators recommended',
    'Kentucky coal legacy: abundant industrial sites with existing power infrastructure',
    'KEDFA offers customized incentive packages for major projects (tax increment financing, industrial revenue bonds)',
    'Leverage Kentucky bourbon/horse racing tourism for quality of life recruiting advantage'
  ],
  commonMistakes: [
    'Not understanding dual utility landscape: TVA west (cheap power, limited infrastructure) vs KU/LGE east (higher power, better infrastructure)',
    'Assuming Louisville has same fiber diversity as Nashville or Atlanta; requires carrier coordination',
    'Overlooking western Kentucky TVA access; same 5-7 cents/kWh rates as Tennessee',
    'Missing Kentucky Business Investment (KBI) sales tax exemption; saves $20M-$60M',
    'Ignoring tornado hardening in western Kentucky; December 2021 EF4 demonstrated catastrophic risk',
    'Not engaging Kentucky Cabinet for Economic Development early; hands-on support valuable in smaller market',
    'Underestimating contractor/vendor education needs; less established data center ecosystem than neighbors',
    'Choosing Lexington without justifying workforce/market; Louisville superior for most projects',
    'Missing KEDFA customized incentive opportunities; negotiate tax increment financing, industrial revenue bonds',
    'Not leveraging UPS Worldport logistics ecosystem in Louisville for workforce/supply chain advantages'
  ],
  faqs: [
    {
      question: 'Does Kentucky have TVA power access like Tennessee?',
      answer: 'Yes. TVA serves approximately 40 western Kentucky counties with same wholesale power structure as Tennessee (5-7 cents/kWh rates). Local distributors (municipalities and cooperatives) purchase from TVA and serve end customers. Eastern Kentucky and Louisville metro served by Kentucky Utilities/Louisville Gas & Electric (Duke Energy subsidiaries) at 7-9 cents/kWh. Trade-off: Western Kentucky cheapest power but less infrastructure/workforce; Louisville higher power but established ecosystem. Engage TVA Economic Development for western sites, KU/LGE Economic Development for eastern sites.',
      category: 'Utility Structure'
    },
    {
      question: 'What is Kentucky Business Investment (KBI) program?',
      answer: 'Kentucky\'s primary manufacturing incentive program. Data centers qualify as "manufacturing" for KBI benefits: (1) SALES TAX EXEMPTION on equipment and construction materials (6% state + local, saves $20M-$60M typical project), (2) PROPERTY TAX MORATORIUM up to 100% for 5-15 years negotiated through KEDFA, (3) UTILITY TAX EXEMPTION on electricity for manufacturing use, (4) WORKFORCE TRAINING grants through Kentucky Skills U, (5) NO STATE INCOME TAX on qualifying manufacturing operations. Application through Kentucky Cabinet for Economic Development. Requires minimum capital investment ($500K-$5M depending on county distress tier) and job creation (10-25 jobs minimum). Competitive vs Tennessee/Georgia but less generous than Georgia\'s $474M annual data center incentives. However, western Kentucky TVA power (5-7 cents/kWh) + KBI sales tax exemption + no income tax = very competitive TCO.',
      category: 'Economic Development'
    },
    {
      question: 'How does Louisville compare to Nashville for data centers?',
      answer: 'LOUISVILLE ADVANTAGES: (1) UPS Worldport global air hub provides logistics expertise and 24/7 operations workforce, (2) Ohio River access for water resources, (3) Lower costs: land 20-30% cheaper, labor 15-25% lower wages, (4) Less competition (Nashville crowded with Google/Meta), (5) Central location equally distant to major markets. NASHVILLE ADVANTAGES: (1) Better fiber infrastructure (more carriers, lower latency to major markets), (2) Larger tech workforce (Vanderbilt, Tennessee State universities), (3) Established data center ecosystem (vendors, contractors), (4) Slightly better air-side economizer potential (higher elevation, lower humidity). POWER: Nashville 5-7 cents/kWh (TVA via Nashville Electric Service). Louisville 7-9 cents/kWh (KU/LGE). CONCLUSION: Louisville 15-20% lower TCO than Nashville but requires more groundwork (fiber build-outs, vendor education). Nashville better for hyperscale requiring maximum fiber diversity. Louisville ideal for disaster recovery, enterprise, or cost-sensitive cloud workloads.',
      category: 'Market Comparison'
    },
    {
      question: 'What was the December 2021 Western Kentucky tornado?',
      answer: 'December 10-11, 2021: EF4 tornado (peak winds 190 mph) traveled 165+ miles across western Kentucky, deadliest U.S. tornado in decade. 80+ deaths, $4B+ damage. Struck Mayfield, Bowling Green, other western Kentucky communities. Demonstrated catastrophic tornado risk in Kentucky\'s tornado alley. IMPLICATIONS FOR DATA CENTERS: (1) Western Kentucky (TVA territory with cheapest 5-7 cent power) has HIGHEST tornado risk, (2) Design for 130-150 mph wind resistance (exceeds standard IBC 90-110 mph), (3) Deploy N+2 generator redundancy (tornado caused multi-day grid outages), (4) Impact-resistant roofing/cladding critical, (5) Property insurance covers tornado damage (premiums 1-2% of insured value), (6) Consider Northern Kentucky (Cincinnati metro) or Louisville with lower tornado frequency if risk-averse. Cost: Enhanced hardening adds $5M-$15M but reduces insurance premiums and damage risk. Tornado risk MANAGEABLE with proper engineering, similar to Tennessee Nashville region.',
      category: 'Risk Management'
    },
    {
      question: 'Why is Kentucky less established as a data center market?',
      answer: 'Kentucky smaller data center market than neighbors (Tennessee Google/Meta, Ohio Facebook/AWS, Virginia hyperscale) due to: (1) Geographic positioning: major fiber routes bypass Kentucky (Chicago-Atlanta east, Memphis-Indianapolis west), (2) Later to market: Tennessee and Ohio aggressively recruited data centers earlier with TVA/cheap power messaging, (3) Dual utility split: TVA west/KU-LGE east creates confusion vs Tennessee\'s clear TVA advantage, (4) Limited hyperscale validation: No Google/Meta/Amazon facilities yet to prove market, (5) Smaller tech ecosystem: Louisville logistics-focused, Lexington university-focused, less data center contractor base. HOWEVER, this creates OPPORTUNITY: (1) Less competition = more personalized state support, (2) Lower land costs (not bid up like Nashville), (3) Hungry local officials willing to negotiate aggressive incentives, (4) First-mover advantages building ecosystem, (5) Same fundamental advantages as Tennessee (cheap TVA power west, no income tax, central location, right-to-work) without the hype. Kentucky = Tennessee 5-10 years ago before Google/Meta arrived.',
      category: 'Market Overview'
    }
  ],
  tags: ['kentucky', 'louisville', 'tva', 'ku-lge', 'cheap-power', 'no-income-tax', 'kbi-program', 'tornado-risk'],
  lastUpdated: '2026-01-07',
  contributors: ['Kentucky Data Center Market Research 2026', 'Kentucky Cabinet for Economic Development']
}];
