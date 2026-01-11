import { WalkthroughCheckpoint } from '../../../../types/index';

export const MINNESOTA_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'minnesota-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Minnesota',
  estimatedDuration: '18-36 months',
  overview: `Minnesota has established itself as one of the nation's premier data center markets, anchored by Meta's massive Rosemount campus, Amazon Web Services' significant presence, Microsoft facilities, and Google's planned expansion. The Twin Cities metro (Minneapolis-St. Paul) offers a unique combination of cool climate advantages (reducing cooling costs 25-35% compared to southern states), competitive electricity rates from Xcel Energy, robust fiber connectivity, highly educated technical workforce, and strong corporate sustainability culture aligning with clean energy commitments.

Minnesota's cool climate is its defining competitive advantage: average annual temperature of 44°F enables free air-side economization cooling 7-9 months per year, achieving Power Usage Effectiveness (PUE) ratings of 1.1-1.25 versus 1.4-1.8 in warmer climates. This translates to millions of dollars in annual energy savings for hyperscale facilities. Xcel Energy Minnesota, the state's dominant utility serving the Twin Cities, has extensive data center experience and offers renewable energy programs enabling 100% carbon-free matching through wind and solar PPAs.

The state provides attractive economic development incentives through Department of Employment and Economic Development (DEED), including sales tax exemptions on data center equipment and electricity, property tax abatements, and customized utility rates. Minnesota operates within MISO grid territory, offering typically lower interconnection costs and faster timelines than congested PJM markets. However, developers must navigate cold climate design requirements (sub-zero winter temperatures, heavy snow loads), water availability considerations, and community engagement in fiscally conservative suburban municipalities.`,
  objectives: [
    'Leverage Minnesota\'s cool climate for exceptional free cooling efficiency and PUE optimization',
    'Navigate Xcel Energy\'s data center programs and renewable energy offerings',
    'Understand DEED incentive programs including sales tax exemptions and JOBZ benefits',
    'Assess Twin Cities metro vs Greater Minnesota site opportunities',
    'Comply with MISO grid interconnection requirements and capacity planning',
    'Design for extreme cold climate operations (-30°F winter temperatures)',
    'Engage with Meta/Amazon/Microsoft ecosystem and supplier opportunities',
    'Implement 100% renewable energy strategies through Xcel Renewable*Connect program'
  ],
  requiredDocuments: [
    {
      name: 'Minnesota DEED Sales Tax Exemption Certificate',
      description: 'Sales and use tax exemption for qualifying data center equipment and electricity under Minnesota Statutes 297A.68',
      required: true
    },
    {
      name: 'Xcel Energy Minnesota Service Agreement',
      description: 'Power purchase agreement with economic development rates and potentially renewable energy programs',
      required: true
    },
    {
      name: 'MISO Interconnection Service Agreement',
      description: 'Grid connection agreement with Midcontinent ISO for transmission access',
      required: true
    },
    {
      name: 'Minnesota Pollution Control Agency (MPCA) Permits',
      description: 'Air quality permits for backup generators and stormwater permits',
      required: true
    },
    {
      name: 'Local Property Tax Abatement Agreement',
      description: 'Tax Increment Financing (TIF) or other local property tax incentives',
      required: false
    },
    {
      name: 'Renewable Energy Purchase Agreement',
      description: 'PPA through Xcel Renewable*Connect or direct wind/solar contracts',
      required: false
    },
    {
      name: 'Water Appropriation Permit',
      description: 'Minnesota DNR permit if using groundwater or surface water >10,000 gpd',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'Minnesota Statutes 297A.68 - Data Center Tax Exemptions',
      version: 'Current through 2025',
      reference: 'MN Stat 297A.68 Subd 42',
      summary: 'Sales and use tax exemptions for qualifying data center equipment, construction materials, and electricity',
      url: 'https://www.revisor.mn.gov/statutes/cite/297A.68',
      organization: 'Minnesota Legislature',
      mandatory: true
    },
    {
      title: 'MISO Business Practice Manual 015 - Resource Adequacy',
      version: 'Revision 30 (2025)',
      reference: 'MISO-BPM-015',
      summary: 'Grid operator requirements for capacity planning and interconnection',
      url: 'https://www.misoenergy.org',
      organization: 'Midcontinent ISO',
      mandatory: true
    },
    {
      title: 'Minnesota State Building Code',
      version: '2020 Edition (MN Rules Chapter 1300)',
      reference: 'MN-SBC-2020',
      summary: 'State building code based on IBC with Minnesota cold climate amendments',
      organization: 'Minnesota Department of Labor and Industry',
      mandatory: true
    },
    {
      title: 'Minnesota Energy Code',
      version: 'Chapter 1322 (based on IECC 2018)',
      reference: 'MN-EC-1322',
      summary: 'Energy efficiency requirements for commercial buildings including data centers',
      organization: 'Minnesota Department of Commerce',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Extreme Cold Climate Design and Operational Requirements',
      description: 'Minnesota winters reach -20°F to -40°F with wind chill. Equipment failures, frozen systems, and snow loads create significant design and operational challenges requiring specialized expertise.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Specify all equipment for -30°F to -40°F operation minimums',
        'Design comprehensive freeze protection: heat tracing, glycol loops, insulated enclosures',
        'Engineer for 60-70 psf snow loads (higher in northern Minnesota)',
        'Plan robust snow removal, winter access, and emergency protocols',
        'Budget $10-25M premium for cold climate design vs standard climates',
        'Work with Minnesota-experienced engineers and contractors'
      ],
      category: 'technical',
      costImpact: '$10-25M design premium; $1-2M annual winter operations'
    },
    {
      title: 'Xcel Energy Capacity Constraints in Prime Metro Locations',
      description: 'Twin Cities data center growth (Meta, Amazon, Microsoft, Google) creates transmission capacity constraints in preferred locations. Queue wait times and upgrade costs increasing.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Engage Xcel Energy 24+ months before target online date',
        'File MISO queue application immediately upon site control',
        'Budget $30-90M for potential transmission upgrades',
        'Consider sites near existing substations with available capacity',
        'Explore Greater Minnesota locations with less competition',
        'Evaluate behind-the-meter generation options'
      ],
      category: 'technical',
      costImpact: '$30-90M transmission upgrades; 18-30 month interconnection timeline'
    },
    {
      title: 'Water Availability and Groundwater Sustainability',
      description: 'Minnesota DNR increasingly scrutinizes large groundwater withdrawals due to sustainability concerns. Surface water limited in winter (frozen). Permitting can face environmental opposition.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Design closed-loop cooling minimizing water consumption',
        'Target <10,000 gpd to avoid DNR appropriation permit',
        'Use municipal water supply where available vs groundwater',
        'Implement water recycling and treatment for maximum reuse',
        'Consider air-cooled systems leveraging Minnesota\'s cold climate',
        'Engage DNR early if >10K gpd needed'
      ],
      category: 'regulatory',
      costImpact: '$5-15M enhanced cooling; 6-12 month permitting if contested'
    },
    {
      title: 'Property Tax and TIF Complexity in Suburban Communities',
      description: 'Twin Cities suburban municipalities have sophisticated fiscal management and scrutinize TIF requests. School district revenue concerns create political complexity.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Emphasize construction jobs and economic multiplier effects',
        'Offer community benefits: workforce training, local hiring, infrastructure',
        'Engage school districts early with revenue impact analysis',
        'Consider revenue-sharing or PILOT structures',
        'Work through DEED for state-level support of local negotiations',
        'Build authentic community partnerships vs transactional approach'
      ],
      category: 'regulatory',
      costImpact: '$4-12M in community benefits; 4-9 month approval delays'
    },
    {
      title: 'Renewable Energy Cost Premium and Integration Complexity',
      description: 'While Xcel offers excellent renewable programs, 100% matching requires premium costs. Winter generation gaps (solar) and wind variability create matching challenges.',
      likelihood: 'medium',
      impact: 'low',
      mitigations: [
        'Participate in Xcel Renewable*Connect for streamlined 100% matching',
        'Execute long-term wind PPAs (10-20 years) for price certainty',
        'Combine wind (24/7 generation) with solar for portfolio diversity',
        'Accept $8-15/MWh premium for renewable vs standard rates',
        'Model renewable costs into pro forma from day one',
        'Leverage Minnesota\'s excellent wind resources (7,500+ MW installed)'
      ],
      category: 'financial',
      costImpact: '$8-15/MWh renewable premium = $7-13M annually for 100MW facility'
    }
  ],
  detailedContent: `# Minnesota Data Center Development: Comprehensive Guide

## Market Overview

Minnesota, particularly the Twin Cities metropolitan area, has emerged as one of North America's top-tier data center markets, competing successfully with established hubs like Northern Virginia, Chicago, and Dallas. The market's foundation rests on climate efficiency, clean energy leadership, strong technical workforce, and proven track record with hyperscale deployments.

### Major Data Center Presence

**Meta (Facebook)**: Massive Rosemount campus south of Twin Cities; multiple buildings totaling hundreds of megawatts; 100% renewable energy
**Amazon Web Services**: Significant Twin Cities presence across multiple facilities
**Microsoft**: Azure cloud infrastructure in Minnesota
**Google**: Announced expansion plans leveraging Minnesota's climate and renewable energy
**QTS, CyrusOne, DataBank**: Colocation providers serving enterprise market

### Climate Advantage

Minnesota's cool climate is transformative for data center economics:

**Free Cooling Duration**: 7-9 months per year with outdoor air economization
**Average Annual Temperature**: 44-46°F (Twin Cities); colder in northern Minnesota
**PUE Achievement**: 1.1-1.25 annual average (vs 1.4-1.8 in hot climates)
**Cooling Cost Savings**: 25-35% reduction vs Texas, Arizona, Georgia

**Financial Impact**: For 100MW facility, climate advantage = $5-10M annual OpEx savings

However, extreme winter cold (-20°F to -40°F) requires sophisticated design:
- Equipment rated for sub-zero operation
- Comprehensive freeze protection on all outdoor systems
- Enhanced snow load design (60-70 psf)
- Winter emergency access and redundancy planning

### Xcel Energy Minnesota

Xcel Energy dominates Twin Cities market with extensive data center experience:

**Generation Mix**: Natural gas, nuclear (Monticello, Prairie Island plants), wind, solar
**Data Center Track Record**: Served Meta, Amazon, Microsoft with hundreds of MWs
**Economic Development**: Customized rates, flexible agreements, project support
**Renewable Leadership**: Renewable*Connect program for 100% clean energy matching

**Service Territory**: Twin Cities metro, south-central Minnesota, portions of northern/western state

**Interconnection**: MISO process; 15-24 months typical for large loads; capacity tightening in prime metro locations

### Renewable Energy Excellence

Minnesota leads nation in renewable energy deployment and corporate clean energy commitments:

**Wind**: 7,500+ MW installed capacity (25% of state generation)
- Excellent wind resources in southern/southwestern Minnesota
- Xcel operates multiple wind farms
- Corporate PPAs readily available

**Solar**: 1,800+ MW installed and growing rapidly
- Community solar program is nation's largest
- Utility-scale and distributed generation expanding

**Nuclear**: Two operating plants (Monticello, Prairie Island) provide carbon-free baseload
- Nuclear RECs available for carbon accounting

**Xcel Renewable*Connect**: Industry-leading program allowing large customers to subscribe to 100% renewable energy through combination of company resources and dedicated projects. Used by Meta, Amazon, others to achieve sustainability goals.

**Strategy for Developers**: Minnesota's renewable infrastructure enables credible 100% clean energy claims critical for hyperscale customers; budget $8-15/MWh premium over standard rates.

## Economic Development and Incentives

### DEED (Department of Employment and Economic Development)

Minnesota's state economic development agency provides:

**Business Development Grants**: Up to $1M for infrastructure, site improvements
**Customized Training Grants**: Workforce development funding
**Site Selection Support**: Confidential databases, utility coordination
**Tax Incentive Coordination**: With Department of Revenue and local governments

### Sales Tax Exemption (MN Stat 297A.68 Subd 42)

Comprehensive exemption from 6.875% state sales tax:

**Qualifying Equipment**:
- Computers, servers, storage systems
- Cooling and HVAC equipment
- Electrical infrastructure (UPS, generators, PDUs, switchgear)
- Security and fire suppression systems
- Networking equipment

**Qualifying Construction**: Materials and equipment incorporated into data center structure

**Electricity Exemption**: Sales tax exempt on electricity consumed by qualifying data centers

**Requirements**:
- Minimum $500,000 investment in 3-year period
- Certification from Department of Revenue

**Value**: For $500M facility, total sales tax savings = $34M+

### Job Opportunity Building Zones (JOBZ)

Designated zones offering comprehensive tax exemptions (expired 2015 but legacy agreements persist):
- Complete state and local tax exemption
- Previously awarded to some data centers; not available for new projects
- Existing JOBZ data centers have significant competitive advantage

### Local Property Tax Incentives

**Tax Increment Financing (TIF)**: Primary local tool
- Municipalities designate TIF district capturing property tax increment
- Funds used for public infrastructure, site improvements
- Typical structure: 70-90% abatement for 10-15 years

**Value**: $80-180M NPV for major facility

**Approval Process**: Requires city council approval, public hearings, fiscal impact analysis; can face scrutiny in fiscally conservative suburbs

## Xcel Energy Programs and Grid

### Data Center Economic Development Rates

Xcel offers customized rate structures for qualifying large loads:
- Negotiated capacity and energy charges
- Interruptible provisions for cost savings
- Long-term price commitments (10-20 years)
- Typical rates: $45-65/MWh blended (before renewable premium)

### Renewable*Connect Program

Industry-leading renewable energy offering:
- Subscribe to blocks of renewable energy from Xcel portfolio
- Achieve up to 100% renewable electricity matching
- Combination of existing and new renewable projects
- Premium: $8-15/MWh over standard rates
- Used by Meta, Amazon, Microsoft to meet corporate sustainability goals

### MISO Interconnection

Minnesota is part of MISO North/Central region:

**Process**:
- Definitive Planning Phase (DPP) study for large loads
- 15-24 months from application to service agreement
- Transmission upgrade costs: $30-90M typical (increasing with demand)

**Capacity Status**: 
- Twin Cities metro experiencing growth constraints
- Greater Minnesota locations have more available capacity
- Early engagement critical (24+ months before target online date)

## Site Selection Analysis

### Twin Cities Metro Core (Hennepin, Ramsey Counties)

**Advantages**:
- Best fiber connectivity (multiple carriers, dark fiber)
- Largest technical talent pool (metro population 3.7M)
- Proximity to enterprise customers and Fortune 500 headquarters
- Established data center ecosystem

**Challenges**:
- Highest land costs ($150,000-300,000/acre)
- Transmission capacity tightening
- Most competitive for prime sites
- Complex local permitting

**Best For**: Enterprise colocation, low-latency applications, AI/ML workloads

### Southern Metro (Dakota, Scott Counties - Rosemount, Shakopee)

**Advantages**:
- Proven hyperscale location (Meta Rosemount)
- Good transmission capacity (legacy industrial infrastructure)
- Moderate land costs ($80,000-180,000/acre)
- Supportive local governments
- Excellent fiber connectivity

**Challenges**:
- Competition from Meta expansion
- Xcel capacity increasingly constrained

**Best For**: Hyperscale facilities, renewable-focused projects

### Greater Minnesota (Duluth, Rochester, St. Cloud)

**Advantages**:
- Lowest land costs ($30,000-80,000/acre)
- Available transmission capacity
- Even colder climate (enhanced free cooling)
- Strong local economic development support
- Less data center competition

**Challenges**:
- Limited fiber diversity (requires investment)
- Smaller local talent pools
- Distance from Twin Cities customers
- More severe winter conditions

**Best For**: Cost-sensitive hyperscale, disaster recovery sites

## Workforce and Talent

### Twin Cities Advantage

Minnesota's technical workforce is exceptional:

**Universities**:
- University of Minnesota: Top-tier engineering, computer science programs
- Minnesota State University system: Applied technology programs
- Numerous private colleges (Augsburg, St. Thomas, Macalester)

**Corporate Ecosystem**:
- Fortune 500 headquarters (Target, Best Buy, UnitedHealth Group, 3M, etc.)
- Strong tech sector (Optum, Thomson Reuters, SPS Commerce)
- Data center supplier ecosystem

**Training Infrastructure**:
- Minnesota State Colleges: Data center technician programs
- Dunwoody College of Technology: HVAC, electrical, facilities programs
- DEED customized training grants

**Salary Ranges** (Minnesota):
- Data Center Manager: $90-125K
- Facilities Engineer: $72-98K
- HVAC Technician: $52-72K
- Network Engineer: $78-115K

**Labor Climate**: Non-union for most data center operations; construction can be union in metro

## Environmental Permitting

### Minnesota Pollution Control Agency (MPCA)

**Air Quality Permits**: Required for backup generators
- Tier 4 Final diesel or natural gas generators preferred
- Annual emissions reporting
- Operational restrictions on emergency testing
- Timeline: 4-8 months

**Stormwater Permits**: NPDES for construction >1 acre and industrial discharge
- Stormwater Pollution Prevention Plan (SWPPP)
- Best management practices for runoff
- Ongoing monitoring

### Minnesota DNR (Department of Natural Resources)

**Water Appropriation Permits**: Required for groundwater or surface water >10,000 gpd

**Review Process**:
- Water conservation plan
- Alternatives analysis
- Environmental assessment
- Public comment for large withdrawals

**Timeline**: 6-12 months; can face opposition

**Best Practice**: Design for <10K gpd to avoid full permit; use municipal supply where possible

## Cold Climate Design Imperatives

Minnesota's extreme cold demands sophisticated engineering:

### Equipment Specifications
- All outdoor equipment rated for -30°F minimum (-40°F in northern Minnesota)
- Generators: Cold-weather packages with block heaters, arctic-grade fluids
- Chillers: Low-ambient operation capability
- Cooling towers: Basin heaters, freeze protection

### Freeze Protection Systems
- Heat tracing on all outdoor water piping
- Glycol loops for exposed equipment
- Insulated, heated enclosures for sensitive components
- Redundant heating in critical spaces

### Structural Design
- Snow loads: 60-70 psf (higher in northern areas)
- Roof design for snow accumulation and drifting
- Ice dam prevention
- Enhanced insulation (R-30+ walls, R-50+ roof)

### Winter Operations
- Robust snow removal equipment and protocols
- Emergency generator cold-weather testing protocols
- Staff training on extreme weather response
- Redundant systems accounting for winter failure modes

**Cost Premium**: $10-25M incremental for 100MW facility vs standard design
**Payback**: 3-5 years through cooling energy savings

## Renewable Energy Implementation

### Wind Power Strategy

Minnesota's wind resources enable cost-effective clean energy:

**Approach**:
- Long-term PPA (15-20 years) with Minnesota wind farms
- Xcel Renewable*Connect subscription for immediate 100% matching
- Combination provides price certainty and sustainability credentials

**Economics**: $48-58/MWh for wind PPAs (vs $38-48 standard grid)

### Solar Integration

**On-Site Solar + Storage**: 
- Rooftop or ground-mount solar for partial load offset
- Battery storage to shift generation to evening
- Minnesota solar incentives (SRECs, federal ITC)

**Community Solar**:
- Participate in Xcel community solar gardens
- Subscription model without on-site installation

### Nuclear RECs

**Carbon-Free Baseload**:
- Purchase nuclear RECs from Xcel's nuclear plants
- Combine with wind/solar for 24/7 carbon-free matching
- Enhances credibility of 100% clean energy claims

## Meta/Amazon/Microsoft Ecosystem

Minnesota's hyperscale presence creates opportunities:

**Supplier Ecosystem**: Construction, equipment, services providers established to support major facilities
**Talent Pool**: Trained workforce from existing data centers available
**Proven Regulatory Path**: Permitting and approval processes road-tested
**Infrastructure Investment**: Fiber, utility capacity expansions driven by hyperscale demand

**Strategic Considerations**:
- Coordinate with DEED to avoid site conflicts
- Explore supplier opportunities for existing facilities
- Leverage proof-of-concept for local approvals
- Consider enterprise/colocation rather than competing for hyperscale tenants

## Permitting Timeline

**Total Duration**: 30-50 months from site identification to operations

**Site Selection**: 2-4 months
**MISO Interconnection**: 15-24 months (CRITICAL PATH)
**Incentive Negotiations**: 5-9 months
**Environmental Permits (MPCA, DNR)**: 6-12 months
**Local Approvals (TIF, zoning)**: 4-8 months
**Construction**: 18-24 months (winter weather)
**Commissioning**: 4-6 months

## Cost Analysis: 100MW Minnesota Facility

**Capital Costs**:
- Land (80-150 acres): $8-25M
- Building Shell (350,000 sf): $70-105M (cold climate)
- Power Infrastructure: $90-145M
- Cooling Systems: $48-78M (air-cooled or hybrid)
- IT Infrastructure: $185-290M
- MISO Interconnection: $30-90M
- Cold Climate Premium: $10-25M
- Soft Costs: $35-58M

**Total CapEx**: $476-816M

**Incentives**:
- Sales Tax Exemption: $32-56M
- Property Tax Abatement (TIF): $80-160M NPV
- DEED Grants: $3-8M

**Net Cost**: $361-600M

**Annual OpEx**: $54-88M
- Electricity: $28-48M (climate savings offsetting premium rates)
- Renewable Premium: $7-13M (for 100% clean)
- Personnel: $7-12M
- Maintenance: $8-13M
- Other: $4-10M

**Climate Advantage**: $5-10M annual savings vs hot climates

## Keys to Success

1. **Embrace Cold Climate Design**: Don't fight Minnesota winters—design for them properly from day one
2. **Engage Xcel Early**: 24+ months lead time; capacity constraints increasing
3. **Leverage Renewable*Connect**: Simplest path to 100% clean energy
4. **Work Through DEED**: State support opens doors and coordinates incentives
5. **Build Community Support**: Suburban municipalities sophisticated; authentic engagement required
6. **Target Right Location**: Metro for connectivity/talent; Greater Minnesota for costs
7. **Plan for Free Cooling**: 7-9 months of economization = major competitive advantage
8. **Budget for Renewables**: Clean energy premium is table stakes for hyperscale customers`,
  stepByStep: [],
  keyContacts: [
    {
      role: 'Minnesota DEED - Business Development',
      organization: 'Department of Employment and Economic Development',
      purpose: 'State economic development; incentives, site selection',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project completion',
      contactInfo: {
        website: 'https://mn.gov/deed',
        phone: '800-657-3858'
      }
    },
    {
      role: 'Xcel Energy Minnesota - Economic Development',
      organization: 'Xcel Energy',
      purpose: 'Utility service for Twin Cities and much of state; renewable programs',
      contactType: 'utility',
      typicalEngagement: 'Power planning and service delivery',
      contactInfo: {
        website: 'https://www.xcelenergy.com/business',
        phone: '800-481-4700'
      }
    },
    {
      role: 'MISO - Interconnection Services',
      organization: 'Midcontinent ISO',
      purpose: 'Grid operator; interconnection studies',
      contactType: 'utility',
      typicalEngagement: 'Interconnection process',
      contactInfo: {
        website: 'https://www.misoenergy.org',
        phone: '317-249-5400'
      }
    },
    {
      role: 'Minnesota Pollution Control Agency',
      organization: 'State of Minnesota',
      purpose: 'Air quality and stormwater permits',
      contactType: 'authority',
      typicalEngagement: 'Environmental permitting',
      contactInfo: {
        website: 'https://www.pca.state.mn.us',
        phone: '651-296-6300'
      }
    },
    {
      role: 'Minnesota DNR - Ecological and Water Resources',
      organization: 'Department of Natural Resources',
      purpose: 'Water appropriation permits',
      contactType: 'authority',
      typicalEngagement: 'Water permits if needed',
      contactInfo: {
        website: 'https://www.dnr.state.mn.us',
        phone: '888-646-6367'
      }
    }
  ],
  estimatedCosts: {
    total: '$476M-$816M for 100MW (before incentives); $361M-$600M net cost',
    breakdown: [
      {
        item: 'Land (80-150 acres)',
        cost: '$8M-$25M',
        notes: 'Higher in Twin Cities; lower in Greater Minnesota'
      },
      {
        item: 'Building Shell',
        cost: '$70M-$105M',
        notes: 'Cold climate; enhanced insulation; snow loads'
      },
      {
        item: 'Power Infrastructure',
        cost: '$90M-$145M',
        notes: 'Sub-zero rated equipment'
      },
      {
        item: 'Cooling Systems',
        cost: '$48M-$78M',
        notes: 'Air-cooled or hybrid; free cooling optimization'
      },
      {
        item: 'MISO Interconnection',
        cost: '$30M-$90M',
        notes: 'Increasing with demand'
      },
      {
        item: 'Cold Climate Premium',
        cost: '$10M-$25M',
        notes: 'Freeze protection, snow design, sub-zero equipment'
      }
    ],
    notes: 'Cool climate provides $5-10M annual OpEx savings. Renewable energy premium $7-13M/year for 100% clean.',
    currency: 'USD',
    lastUpdated: '2026-01-07'
  },
  timeline: {
    total: '30-50 months',
    phases: [
      {
        phase: 'Site Selection',
        duration: '2-4 months',
        notes: 'DEED support available'
      },
      {
        phase: 'MISO Interconnection',
        duration: '15-24 months',
        notes: 'Critical path'
      },
      {
        phase: 'Incentives',
        duration: '5-9 months',
        notes: 'Sales tax, TIF'
      },
      {
        phase: 'Environmental Permits',
        duration: '6-12 months',
        notes: 'MPCA, DNR if water needed'
      },
      {
        phase: 'Construction',
        duration: '18-24 months',
        notes: 'Winter delays possible'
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
    'minnesota',
    'midwest',
    'Twin-Cities',
    'Xcel-Energy',
    'DEED',
    'cool-climate',
    'renewable-energy',
    'Meta',
    'Amazon',
    'Microsoft',
    'MISO'
  ],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Opus 4.5']
}];
