import { WalkthroughCheckpoint } from '../../../../types/index';

export const WISCONSIN_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'wisconsin-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Wisconsin',
  estimatedDuration: '18-36 months',
  overview: `Wisconsin is rapidly emerging as a strategic Midwest data center destination, anchored by Microsoft's landmark $7 billion investment announced in 2025 for AI and cloud infrastructure development. The state offers a compelling combination of competitive electricity rates from We Energies and other utilities, access to the MISO grid, cool climate advantages for efficient operations, and strategic proximity to Chicago (90 miles from Milwaukee) providing fiber connectivity and market access. Wisconsin's metro markets—Milwaukee, Madison, and Green Bay—offer skilled technical workforces from the state's strong manufacturing and university base.

Microsoft's $7B commitment represents the largest private sector investment in Wisconsin history and signals the state's arrival as a premier data center market. The investment focuses on Mount Pleasant (Racine County) and Eau Claire regions, bringing thousands of construction jobs and permanent employment while transforming Wisconsin's economic development landscape. This announcement has catalyzed enhanced state support, with Wisconsin Economic Development Corporation (WEDC) prioritizing data center attraction and Governor Tony Evers committing to streamlined permitting and infrastructure investment.

Wisconsin's advantages include abundant Great Lakes water resources (though regulated under Great Lakes Compact), moderate electricity costs ($0.06-0.09/kWh from We Energies' diverse generation mix), cool northern climate enabling free cooling 6-8 months annually, and robust fiber infrastructure connecting Chicago-Minneapolis-Green Bay corridors. The state operates within MISO grid territory, offering access to diverse generation sources and potentially lower transmission costs than PJM markets. However, developers must navigate Great Lakes water withdrawal permitting, Wisconsin Public Service Commission regulatory processes, and community engagement in traditionally conservative fiscal communities.`,
  objectives: [
    'Understand Microsoft $7B investment impact on Wisconsin data center ecosystem and opportunities',
    'Navigate Wisconsin Economic Development Corporation (WEDC) incentive programs and site selection support',
    'Assess We Energies and other utility territories (WPS, Northern States Power) for optimal service',
    'Comply with Great Lakes Compact water withdrawal regulations through Wisconsin DNR',
    'Leverage cool climate and Great Lakes water access for energy-efficient cooling',
    'Understand MISO grid interconnection processes and capacity availability',
    'Engage with Milwaukee, Madison, and regional markets for site selection',
    'Navigate Wisconsin PSC regulatory approval for utility service agreements'
  ],
  requiredDocuments: [
    {
      name: 'WEDC Manufacturing and Agriculture Credit Application',
      description: 'Wisconsin Economic Development Corporation tax credit program for qualifying data center investments and job creation',
      required: true
    },
    {
      name: 'Wisconsin Department of Revenue Sales Tax Exemption Certificate',
      description: 'Sales tax exemption for manufacturing equipment and electricity under Wisconsin manufacturing provisions',
      required: true
    },
    {
      name: 'Wisconsin DNR Water Withdrawal Permit',
      description: 'Required for Great Lakes basin withdrawals exceeding 100,000 gallons/day under Great Lakes Compact',
      required: true
    },
    {
      name: 'Utility Service Agreement (We Energies, WPS, or NSP)',
      description: 'Power purchase agreement with serving utility including capacity commitments and economic development rates',
      required: true
    },
    {
      name: 'MISO Interconnection Service Agreement',
      description: 'Grid connection agreement with Midcontinent Independent System Operator for transmission access',
      required: true
    },
    {
      name: 'Wisconsin Public Service Commission Approval',
      description: 'PSC approval for large load service agreements and potentially custom rate structures',
      required: false
    },
    {
      name: 'Wisconsin DNR Air Quality Permits',
      description: 'Permits for backup generators and other air emission sources',
      required: true
    },
    {
      name: 'Local Tax Incremental Financing (TIF) Agreement',
      description: 'Local incentive program common in Wisconsin for economic development projects',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'Great Lakes-St. Lawrence River Basin Water Resources Compact',
      version: 'Public Law 110-342 (2008)',
      reference: 'GL-COMPACT',
      summary: 'Interstate compact governing water withdrawals from Great Lakes basin. Requires permits for withdrawals >100,000 gpd administered by Wisconsin DNR',
      url: 'https://www.greatlakescompact.org',
      organization: 'Great Lakes Governors Council',
      mandatory: true
    },
    {
      title: 'Wisconsin Administrative Code Tax 11.14 - Manufacturing Exemption',
      version: 'Current through 2025',
      reference: 'WI Admin Code Tax 11.14',
      summary: 'Sales and use tax exemption for manufacturing equipment including data center infrastructure qualifying as manufacturing',
      url: 'https://docs.legis.wisconsin.gov',
      organization: 'Wisconsin Department of Revenue',
      mandatory: true
    },
    {
      title: 'MISO Business Practice Manual 015 - Resource Adequacy',
      version: 'Revision 30 (2025)',
      reference: 'MISO-BPM-015',
      summary: 'Grid operator requirements for capacity planning and interconnection in MISO territory',
      url: 'https://www.misoenergy.org',
      organization: 'Midcontinent ISO',
      mandatory: true
    },
    {
      title: 'Wisconsin Commercial Building Code',
      version: 'SPS 361-366 (2023)',
      reference: 'WI-CBC-2023',
      summary: 'State commercial building code based on IBC with Wisconsin amendments',
      organization: 'Wisconsin Department of Safety and Professional Services',
      mandatory: true
    },
    {
      title: 'Wisconsin NR 812 - Water Supply Standards',
      version: 'Current',
      reference: 'WI Admin Code NR 812',
      summary: 'Water supply system standards and Great Lakes water withdrawal requirements',
      organization: 'Wisconsin Department of Natural Resources',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Great Lakes Water Withdrawal Permitting and Environmental Scrutiny',
      description: 'Wisconsin DNR strictly enforces Great Lakes Compact for withdrawals >100,000 gallons/day. Environmental groups and neighboring states monitor large water users closely. Public comment periods can face opposition.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Design closed-loop cooling systems targeting <100,000 gpd to avoid full permit',
        'Engage Wisconsin DNR Water Use Section early in site selection',
        'Prepare comprehensive water conservation and recycling plan',
        'Consider air-cooled or hybrid cooling in sensitive watersheds',
        'Budget 8-12 months for water permit if >100K gpd threshold',
        'Implement advanced water treatment for maximum reuse'
      ],
      category: 'regulatory',
      costImpact: '$5-20M in enhanced cooling systems; 6-12 month permitting delays'
    },
    {
      title: 'Wisconsin PSC Regulatory Oversight and Rate Approval',
      description: 'Wisconsin Public Service Commission has extensive jurisdiction over utility rates and large customer agreements. Custom rates for data centers require formal proceedings with consumer advocate intervention possible.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Engage We Energies or serving utility 18-24 months before target date',
        'Prepare economic impact analysis justifying customer benefits',
        'Work with Wisconsin energy counsel experienced in PSC proceedings',
        'Consider standard tariff rates initially to avoid PSC approval process',
        'Build PSC timeline (9-15 months) into project schedule if custom rates needed'
      ],
      category: 'regulatory',
      costImpact: '$3-12M in legal/consulting; 9-15 month approval delays'
    },
    {
      title: 'Competition from Microsoft $7B Investment for Sites and Resources',
      description: 'Microsoft\'s massive Wisconsin commitment creates competition for prime sites, utility capacity, construction resources, and state attention. Microsoft projects may receive preferential treatment.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Engage WEDC to understand Microsoft site pipeline and avoid conflicts',
        'Target secondary markets (Green Bay, Fox Cities) with less Microsoft presence',
        'Consider partnership opportunities with Microsoft suppliers/contractors',
        'Leverage Microsoft momentum for state political support',
        'Secure sites and utility commitments early before capacity constraints emerge'
      ],
      category: 'market',
      costImpact: 'Higher land/site costs; potential utility capacity constraints'
    },
    {
      title: 'Severe Winter Weather and Cold Climate Operational Challenges',
      description: 'Wisconsin winters feature sub-zero temperatures, heavy snow, and ice storms. While beneficial for cooling, extreme weather creates equipment stress and operational challenges.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Specify equipment rated for -20°F to -30°F operation',
        'Design robust freeze protection for all outdoor water systems',
        'Engineer for snow loads (50-60 psf in northern Wisconsin)',
        'Plan winter emergency access and snow removal protocols',
        'Budget enhanced weatherization and cold-climate equipment premium',
        'Schedule critical outdoor construction to avoid December-February'
      ],
      category: 'technical',
      costImpact: '$6-18M cold climate design premium; $500K-1M annual winter ops'
    },
    {
      title: 'Local Fiscal Conservatism and TIF Skepticism',
      description: 'Wisconsin municipalities have history of fiscal conservatism and scrutiny of tax incentives. Tax Incremental Financing (TIF) districts face public debate, especially when schools/services are underfunded.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Emphasize construction jobs and economic multiplier effects',
        'Partner with Wisconsin technical colleges on workforce training',
        'Offer community benefits: local hiring, infrastructure, education support',
        'Engage school districts early to address revenue concerns',
        'Work with WEDC to demonstrate statewide economic benefits',
        'Consider revenue-sharing arrangements with local governments'
      ],
      category: 'regulatory',
      costImpact: '$3-10M in community benefits; 3-9 month permitting delays if contentious'
    }
  ],
  detailedContent: `# Wisconsin Data Center Development: Comprehensive Guide

## Market Overview

Wisconsin's data center landscape transformed dramatically with Microsoft's January 2025 announcement of a $7 billion investment in AI and cloud infrastructure, the largest private sector commitment in state history. This catalytic investment establishes Wisconsin as a premier Midwest data center destination and signals strong corporate confidence in the state's infrastructure, workforce, and business climate.

### Key Market Drivers

**Microsoft $7 Billion AI Investment**: Microsoft's commitment focuses on Mount Pleasant (Racine County) south of Milwaukee and Eau Claire in northwestern Wisconsin. The investment targets AI model training and inference workloads requiring massive compute capacity, advanced cooling, and renewable energy integration. Microsoft's presence creates ecosystem effects: attracting suppliers, service providers, talent, and follow-on data center investments.

**Strategic Geography and Connectivity**: Wisconsin's location between Chicago (90 miles from Milwaukee) and Minneapolis-St. Paul creates natural fiber connectivity hub. Milwaukee, Madison, and Green Bay have strong telecom infrastructure with multiple carrier options. Latency to Chicago: 8-12ms; to Twin Cities: 10-15ms, enabling low-latency connectivity to major Midwest markets.

**Cool Climate and Great Lakes Water**: Wisconsin's northern latitude provides average annual temperatures of 44-48°F enabling extensive free cooling opportunities (6-8 months annually). Great Lakes access offers abundant water for cooling, though subject to Great Lakes Compact regulation requiring environmental compliance.

**Competitive Electricity Rates**: We Energies and other Wisconsin utilities offer competitive industrial rates ($0.06-0.09/kWh) supported by diverse generation mix (natural gas, coal transitioning to renewables, nuclear). MISO market access provides additional competitive opportunities.

**Strong Manufacturing Workforce Base**: Wisconsin's legacy in manufacturing, brewing, and precision industries provides skilled electrical, mechanical, and facilities talent transferable to data center operations. University of Wisconsin system and technical college network support workforce development.

## Utility Landscape

### We Energies

**Territory**: Southeastern Wisconsin including Milwaukee, Racine, Kenosha counties
**Customer Base**: 1.1 million electric customers
**Generation Mix**: Natural gas, coal (declining), renewable investments

**Data Center Strategy**: Actively pursuing data center customers through Economic Development team. Microsoft partnership demonstrates capacity and willingness to support hyperscale loads. We Energies offers customized rates and economic development programs.

**Renewable Programs**: We Power solar program and wind resources available for corporate PPAs

**Interconnection**: MISO process; typically 12-18 months for large loads

### Wisconsin Public Service (WPS)

**Territory**: Northeastern and central Wisconsin including Green Bay, Appleton, Oshkosh
**Ownership**: WEC Energy Group (same parent as We Energies)
**Customer Base**: 460,000 electric customers

**Advantages**: Less saturated than southeastern Wisconsin; strong industrial infrastructure; Green Bay market opportunities

### Northern States Power (Xcel Energy)

**Territory**: Northwestern Wisconsin including Eau Claire, St. Croix County
**Parent**: Xcel Energy (major data center utility in Minnesota)

**Data Center Experience**: Xcel has extensive data center experience in Twin Cities market; brings expertise to Wisconsin territory

### MISO Grid Operations

Wisconsin operates entirely within MISO, offering advantages over PJM territory:
- Typically lower interconnection costs ($20-70M vs $50-200M in PJM)
- 12-18 month timeline vs 24-36 months in congested PJM markets
- Diverse generation portfolio across 15-state footprint
- Competitive wholesale energy markets

## Microsoft Partnership and Ecosystem Impact

Microsoft's $7B Wisconsin investment creates unique dynamics:

**Ecosystem Development**: Suppliers, contractors, and service providers establishing Wisconsin presence to support Microsoft. Co-location and partnership opportunities emerging.

**Infrastructure Investment**: Utilities investing in grid capacity, fiber providers expanding networks, construction sector ramping capacity.

**Talent Pipeline**: Universities and technical colleges developing data center programs; Microsoft workforce initiatives creating trained talent pool.

**State Political Support**: Microsoft investment elevates data center sector in state priorities; enhanced WEDC support; streamlined permitting discussions.

**Strategic Considerations for Developers**:
- Engage WEDC to understand Microsoft site pipeline and avoid conflicts
- Explore partnership opportunities with Microsoft contractors
- Leverage Microsoft momentum for political support even for non-affiliated projects
- Consider supplier opportunities (construction, equipment, services)
- Target complementary markets (enterprise, colocation) rather than competing directly

## Tax Incentives and Economic Development

### Wisconsin Manufacturing and Agriculture Credit

Primary state tax incentive mechanism through WEDC:
- Tax credits for qualifying manufacturing investment and job creation
- Data centers can qualify as "manufacturing" under Wisconsin statutes
- Credits based on capital investment and payroll
- Typical value: $5-20M for major data center projects

### Sales Tax Exemption for Manufacturing Equipment

Wisconsin exempts manufacturing equipment from 5% state sales tax:
- Servers, storage, networking equipment qualify
- Cooling systems (chillers, CRAC units, towers)
- Electrical infrastructure (UPS, generators, switchgear)
- Must be used directly in qualifying operations

**Value**: For $500M facility, sales tax savings = $25M approximately

### Tax Incremental Financing (TIF)

Wisconsin's primary local incentive tool:
- Municipalities create TIF districts capturing property tax increment
- Funds used for infrastructure, site preparation, public improvements
- Requires detailed project plan and municipal approval
- Value varies but can offset 30-50% of site development costs

**Note**: TIF in Wisconsin faces more scrutiny than some states due to fiscal conservatism; community engagement critical

### WEDC Coordination and Support

Wisconsin Economic Development Corporation provides:
- Site selection assistance with confidential databases
- Incentive packaging combining state and local programs
- Utility and regulatory coordination
- Workforce development programs
- Direct engagement from Governor's office for strategic projects (>$100M investments)

## Environmental Permitting

### Great Lakes Water Withdrawal Permits

Wisconsin DNR administers Great Lakes Compact requirements:

**Thresholds**:
- <100,000 gpd: Registration with simple reporting
- >100,000 gpd: Full permit application with environmental review
- >1 million gpd: Additional scrutiny and public process

**Permit Requirements**:
- Water conservation plan with efficiency measures
- Environmental impact assessment
- Alternatives analysis (air cooling, water reuse, etc.)
- Ongoing monitoring and annual reporting

**Timeline**: 6-9 months for standard permits; 9-15 months if public controversy

**Best Practices**: Design for <100K gpd to avoid full permit process; closed-loop systems strongly preferred

### Air Quality Permits

Wisconsin DNR Air Management Program issues permits for:
- Backup diesel or natural gas generators
- Boilers and emergency equipment
- Minor source permits for most data centers

**Timeline**: 4-8 months
**Preference**: Natural gas generators easier to permit than diesel

### Stormwater and Wastewater

WPDES (Wisconsin Pollutant Discharge Elimination System) permits required for:
- Construction stormwater (>1 acre disturbance)
- Industrial stormwater discharge
- Process water discharge if applicable

## Site Selection Considerations

### Milwaukee Metropolitan Area

**Advantages**:
- We Energies service with proven hyperscale capacity (Microsoft partnership)
- Best fiber connectivity in state (Chicago proximity)
- Largest technical workforce (metro population 1.6M)
- Strong business services ecosystem

**Challenges**:
- Higher land costs ($80,000-200,000/acre)
- Microsoft site competition
- More complex local permitting across multiple jurisdictions

**Best For**: Enterprise data centers, AI/ML workloads, hyperscale colocation

### Madison Area

**Advantages**:
- State capital with government IT opportunities
- University of Wisconsin talent pipeline (engineering, computer science)
- Madison Gas & Electric service; good fiber connectivity
- Progressive sustainability culture aligns with corporate clean energy goals

**Challenges**:
- Land costs moderately high
- Smaller market than Milwaukee
- Local environmental scrutiny on water/energy use

**Best For**: Enterprise and academic research computing, sustainable facilities

### Green Bay / Fox Cities

**Advantages**:
- Wisconsin Public Service territory with available capacity
- Lower land costs ($40,000-100,000/acre)
- Strong manufacturing workforce base
- Less data center competition
- Good fiber connectivity (Milwaukee-Green Bay corridor)

**Challenges**:
- Smaller local market (Green Bay metro 320,000)
- Distance from Chicago (2+ hours)
- Colder winters than southern Wisconsin

**Best For**: Cost-conscious hyperscale, regional colocation

### Eau Claire / Northwestern Wisconsin

**Advantages**:
- Xcel Energy (NSP) service with Minnesota data center experience
- Microsoft $7B investment focus area
- Lowest land costs in state
- University of Wisconsin-Eau Claire talent
- Proximity to Twin Cities market

**Challenges**:
- Most remote from Chicago
- Smaller population base
- Coldest Wisconsin climate (enhanced winter costs)

**Best For**: Hyperscale benefiting from Microsoft ecosystem; renewable-focused facilities

## Workforce and Labor

### Construction Labor

Wisconsin has moderate union construction presence:
- Strong in Milwaukee/Madison; lighter in secondary markets
- IBEW (electrical), Plumbers/Pipefitters (mechanical), Operating Engineers common
- Prevailing wage may apply for projects with state incentives
- Labor climate generally cooperative for economic development

### Operations Talent

**Availability**: Growing data center workforce; Microsoft investment accelerating training programs

**Training Infrastructure**:
- Wisconsin Technical College System (16 campuses): data center technician programs
- University of Wisconsin (Madison, Milwaukee): engineering talent
- WEDC workforce development grants for customized training

**Salary Ranges** (Wisconsin):
- Data Center Manager: $80-115K
- Facilities Engineer: $65-90K
- HVAC Technician: $48-68K
- Network Engineer: $70-105K

## Renewable Energy Strategy

Wisconsin offers multiple clean energy pathways:

**Wind Power**:
- 900+ MW installed capacity with growth potential
- Eastern Wisconsin (Lake Michigan) and western areas have resources
- Corporate PPAs available through We Energies, WPS, Xcel programs

**Solar**:
- Growing solar development statewide
- On-site solar + storage increasingly cost-effective
- Community solar programs emerging

**Nuclear**:
- Point Beach Nuclear Plant (We Energies) provides carbon-free baseload
- Nuclear RECs available for carbon accounting

**Hydroelectric**:
- Northern Wisconsin has small hydro resources
- Limited but valuable for clean energy portfolio

**Utility Green Programs**:
- We Energies Energy for Tomorrow (renewable energy program)
- WPS and Xcel renewable tariffs for large customers
- Target 100% renewable matching through portfolio approach

## Microsoft Partnership Considerations

For developers interested in Microsoft ecosystem opportunities:

**Direct Partnership**: Contact Microsoft Azure for co-location or build-to-suit opportunities
**Supplier Relationships**: Construction, equipment, services needed for $7B buildout
**Site Coordination**: Work with WEDC to identify complementary (non-competing) locations
**Talent Sharing**: Partner on workforce development benefiting entire ecosystem
**Standards Alignment**: Design to Microsoft sustainability and security standards increases partnership potential

## Wisconsin PSC Considerations

Wisconsin Public Service Commission regulates utilities and may review:
- Large customer service agreements (>20MW loads)
- Custom rate structures outside standard tariffs
- Transmission cost allocation for major projects

**Process**:
- Utility files application with PSC
- Consumer advocates can intervene
- Public hearings for controversial matters
- Typical timeline: 9-15 months for complex proceedings

**Strategy**: Work closely with utility to structure agreements minimizing PSC controversy; standard tariffs avoid process.

## Permitting Timeline

**Total Project Duration**: 28-48 months from site identification to operations

**Site Selection and WEDC Engagement**: 1-3 months
**MISO Interconnection Process**: 12-18 months (CRITICAL PATH)
**Incentive Negotiations (WEDC, local TIF)**: 4-8 months
**Environmental Permitting (DNR)**: 6-12 months
**Wisconsin PSC Approval** (if needed): 9-15 months
**Local Approvals**: 3-6 months
**Construction**: 16-22 months (accounting for winter)
**Commissioning and Ramp-Up**: 4-8 months

## Cost Analysis: 100MW Wisconsin Facility

**Capital Costs**:
- Land (75-125 acres): $6-20M
- Building Shell (350,000 sf): $65-95M (cold climate design)
- Power Infrastructure: $85-135M
- Cooling Systems: $45-75M (Great Lakes water advantage)
- IT Infrastructure: $180-280M (customer-provided in colo)
- Grid Interconnection (MISO): $20-70M
- Soft Costs: $32-50M

**Total CapEx**: $433-725M

**Incentives**:
- Manufacturing/Agriculture Credit: $8-18M
- Sales Tax Exemption: $22-36M
- Local TIF: $15-50M (highly variable)

**Net Effective Cost**: $348-619M

**Annual OpEx**: $58-94M
- Electricity: $32-52M (competitive MISO rates)
- Personnel: $6-10M
- Maintenance: $8-13M
- Other: $12-19M

**Note**: Cool climate saves $3-7M annually vs southern states

## Keys to Success in Wisconsin

1. **Engage WEDC Early**: State economic development apparatus is professional and connected; leverage from day one

2. **Navigate Microsoft Relationship Thoughtfully**: Don't compete directly; find complementary opportunities

3. **Design for Great Lakes Compliance**: <100K gpd water usage avoids major permitting hurdle

4. **Leverage Cool Climate**: Free cooling 6-8 months/year = significant OpEx advantage

5. **Build Local Community Support**: Wisconsin fiscal conservatism requires authentic engagement on TIF and incentives

6. **Plan for MISO Success**: Grid interconnection relatively streamlined vs PJM but still critical path

7. **Target Right Market**: Milwaukee for connectivity/talent; Green Bay/Eau Claire for costs

8. **Develop Renewable Strategy**: Microsoft momentum creates clean energy expectations statewide`,
  stepByStep: [],
  keyContacts: [
    {
      role: 'Wisconsin Economic Development Corporation (WEDC)',
      organization: 'State of Wisconsin',
      purpose: 'Primary state economic development agency; incentives, site selection, project coordination',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project completion',
      contactInfo: {
        website: 'https://wedc.org',
        phone: '855-469-4249'
      }
    },
    {
      role: 'We Energies - Economic Development',
      organization: 'WEC Energy Group',
      purpose: 'Utility service for southeastern Wisconsin (Milwaukee area); grid interconnection',
      contactType: 'utility',
      typicalEngagement: 'Site feasibility through ongoing service',
      contactInfo: {
        website: 'https://www.we-energies.com',
        phone: '800-242-9137'
      }
    },
    {
      role: 'Wisconsin Public Service - Business Development',
      organization: 'WEC Energy Group',
      purpose: 'Utility for northeastern Wisconsin (Green Bay area)',
      contactType: 'utility',
      typicalEngagement: 'Power planning and service',
      contactInfo: {
        website: 'https://wisconsinpublicservice.com',
        phone: '800-450-7260'
      }
    },
    {
      role: 'MISO - Interconnection Services',
      organization: 'Midcontinent ISO',
      purpose: 'Grid operator; interconnection studies and transmission',
      contactType: 'utility',
      typicalEngagement: 'Interconnection process',
      contactInfo: {
        website: 'https://www.misoenergy.org',
        phone: '317-249-5400'
      }
    },
    {
      role: 'Wisconsin DNR - Water Use Section',
      organization: 'Department of Natural Resources',
      purpose: 'Great Lakes water withdrawal permits',
      contactType: 'authority',
      typicalEngagement: 'Water permit applications',
      contactInfo: {
        website: 'https://dnr.wisconsin.gov',
        phone: '608-266-2621'
      }
    },
    {
      role: 'Wisconsin Public Service Commission',
      organization: 'State of Wisconsin',
      purpose: 'Utility regulation; rate approvals',
      contactType: 'authority',
      typicalEngagement: 'Large load service agreements',
      contactInfo: {
        website: 'https://psc.wi.gov',
        phone: '608-266-5481'
      }
    }
  ],
  estimatedCosts: {
    total: '$433M-$725M for 100MW facility (before incentives); $348M-$619M net cost',
    breakdown: [
      {
        item: 'Land (75-125 acres)',
        cost: '$6M-$20M',
        notes: 'Lower in secondary markets; higher near Milwaukee'
      },
      {
        item: 'Building Shell (350,000 sf)',
        cost: '$65M-$95M',
        notes: 'Cold climate design; enhanced weatherization'
      },
      {
        item: 'Power Infrastructure',
        cost: '$85M-$135M',
        notes: 'Cold-weather equipment; N+1 redundancy'
      },
      {
        item: 'Cooling Systems',
        cost: '$45M-$75M',
        notes: 'Great Lakes water advantage; closed-loop preferred'
      },
      {
        item: 'IT Infrastructure',
        cost: '$180M-$280M',
        notes: 'Customer-provided in colocation'
      },
      {
        item: 'MISO Interconnection',
        cost: '$20M-$70M',
        notes: 'Lower than PJM; variable by location'
      },
      {
        item: 'Soft Costs',
        cost: '$32M-$50M',
        notes: 'Engineering, legal, permitting'
      }
    ],
    notes: 'Cool climate provides $3-7M annual OpEx savings vs southern states. MISO interconnection typically less than PJM markets.',
    currency: 'USD',
    lastUpdated: '2026-01-07'
  },
  timeline: {
    total: '28-48 months from site identification to operations',
    phases: [
      {
        phase: 'WEDC Engagement and Site Selection',
        duration: '1-3 months',
        notes: 'State support accelerates process'
      },
      {
        phase: 'MISO Interconnection',
        duration: '12-18 months',
        notes: 'Critical path'
      },
      {
        phase: 'Incentive Negotiations',
        duration: '4-8 months',
        notes: 'WEDC and local TIF'
      },
      {
        phase: 'Environmental Permits (DNR)',
        duration: '6-12 months',
        notes: 'Water permit if >100K gpd'
      },
      {
        phase: 'Wisconsin PSC Approval',
        duration: '9-15 months',
        notes: 'Only if custom rates needed'
      },
      {
        phase: 'Local Approvals',
        duration: '3-6 months',
        notes: 'Zoning, building permits'
      },
      {
        phase: 'Construction',
        duration: '16-22 months',
        notes: 'Winter weather considerations'
      }
    ],
    factors: [],
    criticalPath: [],
    parallelActivities: []
  },
  practicalTips: [],
  commonMistakes: [],
  faqs: [],
  regulatoryReferences: [],
  tags: [
    'wisconsin',
    'midwest',
    'We-Energies',
    'WEDC',
    'Microsoft',
    '$7B-investment',
    'Milwaukee',
    'Madison',
    'Green-Bay',
    'MISO',
    'Great-Lakes',
    'cool-climate'
  ],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Opus 4.5']
}];
