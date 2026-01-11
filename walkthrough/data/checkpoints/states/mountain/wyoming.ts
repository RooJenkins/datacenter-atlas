import { WalkthroughCheckpoint } from '../../../../types/index';

export const WYOMING_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'wyoming-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Wyoming',
  estimatedDuration: '10-16 months',
  overview: `Wyoming represents an emerging frontier for data center development, offering the most business-friendly tax environment in the United States combined with exceptionally low energy costs and minimal regulatory burden. The state has no corporate income tax, no individual income tax, and among the lowest property taxes in the nation. Electricity rates from abundant coal and wind generation rank among the cheapest nationwide, with large industrial customers often securing rates below $0.04/kWh.

However, Wyoming is frontier territory for data centers with significant infrastructure challenges. The state has limited fiber connectivity outside Cheyenne and limited utility capacity for very large loads in most locations. Population is sparse (under 600,000 statewide), creating workforce challenges. No established data center market means lack of vendor ecosystems, experienced contractors, and proven infrastructure. Wyoming makes sense for specific use cases: cryptocurrency mining (low power costs critical), edge computing serving Rocky Mountain region, disaster recovery secondary sites, or applications where tax advantages and energy costs outweigh connectivity limitations.

Wyoming's political environment is strongly conservative and pro-business with Republican supermajorities and minimal regulation. The state actively courts cryptocurrency and blockchain companies, seeing technology infrastructure as economic diversification from fossil fuels. The Wyoming Business Council provides economic development support, though resources are limited compared to larger states. Permitting is straightforward with short timelines, though environmental review for large water users can be extensive given agricultural water priority.

Water availability is moderate - better than Nevada or Southern California but constrained in some regions. Wyoming operates under prior appropriation doctrine with strong agricultural water rights taking precedence. Cold climate provides excellent cooling opportunities but creates challenges for construction (short building season) and equipment operation (extreme cold down to -40°F).`,

  objectives: [
    'Leverage Wyoming zero income tax environment (no corporate or individual income tax) for maximum operational cost advantage',
    'Secure exceptionally low-cost electricity from Rocky Mountain Power, municipal utilities, or rural electric cooperatives',
    'Navigate minimal regulatory requirements through Wyoming Business Council and streamlined state permitting',
    'Address infrastructure limitations including fiber connectivity, utility capacity, and workforce availability',
    'Comply with water rights requirements under Wyoming prior appropriation system administered by State Engineer',
    'Target strategic locations including Cheyenne (best connectivity and infrastructure) or Evanston/Rock Springs corridors',
    'Design for extreme cold climate operation (-40°F winter lows) and leverage for free cooling efficiency',
    'Evaluate Wyoming viability for specific use cases where ultra-low costs justify infrastructure investment'
  ],

  requiredDocuments: [
    {
      name: 'Wyoming Business Council Economic Development Consultation',
      description: 'Optional but recommended consultation with state economic development office for available programs and coordination',
      required: false
    },
    {
      name: 'Water Rights Permit Application',
      description: 'Application to Wyoming State Engineer for water appropriation permit or statement of beneficial use',
      required: true
    },
    {
      name: 'Air Quality Permit Application',
      description: 'Air quality permit from Wyoming DEQ for diesel generators if exceeding thresholds (Wyoming generally not in non-attainment)',
      required: true
    },
    {
      name: 'Local Zoning/Development Approval',
      description: 'City or county land use approval and building permit - generally straightforward in Wyoming',
      required: true
    },
    {
      name: 'Utility Service Agreement',
      description: 'Power purchase agreement with Rocky Mountain Power, municipal utility, or rural electric cooperative',
      required: true
    },
    {
      name: 'Wyoming Business License',
      description: 'State business license and local licenses if required by jurisdiction',
      required: true
    },
    {
      name: 'WYPDES Stormwater Permit',
      description: 'Wyoming Pollutant Discharge Elimination System permit for construction stormwater',
      required: true
    },
    {
      name: 'Building Permit',
      description: 'Building permit under Wyoming Building Code (generally IBC with local amendments)',
      required: true
    }
  ],

  technicalStandards: [
    {
      title: 'Wyoming Zero Income Tax',
      version: '2025',
      reference: 'No Wyoming income tax statute',
      summary: 'Wyoming has no corporate or individual income tax, providing significant operational cost advantage for data center operations and employee compensation',
      organization: 'Wyoming Department of Revenue',
      mandatory: false
    },
    {
      title: 'Wyoming Property Tax Structure',
      version: '2025',
      reference: 'Wyo. Stat. § 39-11-101 et seq.',
      summary: 'Wyoming property tax rates among lowest in nation. Industrial property assessment and mill levy rates vary by county.',
      url: 'https://revenue.wyo.gov/property-tax',
      organization: 'Wyoming Department of Revenue',
      mandatory: true
    },
    {
      title: 'Wyoming Water Law - Prior Appropriation',
      version: '2025',
      reference: 'Wyo. Stat. § 41-3-101 et seq.',
      summary: 'Governs water rights appropriation and use under prior appropriation doctrine. Administered by Wyoming State Engineer.',
      url: 'https://seo.wyo.gov/',
      organization: 'Wyoming State Engineer\'s Office',
      mandatory: true
    },
    {
      title: 'Wyoming Air Quality Regulations',
      version: '2024',
      reference: 'Wyoming Air Quality Standards and Regulations',
      summary: 'Air quality permitting for stationary sources including diesel generators. Wyoming generally not in EPA non-attainment.',
      url: 'https://deq.wyoming.gov/aqd/',
      organization: 'Wyoming Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'Wyoming Building Codes',
      version: '2021',
      reference: 'IBC 2021 Wyoming adoption',
      summary: 'Wyoming adopts IBC with state and local amendments. Extreme cold climate design requirements.',
      organization: 'Wyoming Department of Fire Prevention & Electrical Safety',
      mandatory: true
    }
  ],

  risks: [
    {
      title: 'Limited Fiber Connectivity and Network Infrastructure',
      description: 'Wyoming has minimal fiber infrastructure outside Cheyenne. Major fiber extensions costly ($10M+) and time-consuming for remote locations. Limits viability for latency-sensitive or high-bandwidth applications.',
      likelihood: 'high',
      impact: 'critical',
      mitigations: [
        'Focus on Cheyenne or I-80/I-25 corridors with existing fiber routes',
        'Budget $5M-$20M for fiber extension to remote locations',
        'Engage Zayo, Level 3, other carriers 24+ months in advance for extensions',
        'Consider satellite or wireless backup for redundancy',
        'Evaluate use cases not requiring extensive bandwidth (edge computing, disaster recovery)',
        'Partner with carriers on infrastructure sharing for fiber economics'
      ],
      category: 'technical',
      costImpact: '$5M-$20M+ for major fiber extension to remote Wyoming locations'
    },
    {
      title: 'Extreme Cold Climate Operations',
      description: 'Wyoming experiences brutal winters with temperatures down to -40°F. Short construction season, equipment cold-start challenges, freeze protection, and personnel safety issues.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Design all outdoor equipment and piping for -40°F minimum temperatures',
        'Implement cold weather start systems for diesel generators',
        'Schedule construction April-October to avoid winter weather',
        'Build 4-6 month weather contingency into construction timeline',
        'Specify cold-rated equipment and materials (steel, concrete)',
        'Implement comprehensive freeze protection and heat trace systems',
        'Leverage extreme cold for exceptional free cooling/economization (operational advantage)',
        'Plan for winter access and snow removal'
      ],
      category: 'technical',
      costImpact: '$2M-$5M for extreme cold design and extended construction timeline'
    },
    {
      title: 'Workforce Scarcity and Skilled Labor Shortage',
      description: 'Wyoming population under 600,000 (smallest in US). Limited data center talent, specialized contractors, and technical workforce. Remote locations exacerbate challenges.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Plan for relocation packages and housing support to attract talent from other markets',
        'Partner with Wyoming community colleges for training programs',
        'Implement extensive on-the-job training and apprenticeship programs',
        'Offer compensation packages 20-30% above national averages to attract talent',
        'Leverage remote work for non-24/7 operations roles',
        'Build strong relationships with out-of-state contractors willing to work in Wyoming',
        'Consider automation and lights-out operations to reduce staffing needs'
      ],
      category: 'operational',
      costImpact: '$500K-$1M annual wage premium and recruitment costs for 50-person facility'
    },
    {
      title: 'Limited Utility Capacity in Remote Locations',
      description: 'Outside Cheyenne and major towns, Wyoming has limited transmission infrastructure. Large load additions require significant utility investment and long lead times.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Engage utilities 24-36 months in advance for capacity assessment',
        'Focus on Cheyenne or towns with existing industrial infrastructure',
        'Evaluate behind-the-meter generation (natural gas, wind) for remote locations',
        'Negotiate utility extension cost-sharing and timeline commitments',
        'Phase deployment to match utility infrastructure buildout',
        'Consider smaller initial deployment scaling over time'
      ],
      category: 'technical',
      costImpact: '$10M-$30M+ for major transmission extensions to remote areas'
    },
    {
      title: 'Water Rights Competition with Agriculture',
      description: 'Wyoming water rights heavily allocated to agriculture. Industrial water use faces scrutiny and potential opposition from agricultural interests in some basins.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Implement water-efficient cooling (air-side economization, closed-loop systems)',
        'Target locations with municipal water service rather than agricultural transfers',
        'Engage Wyoming State Engineer early on water availability and requirements',
        'Prepare for potential agricultural opposition in some river basins',
        'Demonstrate water conservation and efficiency in all applications',
        'Consider completely water-free cooling to eliminate water rights challenges'
      ],
      category: 'regulatory',
      costImpact: '$1M-$4M for water-efficient cooling systems or water rights acquisition'
    },
    {
      title: 'Vendor and Service Provider Ecosystem Limitations',
      description: 'No established data center market means limited local vendors, service providers, specialized contractors, and parts/equipment availability. Increases operational costs and risk.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Establish relationships with Denver or Salt Lake City vendors for support',
        'Maintain larger spare parts inventory on-site',
        'Negotiate expedited shipping and SLA commitments with vendors',
        'Consider vertically integrated approach with more in-house capabilities',
        'Build strong vendor partnerships before facility launch',
        'Plan for longer service response times in remote locations'
      ],
      category: 'operational',
      costImpact: '$300K-$800K annual premium for vendor travel, expedited shipping, inventory'
    }
  ],

  detailedContent: `# Data Center Development in Wyoming: Complete State Guide

## Executive Summary

Wyoming offers the most business-friendly tax environment in the United States: no corporate income tax, no individual income tax, and among the lowest property taxes nationally. Combined with exceptionally cheap electricity (often <$0.04/kWh for large industrial users) from coal and abundant wind generation, Wyoming presents compelling economics for energy-intensive data center applications.

However, Wyoming is frontier market with substantial infrastructure challenges: minimal fiber connectivity outside Cheyenne, limited utility capacity in most locations, sparse population creating workforce challenges, no established data center vendor ecosystem, and extreme climate conditions (-40°F winters). Wyoming is NOT suitable for general-purpose data centers but makes strategic sense for specific use cases where ultra-low operating costs justify infrastructure investment: cryptocurrency mining, edge computing serving Rocky Mountain region, disaster recovery secondary sites, or hyperscale deployments able to invest in infrastructure buildout.

Cheyenne (state capital and largest city, population 65,000) offers best infrastructure with I-80/I-25 corridor fiber routes, Rocky Mountain Power capacity, and proximity to Denver/Front Range (100 miles south). Other potential locations include Evanston, Rock Springs, or Casper, though increasingly remote and limited infrastructure.

## Regulatory Environment - Minimal Burden

### Wyoming Business Council

State economic development agency with limited resources compared to larger states but responsive to major projects.

**Services**:
- Economic development program coordination
- Site selection assistance (limited data center expertise)
- Workforce development coordination with community colleges
- Political engagement and permitting coordination

**Contact**: (307) 777-2800 or wyomingbusiness.org

Wyoming has no formal data center incentive program like Nevada or Utah, but will negotiate custom packages for large projects creating significant employment.

### Wyoming Department of Environmental Quality (DEQ)

Administers environmental permits with business-friendly orientation.

**Air Quality Division**: Permits diesel generators and stationary sources. Wyoming generally not in EPA non-attainment, making permitting straightforward. Timeline: 60-90 days typical.

**Water Quality Division**: Wyoming Pollutant Discharge Elimination System (WYPDES) for stormwater. Standard industrial permitting process.

### Wyoming State Engineer's Office

Administers water rights under prior appropriation doctrine.

**Water Rights Process**:
- Application for new appropriation or change of use
- Publication and protest period (30 days)
- State Engineer review for availability and beneficial use
- Approval typically 4-8 months for uncontested applications
- Agricultural water rights holders may protest industrial transfers in some basins

Wyoming water rights less expensive than Colorado or Nevada but agriculture dominates allocations.

## Economic Advantages

### Zero Income Tax

**Most valuable Wyoming advantage**: No corporate income tax and no individual income tax.

**Corporate Impact**: 0% tax on facility operating profits vs. 4.6-9.5% in most states, 8.84% in California. For profitable data center, this provides 5-10% ongoing OPEX advantage.

**Employee Impact**: No state income tax makes gross salaries more competitive for talent recruitment. 9-13% take-home pay advantage vs. income tax states helps offset remote location challenges.

### Low Property Taxes

Wyoming property tax rates among lowest nationally:
- Industrial property assessment rates vary by county
- Typical mill levies 60-100 mills (lower than most states)
- $100M facility pays approximately $600K-$1M annually (vs. $2-3M in Colorado or California)

### Exceptionally Cheap Electricity

**Wyoming energy costs lowest or near-lowest in United States**:
- Rocky Mountain Power large industrial rates: $0.035-$0.045/kWh typical
- Rural electric cooperatives: $0.030-$0.040/kWh possible
- Municipal utilities: Varies, often very competitive

**Generation Mix**: Coal-heavy (~70%), wind growing rapidly (~20%), natural gas and other.

**Data Center Impact**: 10 MW facility at $0.04/kWh vs. $0.08/kWh (national average) saves $3.5M annually in electricity costs. Over 20 years: $70M NPV savings.

### No Data Center Specific Incentives

Unlike Nevada, Utah, or Virginia, Wyoming lacks formal data center tax abatement programs. However:
- Sales tax on equipment lower burden than many states (Wyoming sales tax ~5-6%)
- May negotiate custom incentive packages for very large projects
- Economic development loans or infrastructure support possible for major investments

## Utility Landscape

### Rocky Mountain Power

**Primary utility** serving much of Wyoming (division of PacifiCorp, same as Utah).

**Service Territory**: Cheyenne, Evanston, Rock Springs, much of southern Wyoming

**Rates**: Very competitive for large industrial - often $0.035-$0.045/kWh

**Capacity**: Good capacity in Cheyenne, limited in remote areas

**Lead Time**: 18-24 months for major substations, 24-36+ months for transmission extensions

### Municipal Utilities

Several Wyoming cities operate municipal utilities:
- Cheyenne Board of Public Utilities (largest)
- Gillette
- Others

May offer competitive rates and flexible service for large customers.

### Rural Electric Cooperatives

Cover much of Wyoming outside municipal/RMP service:
- Limited capacity for very large loads
- May require significant infrastructure investment
- Potentially very cheap rates due to low-cost coal power

## Site Selection

### Cheyenne

**Only viable option for most data center types**

**Advantages**:
- Largest city (65,000 population - largest workforce pool)
- Best fiber connectivity (I-25/I-80 corridor, proximity to Denver fiber routes)
- Rocky Mountain Power or municipal utility options
- Closest to major metro (Denver 100 miles)
- State capital with government infrastructure
- Established industrial base

**Challenges**:
- Still remote by national standards
- Limited workforce compared to major metros
- Higher costs than rural Wyoming (though still low nationally)

**Best For**: General purpose data centers, colocation, applications requiring connectivity

### Evanston / Rock Springs (I-80 Corridor)

**Secondary options** in southwestern Wyoming

**Advantages**:
- I-80 corridor fiber routes (though limited)
- Rocky Mountain Power service
- Very low costs (land, labor)
- Excellent wind resources for renewable energy

**Challenges**:
- Very remote and small populations
- Limited fiber connectivity
- Small workforce
- Extreme winter weather

### Other Locations (Casper, Gillette, etc.)

**Generally not viable** without massive infrastructure investment
- Minimal fiber
- Limited utility capacity
- Very small labor pools
- Suitable only for highly specialized applications (mining, edge computing)

## Costs and Economics

### Electricity - CHEAPEST IN REGION

- **Rocky Mountain Power**: $0.035-$0.045/kWh
- **Rural cooperatives**: $0.030-$0.040/kWh possible
- **Advantage vs. national average**: 40-60% lower

### Land - VERY CHEAP

- **Cheyenne**: $25K-$100K/acre
- **Rural areas**: $5K-$25K/acre

### Construction Costs

- **At or below national average** when weather cooperated
- **Challenge**: Short construction season and weather delays add costs
- **Net**: Potentially 5-10% below national average for all-in costs

### Labor - LOW BASE BUT SCARCITY PREMIUM

- **Base wages**: 10-20% below major metros
- **Reality**: Must pay 20-30% premiums to attract talent = net 0-10% above national average
- **Benefit**: No state income tax makes gross wages more attractive

### Property Taxes - LOW

- **$600K-$1M annual** for $100M facility (vs. $2-3M in other states)

### Total Cost of Ownership

**For energy-intensive applications, Wyoming TCO can be 20-30% lower than coastal states despite infrastructure challenges.**

## Climate Considerations

### Extreme Cold - Challenge and Opportunity

**Winter**: -20°F to -40°F lows, sustained cold November-March

**Challenges**:
- Equipment cold-start capability required
- Freeze protection for all outdoor systems
- Short construction season (April-October realistically)
- Personnel safety and access during winter storms

**Opportunities**:
- Exceptional free cooling 7-9 months per year
- PUE of 1.1-1.2 achievable with cold climate design
- Energy efficiency similar to Nordic data centers

**Design Requirements**:
- All equipment rated to -40°F minimum
- Comprehensive freeze protection and heat trace
- Cold weather start systems for generators
- Snow load design for roof structures

## Workforce

### Extreme Scarcity

**Wyoming population**: <600,000 statewide (smallest in US)
**Cheyenne metro**: ~100,000 (largest in state)

**Data Center Talent**: Essentially nonexistent - must import from other markets

**Strategy**:
- Relocation packages mandatory
- Partner with University of Wyoming and community colleges for training
- Build from scratch through apprenticeships
- Remote work for non-operations roles
- Automation to reduce headcount requirements

### Wage Benchmarks

**Must pay premium over national average despite low cost of living to attract talent**:
- **Data Center Manager**: $120K-$180K (national or above)
- **Critical Facilities Engineer**: $90K-$140K
- **Network Engineer**: $85K-$130K
- **Facilities Technician**: $60K-$90K

*No state income tax helps recruitment*

## Permitting - Fast and Straightforward

**Typical timeline**: 10-16 months (fastest in region)

- Minimal regulatory burden
- Pro-business local governments
- No significant community opposition typical
- Environmental permits straightforward (no non-attainment)
- Water rights process moderate complexity

**Challenge**: Not speed, but infrastructure procurement (fiber, utility capacity)

## Use Cases - Where Wyoming Makes Sense

### Cryptocurrency Mining / Blockchain

**Perfect fit**: Ultra-low electricity costs ($0.03-$0.04/kWh) critical for mining economics. Minimal bandwidth requirements. Zero income tax on profits.

### Edge Computing - Rocky Mountain Region

**Viable**: Serve Wyoming, Montana, parts of Colorado/Utah/Idaho. Low costs offset limited connectivity for regional applications.

### Disaster Recovery / Secondary Sites

**Good fit**: Cheap backup site. Geographic separation from primary coastal facilities. Low operational costs for idle capacity.

### Hyperscale - With Infrastructure Investment

**Possible**: If willing to invest in fiber extensions and infrastructure buildout, Wyoming costs eventually compelling for very large scale (100+ MW). Similar to rural Iowa/Nebraska model.

### NOT Suitable For:

- Latency-sensitive applications requiring coastal connectivity
- Retail colocation (no customer base)
- Applications requiring extensive bandwidth
- Facilities needing deep talent pool

## Practical Tips

1. **Cheyenne or Bust**: Unless highly specialized use case, Cheyenne is only realistic option for infrastructure and workforce.

2. **Electricity Cost is Key Value**: If application not energy-intensive, Wyoming advantages evaporate. Best for high PUE-sensitivity.

3. **Budget Massive Fiber Costs**: $5M-$20M for fiber extensions to remote locations. Coordinate 24+ months in advance.

4. **No Income Tax = Hidden Value**: 5-10% operational advantage often overlooked. Significant for profitable operations and talent recruitment.

5. **Plan for Workforce Relocation**: No local talent pool. Must attract from Colorado, Utah, other markets with packages and no income tax pitch.

6. **Leverage Extreme Cold**: Design for -40°F but capitalize on 8+ months free cooling. PUE advantage substantial.

7. **Winter Construction Delays**: Build 4-6 month weather contingency. April-October realistically viable for exterior work.

8. **Utility Lead Times Critical**: 24-36 months for transmission in remote areas. Start discussions immediately.

9. **Evaluate Coal Plant Retirements**: Wyoming heavily coal-dependent. Monitor RMP resource planning for future rate impacts as coal retires.

10. **Right Use Case Essential**: Wyoming is specialist location, not general purpose. Ensure economics justify infrastructure challenges.

## Common Mistakes

1. **Underestimating Fiber Costs**: Assuming connectivity available and facing $10M+ extension bills.

2. **Ignoring Workforce Scarcity**: Planning for local hiring when no local talent exists.

3. **Not Accounting for Extreme Cold**: Standard equipment specifications fail at -40°F.

4. **Missing Infrastructure Lead Times**: Discovering 24-36 month utility or fiber timelines after site selection.

5. **Overlooking Vendor Ecosystem Gap**: No local data center vendors, long service response times, parts availability issues.

6. **Winter Construction Planning**: Scheduling critical work in November-March and facing months of delays.

7. **Wrong Use Case**: Pursuing latency-sensitive or high-bandwidth applications unsuitable for Wyoming remoteness.

8. **Not Leveraging Tax Advantages**: Failing to factor no income tax into long-term TCO and talent recruitment.

9. **Water Rights Complacency**: Assuming water rights simple and facing agricultural opposition.

10. **Underbudgeting Relocation and Recruitment**: Wyoming requires 2-3x normal recruitment costs to attract talent.`,

  stepByStep: [
    {
      step: 1,
      title: 'Wyoming Viability Assessment and Use Case Validation',
      description: 'Critically evaluate whether Wyoming infrastructure challenges justify ultra-low operating costs for specific application.',
      duration: '2-4 weeks',
      deliverables: [
        'Use case analysis (cryptocurrency, edge computing, DR, hyperscale)',
        'Total cost of ownership modeling including infrastructure investment',
        'Connectivity requirements vs. Wyoming fiber availability assessment',
        'Workforce sourcing strategy and recruitment cost estimates',
        'Energy cost sensitivity analysis and breakeven calculations',
        'Go/no-go decision on Wyoming viability'
      ],
      tips: [
        'Wyoming makes sense for <20% of data center use cases - be honest about fit',
        'Energy-intensive applications with lower bandwidth needs are sweet spot',
        'Model $5M-$20M fiber extension costs if targeting remote locations',
        'Factor 20-30% wage premiums and relocation costs for workforce',
        'No income tax provides 5-10% OPEX advantage - include in TCO',
        'If application requires extensive bandwidth or low latency to coasts, Wyoming likely not viable'
      ],
      responsibilities: [
        'Finance: TCO modeling with Wyoming-specific costs and benefits',
        'Engineering: Infrastructure requirements vs. availability assessment',
        'HR: Workforce sourcing strategy and cost estimates',
        'Business development: Use case fit analysis'
      ],
      prerequisites: [
        'Application requirements defined (bandwidth, latency, energy intensity)',
        'Alternative location options evaluated for comparison',
        'Budget parameters for infrastructure investment'
      ]
    },
    {
      step: 2,
      title: 'Site Selection - Cheyenne vs. Remote Assessment',
      description: 'Identify specific Wyoming location balancing infrastructure availability with cost optimization.',
      duration: '4-8 weeks',
      deliverables: [
        'Location assessment (Cheyenne vs. Evanston/Rock Springs vs. other)',
        'Fiber connectivity analysis and extension requirements/costs',
        'Utility capacity assessment and infrastructure needs',
        'Land availability and cost estimates',
        'Workforce proximity and recruitment feasibility',
        'Preliminary site identification and options'
      ],
      tips: [
        'Cheyenne strongly recommended for most use cases - only viable full infrastructure location',
        'Remote locations require $10M-$30M infrastructure investment for fiber and utility extensions',
        'Engage Zayo, Level 3, other carriers early to assess fiber extension willingness and costs',
        'Rocky Mountain Power serves Cheyenne and southern Wyoming with best capacity',
        'Land exceptionally cheap ($25K-$100K/acre Cheyenne, $5K-$25K rural)',
        'Proximity to Denver/Front Range critical for workforce recruitment and vendor support'
      ],
      responsibilities: [
        'Real estate: Site identification and land cost assessment',
        'Engineering: Fiber and utility infrastructure analysis',
        'Telecom: Carrier engagement on connectivity options',
        'Operations: Workforce availability and logistics assessment'
      ],
      prerequisites: [
        'Use case validated from Step 1',
        'Infrastructure investment budget defined',
        'Connectivity requirements specified'
      ]
    },
    {
      step: 3,
      title: 'Utility Coordination and Capacity Confirmation',
      description: 'Engage Rocky Mountain Power or other utility to confirm capacity and infrastructure requirements for target site.',
      duration: '8-16 weeks',
      deliverables: [
        'Utility capacity assessment for target location',
        'Preliminary rate structure and cost estimates',
        'Infrastructure requirements (substation, transmission)',
        'Timeline for utility infrastructure deployment',
        'Cost allocation and responsibility for extensions',
        'Letter of capacity availability or interconnection study scope'
      ],
      tips: [
        'Engage utilities 24-36 months before needed service date for remote locations',
        'Rocky Mountain Power Wyoming rates among cheapest in portfolio ($0.035-$0.045/kWh)',
        'Cheyenne has good existing capacity, remote areas require major investment',
        'Negotiate cost-sharing on transmission extensions if utility sees long-term value',
        'Municipal utilities (Cheyenne Board of Public Utilities) may offer flexibility',
        'Rural electric cooperatives have limited capacity but potentially cheapest rates'
      ],
      responsibilities: [
        'Engineering: Load requirements and technical specifications',
        'Finance: Rate analysis and long-term cost modeling',
        'Real estate: Site options prioritization based on utility infrastructure',
        'Legal: Service agreement and cost-sharing negotiation framework'
      ],
      prerequisites: [
        'Site location narrowed to specific area',
        'Power capacity requirements defined',
        'Phasing plan outlined'
      ]
    },
    {
      step: 4,
      title: 'Fiber Connectivity Strategy and Carrier Engagement',
      description: 'Secure fiber connectivity through existing routes or negotiate extension with carriers - often most expensive infrastructure component.',
      duration: '12-24 weeks',
      deliverables: [
        'Fiber availability assessment for target site',
        'Carrier engagement and extension proposals',
        'Fiber extension cost estimates and timeline',
        'Redundancy and route diversity analysis',
        'Letters of intent or agreements with carriers',
        'Alternative connectivity options (satellite, wireless backup)'
      ],
      tips: [
        'Fiber is often MOST EXPENSIVE infrastructure element in Wyoming ($5M-$20M extensions)',
        'Cheyenne has I-25/I-80 corridor fiber from multiple carriers (Zayo, Level 3)',
        'Remote locations may require 50-200+ mile extensions at $50K-$100K+ per mile',
        'Carriers may require long-term revenue commitments to justify extension',
        'Partner with other potential customers to share extension costs if possible',
        'For cryptocurrency or low-bandwidth applications, minimal fiber may suffice',
        'This is make-or-break component - secure firm commitments before land acquisition'
      ],
      responsibilities: [
        'Telecom: Carrier negotiation and technical requirements',
        'Finance: Extension cost analysis and ROI modeling',
        'Legal: Fiber agreements and long-term commitments',
        'Engineering: Route design and redundancy planning'
      ],
      prerequisites: [
        'Site location finalized',
        'Bandwidth and latency requirements defined',
        'Budget authorization for fiber extension if required'
      ]
    },
    {
      step: 5,
      title: 'Wyoming Business Council and Economic Development Engagement',
      description: 'Engage state economic development office for available support and potential custom incentive negotiation.',
      duration: '4-6 weeks',
      deliverables: [
        'Wyoming Business Council consultation',
        'Assessment of available economic development programs',
        'Workforce development coordination with community colleges',
        'Potential custom incentive package negotiation for large projects',
        'State agency coordination and political engagement',
        'Expedited permitting coordination if available'
      ],
      tips: [
        'Wyoming lacks formal data center incentive program like Nevada or Utah',
        'However, Business Council will negotiate custom packages for major investments',
        'Focus on workforce development support and infrastructure assistance',
        'State has limited resources but responsive to large projects',
        'Emphasize job creation and economic diversification from fossil fuels',
        'Blockchain/cryptocurrency companies have received support - Wyoming blockchain-friendly'
      ],
      responsibilities: [
        'Government affairs: Wyoming Business Council relationship',
        'Finance: Incentive value analysis',
        'HR: Workforce development program coordination',
        'Executive: Political engagement for major project support'
      ],
      prerequisites: [
        'Project scope and investment defined',
        'Site location selected',
        'Job creation estimates prepared'
      ]
    },
    {
      step: 6,
      title: 'Water Rights and Environmental Permitting',
      description: 'Secure water rights and obtain environmental permits from Wyoming DEQ - generally straightforward process.',
      duration: '12-20 weeks',
      deliverables: [
        'Water rights permit application to Wyoming State Engineer',
        'Air quality permit for diesel generators (Wyoming DEQ)',
        'WYPDES stormwater permit',
        'Biological and cultural resources surveys if required',
        'Phase I Environmental Site Assessment',
        'Permit approvals and compliance plan'
      ],
      tips: [
        'Wyoming water rights less expensive than Colorado/Nevada but agriculture dominates',
        'State Engineer approval 4-8 months typical for uncontested applications',
        'Agricultural interests may protest industrial transfers in some basins',
        'Demonstrate water efficiency to reduce opposition',
        'Air quality permitting straightforward - Wyoming not in EPA non-attainment',
        'Environmental review generally business-friendly and fast',
        'Cold climate enables water-free cooling - consider to eliminate water rights complexity'
      ],
      responsibilities: [
        'Environmental: Permit applications and survey coordination',
        'Legal: Water rights application and potential protest management',
        'Engineering: Water consumption calculations and air emissions modeling',
        'Compliance: Permit tracking and reporting systems'
      ],
      prerequisites: [
        'Site control (option or ownership)',
        'Cooling technology selected with water requirements',
        'Equipment specifications for air quality calculations'
      ]
    },
    {
      step: 7,
      title: 'Local Approvals and Building Permit',
      description: 'Obtain land use approval and building permit from local jurisdiction - typically fast and straightforward in Wyoming.',
      duration: '8-16 weeks',
      deliverables: [
        'Local zoning/development approval',
        'Site development plan approval',
        'Building permit application and issuance',
        'Construction documents',
        'Extreme cold climate design specifications',
        'Fire and life safety plan approval'
      ],
      tips: [
        'Wyoming local governments generally pro-development with minimal barriers',
        'Permitting timelines 2-4 months typical (fastest in region)',
        'Wyoming Building Code adopts IBC with extreme cold climate requirements',
        'Design all systems for -40°F minimum temperature',
        'Snow load design critical for roof structures',
        'Coordinate with local fire marshal on rural fire protection',
        'Impact fees and requirements minimal compared to urban states'
      ],
      responsibilities: [
        'Architect: Site plan and building design',
        'Structural engineer: Extreme climate and snow load design',
        'MEP engineer: Cold weather equipment specifications',
        'Development: Permit coordination and local relationships'
      ],
      prerequisites: [
        'Environmental permits approved or in progress',
        'Utility service committed',
        'Water rights secured',
        'Preliminary design completed'
      ]
    },
    {
      step: 8,
      title: 'Workforce Recruitment and Relocation Planning',
      description: 'Develop comprehensive workforce strategy recognizing Wyoming has essentially no local data center talent pool.',
      duration: '16-24 weeks (ongoing)',
      deliverables: [
        'Recruitment strategy targeting Colorado, Utah, other markets',
        'Relocation package design and budget',
        'Partnership agreements with University of Wyoming and community colleges',
        'Apprenticeship and training program development',
        'Housing support strategy for remote locations',
        'Compensation structure competitive with no-income-tax advantage messaging',
        'Initial hiring and pre-construction team recruitment'
      ],
      tips: [
        'Plan for ZERO local talent availability - all positions require recruitment from other markets',
        'Relocation packages mandatory - budget $10K-$30K per employee',
        'Leverage no state income tax in recruitment (9-13% take-home advantage)',
        'Target Denver/Front Range for proximity (100 miles from Cheyenne)',
        'Partner with Wyoming community colleges for facilities technician training',
        'Consider remote work for non-operations roles to expand talent pool',
        'Automation and lights-out operations to reduce headcount needs',
        'Housing scarcity in Cheyenne and rural areas - may need to support'
      ],
      responsibilities: [
        'HR: Recruitment strategy and relocation program',
        'Finance: Relocation budget and compensation structure',
        'Operations: Training program development',
        'Real estate: Housing market analysis and potential support programs'
      ],
      prerequisites: [
        'Staffing model and headcount defined',
        'Compensation budget approved with Wyoming market premiums',
        'Facility timeline confirmed for recruitment planning'
      ]
    },
    {
      step: 9,
      title: 'Construction Execution - Extreme Climate Considerations',
      description: 'Execute construction with focus on short building season and extreme cold weather design requirements.',
      duration: '12-18 months',
      deliverables: [
        'Site work and foundation (April-October timeline)',
        'Building construction with cold climate specifications',
        'MEP systems with -40°F rated equipment',
        'Utility infrastructure installation',
        'Freeze protection and heat trace systems',
        'Fiber connectivity installation',
        'Commissioning and cold weather testing'
      ],
      tips: [
        'Construction realistically April-October only for exterior work',
        'Build 4-6 month weather contingency into schedule',
        'All outdoor equipment must be -40°F rated minimum',
        'Comprehensive freeze protection for piping, cooling systems',
        'Concrete and steel work weather-dependent - plan accordingly',
        'Wyoming construction costs at or below national average when weather cooperates',
        'Source contractors willing to work in Wyoming - may need to import from Colorado',
        'Test all cold weather start systems before winter commissioning'
      ],
      responsibilities: [
        'General contractor: Construction execution with weather management',
        'MEP contractor: Extreme cold equipment installation',
        'Commissioning agent: Cold weather testing and verification',
        'Telecom: Fiber installation and testing',
        'Utility: Service installation and energization'
      ],
      prerequisites: [
        'All permits approved',
        'Fiber extension completed or in progress',
        'Utility infrastructure ready',
        'Weather-appropriate construction schedule',
        'Extreme cold-rated equipment procured'
      ]
    },
    {
      step: 10,
      title: 'Operations Launch and Ongoing Vendor Ecosystem Management',
      description: 'Launch operations while managing ongoing challenges of remote location and limited vendor ecosystem.',
      duration: '8-12 weeks',
      deliverables: [
        'Operations team hiring and training completion',
        'Vendor and service provider agreements for ongoing support',
        'Spare parts inventory strategy for remote location',
        'Remote monitoring and management systems',
        'Cold weather operations procedures',
        'Commissioning completion and facility acceptance',
        'Customer onboarding (if applicable)'
      ],
      tips: [
        'Establish vendor relationships in Denver/Salt Lake for parts and service',
        'Maintain larger spare parts inventory due to remote location',
        'Plan for longer service response times (4-8 hours vs. 1-2 in major metros)',
        'Leverage remote monitoring to reduce on-site staffing needs',
        'Cold weather operations critical - train staff on -40°F procedures',
        'Build relationships with local contractors for routine maintenance',
        'Negotiate expedited shipping and SLAs with equipment vendors',
        'Factor vendor travel costs and remote premiums into operating budget'
      ],
      responsibilities: [
        'Operations: Team readiness and procedure development',
        'Procurement: Vendor agreements and spare parts strategy',
        'Facilities: Cold weather operations training',
        'IT: Remote monitoring systems deployment'
      ],
      prerequisites: [
        'Construction substantially complete',
        'Utility service energized',
        'Workforce recruited and relocated',
        'All commissioning tests passed including cold weather scenarios'
      ]
    }
  ],

  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Wyoming Business Council',
      purpose: 'State economic development agency providing coordination, potential incentives, and workforce development support',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation, custom incentive negotiation for large projects, permitting coordination',
      contactInfo: {
        website: 'https://wyomingbusiness.org',
        phone: '(307) 777-2800'
      }
    },
    {
      role: 'Electric Utility - Primary',
      organization: 'Rocky Mountain Power',
      purpose: 'Primary electric utility serving southern Wyoming including Cheyenne. Division of PacifiCorp with exceptionally cheap rates.',
      contactType: 'utility',
      typicalEngagement: 'Capacity assessment, service agreements, economic development rates',
      contactInfo: {
        website: 'https://www.rockymountainpower.net',
        phone: '(888) 221-7070'
      }
    },
    {
      role: 'Municipal Utility - Cheyenne',
      organization: 'Cheyenne Board of Public Utilities',
      purpose: 'Municipal electric utility serving Cheyenne - potential alternative to Rocky Mountain Power',
      contactType: 'utility',
      typicalEngagement: 'Service availability, rates, capacity for Cheyenne locations',
      contactInfo: {
        website: 'https://www.cheyennebpu.org',
        phone: '(307) 637-6400'
      }
    },
    {
      role: 'Water Rights Administration',
      organization: 'Wyoming State Engineer\'s Office',
      purpose: 'Administers water rights appropriation and use under prior appropriation doctrine',
      contactType: 'authority',
      typicalEngagement: 'Water rights permit applications, change applications, water use compliance',
      contactInfo: {
        website: 'https://seo.wyo.gov',
        phone: '(307) 777-7354'
      }
    },
    {
      role: 'Environmental Regulator',
      organization: 'Wyoming Department of Environmental Quality',
      purpose: 'Issues air quality permits, water quality permits, and oversees environmental compliance',
      contactType: 'authority',
      typicalEngagement: 'Air quality permits for generators, WYPDES stormwater permits',
      contactInfo: {
        website: 'https://deq.wyoming.gov',
        phone: '(307) 777-7937'
      }
    },
    {
      role: 'Fiber Carrier Coordination',
      organization: 'Multiple Carriers (Zayo, Level 3, others)',
      purpose: 'Fiber connectivity providers - engagement critical for extension negotiations to Wyoming sites',
      contactType: 'vendor',
      typicalEngagement: 'Fiber availability assessment, extension cost estimates, service agreements',
      contactInfo: {
        website: 'Multiple carrier websites'
      }
    },
    {
      role: 'Workforce Development',
      organization: 'Wyoming Community Colleges',
      purpose: 'Community college system for workforce training and development partnerships',
      contactType: 'other',
      typicalEngagement: 'Customized training programs, apprenticeships, talent pipeline development',
      contactInfo: {
        website: 'https://www.wyomingcc.edu',
        phone: '(307) 778-1357'
      }
    }
  ],

  estimatedCosts: {
    total: '$95M - $180M for 10-15 MW Tier III facility (highly variable based on location and infrastructure)',
    breakdown: [
      {
        item: 'Land Acquisition',
        cost: '$100K - $2M',
        notes: 'Exceptionally cheap: Cheyenne $25K-$100K/acre (20 acres = $500K-$2M), rural $5K-$25K/acre'
      },
      {
        item: 'Site Development',
        cost: '$4M - $10M',
        notes: 'Site work, utilities. Competitive local construction market.'
      },
      {
        item: 'Building Construction',
        cost: '$25M - $45M',
        notes: 'Shell and core with extreme cold climate design. At or below national average when weather cooperates.'
      },
      {
        item: 'Critical Power Systems',
        cost: '$30M - $55M',
        notes: 'UPS, generators (cold-start capable), PDUs, switchgear. Premium for cold-rated equipment.'
      },
      {
        item: 'Cooling Infrastructure',
        cost: '$18M - $40M',
        notes: 'Leverage extreme cold for free cooling 8+ months. Water-free systems recommended.'
      },
      {
        item: 'Extreme Cold Weather Equipment Premium',
        cost: '$2M - $5M',
        notes: 'All outdoor equipment must be -40°F rated. Freeze protection, heat trace, cold-start systems.'
      },
      {
        item: 'Fire Suppression and Life Safety',
        cost: '$2M - $4.5M',
        notes: 'Standard data center fire protection systems'
      },
      {
        item: 'Security and Monitoring',
        cost: '$1.5M - $3M',
        notes: 'Access control, CCTV, monitoring systems'
      },
      {
        item: 'Network and Cabling',
        cost: '$3M - $6M',
        notes: 'Internal cabling and infrastructure'
      },
      {
        item: 'Fiber Connectivity Extension',
        cost: '$0 - $20M',
        notes: 'HIGHLY VARIABLE. Cheyenne minimal. Remote locations $5M-$20M+ for major extensions. CRITICAL COST COMPONENT.'
      },
      {
        item: 'Utility Infrastructure Extensions',
        cost: '$2M - $30M',
        notes: 'HIGHLY VARIABLE. Cheyenne minimal. Remote locations may require major transmission investment.'
      },
      {
        item: 'Water Rights or Water-Free Cooling',
        cost: '$500K - $3M',
        notes: 'Water rights less expensive than Colorado/Nevada. Water-free cooling premium recommended.'
      },
      {
        item: 'Environmental Permits and Studies',
        cost: '$200K - $500K',
        notes: 'Air quality, water quality, Phase I ESA. Lower than most states due to minimal regulatory burden.'
      },
      {
        item: 'Legal and Permitting',
        cost: '$800K - $2M',
        notes: 'Lower than most states due to streamlined process and minimal regulation'
      },
      {
        item: 'Workforce Relocation and Recruitment',
        cost: '$500K - $2M',
        notes: 'Essential cost - relocation packages for all staff recruited from other markets'
      },
      {
        item: 'Weather Delays and Contingency',
        cost: '$5M - $15M',
        notes: '10-15% contingency including 4-6 month winter weather delays'
      },
      {
        item: 'Commissioning and Certification',
        cost: '$1.5M - $3M',
        notes: 'Systems testing including cold weather commissioning'
      }
    ],
    notes: 'Wyoming total costs HIGHLY VARIABLE based on location. Cheyenne with existing infrastructure: $95M-$130M (competitive to low). Remote locations requiring fiber and utility extensions: $140M-$180M+ (infrastructure costs overwhelm savings). TCO advantage comes from ongoing OPEX: ultra-low electricity ($0.03-$0.04/kWh saves $3-4M/year), no corporate income tax (5-10% profit advantage), low property taxes ($600K-$1M vs. $2-3M other states). For energy-intensive operations, 20-year TCO can be 20-30% lower than coastal states despite infrastructure investment.',
    currency: 'USD',
    lastUpdated: '2026-01-01'
  },

  timeline: {
    total: '20-32 months from initial assessment to operations (highly variable)',
    phases: [
      {
        phase: 'Viability Assessment and Use Case Validation',
        duration: '1-2 months',
        notes: 'Critical step - determine if Wyoming infrastructure challenges justify cost advantages for specific application'
      },
      {
        phase: 'Site Selection and Infrastructure Assessment',
        duration: '2-3 months',
        notes: 'Evaluate Cheyenne vs. remote options. Assess fiber and utility infrastructure requirements.'
      },
      {
        phase: 'Fiber Extension Negotiation and Commitment',
        duration: '4-8 months',
        notes: 'CRITICAL PATH for remote locations. Carrier negotiations for extensions can be lengthy.'
      },
      {
        phase: 'Utility Coordination and Capacity',
        duration: '3-6 months',
        notes: 'Rocky Mountain Power or other utility engagement. Remote locations add 12-24 months for transmission.'
      },
      {
        phase: 'Environmental and Water Rights Permitting',
        duration: '3-5 months',
        notes: 'Fastest in region. Wyoming business-friendly permitting environment.'
      },
      {
        phase: 'Local Approvals and Building Permit',
        duration: '2-4 months',
        notes: 'Streamlined local approvals. Minimal regulatory burden.'
      },
      {
        phase: 'Design and Engineering',
        duration: '5-7 months',
        notes: 'Extreme cold climate design requirements. -40°F specifications.'
      },
      {
        phase: 'Construction (Weather-Dependent)',
        duration: '12-18 months',
        notes: 'April-October realistically viable. 4-6 month winter weather delays expected.'
      },
      {
        phase: 'Workforce Recruitment and Relocation',
        duration: '6-12 months (parallel)',
        notes: 'Ongoing process. All talent must be recruited from other markets.'
      },
      {
        phase: 'Commissioning and Cold Weather Testing',
        duration: '2-3 months',
        notes: 'Systems testing including extreme cold weather scenarios'
      }
    ],
    factors: [
      'Fiber extension is often CRITICAL PATH - can add 12-18 months to remote locations',
      'Utility infrastructure in remote areas can extend timeline 18-24 months',
      'Construction season limited to April-October realistically (6 months productive)',
      'Permitting fastest in region due to minimal regulation (advantage)',
      'Workforce recruitment requires 6-12 months for relocation from other markets'
    ],
    criticalPath: [
      'Fiber connectivity availability and extension (often longest lead time)',
      'Utility capacity and infrastructure deployment (remote areas)',
      'Construction weather windows (April-October only)',
      'Workforce recruitment and relocation (parallel but essential)'
    ],
    parallelActivities: [
      'Environmental permitting concurrent with utility coordination',
      'Design concurrent with infrastructure negotiations',
      'Workforce recruitment concurrent with construction',
      'Fiber extension construction concurrent with building construction if possible'
    ]
  },

  practicalTips: [
    'Wyoming makes economic sense for <20% of data center use cases. Energy-intensive applications (crypto, HPC, AI training) are sweet spot. Validate use case rigorously.',
    'Cheyenne strongly recommended unless hyperscale budget for infrastructure investment. Only location with reasonable fiber, utility, and workforce access.',
    'No corporate income tax provides 5-10% OPEX advantage - factor this into 20-year TCO modeling. Often overlooked but substantial for profitable operations.',
    'Electricity at $0.03-$0.04/kWh is 40-60% below national average. For 10 MW facility, saves $3-4M annually ($60-80M over 20 years). This is THE value driver.',
    'Budget $5M-$20M for fiber extensions to remote locations. Engage carriers 24+ months in advance. Fiber is often most expensive infrastructure component.',
    'Design for -40°F minimum temperature on ALL outdoor equipment and systems. Cold climate premium $2M-$5M but essential. Test cold-start before winter.',
    'Leverage extreme cold for free cooling 8+ months per year. PUE of 1.1-1.2 achievable. Energy efficiency similar to Nordic data centers - major operational advantage.',
    'Construction season realistically April-October only. Build 4-6 month weather contingency. November-March exterior work not viable.',
    'Zero local data center talent. Plan for 100% workforce recruitment from Colorado, Utah, other markets. Relocation packages mandatory ($10K-$30K per person).',
    'No state income tax helps recruitment - 9-13% take-home pay advantage vs. income tax states. Use this in talent pitch to offset remote location.',
    'Engage Rocky Mountain Power 24-36 months before service date for remote locations. Transmission extensions can take 2-3 years.',
    'Wyoming has no formal data center incentive program but will negotiate custom packages for major projects. Engage Wyoming Business Council early.',
    'Vendor ecosystem gap is real - no local data center vendors. Establish Denver/Salt Lake relationships. Budget $300K-$800K annually for travel, expedited shipping.',
    'Property taxes lowest in region ($600K-$1M vs. $2-3M in Colorado/California for $100M facility). Often underestimated ongoing advantage.',
    'Monitor coal plant retirements - Wyoming heavily coal-dependent. Rocky Mountain Power transitioning generation may impact future rates (though still cheap).'
  ],

  commonMistakes: [
    'Pursuing Wyoming for latency-sensitive or high-bandwidth applications unsuitable for remote location - wrong use case is most common mistake.',
    'Underestimating fiber extension costs - assuming connectivity available and facing $10M-$20M bills or project abandonment.',
    'Not validating use case economics - proceeding without rigorous TCO analysis showing Wyoming infrastructure investment justified by operating cost savings.',
    'Planning for local workforce hiring - Wyoming has essentially ZERO data center talent. All positions require expensive recruitment from other markets.',
    'Standard equipment specifications failing at -40°F - discovering cold weather failures during first winter. Must specify -40°F rated equipment from beginning.',
    'Scheduling construction for winter months - November-March work not viable. Facing 4-6 month delays by not planning for April-October season.',
    'Not factoring no income tax into pro forma - missing 5-10% OPEX advantage for operations and 9-13% recruitment advantage for talent.',
    'Skipping fiber carrier engagement until after site selection - discovering no carriers willing to extend or costs prohibitive too late.',
    'Assuming vendor ecosystem exists - discovering no local parts availability, service providers, or specialized contractors after launch.',
    'Underbudgeting relocation and recruitment costs - Wyoming requires 2-3x normal hiring costs and ongoing wage premiums to attract talent.',
    'Missing utility lead time requirements - discovering 24-36 month transmission timelines after committing to site.',
    'Not leveraging extreme cold for free cooling - treating Wyoming like moderate climate and missing major PUE advantage.',
    'Assuming permitting similar complexity to other states - Wyoming is fastest/simplest but still requires proper execution.',
    'Ignoring agricultural water rights opposition - facing protests on water transfers in some basins without preparing conservation case.',
    'Not establishing Denver/Salt Lake vendor relationships before launch - discovering 4-8 hour service response times and parts delays too late.'
  ],

  faqs: [
    {
      question: 'What types of data center applications make sense in Wyoming?',
      answer: 'Wyoming viable for specific use cases where ultra-low operating costs (electricity $0.03-$0.04/kWh, no income tax, low property tax) justify infrastructure investment: (1) CRYPTOCURRENCY MINING - Perfect fit. Low power costs critical for mining economics. Minimal bandwidth needs. No income tax on profits. (2) EDGE COMPUTING - Serve Rocky Mountain region (Wyoming, Montana, parts of Colorado/Utah/Idaho) where latency to local markets acceptable. (3) DISASTER RECOVERY / BACKUP - Secondary site with low operational costs for idle capacity. Geographic separation from coastal primaries. (4) HYPERSCALE WITH INFRASTRUCTURE INVESTMENT - If willing to invest $20M+ in fiber/utility extensions for 100+ MW scale, Wyoming TCO eventually compelling (similar to rural Iowa model). (5) HPC / AI TRAINING - Energy-intensive compute where power costs dominate and bandwidth less critical. NOT SUITABLE: Retail colocation (no customer base), latency-sensitive apps requiring coastal connectivity, bandwidth-intensive applications, facilities needing deep specialized talent pool. Bottom line: If energy intensity high and connectivity needs moderate, Wyoming works. Otherwise, challenges outweigh advantages.',
      category: 'Site Selection',
      relatedCheckpoints: ['wyoming-dc-overview']
    },
    {
      question: 'Should I develop in Cheyenne or pursue remote Wyoming locations?',
      answer: 'CHEYENNE STRONGLY RECOMMENDED for most use cases. CHEYENNE advantages: (1) FIBER - I-25/I-80 corridor with Zayo, Level 3, other carriers. Minimal extension costs. (2) UTILITY - Rocky Mountain Power or Cheyenne Board of Public Utilities with existing capacity. (3) WORKFORCE - Largest Wyoming city (65K population) closest to Denver/Front Range (100 miles). (4) VENDORS - Some industrial service providers, proximity to Colorado ecosystem. (5) INFRASTRUCTURE - State capital with government/industrial base. Still very cheap: land $25K-$100K/acre, electricity $0.035-$0.045/kWh, no income tax. REMOTE (Evanston, Rock Springs, etc.) disadvantages: (1) Fiber extensions $5M-$20M, (2) Transmission investments $10M-$30M possible, (3) Workforce essentially zero - 100% recruitment from other states, (4) No vendor ecosystem - all support from Denver/Salt Lake, (5) More extreme weather and isolation. WHEN TO GO REMOTE: Hyperscale (100+ MW) where scale eventually justifies infrastructure investment OR cryptocurrency/blockchain where bandwidth minimal and land/power costs dominate. VERDICT: Unless hyperscale or crypto, Cheyenne only realistic option. Remote Wyoming only for specialized use cases with major infrastructure budgets.',
      category: 'Site Selection',
      relatedCheckpoints: ['wyoming-dc-overview']
    },
    {
      question: 'How do Wyoming electricity costs compare and what drives them?',
      answer: 'Wyoming electricity CHEAPEST or near-cheapest in United States: RATES: (1) Rocky Mountain Power large industrial: $0.035-$0.045/kWh typical (blended), (2) Rural electric cooperatives: $0.030-$0.040/kWh possible, (3) Municipal utilities: Varies, often competitive. COMPARISON: National average ~$0.07-$0.08/kWh. California $0.10-$0.15/kWh. Colorado $0.065-$0.085/kWh. Wyoming 40-60% LOWER. DRIVERS: (1) COAL GENERATION - Wyoming coal-heavy (~70%) with abundant local coal. Low fuel costs. (2) WIND - Rapidly growing wind generation (20%+) from excellent wind resources. (3) LOW DEMAND - Small population and limited industry creates excess capacity. (4) MINIMAL REGULATION - No aggressive renewable mandates increasing costs. VALUE FOR DATA CENTERS: 10 MW facility at $0.04/kWh vs. $0.08/kWh national average saves $3.5M annually. Over 20 years: $70M NPV at 5% discount rate. THIS IS PRIMARY WYOMING VALUE PROPOSITION. RISK: Coal plant retirements may increase rates long-term, but Wyoming still abundant resources. Monitor Rocky Mountain Power resource planning. For energy-intensive applications, Wyoming electricity advantage overwhelming.',
      category: 'Energy & Utilities',
      relatedCheckpoints: ['wyoming-dc-overview']
    },
    {
      question: 'How do I address Wyoming workforce scarcity for data center operations?',
      answer: 'Wyoming workforce is BIGGEST OPERATIONAL CHALLENGE. Population <600,000 statewide (smallest in US). Zero data center talent pool. STRATEGY: (1) RECRUITMENT FROM OTHER MARKETS - Target Colorado Front Range (Denver 100 miles from Cheyenne), Utah, other data center markets. ALL POSITIONS require external recruitment. (2) RELOCATION PACKAGES - Mandatory. Budget $10K-$30K per employee for moving costs, housing support. (3) NO INCOME TAX ADVANTAGE - Wyoming 0% income tax vs. 4-9% most states = 9-13% take-home pay advantage. Use in recruitment pitch. (4) COMPENSATION PREMIUM - Pay 20-30% above national average despite low cost of living. Required to attract talent to remote location. (5) TRAINING PROGRAMS - Partner with Wyoming community colleges, University of Wyoming for facilities technician training from scratch. (6) REMOTE WORK - Implement for non-operations roles (finance, IT, management) to access broader talent pool. (7) AUTOMATION - Design for lights-out operations and minimal staffing to reduce headcount needs. REALISTIC COSTS: Budget $500K-$1M annually in wage premiums and recruitment costs for 50-person facility vs. major metro. Factor into OPEX. Housing scarcity in Cheyenne and rural areas - may need to provide assistance. BOTTOM LINE: Workforce is solvable but expensive. Plan for 100% recruitment from other states with comprehensive relocation and premium compensation.',
      category: 'Workforce & Talent',
      relatedCheckpoints: ['wyoming-dc-overview']
    },
    {
      question: 'What are the extreme cold climate design requirements for Wyoming data centers?',
      answer: 'Wyoming experiences BRUTAL winters requiring comprehensive cold climate design: TEMPERATURES: -20°F to -40°F winter lows common. Sustained cold November-March. DESIGN REQUIREMENTS: (1) ALL OUTDOOR EQUIPMENT - Must be rated to -40°F minimum. Includes generators, cooling equipment, transformers, switchgear, piping, valves. (2) FREEZE PROTECTION - Comprehensive heat trace and insulation on all water/glycol piping. Closed-loop systems preferred over open evaporative. (3) COLD WEATHER START - Diesel generators require cold-start capability (block heaters, battery warming, fuel conditioning). (4) STRUCTURAL - Snow load design for roof. Wind loads. (5) CONSTRUCTION - Materials rated for extreme cold (concrete mixes, steel specifications). (6) ACCESS - Snow removal and winter access planning. COSTS: $2M-$5M premium for cold-rated equipment and freeze protection on typical facility. NOT OPTIONAL. BENEFITS: Leverage extreme cold for FREE COOLING 8+ months per year. PUE of 1.1-1.2 achievable with proper air-side economization. Energy efficiency similar to Nordic data centers - operational advantage offsetting capital premium. COMMISSIONING: Must test all cold-start systems before winter. Discover issues in fall, not during January -30°F event. Wyoming cold is CHALLENGE but also major energy efficiency OPPORTUNITY when designed properly.',
      category: 'Technical Design',
      relatedCheckpoints: ['wyoming-dc-overview']
    },
    {
      question: 'How much does fiber connectivity cost in Wyoming and what are the options?',
      answer: 'Fiber connectivity is MOST VARIABLE COST in Wyoming development: CHEYENNE: I-25/I-80 corridor has multiple carriers (Zayo, Level 3, CenturyLink, others). Connectivity available with minimal extension costs ($500K-$2M typical for last-mile). REMOTE LOCATIONS: Limited or zero fiber. Extensions can be $50K-$100K+ per mile. Major projects requiring 50-200 mile extensions: $5M-$20M+. Carriers require long-term revenue commitments to justify. TIMELINE: 12-24 months for major extensions. STRATEGY: (1) CHEYENNE FOCUS - If bandwidth critical, stay in Cheyenne corridor. (2) EARLY CARRIER ENGAGEMENT - Contact Zayo, Level 3, others 24+ months before site selection. Get firm proposals and commitments. (3) SHARED COSTS - If possible, partner with other customers to share extension economics. (4) USE CASE ALIGNMENT - Cryptocurrency/mining with minimal bandwidth needs can accept lower connectivity. Colocation/enterprise facilities cannot. (5) SATELLITE/WIRELESS BACKUP - Consider for redundancy but not primary for data center. BOTTOM LINE: Fiber can be most expensive infrastructure component in Wyoming ($5M-$20M for remote locations). Must secure firm carrier commitments before land acquisition. If carrier unwilling to extend or costs prohibitive, project not viable. This is make-or-break issue for remote Wyoming sites.',
      category: 'Technical Design',
      relatedCheckpoints: ['wyoming-dc-overview']
    },
    {
      question: 'What is the value of Wyoming zero income tax for data center operations?',
      answer: 'Wyoming ZERO INCOME TAX (corporate and individual) provides substantial but often overlooked advantage: CORPORATE INCOME TAX: Wyoming 0% vs. 4.6-9.5% most states, 8.84% California. OPERATIONAL IMPACT: For profitable data center operations, this provides 5-10% ongoing OPEX advantage. Example: $10M annual operating profit taxed at 8% = $800K state tax elsewhere, $0 in Wyoming. Over 20 years: $16M NPV at 5% discount rate. INDIVIDUAL INCOME TAX: Wyoming 0% vs. 4-9% most states, 13.3% top California rate. WORKFORCE IMPACT: 9-13% take-home pay advantage for employees. $80K salary = $7K-$10K more annual take-home vs. income tax states. CRITICAL for Wyoming recruitment pitch - offsets remote location challenges. Makes gross wage offers more competitive. COMPARISON TO NEVADA: Nevada also has 0% corporate/individual income tax but offers additional data center tax abatements. Wyoming less generous on abatements but equally advantaged on income tax. BOTTOM LINE: Income tax advantage worth $15M-$30M NPV over 20 years for typical data center (corporate profit tax savings + employee recruitment advantage). MUST factor into TCO analysis - often missing from models. For energy-intensive, profitable operations, Wyoming tax structure provides sustained competitive advantage vs. income tax states.',
      category: 'Incentives & Tax',
      relatedCheckpoints: ['wyoming-dc-overview']
    }
  ],

  regulatoryReferences: [
    {
      name: 'Wyoming Zero Income Tax',
      type: 'state',
      citation: 'No Wyoming income tax statute exists',
      agency: 'Wyoming Department of Revenue',
      description: 'Wyoming has no corporate or individual income tax, providing significant operational and workforce advantages'
    },
    {
      name: 'Wyoming Water Law - Prior Appropriation',
      type: 'state',
      citation: 'Wyo. Stat. § 41-3-101 et seq.',
      agency: 'Wyoming State Engineer\'s Office',
      url: 'https://seo.wyo.gov/',
      description: 'Governs water rights appropriation and use under prior appropriation doctrine with State Engineer administration'
    },
    {
      name: 'Wyoming Air Quality Standards and Regulations',
      type: 'state',
      agency: 'Wyoming Department of Environmental Quality - Air Quality Division',
      url: 'https://deq.wyoming.gov/aqd/',
      description: 'Regulates air emissions from stationary sources including diesel generators'
    },
    {
      name: 'Wyoming Property Tax Structure',
      type: 'state',
      citation: 'Wyo. Stat. § 39-11-101 et seq.',
      agency: 'Wyoming Department of Revenue',
      url: 'https://revenue.wyo.gov/property-tax',
      description: 'Governs property taxation with among lowest rates in nation for industrial property'
    }
  ],

  stateSpecificNotes: [
    {
      state: 'wyoming',
      requirements: [
        'Water rights permit from Wyoming State Engineer for appropriation or change of use',
        'Air quality permit from Wyoming DEQ for diesel generators exceeding thresholds',
        'WYPDES stormwater permit for construction and operations',
        'Local zoning and building permits (generally straightforward process)',
        'Wyoming business license and local licenses if required',
        'Extreme cold climate design (-40°F minimum) for all outdoor systems and equipment',
        'Cold weather start systems for backup generators',
        'Comprehensive freeze protection for water/glycol systems'
      ],
      incentives: [
        'ZERO corporate income tax (5-10% ongoing OPEX advantage vs. income tax states)',
        'ZERO individual income tax (9-13% employee take-home advantage for recruitment)',
        'Lowest electricity rates in region ($0.03-$0.04/kWh for large industrial)',
        'Low property taxes ($600K-$1M vs. $2-3M in other states for $100M facility)',
        'Custom incentive packages negotiable for major projects through Wyoming Business Council',
        'Minimal sales tax burden (5-6% state rate)'
      ],
      agencies: [
        'Wyoming Business Council - state economic development',
        'Wyoming State Engineer\'s Office - water rights administration',
        'Wyoming Department of Environmental Quality - environmental permitting',
        'Rocky Mountain Power - primary electric utility',
        'Cheyenne Board of Public Utilities - municipal electric option for Cheyenne',
        'Local planning and building departments (city/county)',
        'Wyoming Community College system - workforce development'
      ],
      notes: 'Wyoming represents frontier opportunity for data centers with nation-best tax environment (no corporate/individual income tax) and cheapest electricity ($0.03-$0.04/kWh), but significant infrastructure challenges limit viability to specific use cases. Perfect for energy-intensive applications (cryptocurrency mining, HPC, AI training) where power costs dominate economics and connectivity needs moderate. Cheyenne strongly recommended location due to I-25/I-80 fiber corridor, utility capacity, and workforce proximity to Denver. Remote Wyoming requires massive infrastructure investment ($10M-$30M+ for fiber/utility extensions) viable only for hyperscale deployments. Workforce scarcity is biggest operational challenge - zero local data center talent requires 100% recruitment from other markets with relocation packages and wage premiums. Extreme cold climate (-40°F) requires specialized design but enables exceptional free cooling efficiency (PUE 1.1-1.2 possible). 20-year TCO for energy-intensive operations can be 20-30% lower than coastal states despite infrastructure investment due to ongoing OPEX advantages: ultra-cheap electricity ($3-4M annual savings for 10MW), no income tax ($800K+ annual for profitable operations), low property tax ($1M-$2M annual savings). Wyoming makes sense for <20% of data center use cases but offers compelling economics for right applications. Critical success factors: rigorous use case validation, Cheyenne site selection (unless hyperscale budget), early fiber carrier engagement with firm commitments, comprehensive workforce recruitment strategy, extreme cold climate design expertise.'
    }
  ],

  permitTypes: [
    {
      name: 'Water Rights Permit',
      agency: 'Wyoming State Engineer\'s Office',
      timeline: '4-8 months',
      cost: '$2,000 - $10,000',
      required: true
    },
    {
      name: 'Air Quality Permit',
      agency: 'Wyoming Department of Environmental Quality',
      timeline: '60-90 days',
      cost: '$1,500 - $5,000',
      required: true
    },
    {
      name: 'WYPDES Stormwater Permit',
      agency: 'Wyoming Department of Environmental Quality',
      timeline: '45-60 days',
      cost: '$1,000 - $3,000',
      required: true
    },
    {
      name: 'Building Permit',
      agency: 'Local Building Department',
      timeline: '1-3 months',
      cost: '$75,000 - $350,000',
      required: true
    },
    {
      name: 'Local Zoning/Development Approval',
      agency: 'City or County Planning Department',
      timeline: '2-4 months',
      cost: '$3,000 - $15,000',
      required: true
    }
  ],

  prerequisites: [],

  tags: ['wyoming', 'mountain', 'data-center', 'zero-income-tax', 'cheap-electricity', 'cryptocurrency', 'cheyenne', 'frontier-market', 'extreme-cold'],

  lastUpdated: '2026-01-07',

  contributors: ['Wyoming Data Center Development Team']
}];
