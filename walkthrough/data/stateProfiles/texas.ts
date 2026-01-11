import { StateProfile } from '../../types/stateProfile';

export const TEXAS_PROFILE: StateProfile = {
  stateId: 'texas',
  displayName: 'Texas',
  region: 'southwest',
  lastUpdated: '2025-01',

  // ============================================================================
  // EXECUTIVE SUMMARY
  // ============================================================================
  summary: {
    strengths: [
      'Second-largest US data center market with established ecosystem (DFW, San Antonio, Austin, Houston)',
      'Competitive electricity costs ($30-50/MWh average) in deregulated ERCOT market',
      'No state income tax, right-to-work laws, business-friendly regulatory climate',
      'Abundant land availability across multiple metros',
      'Strong renewable energy access (30+ GW wind, 15+ GW solar)',
      'Robust local incentive programs (Chapter 380/381) despite Chapter 313 expiration',
    ],
    challenges: [
      'ERCOT grid reliability concerns after Winter Storm Uri (Feb 2021)',
      'Severe water scarcity, especially Central/West Texas (groundwater permit required)',
      'Extreme heat (100°F+ summers) increases cooling costs and reduces efficiency',
      'Chapter 313 tax incentive expired Dec 2022 - must negotiate local replacements',
      'ERCOT interconnection queue backlogs (18-36 months for large projects)',
      'Energy price volatility - real-time prices can spike to $5,000-9,000/MWh',
    ],
    bottomLine: 'Texas remains highly competitive for data centers but requires careful risk mitigation for grid reliability, water scarcity, and post-Chapter 313 incentive negotiations.',
    overallRating: 'good',
  },

  // ============================================================================
  // ENGINEERING
  // ============================================================================
  engineering: {
    grid: {
      operator: 'ERCOT (Electric Reliability Council of Texas)',
      characteristics: [
        'Isolated grid - no interconnection with Eastern/Western grids',
        'Deregulated energy-only market (no capacity payments)',
        'Manages 90% of Texas electric load',
        'Competitive wholesale pricing but extreme price volatility',
        '30+ GW wind and 15+ GW solar integrated',
      ],
      interconnectionTimeline: '12-24 months (screening, feasibility, impact studies)',
      interconnectionCostRange: '$10M-80M depending on location and required network upgrades',
      reliabilityNotes: 'Winter Storm Uri (Feb 2021) caused widespread grid collapse. N+2 generator redundancy and 14-day fuel storage now industry standard.',
    },
    powerAvailability: 'Generally available but queue backlogs for large loads (>100 MW). Engage Oncor, CenterPoint, or AEP Texas 12-18 months before target COD. Summer peak demand exceeds 85 GW with narrow reserve margins.',
    climate: {
      summerHigh: '95-105°F',
      winterLow: '30-45°F (but extreme cold events possible)',
      humidity: 'Low inland (DFW, Austin), high coastal (Houston)',
      freeCoolingPotential: 'Limited - approximately 2,000-3,000 hours/year',
      designDayTemp: '105°F+ recommended for cooling system sizing',
    },
    water: {
      availability: 'scarce',
      sources: ['Groundwater (aquifers)', 'Surface water (rivers/lakes)', 'Municipal supply', 'Recycled water'],
      regulatoryBodies: ['Edwards Aquifer Authority (San Antonio region)', 'Groundwater Conservation Districts (statewide)', 'TCEQ (surface water rights)'],
      constraints: [
        'Edwards Aquifer has strict pumping limits',
        'Many groundwater districts require production permits with annual caps',
        'Multi-year droughts common - Colorado River, Rio Grande oversubscribed',
        'Water-intensive cooling (evaporative) faces sustainability scrutiny',
      ],
      costNotes: 'Municipal water rates escalating. Budget $500K-2M/year for 100MW facility. Recycled water available in San Antonio at reduced rates.',
    },
    seismicZone: 'Low risk - Texas is seismically stable',
    naturalDisasters: [
      'Winter storms (grid collapse risk - Uri 2021)',
      'Hurricanes (Houston/coastal areas)',
      'Tornadoes (moderate risk, less severe than Oklahoma)',
      'Extreme heat waves (operational stress)',
      'Drought (water availability impact)',
    ],
    stateSpecificCodes: [
      {
        name: 'TCEQ Air Quality Standards',
        citation: '30 TAC Chapter 116',
        description: 'Air emissions standards for stationary sources including backup generators >50 HP',
        url: 'https://www.tceq.texas.gov/airquality/rules',
      },
      {
        name: 'Texas Water Code - Groundwater Districts',
        citation: 'TX Water Code Chapter 36',
        description: 'Governs groundwater conservation districts and production permits',
        url: 'https://statutes.capitol.texas.gov/Docs/WA/htm/WA.36.htm',
      },
      {
        name: 'ERCOT Operating Guides',
        citation: 'ERCOT Nodal Operating Guides',
        description: 'Mandatory requirements for all load resources >1 MW connecting to ERCOT',
        url: 'http://www.ercot.com/mktrules/guides',
      },
    ],
    keyConsiderations: [
      'Design for N+2 generator redundancy with 14-day fuel storage (post-Uri standard)',
      'Winterize all outdoor equipment - cold weather fuel additives, generator heating',
      'Oversize cooling for 105°F+ design days',
      'Prioritize air-cooled or hybrid cooling to minimize water consumption',
      'Consider onsite solar + storage to reduce grid dependence during price spikes',
    ],
  },

  // ============================================================================
  // LEGAL / REGULATORY
  // ============================================================================
  legal: {
    permits: [
      {
        name: 'ERCOT Interconnection Agreement',
        agency: 'ERCOT',
        trigger: 'Any facility >1 MW connecting to grid',
        timeline: '12-24 months',
        cost: '$50K-500K for studies; $10M-80M for network upgrades',
        required: true,
      },
      {
        name: 'TCEQ Air Quality Permit',
        agency: 'Texas Commission on Environmental Quality',
        trigger: 'Backup generators >50 HP',
        timeline: '6-9 months',
        cost: '$50K-150K',
        required: true,
      },
      {
        name: 'TPDES Water Discharge Permit',
        agency: 'TCEQ',
        trigger: 'Cooling tower blowdown or wastewater discharge',
        timeline: '4-6 months',
        cost: '$25K-75K',
        required: true,
      },
      {
        name: 'Groundwater Production Permit',
        agency: 'Local Groundwater Conservation District',
        trigger: 'Groundwater use for cooling',
        timeline: '3-12 months (varies by district)',
        cost: '$10K-50K application; ongoing fees',
        required: true,
      },
      {
        name: 'Stormwater Permit (SWPPP)',
        agency: 'TCEQ',
        trigger: 'Construction disturbing >1 acre',
        timeline: '2-4 weeks',
        cost: '$5K-15K',
        required: true,
      },
      {
        name: 'Local Building Permits',
        agency: 'City/County',
        trigger: 'All construction',
        timeline: '3-6 months',
        cost: 'Varies by jurisdiction',
        required: true,
      },
    ],
    agencies: [
      {
        name: 'Electric Reliability Council of Texas',
        abbreviation: 'ERCOT',
        jurisdiction: 'Grid operations, interconnection, wholesale market',
        website: 'http://www.ercot.com',
        phone: '512-225-7000',
      },
      {
        name: 'Texas Commission on Environmental Quality',
        abbreviation: 'TCEQ',
        jurisdiction: 'Air quality, water discharge, hazardous waste',
        website: 'https://www.tceq.texas.gov',
        phone: '512-239-1000',
      },
      {
        name: 'Edwards Aquifer Authority',
        abbreviation: 'EAA',
        jurisdiction: 'Groundwater permits in San Antonio region',
        website: 'https://www.edwardsaquifer.org',
        phone: '210-222-2204',
      },
      {
        name: 'Public Utility Commission of Texas',
        abbreviation: 'PUCT',
        jurisdiction: 'Utility regulation, rate oversight',
        website: 'https://www.puc.texas.gov',
        phone: '512-936-7000',
      },
    ],
    legislation: [
      {
        name: 'Chapter 313 Expiration',
        citation: 'TX Tax Code Chapter 313',
        effectiveDate: 'December 31, 2022 (expired)',
        impact: 'Major property tax abatement program eliminated. Was saving data centers $100M-200M+ over project lifetimes.',
        keyProvisions: [
          'Program provided 10-year property tax limitations for qualifying projects',
          'No replacement at state level - must negotiate local Chapter 380/381 deals',
          'Existing agreements honored through their terms',
        ],
        isRecent: true,
      },
      {
        name: 'ERCOT Weatherization Requirements',
        citation: 'PUCT Rules (post-Uri reforms)',
        effectiveDate: '2021-2022',
        impact: 'Mandatory weatherization for critical infrastructure including data centers.',
        keyProvisions: [
          'Cold weather preparedness plans required',
          'Generator winterization mandated',
          'Penalties for non-compliance during weather events',
        ],
        isRecent: true,
      },
    ],
    environmentalRequirements: [
      'Air permits required for generators >50 HP (most data centers)',
      'Prevention of Significant Deterioration (PSD) permit if >250 tons/year emissions',
      'Water discharge permits for cooling tower blowdown',
      'Stormwater management plan for construction',
      'Hazardous waste registration if storing >1,000 lbs diesel fuel',
    ],
    overallPermitTimeline: '6-12 months for environmental permits; 12-24 months for ERCOT interconnection (can run in parallel)',
    complianceNotes: [
      'TCEQ permits may require public comment periods - adds 3-6 months if triggered',
      'Groundwater permits vary dramatically by district - some have multi-year backlogs',
      'Local permitting timelines vary by jurisdiction - Fort Worth faster than Austin',
      'Environmental consultant licensed in Texas (PE or QEP) recommended',
    ],
  },

  // ============================================================================
  // FINANCE / INCENTIVES
  // ============================================================================
  finance: {
    taxIncentives: [
      {
        name: 'Texas Data Center Sales Tax Exemption',
        type: 'sales_tax',
        benefit: 'Exemption from 6.25% state sales tax on qualifying equipment and electricity',
        requirements: [
          'Minimum $250 million capital investment',
          'Create at least 10 qualifying jobs',
          'Apply to Texas Comptroller for certification',
        ],
        duration: 'Ongoing while requirements met',
        estimatedValue: '$50M+ on equipment purchases for hyperscale facility',
        active: true,
      },
      {
        name: 'Chapter 380 Agreements (Cities)',
        type: 'rebate',
        benefit: 'Sales tax rebates, development grants, infrastructure support',
        requirements: [
          'Negotiated with individual cities',
          'Typically requires job creation and investment commitments',
          'Performance milestones required',
        ],
        duration: '5-15 years typical',
        estimatedValue: '$10M-50M depending on project size and negotiation',
        active: true,
        recentChanges: 'Increased importance after Chapter 313 expiration',
      },
      {
        name: 'Chapter 381 Agreements (Counties)',
        type: 'property_tax',
        benefit: 'Property tax abatements up to 75-90% for 10 years',
        requirements: [
          'Negotiated with individual counties',
          'Investment and job creation commitments',
          'Annual compliance reporting',
        ],
        duration: '10 years typical',
        estimatedValue: '$30M-100M over 10 years for large facility',
        active: true,
        recentChanges: 'Primary replacement for Chapter 313 at local level',
      },
      {
        name: 'Tax Increment Financing (TIF) / Reinvestment Zones',
        type: 'other',
        benefit: 'Property tax increment funds infrastructure improvements',
        requirements: ['Located in designated reinvestment zone', 'Typically large-scale projects'],
        duration: 'Project-specific',
        estimatedValue: '$5M-20M in infrastructure support',
        active: true,
      },
    ],
    propertyTaxNotes: 'Texas has no state income tax but relatively high property taxes (2-3% of assessed value). Personal property (equipment) is taxable in Texas unless exempted. Chapter 381 abatements critical for reducing property tax burden.',
    costDifferentials: [
      {
        category: 'Land (per acre)',
        stateCost: 'DFW: $100K-200K | San Antonio: $50K-100K | Austin: $200K-400K | Houston: $75K-150K',
        comparison: 'Northern Virginia: $500K-1M+',
        notes: 'Texas offers significant land cost advantage vs. established markets',
      },
      {
        category: 'Electricity ($/MWh)',
        stateCost: '$30-70/MWh (highly variable)',
        comparison: 'National average: $60-80/MWh',
        notes: 'ERCOT prices volatile - can spike to $5,000-9,000/MWh during scarcity. Budget conservatively.',
      },
      {
        category: 'Water',
        stateCost: '$500K-2M/year for 100MW evaporative cooling',
        comparison: 'Varies by region',
        notes: 'Water costs escalating in Texas. Air-cooled systems avoid this but increase electricity use.',
      },
      {
        category: 'Construction labor',
        stateCost: '10-20% below coastal markets',
        comparison: 'California: 30-50% higher',
        notes: 'Right-to-work state with competitive labor costs',
      },
    ],
    financialConsiderations: [
      'Model electricity costs conservatively ($50-70/MWh) to account for ERCOT volatility',
      'Long-term renewable PPAs ($25-35/MWh wind, $20-30/MWh solar) hedge price risk',
      'Network upgrade costs highly variable ($10M-80M) - get estimates early',
      'Water infrastructure and rights can add $5M-20M to project costs',
      'Incentive negotiations take 3-6 months - start early in parallel with permitting',
    ],
    exampleCalculation: 'Example: 100MW facility, $500M capex\n- Chapter 381 (75% abatement, 10 years): ~$40M savings\n- Chapter 380 (sales tax rebate): ~$10M\n- Data Center Sales Tax Exemption (equipment): ~$30M\n- Total incentive value: ~$80M\n- Without Chapter 313, this is ~$50-100M less than pre-2023 projects',
  },

  // ============================================================================
  // SITE SELECTION
  // ============================================================================
  siteSelection: {
    majorMetros: [
      {
        name: 'Dallas-Fort Worth (DFW)',
        pros: [
          'Largest Texas market with 1+ GW capacity',
          'Best fiber connectivity and network density',
          'Deepest talent pool and established ecosystem',
          'QTS, CyrusOne, DataBank, EdgeCore presence',
          'Fort Worth offers strong Chapter 381 programs',
        ],
        cons: [
          'Higher land costs than other Texas metros',
          'Grid congestion in some areas',
          'Most competitive market - harder to differentiate',
        ],
        landCostPerAcre: '$100,000 - $200,000',
        fiberConnectivity: 'excellent',
        existingOperators: ['QTS', 'CyrusOne', 'DataBank', 'EdgeCore', 'Digital Realty'],
      },
      {
        name: 'San Antonio',
        pros: [
          'Lowest land costs of major Texas metros',
          'Aggressive economic development incentives',
          'Recycled water programs (SAWS) reduce water risk',
          'Growing market with Facebook/Meta mega-campus',
          'Military/government IT adjacency',
        ],
        cons: [
          'Smaller talent pool than DFW',
          'Less fiber diversity',
          'Edwards Aquifer restrictions on groundwater',
        ],
        landCostPerAcre: '$50,000 - $100,000',
        fiberConnectivity: 'good',
        existingOperators: ['Meta/Facebook', 'Microsoft', 'Rackspace'],
      },
      {
        name: 'Austin',
        pros: [
          'Tech ecosystem and skilled workforce',
          'Strong renewable energy access',
          'Corporate presence (Tesla, Apple, Google, Meta)',
          'Quality of life attracts talent',
        ],
        cons: [
          'Most expensive Texas land',
          'Higher labor costs',
          'Grid constraints in some areas',
          'Water scarcity concerns',
        ],
        landCostPerAcre: '$200,000 - $400,000',
        fiberConnectivity: 'excellent',
        existingOperators: ['Apple', 'Google', 'Meta', 'Oracle'],
      },
      {
        name: 'Houston',
        pros: [
          'Cheapest electricity (energy industry infrastructure)',
          'Industrial land availability',
          'Oil & gas / energy sector IT demand',
          'Port access for equipment delivery',
        ],
        cons: [
          'Coastal humidity challenges cooling efficiency',
          'Hurricane risk',
          'Lower fiber density than DFW',
          'Less established data center ecosystem',
        ],
        landCostPerAcre: '$75,000 - $150,000',
        fiberConnectivity: 'good',
        existingOperators: ['CyrusOne', 'DataBank', 'H5 Data Centers'],
      },
    ],
    connectivityOverview: 'Texas benefits from major fiber routes connecting coasts. DFW is a primary interconnection hub. San Antonio and Austin have good connectivity. Houston connects to Latin America.',
    laborMarket: 'Right-to-work state with growing tech workforce. DFW and Austin have strongest talent pools. Competitive wages below coastal markets. Oil & gas industry provides electrical/mechanical trades talent.',
    keyContacts: [
      {
        role: 'State Economic Development',
        organization: 'Texas Economic Development & Tourism Office',
        purpose: 'State-level site selection support, incentive coordination',
        contactType: 'authority',
        contactInfo: {
          website: 'https://gov.texas.gov/business',
          phone: '512-463-2000',
        },
      },
      {
        role: 'DFW Utility',
        organization: 'Oncor Electric Delivery',
        purpose: 'Transmission/distribution utility for DFW area, interconnection services',
        contactType: 'utility',
        contactInfo: {
          website: 'https://www.oncor.com',
          phone: '888-313-6862',
        },
      },
      {
        role: 'Houston Utility',
        organization: 'CenterPoint Energy',
        purpose: 'Transmission/distribution utility for Houston metro',
        contactType: 'utility',
        contactInfo: {
          website: 'https://www.centerpointenergy.com',
          phone: '713-207-2700',
        },
      },
      {
        role: 'Fort Worth Economic Development',
        organization: 'City of Fort Worth Economic Development',
        purpose: 'Chapter 380 negotiations, local permitting support',
        contactType: 'authority',
        contactInfo: {
          website: 'https://fortworthtexas.gov/departments/economic-development',
          phone: '817-392-2461',
        },
      },
      {
        role: 'San Antonio Water Utility',
        organization: 'San Antonio Water System (SAWS)',
        purpose: 'Water service including recycled water for cooling',
        contactType: 'utility',
        contactInfo: {
          website: 'https://www.saws.org',
          phone: '210-704-7297',
        },
      },
    ],
    tips: [
      'Engage transmission owner (Oncor, CenterPoint, AEP) before site acquisition to identify interconnection costs',
      'Verify water availability before finalizing site - groundwater permits can take 12+ months',
      'Target jurisdictions with established data center incentive programs (Tarrant County, Hays County)',
      'Consider sites near existing substations to minimize network upgrade costs',
      'Factor in 5-year incentive negotiation cycle - local deals require relationship building',
    ],
  },

  // ============================================================================
  // OPERATIONS
  // ============================================================================
  operations: {
    climateAdvantages: [
      'Winter months (Nov-Feb) allow some free cooling',
      'Low humidity inland (DFW, Austin, San Antonio) improves cooling efficiency',
      'Abundant solar potential for onsite generation',
    ],
    disasterRisks: [
      {
        type: 'Winter storms / Grid collapse',
        level: 'high',
        mitigation: 'N+2 generators, 14-day fuel storage, winterization required',
      },
      {
        type: 'Extreme heat',
        level: 'high',
        mitigation: 'Oversize cooling systems, design for 105°F+',
      },
      {
        type: 'Hurricanes (Houston)',
        level: 'moderate',
        mitigation: 'Wind-rated construction, flood zone avoidance',
      },
      {
        type: 'Tornadoes',
        level: 'moderate',
        mitigation: 'Reinforced construction, weather monitoring',
      },
      {
        type: 'Drought (water supply)',
        level: 'high',
        mitigation: 'Air-cooled systems, recycled water agreements',
      },
    ],
    workforce: [
      {
        role: 'Data Center Technician',
        salaryRange: '$55,000 - $75,000',
        availability: 'adequate',
      },
      {
        role: 'Facilities Engineer',
        salaryRange: '$80,000 - $110,000',
        availability: 'adequate',
      },
      {
        role: 'Electrician',
        salaryRange: '$60,000 - $85,000',
        availability: 'abundant',
      },
      {
        role: 'HVAC Technician',
        salaryRange: '$50,000 - $70,000',
        availability: 'abundant',
      },
    ],
    trainingPrograms: [
      'Austin Community College - Data Center Operations program',
      'Lone Star College (Houston) - IT Infrastructure programs',
      'Dallas College - Critical Facilities Management',
      'Texas State Technical College - Electrical and HVAC programs',
    ],
    laborLawNotes: 'Texas is a right-to-work state prohibiting mandatory union membership. This reduces labor costs and increases workforce flexibility. Strong non-compete enforcement.',
    operationalConsiderations: [
      'Schedule major maintenance outside summer peak (June-September) to avoid ERCOT grid stress',
      'Maintain fuel supply contracts with cold-weather additives for winter operations',
      'Implement water conservation measures - recycling, high-cycle cooling towers',
      'Consider demand response program participation for ERCOT revenue opportunities',
      'Plan for extended generator runtime scenarios (multiple days) during grid events',
    ],
  },
};
