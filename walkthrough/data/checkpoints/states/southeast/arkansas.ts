import { WalkthroughCheckpoint } from '../../../../types/index';

export const ARKANSAS_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'arkansas-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Arkansas',
  estimatedDuration: '14-26 months for full project lifecycle',
  overview: `Arkansas represents an emerging secondary data center market in the Southeast/Southwest corridor, offering competitive advantages including Entergy Arkansas industrial electricity rates, aggressive economic development incentives through Arkansas Economic Development Commission, exceptionally low operating costs (land, labor, taxes), growing Northwest Arkansas technology hub anchored by Walmart headquarters, right-to-work business environment, and strategic central US positioning. The state provides data center sales tax exemptions, investment tax credits, and workforce training support. Northwest Arkansas (Bentonville/Fayetteville) has developed a sophisticated business ecosystem driven by Walmart, Tyson Foods, and J.B. Hunt, with University of Arkansas providing engineering talent and the region experiencing rapid population growth and infrastructure investment. Little Rock offers traditional capital city advantages with lower costs. However, Arkansas faces market challenges: limited fiber infrastructure outside Northwest Arkansas corridor, small established data center presence with minimal market validation, smaller technical workforce than Texas or Georgia markets, and tornado risk requiring facility hardening. The state lacks hyperscale deployments and extensive vendor ecosystem but offers compelling total cost of ownership for projects prioritizing low costs, central US location, and growing Northwest Arkansas business community. Arkansas Economic Development Commission provides strong support, but realistic assessment of market size and infrastructure gaps essential. Best suited for enterprises seeking cost optimization, disaster recovery deployments, or companies with existing Walmart/Northwest Arkansas relationships.`,
  objectives: [
    'Navigate Arkansas Economic Development Commission incentives and data center programs',
    'Leverage Entergy Arkansas competitive industrial electricity rates',
    'Understand Northwest Arkansas technology ecosystem driven by Walmart presence',
    'Capitalize on exceptionally low operating costs vs primary markets',
    'Comply with business-friendly Arkansas regulatory environment',
    'Address limited fiber infrastructure and connectivity planning requirements',
    'Assess growing market vs established Georgia/Texas alternatives',
    'Manage tornado risk and severe weather hardening requirements'
  ],
  requiredDocuments: [
    {
      name: 'Arkansas Economic Development Commission Incentive Application',
      description: 'Application for state tax incentives including data center sales tax exemption and investment tax credits. AEDC coordinates packages.',
      required: false
    },
    {
      name: 'Arkansas Data Center Sales Tax Exemption Certificate',
      description: 'Certificate for sales tax exemption on data center equipment and electricity under Arkansas Code § 26-52-442.',
      required: false
    },
    {
      name: 'Entergy Arkansas Service Agreement',
      description: 'Electrical service agreement with Entergy Arkansas. Industrial rates competitive. Economic development rates available.',
      required: true
    },
    {
      name: 'County Business License and Zoning Approval',
      description: 'Local business license and zoning compliance. Arkansas counties generally business-friendly and streamlined.',
      required: true
    },
    {
      name: 'Arkansas Department of Environmental Quality Air Permit',
      description: 'Air quality permit from ADEQ for emergency backup generators.',
      required: true
    },
    {
      name: 'Arkansas Stormwater Management Permit',
      description: 'NPDES permit for construction activities disturbing 1+ acre.',
      required: true
    },
    {
      name: 'Building Permit',
      description: 'Local building permit under Arkansas Building Code. Tornado design requirements for structural hardening.',
      required: true
    }
  ],
  technicalStandards: [
    {
      title: 'Arkansas Data Center Sales Tax Exemption',
      version: 'Arkansas Code § 26-52-442',
      reference: 'Arkansas Code Annotated Title 26',
      summary: 'Sales tax exemption on computer equipment, software, and electricity for qualifying data centers meeting investment thresholds.',
      organization: 'Arkansas Economic Development Commission',
      mandatory: false
    },
    {
      title: 'Arkansas Investment Tax Credit',
      version: 'Arkansas Code § 26-51-506',
      reference: 'Arkansas Code Annotated Title 26',
      summary: 'Income tax credits for qualifying capital investments in Arkansas.',
      organization: 'Arkansas Economic Development Commission',
      mandatory: false
    },
    {
      title: 'Arkansas Air Pollution Control Regulations',
      version: 'APC&EC Reg. 18',
      reference: 'Arkansas Pollution Control and Ecology Commission Regulation 18',
      summary: 'Air emissions standards for stationary sources including data center emergency generators.',
      organization: 'Arkansas Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'Arkansas Building Code',
      version: '2018 International Building Code',
      reference: 'Arkansas Fire Prevention Code Commission',
      summary: 'State building code based on IBC. Tornado design requirements.',
      organization: 'Arkansas Fire Prevention Code Commission',
      mandatory: true
    },
    {
      title: 'Entergy Arkansas Economic Development Rates',
      version: '2026',
      reference: 'Arkansas PSC Approved Tariffs',
      summary: 'Industrial electricity rates for large customers. Economic development pricing for qualifying projects.',
      organization: 'Entergy Arkansas',
      mandatory: false
    }
  ],
  risks: [
    {
      title: 'Limited Fiber Infrastructure Outside Northwest Arkansas',
      description: 'Northwest Arkansas has improving fiber connectivity due to Walmart and business presence. Little Rock has moderate infrastructure. Rural Arkansas limited. Long-haul fiber routes generally bypass Arkansas for Dallas, Memphis, Kansas City hubs.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'technical',
      mitigations: [
        'Focus on Northwest Arkansas for best fiber connectivity and ecosystem',
        'Engage AT&T, Lumen, Windstream, Cox for route planning and extensions',
        'Budget $2M-$10M for fiber builds connecting to Dallas or Memphis hubs',
        'Leverage Walmart presence driving Northwest Arkansas infrastructure investment',
        'Work with AEDC on broadband expansion initiatives'
      ],
      costImpact: '$2M-$10M fiber infrastructure investment outside primary corridors'
    },
    {
      title: 'Small Data Center Market with Limited Validation',
      description: 'Arkansas has minimal established data center presence. No significant hyperscale deployments. Limited vendor ecosystem and specialized contractors. Market validation primarily Walmart internal infrastructure.',
      likelihood: 'high',
      impact: 'low',
      category: 'market',
      mitigations: [
        'Position as emerging market with cost advantages and growing Northwest Arkansas ecosystem',
        'Emphasize Walmart headquarters validation of Northwest Arkansas infrastructure',
        'Accept Memphis, Tulsa, Dallas contractors will travel',
        'Target cost-conscious enterprises and disaster recovery vs hyperscale',
        'Engage AEDC for political and business community support'
      ],
      costImpact: 'Higher contractor costs due to travel; limited competitive bidding'
    },
    {
      title: 'Tornado and Severe Weather Risk',
      description: 'Arkansas experiences significant tornado activity as part of Dixie Alley. April 2011 and March 2023 tornado outbreaks demonstrated destructive potential. Facility hardening required.',
      likelihood: 'medium',
      impact: 'medium',
      category: 'operational',
      mitigations: [
        'Design facilities to FEMA safe room standards for tornado resistance',
        'Implement advanced weather monitoring and alert systems',
        'Reinforce critical infrastructure against wind damage',
        'Ensure adequate insurance coverage for severe weather'
      ],
      costImpact: '$3M-$12M enhanced structural design and weather hardening'
    }
  ],
  detailedContent: `
# Data Center Development in Arkansas: The Emerging Central Market

Arkansas offers emerging data center market with low costs, competitive electricity, and growing Northwest Arkansas business ecosystem. Walmart headquarters validates infrastructure adequacy.

**Key Advantages**: 30-50% cost savings vs Dallas/Atlanta, Entergy Arkansas competitive rates (6.5-8.5 cents/kWh), sales tax exemption on equipment/electricity, Northwest Arkansas Walmart ecosystem, central US location.

**Critical Challenges**: Limited fiber outside Northwest Arkansas, no hyperscale validation, smaller technical workforce, tornado risk.

**Recommendation**: Northwest Arkansas strongly preferred over Little Rock. Walmart presence demonstrates infrastructure for Fortune 500 operations. Position as cost optimization and disaster recovery alternative to primary markets.
`,
  stepByStep: [],
  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Arkansas Economic Development Commission',
      purpose: 'Primary state economic development agency. Coordinates incentives, site selection, and business support.',
      contactType: 'authority',
      typicalEngagement: 'Tax incentive applications, site selection, workforce training coordination.',
      contactInfo: {
        website: 'https://www.arkansasedc.com',
        phone: '501-682-1121'
      }
    },
    {
      role: 'Electric Utility',
      organization: 'Entergy Arkansas',
      purpose: 'Primary investor-owned utility serving most of Arkansas. Competitive industrial rates and economic development focus.',
      contactType: 'utility',
      typicalEngagement: 'Service applications, economic development rates, interconnection.',
      contactInfo: {
        website: 'https://www.entergy-arkansas.com',
        phone: '800-368-3749'
      }
    },
    {
      role: 'Northwest Arkansas Economic Development',
      organization: 'Northwest Arkansas Council',
      purpose: 'Regional economic development organization for Northwest Arkansas. Strong business community support.',
      contactType: 'authority',
      typicalEngagement: 'Site selection, regional incentives, business community connections.',
      contactInfo: {
        website: 'https://www.nwacouncil.org',
        phone: '479-927-1000'
      }
    }
  ],
  estimatedCosts: {
    total: '$180M - $750M depending on scale',
    breakdown: [
      {
        item: 'Land Acquisition',
        cost: '$2M - $18M',
        notes: 'Northwest Arkansas $150K-$400K/acre; Little Rock $80K-$250K/acre'
      },
      {
        item: 'Fiber Connectivity',
        cost: '$1M - $10M',
        notes: 'Routes to Dallas/Memphis hubs if needed'
      },
      {
        item: 'Building Shell',
        cost: '$75M - $340M',
        notes: 'Tornado hardening increases costs 8-15%'
      },
      {
        item: 'Electrical Infrastructure',
        cost: '$28M - $190M',
        notes: 'Entergy interconnection, distribution, UPS, generators'
      }
    ],
    notes: 'Arkansas offers 30-50% lower total costs vs Dallas/Atlanta. Sales tax exemption on equipment/electricity. Tornado hardening adds 8-15%.',
    currency: 'USD',
    lastUpdated: '2026-01'
  },
  timeline: {
    total: '14-26 months from site acquisition to operations',
    phases: [
      { phase: 'AEDC Engagement and Site Selection', duration: '2-4 months' },
      { phase: 'Design and Engineering', duration: '4-8 months' },
      { phase: 'Construction', duration: '10-18 months' }
    ],
    factors: ['Arkansas permitting streamlined', 'Business-friendly environment'],
    criticalPath: ['Fiber route planning', 'Entergy service agreement', 'Construction']
  },
  practicalTips: [
    'Northwest Arkansas strongly recommended; Walmart ecosystem validation',
    'Emphasize 30-50% cost savings vs Dallas/Atlanta in business case',
    'Tornado hardening essential; budget 8-15% structural premium',
    'Entergy Arkansas competitive rates (6.5-8.5 cents/kWh)',
    'Fiber connectivity requires planning; budget $2M-$10M for routes',
    'University of Arkansas primary workforce pipeline',
    'Position as cost optimization/disaster recovery vs hyperscale'
  ],
  commonMistakes: [
    'Underestimating tornado hardening costs; 8-15% premium required',
    'Selecting Little Rock over Northwest Arkansas; Walmart ecosystem superior',
    'Not engaging AEDC early; state support valuable',
    'Missing sales tax exemption on electricity',
    'Underbudgeting fiber connectivity; $2M-$10M outside primary corridors'
  ],
  faqs: [
    {
      question: 'Why Northwest Arkansas vs Little Rock?',
      answer: 'Northwest Arkansas offers Walmart world headquarters validation, Fortune 500 ecosystem, University of Arkansas, best fiber connectivity, quality of life advantages. Little Rock has capital city advantages and lower costs but less dynamic. Northwest Arkansas provides best infrastructure and talent while maintaining 30-50% cost savings vs Dallas/Atlanta.',
      category: 'Site Selection'
    },
    {
      question: 'How does Arkansas compare to Texas and Georgia?',
      answer: 'Arkansas offers 30-50% lower costs than Dallas/Texas or Atlanta/Georgia but smaller ecosystem. Texas/Georgia better for hyperscale. Arkansas best for cost optimization, disaster recovery, Walmart relationships, central US geographic diversity.',
      category: 'Market Comparison'
    }
  ],
  tags: ['arkansas', 'northwest-arkansas', 'bentonville', 'walmart', 'entergy', 'aedc', 'emerging-market', 'cost-optimization'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Code', 'Arkansas Market Research 2026']
}];
