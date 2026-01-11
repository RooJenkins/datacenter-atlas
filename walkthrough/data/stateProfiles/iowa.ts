import { StateProfile } from '../../types/stateProfile';

export const IOWA_PROFILE: StateProfile = {
  stateId: 'iowa',
  displayName: 'Iowa',
  region: 'midwest',
  lastUpdated: '2025-01',

  // ============================================================================
  // EXECUTIVE SUMMARY
  // ============================================================================
  summary: {
    strengths: [
      'National leader in wind energy (60%+ of electricity from wind)',
      'Among the nation\'s most generous data center tax incentives',
      'Exceptionally low electricity rates ($0.06-0.08/kWh industrial)',
      'Cold climate enables extensive free cooling (25-35% energy savings)',
      'Proven ecosystem: Google, Meta, Microsoft, Apple have invested ~$17B',
      'Low natural disaster risk compared to coastal or tornado alley states',
    ],
    challenges: [
      'HF 976 (2025) added time limits on electricity exemptions (10-15 years)',
      'New annual reporting requirements starting January 2026',
      'Prime sites near Council Bluffs and Des Moines increasingly scarce',
      'Limited talent pool - competition for skilled workers with major operators',
      'Political risk: incentive programs under increasing national scrutiny',
      'Wind intermittency requires grid backup or storage for 24/7 operations',
    ],
    bottomLine: 'Iowa remains one of the best US markets for renewable-powered data centers, but 2025 legislative changes require careful financial modeling around electricity exemption sunsets.',
    overallRating: 'excellent',
  },

  // ============================================================================
  // ENGINEERING
  // ============================================================================
  engineering: {
    grid: {
      operator: 'MISO (Midcontinent Independent System Operator)',
      characteristics: [
        '15-state regional grid with diverse generation mix',
        'Sophisticated renewable energy integration (leads nation in wind)',
        'Liquid wholesale power markets',
        '$22 billion transmission expansion approved (2025)',
        'Faster interconnection than PJM (Ohio) - typically 12-24 months',
      ],
      interconnectionTimeline: '12-24 months (feasibility, system impact, facilities studies)',
      interconnectionCostRange: '$20M-100M depending on location and capacity',
      reliabilityNotes: 'MISO grid is well-connected with robust transmission. Iowa benefits from MidAmerican\'s $10B+ wind investment and integrated backup.',
    },
    powerAvailability: 'Strong availability through MidAmerican Energy territory. Council Bluffs and Des Moines metro seeing clustering - engage early to identify capacity. Secondary markets (Cedar Rapids, Dubuque) have available capacity.',
    climate: {
      summerHigh: '82-88°F',
      winterLow: '10-20°F',
      humidity: 'Moderate (humid summers, dry winters)',
      freeCoolingPotential: 'Excellent - 5,000-6,000+ hours/year',
      designDayTemp: '95°F recommended for cooling system sizing',
    },
    water: {
      availability: 'abundant',
      sources: ['Municipal water systems', 'Groundwater (aquifers)', 'Missouri and Mississippi rivers'],
      regulatoryBodies: ['Iowa DNR'],
      constraints: [
        'Standard permits required but generally not a limiting factor',
        'Some local aquifers may have usage limits',
      ],
      costNotes: 'Water costs significantly lower than western states. Not typically a major project constraint.',
    },
    seismicZone: 'Very low risk - geologically stable',
    naturalDisasters: [
      'Tornadoes (moderate risk - not in most severe zone)',
      'Ice storms (occasional - affects power lines)',
      'Flooding (site-specific - avoid flood plains)',
      'Severe thunderstorms (seasonal)',
    ],
    stateSpecificCodes: [
      {
        name: 'Iowa Building Code',
        citation: 'Iowa Admin. Code 661-16',
        description: 'State building code based on IBC 2018, governs construction standards',
      },
      {
        name: 'Iowa Code Chapter 423 - Data Center Exemptions',
        citation: 'Iowa Code § 423.3(47)',
        description: 'Sales tax exemption requirements for data center equipment and energy',
        url: 'https://www.legis.iowa.gov/docs/code/423.pdf',
      },
    ],
    keyConsiderations: [
      'Design for economizer cooling - Iowa climate enables 5,000+ free cooling hours/year',
      'Size for 95°F design day (summer peaks rarely exceed this)',
      'Standard N+1 redundancy generally sufficient (no Uri-type grid events)',
      'Tornado-resistant construction recommended (EF3-capable)',
      'Wind power intermittency means grid backup needed for true 24/7 availability',
    ],
  },

  // ============================================================================
  // LEGAL / REGULATORY
  // ============================================================================
  legal: {
    permits: [
      {
        name: 'Iowa Data Center Registration',
        agency: 'Iowa Department of Revenue',
        trigger: 'All data centers claiming tax exemptions',
        timeline: 'Annual (due January 31)',
        cost: 'Administrative only',
        required: true,
      },
      {
        name: 'MISO Interconnection Agreement',
        agency: 'MISO',
        trigger: 'Facilities requiring significant power (typically >5 MW)',
        timeline: '12-24 months',
        cost: '$50K-500K for studies; $20M-100M for upgrades',
        required: true,
      },
      {
        name: 'Iowa DNR Air Quality Permit',
        agency: 'Iowa Department of Natural Resources',
        trigger: 'Backup generators',
        timeline: '3-6 months',
        cost: '$10K-50K',
        required: true,
      },
      {
        name: 'Stormwater Permit',
        agency: 'Iowa DNR',
        trigger: 'Construction disturbing >1 acre',
        timeline: '2-4 weeks',
        cost: '$5K-10K',
        required: true,
      },
      {
        name: 'Local Building Permits',
        agency: 'City/County',
        trigger: 'All construction',
        timeline: '2-4 months',
        cost: 'Varies by jurisdiction',
        required: true,
      },
    ],
    agencies: [
      {
        name: 'Iowa Department of Revenue',
        abbreviation: 'IDR',
        jurisdiction: 'Tax exemption certification, annual reporting',
        website: 'https://tax.iowa.gov',
        phone: '515-281-3114',
      },
      {
        name: 'Iowa Economic Development Authority',
        abbreviation: 'IEDA',
        jurisdiction: 'Site selection, incentive packaging, workforce development',
        website: 'https://www.iowaeda.com',
        phone: '515-725-3000',
      },
      {
        name: 'Iowa Department of Natural Resources',
        abbreviation: 'DNR',
        jurisdiction: 'Environmental permits (air, water, stormwater)',
        website: 'https://www.iowadnr.gov',
        phone: '515-725-8200',
      },
      {
        name: 'Midcontinent ISO',
        abbreviation: 'MISO',
        jurisdiction: 'Grid operations, transmission, interconnection',
        website: 'https://www.misoenergy.org',
        phone: '317-249-5400',
      },
    ],
    legislation: [
      {
        name: 'House File 976 (2025)',
        citation: 'HF 976',
        effectiveDate: 'June 6, 2025',
        impact: 'Created time limits on electricity/fuel tax exemptions and new reporting requirements. Major change from previously unlimited exemptions.',
        keyProvisions: [
          'Pre-June 2025 facilities: Unlimited electricity exemption (grandfathered)',
          'Post-June 2025 in cities >30,000 population: 10-year electricity exemption',
          'Post-June 2025 in cities <30,000 population: 15-year electricity exemption',
          'Equipment and construction materials exemption: Unlimited (no change)',
          'Tenants in data centers now eligible for exemptions',
          'Annual registration required by January 31 each year',
          'New exemption certificate format required from February 1, 2026',
        ],
        isRecent: true,
      },
    ],
    environmentalRequirements: [
      'Air quality permit for backup generators (Iowa DNR)',
      'Stormwater permit for construction >1 acre',
      'Water usage reporting (generally not restrictive)',
      'Minimal environmental hurdles compared to coastal states',
    ],
    overallPermitTimeline: '3-6 months for environmental permits; 12-24 months for MISO interconnection',
    complianceNotes: [
      'CRITICAL: Register with Iowa DOR by January 31, 2026 to maintain exemptions',
      'Annual reporting required - failure means losing exemption certificate',
      'Track all qualifying purchases meticulously for audit defense',
      'Electricity exemption time limit starts from facility operational date',
      'Iowa permitting is generally faster and simpler than coastal states',
    ],
  },

  // ============================================================================
  // FINANCE / INCENTIVES
  // ============================================================================
  finance: {
    taxIncentives: [
      {
        name: 'Data Center Sales Tax Exemption - Equipment',
        type: 'sales_tax',
        benefit: 'Exemption from 6% state sales tax on qualifying equipment, computers, cooling systems, electrical infrastructure',
        requirements: [
          'Minimum $1 million investment (lowest tier)',
          'Register with Iowa Department of Revenue',
          'Annual reporting compliance',
        ],
        duration: 'Unlimited (no sunset)',
        estimatedValue: '$30M-60M for hyperscale facility on equipment alone',
        active: true,
      },
      {
        name: 'Data Center Sales Tax Exemption - Construction Materials',
        type: 'sales_tax',
        benefit: 'Exemption from 6% sales tax on construction materials for data center buildings',
        requirements: ['Same as equipment exemption'],
        duration: 'Unlimited (no sunset)',
        estimatedValue: '$10M-20M for hyperscale facility',
        active: true,
      },
      {
        name: 'Data Center Sales Tax Exemption - Electricity',
        type: 'sales_tax',
        benefit: 'Exemption from 6% sales tax on electricity consumption',
        requirements: ['Same registration requirements', 'Time limits apply based on location and start date'],
        duration: '10 years (cities >30K pop) or 15 years (smaller cities) for post-June 2025 facilities. Unlimited for pre-June 2025.',
        estimatedValue: '$2.5-4M per year for 100MW facility (6% of ~$45M electricity)',
        active: true,
        recentChanges: 'HF 976 (2025) added time limits. Previously unlimited.',
      },
      {
        name: 'Data Center Sales Tax Exemption - Backup Fuel',
        type: 'sales_tax',
        benefit: 'Exemption from sales tax on diesel/natural gas for backup generators',
        requirements: ['Same as electricity exemption'],
        duration: 'Same time limits as electricity (10/15 years post-June 2025)',
        estimatedValue: '$100K-300K/year depending on testing frequency',
        active: true,
        recentChanges: 'HF 976 added time limits',
      },
      {
        name: 'Local Property Tax Abatement',
        type: 'property_tax',
        benefit: 'Negotiated property tax reductions on real property (buildings)',
        requirements: ['Negotiated with city/county', 'Investment and job commitments'],
        duration: '5-10 years typical',
        estimatedValue: '$5M-20M depending on facility size and negotiation',
        active: true,
      },
    ],
    propertyTaxNotes: 'Iowa does NOT tax personal property (equipment) - this is a major advantage. Only real property (land, buildings) is taxed. Equipment exemption is automatic, not requiring special application. Local abatements available for real property.',
    costDifferentials: [
      {
        category: 'Electricity ($/kWh)',
        stateCost: '$0.06-0.08/kWh industrial rate',
        comparison: 'National average: $0.08-0.12/kWh',
        notes: 'Among lowest rates in nation. Wind PPAs available at $0.02-0.035/kWh.',
      },
      {
        category: 'Land (per acre)',
        stateCost: 'Council Bluffs: $50K-100K | Des Moines metro: $40K-80K | Secondary markets: $20K-50K',
        comparison: 'Northern Virginia: $500K-1M+',
        notes: 'Significant land cost advantage. Prime sites increasingly scarce near established clusters.',
      },
      {
        category: 'Construction labor',
        stateCost: '20-30% below coastal markets',
        comparison: 'California: 40-60% higher',
        notes: 'Competitive labor costs, though skilled data center talent limited.',
      },
      {
        category: 'Cooling energy (annual)',
        stateCost: '25-35% lower than southern states',
        comparison: 'Texas: 25-35% higher cooling costs',
        notes: 'Cold climate free cooling provides major operational savings.',
      },
    ],
    financialConsiderations: [
      'Model two scenarios: 10-year vs 15-year electricity exemption based on site location',
      'For 100MW facility: $2.7M/year electricity sales tax after exemption expires',
      'NPV difference between large city (10yr) and small city (15yr): $5-8M',
      'Equipment exemption unlimited - front-load capital expenditures to maximize benefit',
      'Wind PPAs at $20-35/MWh lock in long-term cost advantage',
      'Budget $100-300K annually for compliance (staff, systems, professional services)',
    ],
    exampleCalculation: 'Example: 100MW facility in small city (<30K pop), post-June 2025\n- Equipment/construction exemption (unlimited): ~$40M saved\n- Electricity exemption (15 years @ $2.7M/yr): ~$40M saved\n- Years 16-25 electricity tax: ~$27M cost\n- Net exemption value: ~$53M NPV\n\nSame facility in large city (>30K pop):\n- Years 11-25 electricity tax: ~$40M cost\n- Net exemption value: ~$40M NPV\n- Small city advantage: ~$13M',
  },

  // ============================================================================
  // SITE SELECTION
  // ============================================================================
  siteSelection: {
    majorMetros: [
      {
        name: 'Council Bluffs',
        pros: [
          'Google\'s original Iowa campus - proven location',
          'Excellent fiber connectivity (major routes)',
          'MidAmerican Energy territory with renewable PPAs',
          'Established data center ecosystem and suppliers',
          'Close to Omaha labor market',
        ],
        cons: [
          'Prime sites largely claimed by Google and others',
          'City population >30K = only 10-year electricity exemption',
          'Land costs rising due to demand',
        ],
        landCostPerAcre: '$50,000 - $100,000',
        fiberConnectivity: 'excellent',
        existingOperators: ['Google'],
      },
      {
        name: 'Des Moines Metro (Altoona, West Des Moines, Ankeny)',
        pros: [
          'Meta and Microsoft campuses',
          'Largest Iowa labor market',
          'Good fiber connectivity',
          'State capital - political access',
          'Multiple site options across metro',
        ],
        cons: [
          'Most cities >30K population = 10-year electricity exemption',
          'Competition for sites with established operators',
          'Higher land costs than rural areas',
        ],
        landCostPerAcre: '$40,000 - $80,000',
        fiberConnectivity: 'excellent',
        existingOperators: ['Meta/Facebook', 'Microsoft', 'Apple'],
      },
      {
        name: 'Cedar Rapids',
        pros: [
          'Second-largest Iowa city with infrastructure',
          'Less competition than Des Moines/Council Bluffs',
          'Alliant Energy territory - alternative to MidAmerican',
          'Good transportation access (I-380)',
        ],
        cons: [
          'Population >30K = 10-year electricity exemption',
          'Less fiber diversity than Des Moines',
          'Smaller talent pool',
        ],
        landCostPerAcre: '$30,000 - $60,000',
        fiberConnectivity: 'good',
        existingOperators: [],
      },
      {
        name: 'Smaller Cities (<30K population)',
        pros: [
          '15-year electricity exemption (5 extra years vs large cities)',
          'Lower land costs',
          'Eager local economic development support',
          'Less competition for sites',
        ],
        cons: [
          'May require fiber buildout',
          'Limited local labor pool',
          'Less infrastructure',
          'Transmission upgrades may be needed',
        ],
        landCostPerAcre: '$20,000 - $50,000',
        fiberConnectivity: 'moderate',
        existingOperators: [],
      },
    ],
    connectivityOverview: 'Iowa benefits from major east-west fiber routes. Council Bluffs is a key interconnection point. Des Moines has multiple carrier presence. Secondary markets may require fiber extensions.',
    laborMarket: 'Limited data center talent pool due to market dominance by Google, Meta, Microsoft. Competitive hiring environment. Partner with community colleges for training pipelines. Remote operations capabilities increasingly important.',
    keyContacts: [
      {
        role: 'State Economic Development',
        organization: 'Iowa Economic Development Authority (IEDA)',
        purpose: 'Site selection, incentive packaging, confidential searches, workforce development',
        contactType: 'authority',
        contactInfo: {
          website: 'https://www.iowaeda.com',
          phone: '515-725-3000',
        },
      },
      {
        role: 'Tax Exemption Administration',
        organization: 'Iowa Department of Revenue',
        purpose: 'Data center registration, exemption certificates, compliance',
        contactType: 'authority',
        contactInfo: {
          website: 'https://tax.iowa.gov',
          phone: '515-281-3114',
        },
      },
      {
        role: 'Primary Utility',
        organization: 'MidAmerican Energy',
        purpose: 'Power service, renewable PPAs, interconnection for western Iowa',
        contactType: 'utility',
        contactInfo: {
          website: 'https://www.midamericanenergy.com',
          phone: '888-427-5632',
        },
      },
      {
        role: 'Alternative Utility',
        organization: 'Alliant Energy (Interstate Power & Light)',
        purpose: 'Power service for eastern Iowa (Cedar Rapids, Dubuque)',
        contactType: 'utility',
        contactInfo: {
          website: 'https://www.alliantenergy.com',
          phone: '800-255-4268',
        },
      },
      {
        role: 'Grid Operator',
        organization: 'MISO',
        purpose: 'Transmission planning, interconnection studies',
        contactType: 'authority',
        contactInfo: {
          website: 'https://www.misoenergy.org',
          phone: '317-249-5400',
        },
      },
    ],
    tips: [
      'Engage IEDA early - they provide confidential site selection support and have relationships with all local EDAs',
      'Evaluate 10-year vs 15-year exemption value when comparing sites in different city sizes',
      'MidAmerican territory preferred for renewable PPAs - they pioneered hyperscale wind deals',
      'Act fast on site acquisition - prime locations selling quickly to major operators',
      'Consider adaptive reuse of existing industrial facilities in secondary markets',
      'Budget for potential fiber extension costs in smaller cities',
    ],
  },

  // ============================================================================
  // OPERATIONS
  // ============================================================================
  operations: {
    climateAdvantages: [
      'Extensive free cooling potential - 5,000-6,000+ hours/year',
      'Cold winters reduce mechanical cooling load by 25-35%',
      'Lower PUE achievable (1.1-1.2) compared to hot climates (1.3-1.5)',
      'Reduced cooling infrastructure capital costs',
      'Lower humidity than coastal markets',
    ],
    disasterRisks: [
      {
        type: 'Tornadoes',
        level: 'moderate',
        mitigation: 'Reinforced construction (EF3-capable), weather monitoring systems',
      },
      {
        type: 'Ice storms',
        level: 'moderate',
        mitigation: 'Extended backup generator fuel storage, power line redundancy',
      },
      {
        type: 'Flooding',
        level: 'low',
        mitigation: 'Proper site selection - avoid flood plains, use FEMA maps',
      },
      {
        type: 'Severe thunderstorms',
        level: 'moderate',
        mitigation: 'Surge protection, UPS systems, generator backup',
      },
    ],
    workforce: [
      {
        role: 'Data Center Technician',
        salaryRange: '$45,000 - $65,000',
        availability: 'limited',
      },
      {
        role: 'Facilities Engineer',
        salaryRange: '$70,000 - $95,000',
        availability: 'limited',
      },
      {
        role: 'Electrician',
        salaryRange: '$50,000 - $70,000',
        availability: 'adequate',
      },
      {
        role: 'HVAC Technician',
        salaryRange: '$45,000 - $65,000',
        availability: 'adequate',
      },
    ],
    trainingPrograms: [
      'Iowa Western Community College (Council Bluffs) - IT and electrical programs',
      'Des Moines Area Community College (DMACC) - Technical training',
      'Kirkwood Community College (Cedar Rapids) - Industrial technology',
      'IEDA Workforce Development grants for customized training',
    ],
    laborLawNotes: 'Iowa is a right-to-work state. Pro-business labor environment. Non-compete agreements generally enforceable.',
    operationalConsiderations: [
      'Maximize economizer cooling hours - design for Iowa climate, not generic specs',
      'Wind power intermittency means maintaining robust grid connection for reliability',
      'Plan for ice storm scenarios - extended generator runtime capability',
      'Competition for skilled talent is fierce - budget for competitive compensation',
      'Remote monitoring/operations capabilities reduce on-site staffing needs',
      'Establish community college partnerships early for workforce pipeline',
    ],
  },
};
