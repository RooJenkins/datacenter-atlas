import { WalkthroughCheckpoint } from '../../../../types/index';

export const LOUISIANA_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'louisiana-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Louisiana',
  estimatedDuration: '16-28 months for full project lifecycle',
  overview: `Louisiana presents a mixed data center market combining competitive industrial electricity rates from Entergy Louisiana, aggressive economic development incentives through LED FastStart and Louisiana Economic Development, strategic Gulf Coast location with fiber landing stations, and New Orleans as an emerging Southeast technology hub. The state offers compelling advantages including industrial power rates optimized for Louisiana's petrochemical heritage (among lowest in Southeast for large loads), sales tax exemptions on data center equipment and electricity, workforce training through LED FastStart (nation's top-ranked program), right-to-work labor laws, and growing technology ecosystem in New Orleans driven by post-Katrina entrepreneurship. However, Louisiana faces significant challenges: extreme hurricane risk along Gulf Coast requiring costly hardening and creating operational vulnerability, political instability and fiscal challenges creating uncertainty, limited fiber infrastructure outside New Orleans/Baton Rouge corridor, smaller technical workforce than Texas or Georgia markets, and perception issues regarding business climate and corruption. The state's petrochemical/oil & gas industrial base provides robust electrical infrastructure but also creates competition for industrial rates and workforce. Louisiana Economic Development provides strong support, but hurricane risk and political environment create persistent headwinds. Best suited for projects prioritizing industrial power rates, Gulf Coast positioning, or New Orleans technology ecosystem, with realistic assessment of weather risk and mitigation costs.`,
  objectives: [
    'Navigate Louisiana Economic Development incentives including sales tax exemptions and LED FastStart',
    'Leverage Entergy Louisiana industrial rates optimized for heavy industrial loads',
    'Understand extreme hurricane risk and required mitigation measures',
    'Assess New Orleans technology ecosystem and fiber landing station positioning',
    'Comply with Louisiana environmental regulations and coastal zone management',
    'Address limited technical workforce outside New Orleans/Baton Rouge markets',
    'Manage political and fiscal instability creating business climate uncertainty',
    'Determine if Louisiana advantages justify hurricane risk and market constraints'
  ],
  requiredDocuments: [
    {
      name: 'Louisiana Economic Development Incentive Application',
      description: 'Application for state tax incentives including sales tax exemptions on equipment and electricity. LED coordinates incentive packages.',
      required: false
    },
    {
      name: 'LED FastStart Workforce Training Application',
      description: 'Application for workforce training through Louisiana Economic Development FastStart program. Nation\'s #1 ranked state workforce training program.',
      required: false
    },
    {
      name: 'Entergy Louisiana Service Agreement',
      description: 'Electrical service agreement with Entergy Louisiana. Industrial rates competitive for large loads. Coastal facilities require hurricane preparedness.',
      required: true
    },
    {
      name: 'Parish Business License and Zoning Approval',
      description: 'Local business license and zoning compliance. Louisiana uses parish (county) system. Requirements vary by location.',
      required: true
    },
    {
      name: 'Louisiana Department of Environmental Quality Air Permit',
      description: 'Air quality permit from LDEQ for emergency backup generators. Louisiana has industrial air quality program.',
      required: true
    },
    {
      name: 'Louisiana Stormwater Management Permit',
      description: 'LPDES (Louisiana Pollutant Discharge Elimination System) permit for construction activities.',
      required: true
    },
    {
      name: 'Coastal Use Permit (if applicable)',
      description: 'Required for facilities in Louisiana Coastal Zone. Administered by Department of Natural Resources Office of Coastal Management.',
      required: false
    },
    {
      name: 'Building Permit',
      description: 'Local building permit under Louisiana State Uniform Construction Code. Hurricane wind and flood design required for coastal locations.',
      required: true
    }
  ],
  technicalStandards: [
    {
      title: 'Louisiana Sales Tax Exemption for Data Centers',
      version: 'La. R.S. 47:301(13)(l) and 47:305.61',
      reference: 'Louisiana Revised Statutes Title 47',
      summary: 'Sales tax exemption on computer equipment, electricity, and natural gas for qualifying data centers meeting investment and job thresholds.',
      organization: 'Louisiana Economic Development',
      mandatory: false
    },
    {
      title: 'LED FastStart Workforce Training',
      version: '2026',
      reference: 'Louisiana Economic Development Program',
      summary: 'Nation\'s #1 ranked state workforce training program. Customized training for new and expanding businesses at no cost.',
      organization: 'Louisiana Economic Development',
      mandatory: false
    },
    {
      title: 'Louisiana Air Emissions Regulations',
      version: 'LAC 33:III',
      reference: 'Louisiana Administrative Code Title 33, Part III',
      summary: 'Air quality standards for stationary sources. Louisiana industrial focus creates robust permitting framework.',
      organization: 'Louisiana Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'Louisiana Water Pollution Control Law',
      version: 'La. R.S. 30:2001 et seq.',
      reference: 'Louisiana Revised Statutes Title 30',
      summary: 'Stormwater and wastewater discharge permitting through LPDES program.',
      organization: 'Louisiana Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'Louisiana Coastal Zone Management Program',
      version: 'La. R.S. 49:214.21 et seq.',
      reference: 'Louisiana Revised Statutes Title 49',
      summary: 'Coastal use permitting for facilities in designated coastal zone. Consistency review required.',
      organization: 'Louisiana Department of Natural Resources',
      mandatory: false
    },
    {
      title: 'Louisiana State Uniform Construction Code',
      version: '2018 International Building Code',
      reference: 'La. R.S. 40:1730.21 et seq.',
      summary: 'State building code based on IBC with Louisiana amendments. Hurricane wind loads and flood design critical for coastal areas.',
      organization: 'Louisiana State Uniform Construction Code Council',
      mandatory: true
    },
    {
      title: 'Entergy Louisiana Economic Development Rates',
      version: '2026',
      reference: 'Louisiana PSC Approved Tariffs',
      summary: 'Industrial electricity rates for large customers. Louisiana rates competitive due to industrial load heritage.',
      organization: 'Entergy Louisiana',
      mandatory: false
    }
  ],
  risks: [
    {
      title: 'Extreme Hurricane Risk',
      description: 'Louisiana Gulf Coast experiences frequent direct hurricane impacts. Katrina (2005), Rita (2005), Gustav (2008), Isaac (2012), Laura (2020), Ida (2021) demonstrate destructive potential. Storm surge, extreme winds, flooding, prolonged outages create operational vulnerability. Most significant Louisiana data center risk.',
      likelihood: 'high',
      impact: 'critical',
      category: 'operational',
      mitigations: [
        'Site selection INLAND (Baton Rouge corridor) vs coastal areas strongly preferred',
        'If coastal location required: design to Category 4-5 hurricane standards',
        'Elevate critical equipment above 500-year flood levels',
        'Harden generator fuel supply and cooling infrastructure against wind damage',
        'Implement comprehensive hurricane preparedness and evacuation procedures',
        'Ensure weeks of fuel storage for extended grid outages (Ida: 2+ weeks)',
        'Redundant connectivity routes (fiber diversity) for storm damage resilience',
        'Comprehensive insurance including named storm, flood, business interruption',
        'Consider avoiding Louisiana entirely if hurricane risk unacceptable'
      ],
      costImpact: '$10M-$40M coastal hardening; $5M-$15M Baton Rouge hardening; 15-25% insurance premium vs inland markets'
    },
    {
      title: 'Political Instability and Fiscal Challenges',
      description: 'Louisiana has history of political instability, corruption investigations, and fiscal crises. State budget challenges create uncertainty for incentive programs. Frequent changes in economic development policy. Infrastructure investment (roads, levees) chronically underfunded.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'regulatory',
      mitigations: [
        'Structure incentive agreements with contractual protection against policy changes',
        'Diversify business case beyond state incentives; assume programs may change',
        'Build political relationships across parties and administrations',
        'Engage Louisiana Association of Business and Industry (LABI) for advocacy',
        'Monitor state fiscal situation and legislative sessions for incentive threats',
        'Consider projects less dependent on long-term state commitments',
        'Work with LED to structure ironclad agreements'
      ],
      costImpact: 'Risk of incentive program changes or elimination; political uncertainty'
    },
    {
      title: 'Limited Fiber Infrastructure Outside New Orleans/Baton Rouge',
      description: 'While New Orleans has Gulf Coast fiber landing stations and reasonable metro fiber, Louisiana outside New Orleans/Baton Rouge corridor has limited infrastructure. Long-haul routes generally bypass Louisiana for Texas (Dallas, Houston) or Georgia (Atlanta).',
      likelihood: 'medium',
      impact: 'medium',
      category: 'technical',
      mitigations: [
        'Focus on New Orleans or Baton Rouge for best fiber connectivity',
        'Leverage New Orleans Gulf Coast fiber landing stations for international routes',
        'Engage AT&T, Lumen, Cox, regional carriers for route planning',
        'Budget for fiber extensions if selecting secondary Louisiana markets',
        'Consider hybrid architectures if bandwidth requirements moderate',
        'Work with LED on broadband expansion initiatives',
        'New Orleans positioning between Houston and Atlanta provides routing options'
      ],
      costImpact: '$2M-$10M for fiber routes outside primary markets'
    },
    {
      title: 'Smaller Technical Workforce Than Texas/Georgia',
      description: 'Louisiana technical workforce smaller than competing markets. Tulane, LSU, UNO produce engineering/CS graduates but smaller volume than Texas or Georgia universities. Post-Katrina brain drain reduced available talent. Oil & gas/petrochemical industries compete for technical workers.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Focus on New Orleans for best access to technical talent pool',
        'Partner with Tulane, LSU, University of New Orleans for workforce pipeline',
        'Leverage LED FastStart (#1 ranked program) for customized training',
        'Recruit from Houston (Texas), Birmingham, Atlanta markets',
        'Offer competitive compensation to attract/retain talent (15-25% premium)',
        'Emphasize New Orleans quality of life and cultural advantages',
        'Develop relationships with Louisiana technical college system'
      ],
      costImpact: '$500K-$2M annually in recruitment and premium compensation'
    },
    {
      title: 'Entergy Louisiana Rate Increases and Grid Resilience',
      description: 'Entergy Louisiana seeking rate increases to fund hurricane recovery costs (Ida, Laura) and grid hardening. Electricity represents 75% of data center operating expenses. Hurricane-related outages create operational risk. Grid infrastructure aging and vulnerable.',
      likelihood: 'medium',
      impact: 'high',
      category: 'financial',
      mitigations: [
        'Negotiate long-term power purchase agreements locking favorable rates',
        'Secure economic development rate commitments for initial contract period',
        'Implement aggressive energy efficiency to reduce consumption',
        'Design for extended generator operation (weeks) during hurricane outages',
        'Consider on-site solar to hedge against rate increases and provide resilience',
        'Budget 8-12% annual power cost escalation through 2028',
        'Engage with Louisiana PSC proceedings on rate design'
      ],
      costImpact: '$3M-$10M annually in increased electricity costs for 35MW facility; hurricane outage operational risk'
    }
  ],
  detailedContent: `
# Data Center Development in Louisiana: Industrial Power Meets Hurricane Risk

Louisiana offers competitive industrial electricity rates, LED FastStart workforce training, and Gulf Coast positioning, but extreme hurricane risk and political instability create significant challenges. Baton Rouge corridor recommended over coastal locations.

**Key Advantages**: Entergy Louisiana industrial rates (6.5-8.5 cents/kWh), sales tax exemption on equipment/electricity, LED FastStart #1 workforce training, New Orleans technology ecosystem.

**Critical Challenges**: Hurricane risk (Katrina, Ida), political instability, limited fiber outside New Orleans/Baton Rouge, smaller technical workforce.

**Recommendation**: Baton Rouge corridor offers optimal Louisiana balance of connectivity, manageable hurricane risk, and competitive costs. Avoid coastal locations unless specific use case justifies extreme hardening costs ($20M-$40M+).
`,
  stepByStep: [],
  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Louisiana Economic Development',
      purpose: 'Primary state economic development agency. Administers LED FastStart (#1 workforce training) and tax incentives.',
      contactType: 'authority',
      typicalEngagement: 'Incentive packages, LED FastStart training, site selection, permitting facilitation.',
      contactInfo: {
        website: 'https://www.opportunitylouisiana.com',
        phone: '225-342-3000'
      }
    },
    {
      role: 'Electric Utility',
      organization: 'Entergy Louisiana',
      purpose: 'Primary investor-owned utility serving southeastern Louisiana including New Orleans and Baton Rouge. Competitive industrial rates.',
      contactType: 'utility',
      typicalEngagement: 'Service applications, economic development rates, interconnection, hurricane preparedness.',
      contactInfo: {
        website: 'https://www.entergy-louisiana.com',
        phone: '800-968-8243'
      }
    },
    {
      role: 'Environmental Regulation',
      organization: 'Louisiana Department of Environmental Quality',
      purpose: 'State environmental agency issuing air quality, stormwater, and water permits. Industrial permitting expertise.',
      contactType: 'authority',
      typicalEngagement: 'Environmental permit applications, compliance monitoring.',
      contactInfo: {
        website: 'https://www.deq.louisiana.gov',
        phone: '225-219-3953'
      }
    }
  ],
  estimatedCosts: {
    total: '$220M - $850M depending on scale and location',
    breakdown: [
      {
        item: 'Land Acquisition',
        cost: '$3M - $25M',
        notes: 'Baton Rouge $100K-$350K/acre; New Orleans $200K-$600K/acre'
      },
      {
        item: 'Hurricane Hardening Premium',
        cost: '$10M - $40M',
        notes: 'Coastal: $20M-$40M; Baton Rouge: $5M-$15M'
      },
      {
        item: 'Building Shell',
        cost: '$85M - $380M',
        notes: '25-85MW facility; hurricane design adds 20-35% coastal, 10-20% inland'
      },
      {
        item: 'Electrical Infrastructure',
        cost: '$32M - $220M',
        notes: 'Extended-run generators, massive fuel storage for hurricane outages'
      }
    ],
    notes: 'Hurricane hardening adds 20-35% coastal, 10-20% Baton Rouge. Sales tax exemptions on equipment/electricity provide savings.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '16-28 months from site acquisition to operations',
    phases: [
      { phase: 'LED Engagement and Site Selection', duration: '2-4 months' },
      { phase: 'Design and Engineering', duration: '5-10 months (hurricane design complexity)' },
      { phase: 'Construction', duration: '12-22 months (hurricane construction standards)' }
    ],
    factors: ['Hurricane design extends timelines 15-25%', 'Avoid hurricane season construction (June-November)'],
    criticalPath: ['Hurricane hardening design', 'Entergy service agreement', 'Construction']
  },
  practicalTips: [
    'Baton Rouge corridor strongly recommended over coastal Louisiana',
    'Design for WEEKS of generator operation; Ida demonstrated 2+ week outages',
    'LED FastStart #1 workforce training is significant Louisiana advantage',
    'Entergy industrial rates competitive (6.5-8.5 cents/kWh)',
    'Hurricane hardening adds 20-35% coastal, 10-20% Baton Rouge to costs',
    'Sales tax exemption on equipment AND electricity unique advantage',
    'All Louisiana locations face hurricane risk; coastal catastrophic, inland manageable'
  ],
  commonMistakes: [
    'Underestimating hurricane risk; coastal requires $20M-$40M+ hardening',
    'Not designing for extended (weeks) generator operation',
    'Selecting coastal location without realistic hardening assessment',
    'Missing LED FastStart opportunity; #1 program is advantage',
    'Overlooking Baton Rouge corridor; optimal Louisiana location'
  ],
  faqs: [
    {
      question: 'Should we consider coastal Louisiana for a data center?',
      answer: 'Coastal Louisiana faces extreme hurricane risk. Katrina, Ida demonstrated catastrophic potential. Hardening costs $20M-$40M+. **Recommendation**: Avoid coastal Louisiana unless specific advantages absolutely require it. Baton Rouge corridor 60 miles inland offers better risk profile ($5M-$15M hardening) while maintaining Louisiana advantages.',
      category: 'Risk Management'
    },
    {
      question: 'What makes LED FastStart valuable?',
      answer: 'LED FastStart is nation\'s #1 ranked workforce training program. Provides customized curriculum, recruitment, training delivery at NO COST to employer. Saves $500K-$2M typical and accelerates workforce ramp-up.',
      category: 'Workforce'
    }
  ],
  tags: ['louisiana', 'new-orleans', 'baton-rouge', 'entergy', 'led-faststart', 'hurricane-risk', 'industrial-rates'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Code', 'Louisiana Market Research 2026']
}];
