import { WalkthroughCheckpoint } from '../../../../types/index';

export const IDAHO_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'idaho-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Idaho',
  estimatedDuration: '14-18 months',
  region: 'USA',
  overview: `Idaho represents one of the most compelling and underutilized opportunities for data center development in the Mountain West, combining exceptional electricity costs from abundant hydropower, a rapidly growing technology sector centered in Boise, strongly pro-business political environment, and significantly better infrastructure than neighboring Montana or Wyoming. The state offers a unique sweet spot: low-cost, renewable-heavy electricity typically $0.048-$0.065/kWh for large customers, cool continental climate enabling extensive free cooling, minimal regulatory burden, and sufficient fiber infrastructure in key markets - all while maintaining very competitive costs.

Idaho Power dominates the southern and western regions of the state, serving the Boise metropolitan area, Treasure Valley, and Magic Valley. The utility's generation portfolio is approximately 50% hydroelectric from the Snake River system and Hells Canyon Complex, supplemented by natural gas and growing renewable resources. Idaho Power's access to Bonneville Power Administration (BPA) transmission and markets provides additional low-cost hydropower supply and grid stability. This renewable-heavy mix enables strong sustainability positioning without the aggressive mandates and costs seen in states like Colorado or California.

The Boise metropolitan area has emerged as a significant technology hub, anchored by Micron Technology's massive DRAM manufacturing presence (largest private employer in Idaho with 7,000+ employees), Hewlett-Packard's printing division operations, and a growing startup ecosystem. This tech concentration has driven fiber infrastructure investment, skilled workforce development, and political support for technology industry growth. Apple's recent consideration of Idaho for potential data center expansion underscores the state's emerging appeal for technology infrastructure.

Idaho's political environment is strongly conservative and unambiguously pro-business, with Republican supermajorities in the legislature and a business-friendly regulatory approach. The state actively courts industrial development, offers competitive tax incentives, and maintains streamlined permitting processes. Unlike Montana's minimalist approach, Idaho provides proactive economic development support through the Idaho Department of Commerce, local economic development organizations, and utility-sponsored programs. The business climate consistently ranks among the best in the nation, with low taxes, minimal regulation, and responsive government agencies.`,

  objectives: [
    'Secure power supply agreements with Idaho Power or rural electric cooperatives at competitive hydropower-based rates ($0.048-$0.065/kWh)',
    'Leverage Idaho Power\'s renewable-heavy generation mix (~50% hydro) and BPA access for sustainability positioning',
    'Access Boise\'s growing technology workforce ecosystem (Micron, HP, startups) for operational staffing',
    'Navigate Idaho\'s streamlined permitting and pro-business regulatory environment for accelerated timelines',
    'Capitalize on cool climate (Boise average 51°F annual temp) for air-side economization and PUE optimization',
    'Leverage Idaho tax incentives including sales tax exemptions for production equipment and property tax incentives',
    'Understand fiber infrastructure in Treasure Valley vs. rural Idaho connectivity challenges',
    'Position within Idaho Department of Commerce economic development programs and support services',
    'Address wildfire risk in forested areas and air quality impacts during summer fire season',
    'Navigate water rights under Idaho\'s prior appropriation system for cooling operations'
  ],

  requiredDocuments: [
    {
      name: 'Electric Service Agreement with Idaho Power',
      description: 'Large commercial/industrial service contract (typically Schedule 19 or Schedule 24 for very large loads) detailing capacity, rates, delivery timeline, and interconnection requirements',
      required: true
    },
    {
      name: 'Sales Tax Exemption Certificate for Production Equipment',
      description: 'Idaho sales tax exemption for production equipment application to Idaho State Tax Commission. Data center servers and critical infrastructure may qualify.',
      required: false
    },
    {
      name: 'Building Permit Application',
      description: 'Local jurisdiction building permit. Idaho has adopted International Building Code 2021. Process streamlined in most jurisdictions.',
      required: true
    },
    {
      name: 'Water Rights Permit',
      description: 'Water right permit from Idaho Department of Water Resources if appropriating groundwater or surface water for cooling. Prior appropriation doctrine applies.',
      required: true
    },
    {
      name: 'Air Quality Permit',
      description: 'Permit to Construct from Idaho Department of Environmental Quality for diesel backup generators. Straightforward process for most data center applications.',
      required: true
    },
    {
      name: 'Stormwater Discharge Permit',
      description: 'Individual or General Permit for stormwater discharge during construction, administered by Idaho DEQ under EPA delegation.',
      required: true
    },
    {
      name: 'Conditional Use Permit or Zoning Approval',
      description: 'Local land use approval if data center not allowed by-right in selected zone. Process varies by jurisdiction but generally streamlined.',
      required: false
    },
    {
      name: 'Idaho Business Registration',
      description: 'Secretary of State business entity registration and Idaho State Tax Commission registration for income and sales tax purposes.',
      required: true
    },
    {
      name: 'Property Tax Exemption Application',
      description: 'Application for available property tax exemptions or abatements through local taxing district and Idaho State Tax Commission.',
      required: false
    },
    {
      name: 'Idaho Department of Commerce Incentive Applications',
      description: 'Applications for Idaho Tax Reimbursement Incentive (TRI), Idaho Rebound, or other state economic development programs administered by Commerce.',
      required: false
    }
  ],

  technicalStandards: [
    {
      title: 'Idaho Public Utilities Commission Regulations',
      version: '2025',
      reference: 'IDAPA 31 - Idaho Public Utilities Commission',
      summary: 'Governs IPUC authority over investor-owned utilities including Idaho Power. Regulates rates, service standards, and integrated resource planning.',
      url: 'https://puc.idaho.gov',
      organization: 'Idaho Public Utilities Commission',
      mandatory: true
    },
    {
      title: 'Idaho Power Integrated Resource Plan',
      version: '2023',
      reference: 'IPC-E-23-31',
      summary: 'Details Idaho Power generation resources, transmission capacity, renewable integration, and large customer service capabilities. ~50% hydroelectric generation.',
      url: 'https://www.idahopower.com/energy-environment/energy-sources-and-resources/integrated-resource-plan/',
      organization: 'Idaho Power',
      mandatory: false
    },
    {
      title: 'Idaho Water Law - Prior Appropriation',
      version: '2025',
      reference: 'Idaho Code § 42-101 et seq.',
      summary: 'Establishes prior appropriation doctrine for water rights. Permits required from Idaho Department of Water Resources for groundwater and surface water appropriation.',
      url: 'https://idwr.idaho.gov/water-rights/',
      organization: 'Idaho Department of Water Resources',
      mandatory: true
    },
    {
      title: 'Idaho Air Quality Regulations',
      version: '2024',
      reference: 'IDAPA 58.01.01 - Rules for Control of Air Pollution in Idaho',
      summary: 'Administered by Idaho DEQ. Permit to Construct required for diesel generators. Generally less stringent than EPA or neighboring states.',
      url: 'https://www.deq.idaho.gov/air-quality/',
      organization: 'Idaho Department of Environmental Quality',
      mandatory: true
    },
    {
      title: 'International Building Code 2021 - Idaho Amendments',
      version: '2021',
      reference: 'IBC 2021 Idaho',
      summary: 'Adopted statewide with Idaho amendments. Addresses seismic requirements (moderate in parts of Idaho), snow loads, and cold weather design.',
      organization: 'Idaho Division of Building Safety',
      mandatory: true
    },
    {
      title: 'Idaho Sales Tax Exemption for Production Equipment',
      version: '2025',
      reference: 'Idaho Code § 63-3622D',
      summary: 'Exempts production equipment from sales tax. Data center servers and critical infrastructure may qualify as "production equipment" depending on use case and interpretation.',
      url: 'https://tax.idaho.gov/i-1021.cfm',
      organization: 'Idaho State Tax Commission',
      mandatory: false
    },
    {
      title: 'Idaho Tax Reimbursement Incentive (TRI)',
      version: '2025',
      reference: 'Idaho Code § 63-4402',
      summary: 'Provides sales tax and payroll tax rebate for qualifying new or expanding businesses based on job creation and capital investment thresholds.',
      url: 'https://commerce.idaho.gov/grow-your-business/business-advantages/incentives/',
      organization: 'Idaho Department of Commerce',
      mandatory: false
    },
    {
      title: 'Idaho Broadband Planning and Development',
      version: '2024',
      reference: 'Idaho Code § 67-2364',
      summary: 'Establishes Idaho Broadband Advisory Board and infrastructure planning. State investing in rural broadband expansion.',
      organization: 'Idaho Department of Commerce',
      mandatory: false
    }
  ],

  risks: [
    {
      title: 'Limited Fiber Infrastructure Outside Treasure Valley',
      description: 'While Boise/Treasure Valley has good fiber from CenturyLink/Lumen and Zayo, rural Idaho has sparse connectivity. Eastern Idaho (Idaho Falls, Pocatello) and northern Idaho (Coeur d\'Alene) more limited.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Target Boise/Treasure Valley for best fiber infrastructure - Lumen, Zayo, CenturyLink presence',
        'I-84 corridor (Boise-Mountain Home-Twin Falls) has reasonable fiber infrastructure',
        'Coeur d\'Alene (northern Idaho) has growing fiber due to Spokane proximity',
        'Idaho Falls and eastern Idaho more limited - assess connectivity before site selection',
        'Idaho investing in rural broadband expansion - monitor Department of Commerce programs',
        'Budget $5M-$20M for fiber build-out if targeting rural areas',
        'Engage fiber providers early - CenturyLink/Lumen has statewide presence',
        'Consider microwave or hybrid connectivity for redundancy'
      ],
      category: 'technical',
      costImpact: '$5M-$20M for fiber infrastructure if building to rural areas'
    },
    {
      title: 'Seismic Risk in Southern Idaho',
      description: 'Southern Idaho including Boise area has moderate seismic risk. Several active fault systems including Boise Fault. Building codes address but adds design complexity and cost.',
      likelihood: 'low',
      impact: 'medium',
      mitigations: [
        'Idaho Building Code includes seismic provisions - follow IBC 2021 seismic design',
        'Seismic Design Category C or D in Boise area - requires special detailing',
        'Budget 3-5% premium for seismic design and structural systems',
        'Anchor and brace all critical equipment per seismic standards',
        'Consider seismic isolation systems for most critical infrastructure',
        'UPS and battery systems require seismic restraints',
        'Emergency power systems must remain operational post-seismic event',
        'Northern Idaho (Coeur d\'Alene area) has lower seismic risk'
      ],
      category: 'technical',
      costImpact: '$2M-$5M for seismic design and equipment restraints on typical facility'
    },
    {
      title: 'Wildfire Risk and Smoke Air Quality',
      description: 'Idaho experiencing increasing wildfire activity, particularly northern and central forested regions. Summer smoke from Idaho and Pacific Northwest fires degrades air quality.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Avoid Wildland-Urban Interface (WUI) zones in forested areas',
        'Install MERV 13-16 filtration on outdoor air intakes',
        'Design HVAC for extended recirculation mode during smoke events',
        'Boise/Treasure Valley lower wildfire risk than northern Idaho forests',
        'Implement air quality monitoring and automated HVAC response',
        'Budget for increased filter replacement June-September fire season',
        'Northern Idaho (Coeur d\'Alene, Sandpoint) higher wildfire exposure',
        'Eastern Idaho (Idaho Falls, Pocatello) generally lower smoke impacts'
      ],
      category: 'operational',
      costImpact: '$400K-$1M for enhanced filtration and ongoing maintenance'
    },
    {
      title: 'Water Rights Competition in Snake River Basin',
      description: 'Snake River Basin heavily appropriated for agriculture. Water rights under prior appropriation doctrine competitive, though less contentious than Colorado. Groundwater pumping restrictions in some areas.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Prioritize municipal water service agreements over independent water rights purchase',
        'Target cities with adequate water capacity (Boise, Meridian, Nampa well-positioned)',
        'Implement water-efficient cooling technologies to minimize consumption',
        'Eastern Snake River Plain Aquifer has restrictions - careful site selection',
        'Engage Idaho Department of Water Resources early for water availability assessment',
        'Budget 6-12 months for water rights permitting process',
        'Consider closed-loop cooling systems to minimize water use',
        'Northern Idaho has more abundant water resources than Snake River Basin'
      ],
      category: 'regulatory',
      costImpact: '$500K-$2M for water rights or alternative cooling systems'
    },
    {
      title: 'Talent Competition from Micron and Tech Sector',
      description: 'Micron Technology (7,000+ employees) and growing Boise tech sector create tight labor market for technical talent. Unemployment very low, wage pressure increasing.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Offer competitive compensation packages - Boise wages rising but still below coastal markets',
        'Partner with Boise State University for engineering and computer science talent pipeline',
        'Leverage Idaho quality of life and lower cost of living for recruitment (vs. Seattle, Portland, Bay Area)',
        'Coordinate with College of Western Idaho for facilities technician training',
        'Consider smaller Idaho markets (Idaho Falls, Pocatello, Coeur d\'Alene) for lower labor competition',
        'Micron focuses on semiconductor manufacturing - data center skills somewhat different',
        'Work with Idaho Department of Labor for workforce development programs',
        'Remote work options for non-24/7 operations roles'
      ],
      category: 'operational',
      costImpact: '$200K-$400K annual premium for 40-50 employee facility due to competition'
    },
    {
      title: 'Transmission Constraints in Rural Areas',
      description: 'While Idaho Power has robust transmission in Treasure Valley, rural areas and smaller utility territories have limited capacity. Long lead times for upgrades.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Target Idaho Power service territory for best transmission infrastructure',
        'Focus on sites near existing 138kV or 230kV transmission lines',
        'Conduct utility capacity study 12-18 months before site acquisition',
        'Rural electric cooperatives (Fall River, Lost River, etc.) have limited capacity - engage early',
        'Northern Idaho served by Avista (Spokane-based) - different dynamics than Idaho Power',
        'Budget for substation construction or upgrades if needed ($5M-$20M)',
        'Consider phased development aligned with utility infrastructure timeline',
        'BPA transmission access in some areas provides additional capacity options'
      ],
      category: 'technical',
      costImpact: '$5M-$25M for transmission infrastructure depending on location'
    },
    {
      title: 'Rapid Cost of Living Increases in Boise Metro',
      description: 'Boise experiencing rapid population growth and cost of living increases (housing up 50%+ in 5 years). Impacting employee affordability and retention.',
      likelihood: 'high',
      impact: 'low',
      mitigations: [
        'Despite increases, Boise still 30-40% cheaper than Seattle, Portland, or Bay Area',
        'Offer housing assistance or higher compensation to offset cost pressures',
        'Consider suburban Treasure Valley locations (Meridian, Nampa, Caldwell) for lower costs',
        'Smaller Idaho markets (Idaho Falls, Twin Falls, Pocatello) have much lower costs',
        'Position Idaho quality of life as competitive advantage despite rising costs',
        'Monitor wage inflation and adjust compensation regularly',
        'Remote work policies can help attract talent from outside expensive markets'
      ],
      category: 'operational',
      costImpact: 'Wage inflation 3-5% annually vs. 2-3% national average'
    },
    {
      title: 'Winter Weather Construction Delays',
      description: 'Idaho winters cold with snow, particularly at elevation. Construction delays November-March common, though less severe than Montana.',
      likelihood: 'medium',
      impact: 'low',
      mitigations: [
        'Schedule critical outdoor construction April-October',
        'Boise area winters moderate (average 30°F) vs. Montana - less impact',
        'Mountain and northern Idaho colder - 2-3 month construction contingency',
        'Budget 2-3 month weather contingency in schedule (vs. 4-6 months Montana)',
        'Modular construction approaches reduce weather exposure',
        'Winter construction possible in Treasure Valley with planning',
        'Design for cold weather (-10°F to -20°F) but not Montana extremes'
      ],
      category: 'operational',
      costImpact: '$500K-$1M for weather delays and cold weather construction measures'
    }
  ],

  detailedContent: `# Data Center Development in Idaho: Complete State Guide

## Executive Summary

Idaho offers an exceptional combination of low-cost renewable electricity, growing technology infrastructure, pro-business environment, and strategic Pacific Northwest location that positions it as one of the most attractive emerging data center markets in the Mountain West. The state delivers Montana-like power economics (~$0.050/kWh) and business-friendly climate while providing significantly better fiber infrastructure, workforce availability, and proximity to major West Coast markets. Boise's emergence as a technology hub, anchored by Micron and HP, creates a unique ecosystem that few Mountain states can match.

Unlike frontier markets like Montana or Wyoming, Idaho offers genuine infrastructure in key markets - particularly the Boise/Treasure Valley region - while maintaining the low costs, minimal regulation, and renewable energy access that define Mountain state advantages. Apple's evaluation of Idaho for data center expansion validates the state's emerging appeal for major technology companies seeking alternatives to saturated markets like Northern Virginia, Oregon, or Texas.

## Idaho Power and Electricity Landscape

### Idaho Power Company

**Service Territory**: Southern and western Idaho including Boise, Treasure Valley (Meridian, Nampa, Caldwell), Twin Falls, Pocatello, and surrounding areas. Approximately 600,000 customers across 24,000 square miles.

**Generation Portfolio** (2025):
- **Hydroelectric**: ~50% from 17 hydroelectric facilities including Hells Canyon Complex (3 dams, 1,167 MW)
- **Natural Gas**: ~35% from combined cycle and peaker plants
- **Coal**: ~10% from Jim Bridger plant (Wyoming) - declining
- **Renewables**: ~5% wind and solar, growing rapidly

**Renewable Energy Profile**:
- Snake River hydroelectric system provides baseload renewable generation
- BPA integration enables access to additional Columbia River hydro
- Strong renewable credentials without California or Colorado-style mandates
- Integrated Resource Plan targets 100% clean energy by 2045 (voluntary)

**Large Customer Rates**:
- **Schedule 19 (Large General Service)**: $0.050-$0.065/kWh blended including demand charges
- **Schedule 24 (Extra Large General Service)**: $0.048-$0.060/kWh for loads >5 MW with higher load factor
- **Economic Development Rates**: Negotiated case-by-case for major projects
- Among lowest rates in western US, driven by legacy hydroelectric assets

**Capacity and Service Quality**:
- Strong transmission infrastructure in Treasure Valley and I-84 corridor
- 500kV and 230kV backbone transmission system
- Interconnected with BPA, PacifiCorp, and other western utilities
- Generally good capacity for large loads in urban service areas
- Rural areas may have constraints - utility study required

**Data Center Track Record**:
- Idaho Power experienced serving Micron's large semiconductor fabrication loads (>100 MW)
- Understands industrial customer needs and power quality requirements
- Proactive economic development approach
- Apple evaluation process demonstrated Idaho Power responsiveness

**Interconnection Process**:
- Pre-application consultation recommended for loads >5 MW
- Generation Interconnection study for loads >10 MW
- Timeline: 4-6 months for study, 12-18 months for infrastructure if required
- Study costs: $50K-$100K
- Service agreement negotiation typically 2-4 months

**Contact Information**:
- Idaho Power Economic Development
- Phone: (208) 388-2323 / (800) 488-6151
- Email: EconomicDevelopment@idahopower.com
- Website: idahopower.com/econdev

### Bonneville Power Administration (BPA) Access

**Idaho-BPA Relationship**:
- Northern Idaho within BPA's direct service territory
- Southern Idaho utilities (Idaho Power, PacifiCorp) purchase BPA wholesale power
- BPA transmission system crosses Idaho
- Opportunity for large customers to access BPA power directly or through utility

**BPA Benefits**:
- Lowest-cost power in region ($0.025-$0.035/kWh wholesale)
- 100% carbon-free hydroelectric generation
- Federal Columbia River Power System reliability
- Strong sustainability narrative

**Access Pathways**:
1. **Direct BPA Service**: Very large customers (>25 MW average) may qualify for direct BPA service in certain areas
2. **Idaho Power BPA Pass-Through**: Idaho Power purchases BPA power, can structure rates to reflect BPA economics for large customers
3. **Northern Idaho Utilities**: Avista (Spokane-based) in northern Idaho has BPA access

### Other Utilities

**Avista Corporation** (Northern Idaho):
- Serves Coeur d'Alene, Post Falls, Sandpoint, northern panhandle
- Washington-based utility with Idaho operations
- Mixed hydro, natural gas, coal generation
- Rates: $0.055-$0.070/kWh for large customers
- Smaller but growing market

**PacifiCorp** (Southeastern Idaho):
- Serves Soda Springs and small areas of southeastern Idaho
- Majority coal generation transitioning to renewables
- Part of Berkshire Hathaway Energy
- Limited Idaho presence

**Rural Electric Cooperatives**:
- Various co-ops serve rural areas (Fall River, Lost River, etc.)
- Lower capacity, longer lead times, higher costs than Idaho Power
- Generally less sophisticated for large industrial loads

**Recommendation**: Target Idaho Power service territory (Treasure Valley, I-84 corridor) for best combination of rates, capacity, and service.

## Boise Technology Ecosystem

### Micron Technology - Anchor Tenant

**Presence**: Micron's largest manufacturing site globally
- **Employment**: 7,000+ direct employees
- **Operations**: DRAM semiconductor manufacturing, R&D, corporate functions
- **Investment**: $15B+ investment announced for facility expansion (2022-2030)
- **Power Demand**: >100 MW load - demonstrates Idaho Power large customer capability

**Impact on Data Center Development**:

**Positive**:
- Proves Idaho can support major technology infrastructure
- Created technical workforce pipeline (engineers, facilities technicians)
- Drove fiber infrastructure investment in Treasure Valley
- Political support for technology industry development
- Demonstrated Idaho competitiveness for technology capital investment

**Challenges**:
- Creates labor market competition for technical talent
- Consumes significant utility capacity (though Idaho Power planning accommodates)
- Raises expectations for incentive packages

### Hewlett-Packard and Other Tech Presence

**HP Inc.**: Large printing division operations in Boise
- ~1,000 employees
- Manufacturing and development
- Long-term Idaho presence

**Growing Startup Ecosystem**:
- Boise "Silicon Valley of the Rockies" aspirations
- Companies: Cradlepoint (acquired by Ericsson), Kount (acquired by Equinix), Clearwater Analytics (publicly traded)
- Venture capital activity increasing
- Boise State University entrepreneurship programs

**Tech Talent Pool**:
- ~20,000 technology workers in Boise metro
- Growing but still small vs. Seattle (250K+) or Denver (180K+)
- Quality of life attracts California and Seattle transplants
- Cost of living advantage despite recent increases

### Boise State University

**Engineering and Computer Science**:
- College of Engineering: 3,000+ students
- Computer Science department growing
- Industry partnership programs
- Internship and recruitment pipeline

**Research Capabilities**:
- Micron School of Materials Science & Engineering
- Research partnerships with industry
- Potential data center research collaborations

**Workforce Development**:
- Continuing education programs
- Customized training for industry
- Idaho STEM Action Center coordination

### Fiber and Connectivity Infrastructure

**Boise/Treasure Valley**:
- **Lumen (CenturyLink)**: Major presence, long-haul fiber to Seattle, Portland, Salt Lake City, Denver
- **Zayo Group**: Dark fiber and lit services
- **Syringa Networks**: Idaho-based regional fiber provider, extensive statewide network
- **CableOne/Sparklight**: Regional provider with business services
- **Multiple smaller providers**: FirstDigital, Sumo Fiber, etc.

**Connectivity Quality**:
- Good connectivity to Seattle (8-12ms latency)
- Salt Lake City (6-10ms)
- Portland (10-15ms)
- Denver (12-18ms)
- Not tier-1 internet exchange point but adequate for most applications

**Rural Idaho Fiber**:
- **I-84 Corridor**: Reasonable fiber infrastructure Boise to Twin Falls
- **Northern Idaho**: Improving due to Spokane proximity and growth
- **Eastern Idaho**: More limited, Idaho Falls has moderate infrastructure
- **Very Rural**: Sparse infrastructure, build-out required

**State Broadband Initiatives**:
- Idaho Broadband Advisory Board established 2020
- Rural broadband expansion grants
- Department of Commerce broadband planning
- Improving but still developing

**Recommendation**: Boise/Treasure Valley has enterprise-grade fiber infrastructure suitable for data center operations. Rural locations require connectivity assessment and potential investment.

## Regulatory and Permitting Environment

### Pro-Business Regulatory Philosophy

Idaho's regulatory approach balances environmental protection with strong pro-business orientation:

**Core Principles**:
- **Streamlined Permitting**: Efficient processes, responsive agencies
- **Economic Development Priority**: Commerce Department actively facilitates major projects
- **Reasonable Regulation**: Environmental standards without California-style complexity
- **Stable Tax Environment**: Predictable, competitive tax structure
- **Responsive Government**: Agencies accessible and helpful to industry

### Idaho Public Utilities Commission (IPUC)

**Authority**: Regulates investor-owned utilities (Idaho Power, Avista) for rates and service

**Key Functions**:
- Rate case review and approval
- Integrated Resource Plan evaluation
- Large customer service dispute resolution
- Generally balanced approach - not anti-utility or anti-industry

**Data Center Relevance**:
- Can intervene in rate cases as large customer
- IPUC supportive of economic development
- Transparent regulatory process
- Less prescriptive than California or Oregon PUCs

**Contact**:
- Idaho Public Utilities Commission
- 11331 W Chinden Blvd, Bldg 8, Suite 201-A, Boise, ID 83714
- Phone: (208) 334-0300
- Website: puc.idaho.gov

### Environmental Permitting (Idaho DEQ)

Idaho Department of Environmental Quality administers federal and state environmental programs with efficiency focus:

**Air Quality Permits**:
- **Permit to Construct**: Required for diesel backup generators
- **Tier I, II, or III** process depending on emissions potential
- Most data centers qualify for Tier I (simplest) or Tier II
- Review timeline: 30-60 days for Tier I/II
- Cost: $500-$3,000 depending on complexity
- Much simpler than California or Oregon

**Water Quality Permits**:
- **Stormwater General Permit**: Construction disturbance >1 acre
- EPA delegated program - Idaho DEQ administers
- Notice of Intent (NOI) filing - straightforward process
- Cost: $200-$500
- Industrial discharge permits if needed

**Process Efficiency**:
- Idaho DEQ responsive and helpful
- Pre-application consultation available
- Timelines reliable
- Pro-business orientation while maintaining environmental standards

**Contact**:
- Idaho Department of Environmental Quality
- 1410 N Hilton, Boise, ID 83706
- Phone: (208) 373-0502
- Website: deq.idaho.gov

### Water Rights (Idaho Department of Water Resources)

**Idaho Water Law**:
- Prior appropriation doctrine ("first in time, first in right")
- Groundwater and surface water permits required
- Idaho Department of Water Resources (IDWR) administers

**Process**:
- **Application**: Submit water right permit application to IDWR
- **Review**: IDWR evaluates availability, existing rights, beneficial use
- **Public Notice**: Protest period for existing users
- **Approval**: If no conflicts, permit typically approved
- **Timeline**: 6-12 months
- **Cost**: $200-$500 application fees

**Snake River Basin Considerations**:
- Heavily appropriated for agriculture
- Eastern Snake River Plain Aquifer has restrictions in some areas
- Groundwater pumping moratoriums in certain zones
- Careful site selection required

**Municipal Water Alternative**:
- Boise, Meridian, Nampa have adequate municipal capacity
- Service agreements simpler than independent rights
- Recommended approach for most data centers

**Northern Idaho**:
- More abundant water resources
- Less appropriated than Snake River Basin
- Generally easier water rights process

**Contact**:
- Idaho Department of Water Resources
- 322 E Front Street, Boise, ID 83720
- Phone: (208) 287-4800
- Website: idwr.idaho.gov

### Local Land Use and Zoning

**County and City Processes**:
- Idaho has moderate land use regulation - more than Montana, less than Oregon
- Counties and cities adopt comprehensive plans and zoning ordinances
- Industrial uses typically allowed in appropriate zones

**Boise/Treasure Valley Process**:
- **Conditional Use Permit**: May be required for data centers in some zones
- **Public Hearings**: Planning & Zoning Commission, City Council
- **Timeline**: 3-6 months for conditional use permit
- **Process**: Structured but generally supportive of economic development
- **Opposition**: Minimal expected for well-designed industrial projects

**Building Permits**:
- IBC 2021 adopted statewide
- Local building departments administer
- Review timeline: 4-8 weeks
- Cost: $75K-$400K depending on jurisdiction and project size
- Seismic design requirements in southern Idaho

**Smaller Jurisdictions**:
- Faster processes in smaller cities and counties
- Less sophisticated review but more flexible
- Economic development priority

**Recommendation**: Engage local planning department early. Pre-application meetings identify issues and accelerate timeline.

## Economic Development Incentives

### Idaho Tax Reimbursement Incentive (TRI)

**Program Overview**:
- Idaho's primary economic development incentive
- Reimburses sales tax and/or employee withholding tax
- Performance-based over 5-15 year period
- Administered by Idaho Department of Commerce

**Eligibility**:
- New or expanding businesses
- Minimum capital investment (varies by county - typically $500K-$3M)
- Minimum job creation (typically 10-20 jobs)
- Wage requirements (county average or higher)
- Must be "traded sector" business (data centers can qualify)

**Benefits**:
- **Sales Tax Reimbursement**: Up to 30% of sales taxes paid on qualified construction materials and equipment over 15 years
- **Payroll Tax Reimbursement**: Up to 30% of employee income tax withholding over 15 years
- **Percentage varies by county** - rural counties get higher percentages
- **Discretionary Award**: Idaho Department of Commerce approval required

**Data Center Considerations**:
- Capital-intensive data centers well-suited for sales tax reimbursement
- Job creation requirements achievable (30-50 FTE typical facility)
- Wage requirements generally met by data center compensation
- Competitive application process - not guaranteed

**Value Example**:
- $150M construction/equipment at 6% sales tax = $9M sales tax paid
- 30% TRI reimbursement = $2.7M over 15 years
- Plus potential payroll tax reimbursement based on workforce

### Sales Tax Exemption for Production Equipment

**Idaho Code § 63-3622D**:
- Exempts "production equipment" from 6% sales tax
- Manufacturing and production facilities clearly qualify
- **Data Center Applicability**: Depends on use case and interpretation
  - **Cloud Services, Colocation**: May qualify as "production" of computing services
  - **Enterprise Internal Use**: Less clear
  - **Requires Idaho State Tax Commission determination**

**Potential Value**:
- $150M equipment at 6% sales tax = $9M savings if qualified
- Significant incentive if applicable
- Worth pursuing determination early in process

**Process**:
- Consult Idaho State Tax Commission
- Provide use case documentation
- Request formal determination
- May require Commerce Department support letter

### Other Idaho Tax Incentives

**Investment Tax Credit**:
- 3.75% credit on qualifying new business investments >$500K
- Applied against Idaho income tax
- Carry forward provisions if exceeds tax liability

**Research & Development Tax Credit**:
- 5% credit on increased R&D expenditures
- Less applicable to traditional data centers
- May apply if research computing component

**New Jobs Tax Credit**:
- $3,000 credit per new job
- Jobs must pay 150% of county minimum wage
- Smaller value vs. TRI but stackable

**Property Tax Exemptions**:
- Limited statewide exemptions
- Some local taxing districts offer abatements for economic development
- Negotiate with county commissioners and city councils
- Idaho property tax rates moderate (~1.0-1.5% of assessed value)

### Idaho Rebound (Workforce Development)

**Program**: Customized workforce training grants
- Up to 50% reimbursement for employee training costs
- New and incumbent workers
- Administered by Idaho Department of Commerce
- Valuable for data center technician training programs

### Idaho Department of Commerce Support

**Services**:
- Site selection assistance - comprehensive database and GIS tools
- Permitting navigation and agency coordination
- Incentive packaging and application support
- Workforce development coordination
- Utility and infrastructure facilitation
- Marketing and business recruitment

**Approach**:
- Proactive and responsive - "Open for Business" mentality
- Assigned project manager for major developments
- Strong relationships with local economic development organizations
- Much more engaged than Montana, comparable to Virginia/Texas approach

**Contact**:
- Idaho Department of Commerce
- 700 W State Street, Boise, ID 83720
- Phone: (208) 334-2470
- Email: business@commerce.idaho.gov
- Website: commerce.idaho.gov

## Site Selection Considerations

### Boise / Treasure Valley (Recommended Primary Target)

**Geographic Coverage**: Boise, Meridian, Nampa, Caldwell, Kuna and surrounding Ada and Canyon Counties

**Advantages**:
- **Workforce**: Largest labor market in Idaho (~350K metro), Micron/HP tech talent, Boise State University pipeline
- **Fiber**: Best connectivity in Idaho - Lumen, Zayo, Syringa, multiple providers
- **Utility**: Idaho Power excellent service and capacity, favorable rates
- **Infrastructure**: I-84 highway, Boise Airport, rail access
- **Economic Development**: Ada County and Canyon County active EDOs, Commerce Department support
- **Quality of Life**: Excellent for recruitment - outdoor recreation, growing metro amenities
- **Industrial Land**: Adequate availability, reasonable costs

**Challenges**:
- **Rising Costs**: Land, labor, housing increasing rapidly (but still competitive nationally)
- **Labor Competition**: Micron creates tight market for technical talent
- **Permitting**: More structured than rural Idaho (but still efficient)
- **Seismic**: Moderate seismic design requirements add cost

**Submarkets**:
- **Meridian**: Growing, good infrastructure, industrial parks available
- **Nampa**: Lower costs than Boise/Meridian, adequate infrastructure, Canyon County incentives
- **Boise**: Higher costs, limited large industrial sites, but best infrastructure
- **Kuna**: Emerging area southeast of Boise, lower costs, adequate access

**Land Costs**: $75K-$200K/acre for industrial sites

**Verdict**: **BEST OVERALL LOCATION** - optimal balance of infrastructure, workforce, costs, and market access.

### Idaho Falls / Eastern Idaho

**Coverage**: Idaho Falls, Pocatello, Blackfoot (Bonneville, Bannock, Bingham Counties)

**Advantages**:
- **Lower Costs**: Land, labor, housing 30-40% below Boise
- **Idaho National Laboratory**: Creates technical workforce (~5,000 employees), research opportunities
- **University Presence**: Idaho State University (Pocatello), University of Idaho research centers
- **Idaho Power Service**: Good utility access
- **Government Market**: Proximity to INL, military installations

**Challenges**:
- **Fiber Infrastructure**: More limited than Boise - requires connectivity assessment
- **Smaller Workforce**: Idaho Falls metro ~150K, Pocatello ~90K - limited data center talent
- **More Remote**: Further from major West Coast markets
- **Colder Winters**: Higher elevation, colder than Boise (design implications)
- **Water Rights**: Eastern Snake River Plain Aquifer restrictions in some areas

**Land Costs**: $40K-$100K/acre

**Verdict**: **VIABLE SECONDARY OPTION** - particularly for government/research-oriented applications or where lower costs justify connectivity tradeoffs.

### Twin Falls / Magic Valley

**Coverage**: Twin Falls, Jerome (I-84 corridor, south-central Idaho)

**Advantages**:
- **Low Costs**: Among lowest in Idaho - land, labor, housing very affordable
- **I-84 Corridor**: Fiber infrastructure adequate (Lumen, Syringa presence)
- **Idaho Power Service**: Good utility access and capacity
- **Agricultural Economy Diversification**: Strong local support for technology development
- **College of Southern Idaho**: Workforce training partner

**Challenges**:
- **Small Market**: Twin Falls metro ~50K - very limited workforce
- **Remote**: 130 miles from Boise, 450+ miles from major metros
- **Fiber**: Adequate for small/medium facility, may constrain large hyperscale
- **Recruitment**: Difficult to attract out-of-state talent to small market

**Land Costs**: $30K-$80K/acre

**Verdict**: **NICHE OPPORTUNITY** - best for cost-sensitive applications where small-town remoteness acceptable.

### Coeur d'Alene / Northern Idaho

**Coverage**: Coeur d'Alene, Post Falls, Sandpoint (Kootenai County, northern panhandle)

**Advantages**:
- **Spokane Proximity**: 30 miles from Spokane, WA - shares some infrastructure benefits
- **Quality of Life**: Exceptional outdoor recreation, growing destination
- **Growing Market**: Rapid population growth, tech industry interest
- **Avista Utility**: Good service, BPA access potential
- **Lower Wildfire Risk**: Compared to some forested areas
- **Water Resources**: Abundant water, less appropriated than Snake River

**Challenges**:
- **Smaller Market**: Coeur d'Alene metro ~175K - limited workforce
- **Fiber**: Improving but less robust than Boise
- **Avista Rates**: Slightly higher than Idaho Power
- **Wildfire/Smoke**: Northern Idaho forests have seasonal smoke impacts
- **Remote from Southern Idaho**: Separated from main Idaho economy

**Land Costs**: $60K-$150K/acre

**Verdict**: **EMERGING OPTION** - growing market with strong quality of life, but infrastructure less developed than Boise.

### Site Selection Recommendations

**Tier 1 Target**: Boise/Treasure Valley (Meridian, Nampa)
- Best overall infrastructure
- Optimal for enterprise or cloud service data centers
- Workforce and fiber justify higher costs

**Tier 2 Options**:
- Idaho Falls - if government/research focus or lower costs critical
- Coeur d'Alene - if Spokane connectivity leveraged and quality of life key

**Specialty/Niche**:
- Twin Falls - ultra low-cost, I-84 fiber access acceptable

**Avoid**: Very rural areas without existing fiber infrastructure

## Climate and Environmental Factors

### Temperature and Cooling

**Boise Climate**:
- **Average Annual Temperature**: 51°F
- **Winter**: December-February averages 30°F, lows to 0°F to -10°F occasionally
- **Summer**: June-August averages 75°F, peaks to 100-105°F
- **Diurnal Swing**: 25-35°F daily variation - excellent for free cooling
- **Dry Climate**: Low humidity enhances evaporative cooling effectiveness

**Free Cooling Potential**:
- Air-side economization viable ~70-80% of annual hours
- Direct outside air or indirect evaporative cooling highly effective
- PUE potential: 1.15-1.25 with optimized design
- Superior to warm climates, slightly less advantageous than Montana extreme cold

**Design Implications**:
- Prioritize air-side economization
- Size mechanical cooling for peak summer (100-105°F)
- Cold weather design for -10°F to -20°F (not Montana -40°F extremes)
- Excellent climate for data center operations - sweet spot between extreme cold and warm climates

### Wildfire and Air Quality

**Risk Profile**:
- **Northern Idaho**: Higher risk - forested areas, wildfire-prone
- **Boise/Treasure Valley**: Moderate risk - grassland fires, smoke from regional fires
- **Eastern Idaho**: Lower risk - high desert, less fuel
- **Fire Season**: June-September, particularly July-August

**Air Quality Impacts**:
- Summer smoke events from Idaho and Pacific Northwest fires
- Boise can experience "unhealthy" AQI days during major fire events
- Northern Idaho more severe - similar to Montana western valleys
- Eastern Idaho generally better air quality

**Mitigation**:
- Install MERV 13-16 filtration on outdoor air intakes
- Design for extended recirculation mode during smoke events
- Automated air quality monitoring and HVAC response
- Avoid Wildland-Urban Interface (WUI) zones
- Budget for increased filter replacement during fire season

### Seismic Considerations

**Seismic Risk**:
- **Southern Idaho (Boise area)**: Moderate seismic risk
  - Multiple fault systems including Boise Fault
  - Seismic Design Category C or D per building code
- **Northern Idaho**: Lower to moderate seismic risk
- **Eastern Idaho**: Moderate to low

**Design Requirements**:
- IBC 2021 seismic provisions mandatory
- Special structural detailing for seismic forces
- Equipment anchoring and seismic restraints
- UPS and battery seismic bracing
- Budget 3-5% construction premium for seismic design

### Water Resources

**Snake River Basin** (Southern Idaho):
- Heavily appropriated for agriculture
- Eastern Snake River Plain Aquifer partially restricted
- Groundwater permits require careful site selection
- Municipal water service recommended where available

**Northern Idaho**:
- More abundant water resources
- Less competition with agriculture
- Generally easier water rights process

**Recommendation**:
- Prioritize municipal water service agreements (Boise, Meridian, Nampa)
- Water-efficient cooling technologies
- Engage Idaho Department of Water Resources early
- Less contentious than Colorado, more managed than Montana

## Cost Benchmarks

### Electricity Costs

- **Idaho Power Schedule 19**: $0.050-$0.065/kWh blended (demand + energy)
- **Idaho Power Schedule 24** (>5 MW): $0.048-$0.060/kWh
- **Avista (Northern Idaho)**: $0.055-$0.070/kWh
- **Economic Development Rates**: Negotiable for major projects
- **Comparison**: 25-35% below national average, similar to Montana, lower than Washington

### Land Costs

- **Boise/Treasure Valley**: $75K-$200K/acre (rising rapidly)
- **Idaho Falls/Pocatello**: $40K-$100K/acre
- **Twin Falls**: $30K-$80K/acre
- **Coeur d'Alene**: $60K-$150K/acre
- **Rural Areas**: $10K-$40K/acre (but limited infrastructure)

### Construction Costs

- **Tier III Data Center**: $11M-$16M per MW (all-in)
- **Idaho premium**: At or slightly below national average
- **Seismic design**: Add 3-5% for Boise area
- **Labor costs**: 10-15% below coastal markets, comparable to regional average

### Labor Costs

**Wage Benchmarks** (Boise, 2026):
- **Data Center Manager**: $110K-$160K
- **Critical Facilities Engineer**: $85K-$130K
- **Network Engineer**: $80K-$120K
- **Facilities Technician**: $55K-$80K

**Factors**:
- Competitive with regional markets (Salt Lake City, Denver)
- 20-30% below Seattle, 30-40% below San Francisco
- Rising due to Micron competition and growth
- Quality of life partially offsets wage levels

### Property Taxes

- **Assessment Rate**: 100% of market value
- **Tax Rates**: Varies by jurisdiction
  - Ada County (Boise): ~1.0-1.2% of assessed value
  - Canyon County (Nampa): ~1.1-1.3%
  - Bonneville County (Idaho Falls): ~1.0-1.1%
- **Moderate nationally**: Lower than Texas or Northeast, higher than Wyoming
- **Exemptions/Abatements**: Limited but negotiable locally

### Sales Tax

- **Idaho Sales Tax**: 6% state rate
- **Production Equipment Exemption**: Potentially available - requires determination
- **TRI Reimbursement**: Up to 30% over 15 years
- **Net Impact**: 4.2% effective if TRI approved, 0% if production equipment exemption applies

### Water Costs

- **Municipal Service**: $2-$5/1,000 gallons (Boise/Treasure Valley)
- **Water Rights**: $5,000-$25,000/acre-foot (variable by location and seniority)
- **Well Drilling**: $40K-$120K for industrial well
- **Much cheaper than Colorado**: Water not the cost driver it is in some Mountain states

## Development Timeline

**Total Timeline**: 20-32 months from site selection to operations

### Phase-by-Phase Breakdown

**Phase 1: Market Assessment and Site Selection (2-4 months)**:
- Market analysis and use case validation
- Utility capacity assessment (Idaho Power or Avista)
- Fiber infrastructure evaluation
- Site shortlist development (3-5 candidates)
- Preliminary due diligence

**Phase 2: Utility Coordination and Agreements (3-5 months)**:
- Idaho Power interconnection study
- Electric service agreement negotiation
- Economic development rate discussions
- Renewable energy procurement strategy (if required)
- Substation/transmission planning

**Phase 3: Fiber Network Planning (2-4 months)**:
- Provider selection (Lumen, Zayo, Syringa)
- Network design and agreements
- Redundant path planning
- Bandwidth procurement
- If new build required: Add 4-8 months

**Phase 4: Environmental and Water Permits (3-5 months)**:
- Air quality Permit to Construct (2-3 months)
- Stormwater General Permit (1 month)
- Water right permit (6-12 months - can parallel other activities)
- Phase I/II Environmental Site Assessments

**Phase 5: Local Land Use and Building Permits (3-6 months)**:
- Conditional Use Permit if required (3-5 months)
- Building permit application and review (2-3 months)
- Can overlap with CUP process
- Public hearings and approvals

**Phase 6: Economic Incentive Applications (2-4 months)**:
- Tax Reimbursement Incentive (TRI) application to Commerce
- Production equipment exemption determination
- Local incentive negotiations
- Runs parallel with permitting

**Phase 7: Design and Engineering (6-9 months)**:
- Construction documents
- Seismic design (Boise area)
- Free cooling optimization
- Equipment procurement
- Contractor selection

**Phase 8: Construction (12-16 months)**:
- Site work and foundation
- Building construction
- MEP installation
- Commissioning
- 2-3 month weather contingency for winter (less than Montana)

**Phase 9: Commissioning and Launch (2-3 months)**:
- Integrated systems testing
- Tier certification if pursuing
- Operations transition
- Customer onboarding

### Critical Path Items

1. **Idaho Power interconnection and service agreement** - 12-18 months if substation work required
2. **Fiber infrastructure** - existing infrastructure 2-4 months, new build 6-12 months
3. **Local land use approval** - 3-6 months including public hearings
4. **Water rights permit** - 6-12 months (can parallel other activities)
5. **Construction weather** - winter delays possible, 2-3 month contingency

### Acceleration Opportunities

- Idaho permitting faster than Colorado/California - save 6-12 months
- Idaho Power responsive - faster than many utilities
- Commerce Department facilitation accelerates process
- Boise/Treasure Valley established infrastructure - minimal build-out

## Key Contacts and Resources

### State Agencies

**Idaho Department of Commerce**
- 700 W State Street, Boise, ID 83720
- Phone: (208) 334-2470
- Email: business@commerce.idaho.gov
- Website: commerce.idaho.gov
- **Services**: Site selection, incentives, permitting navigation, workforce development

**Idaho Public Utilities Commission**
- 11331 W Chinden Blvd, Bldg 8, Suite 201-A, Boise, ID 83714
- Phone: (208) 334-0300
- Website: puc.idaho.gov
- **Services**: Utility regulation, large customer advocacy

**Idaho Department of Environmental Quality**
- 1410 N Hilton, Boise, ID 83706
- Phone: (208) 373-0502
- Website: deq.idaho.gov
- **Services**: Air quality permits, water quality permits, environmental compliance

**Idaho Department of Water Resources**
- 322 E Front Street, Boise, ID 83720
- Phone: (208) 287-4800
- Website: idwr.idaho.gov
- **Services**: Water rights permits, groundwater management

**Idaho State Tax Commission**
- 800 Park Blvd, Boise, ID 83712
- Phone: (208) 334-7660
- Website: tax.idaho.gov
- **Services**: Sales tax, income tax, production equipment exemption determinations

### Utilities

**Idaho Power Company**
- Economic Development Department
- Phone: (208) 388-2323 / (800) 488-6151
- Email: EconomicDevelopment@idahopower.com
- Website: idahopower.com/econdev
- **Services**: Electric service, interconnection, capacity assessment, economic development rates

**Avista Corporation** (Northern Idaho)
- Economic Development
- Phone: (509) 495-4010
- Website: avistautilities.com
- **Services**: Electric service in Coeur d'Alene and northern Idaho

### Regional Economic Development

**Boise Metro Chamber of Commerce / Greater Boise Auditorium District**
- 250 S 5th Street, Suite 300, Boise, ID 83702
- Phone: (208) 472-5200
- Website: boisechamber.org

**Prosperity Idaho (Ada County EDO)**
- Phone: (208) 472-5230
- Website: prosperidaho.org

**Canyon County Development Corporation** (Nampa/Caldwell area)
- Phone: (208) 467-7974
- Website: canyoncounty.id.gov

**Regional Development Alliance (Idaho Falls region)**
- Phone: (208) 523-1010
- Website: rdasei.org

**Greater Pocatello Chamber of Commerce**
- Phone: (208) 233-1525
- Website: pocatelloidaho.com

### Fiber Providers

**Lumen (formerly CenturyLink)**
- Enterprise Sales: (877) 453-8353
- Website: lumen.com
- **Coverage**: Statewide long-haul, best Treasure Valley presence

**Zayo Group**
- Sales: (866) 364-4896
- Website: zayo.com
- **Coverage**: Dark fiber, lit services in major markets

**Syringa Networks**
- Phone: (208) 549-1600
- Website: syringanetworks.net
- **Coverage**: Idaho-based provider, extensive statewide fiber network

### Education and Workforce

**Boise State University**
- College of Engineering: (208) 426-1000
- Computer Science: (208) 426-1000
- Website: boisestate.edu
- **Services**: Engineering talent, CS graduates, research partnerships

**College of Western Idaho**
- Phone: (208) 562-3000
- Website: cwidaho.cc
- **Services**: Technical workforce training, facilities technician programs

**Idaho State University** (Pocatello)
- Phone: (208) 282-2211
- Website: isu.edu
- **Services**: Engineering, CS talent in eastern Idaho

**Idaho Department of Labor - Workforce Development**
- Phone: (208) 332-3570
- Website: labor.idaho.gov
- **Services**: Workforce training grants, recruitment assistance`,

  stepByStep: [
    {
      step: 1,
      title: 'Market Analysis and Idaho Value Proposition Assessment',
      description: 'Validate Idaho\'s advantages (power, climate, business environment) align with your data center strategy and use case.',
      duration: '2-4 weeks',
      deliverables: [
        'Idaho vs. alternatives analysis (Montana, Washington, Utah, Colorado)',
        'Use case fit assessment - Idaho works for wide range of applications',
        'Total cost of ownership modeling including incentives',
        'Market demand analysis - Boise tech sector, Pacific Northwest proximity',
        'Go/no-go decision with strategic rationale'
      ],
      tips: [
        'Idaho offers sweet spot: Montana-like power costs with much better infrastructure',
        'Suitable for enterprise, cloud services, colocation, wholesale - versatile market',
        'Boise metro provides workforce and connectivity Montana lacks',
        'Apple evaluation validates Idaho as viable tier-2 data center market',
        'Growing tech sector (Micron, HP, startups) creates ecosystem advantages',
        'Pro-business environment accelerates development vs. progressive states'
      ],
      responsibilities: [
        'Strategy team: Market positioning and competitive analysis',
        'Finance: Cost modeling and incentive value quantification',
        'Real estate: High-level site options and feasibility',
        'Engineering: Infrastructure requirements definition'
      ],
      prerequisites: [
        'Defined data center capacity (MW) and application profile',
        'Target customers or use case identified',
        'Preliminary budget parameters',
        'Timeline requirements'
      ]
    },
    {
      step: 2,
      title: 'Idaho Power Engagement and Capacity Confirmation',
      description: 'Engage Idaho Power for preliminary capacity assessment and understand electric service options, rates, and timeline.',
      duration: '4-6 weeks',
      deliverables: [
        'Idaho Power preliminary capacity confirmation for target areas',
        'Rate structure analysis - Schedule 19 vs. Schedule 24 vs. economic development rates',
        'Renewable energy profile and BPA access potential',
        'Transmission infrastructure assessment',
        'Interconnection requirements and timeline estimate',
        'Comparison with Avista if considering northern Idaho'
      ],
      tips: [
        'Idaho Power Economic Development team very responsive - engage directly',
        'Target Treasure Valley or I-84 corridor for best Idaho Power capacity',
        'Schedule 24 (>5 MW) provides best rates: $0.048-$0.060/kWh',
        'Idaho Power has Micron experience - understands large customer needs',
        'Renewable energy story strong - ~50% hydro generation, BPA access',
        'Ask about substation capacity and any required upgrades early',
        'Economic development rates potentially available for major projects'
      ],
      responsibilities: [
        'Real estate: Geographic targeting based on utility service area',
        'Engineering: Load requirements and interconnection specifications',
        'Procurement: Rate analysis and renewable energy strategy',
        'Finance: Power cost modeling over facility lifetime'
      ],
      prerequisites: [
        'Power capacity requirements (MW)',
        'Preliminary geographic focus (Boise, Idaho Falls, etc.)',
        'Load profile and phasing assumptions',
        'Renewable energy requirements if any'
      ]
    },
    {
      step: 3,
      title: 'Fiber Infrastructure and Connectivity Assessment',
      description: 'Evaluate fiber infrastructure in target markets and confirm connectivity to major internet exchange points.',
      duration: '3-5 weeks',
      deliverables: [
        'Fiber route mapping from Lumen, Zayo, Syringa Networks',
        'Connectivity assessment to Seattle, Portland, Salt Lake City, Denver',
        'Bandwidth availability and pricing',
        'Redundant path options for resilience',
        'Build-out requirements if new fiber needed',
        'Meet-me room and carrier diversity analysis'
      ],
      tips: [
        'Boise/Treasure Valley has enterprise-grade fiber - Lumen, Zayo, Syringa all present',
        'Lumen (CenturyLink legacy) has best long-haul connectivity to major markets',
        'Syringa Networks is Idaho-based provider with extensive statewide network',
        'Rural Idaho much more limited - assess carefully if not in Boise/I-84 corridor',
        'Seattle connectivity 8-12ms latency - adequate for most applications',
        'Idaho Falls and Coeur d\'Alene have moderate fiber, Twin Falls adequate',
        'If fiber build required, budget $50K-$150K per mile and 6-12 month timeline'
      ],
      responsibilities: [
        'Network engineering: Connectivity requirements and provider evaluation',
        'Real estate: Site selection constrained by fiber availability',
        'Procurement: Provider negotiations and bandwidth contracts',
        'Finance: Fiber infrastructure cost modeling'
      ],
      prerequisites: [
        'Bandwidth requirements and latency tolerance',
        'Redundancy requirements (N+1, diverse paths)',
        'Target geographic area from Step 2',
        'Budget for fiber infrastructure if build-out needed'
      ]
    },
    {
      step: 4,
      title: 'Site Selection and Due Diligence',
      description: 'Identify specific candidate sites in target markets with confirmed utility and fiber access, conduct environmental and technical due diligence.',
      duration: '6-10 weeks',
      deliverables: [
        'Shortlist of 3-5 candidate sites with utility capacity confirmed',
        'Fiber connectivity verified for each site',
        'Phase I Environmental Site Assessments',
        'Geotechnical investigation including seismic assessment',
        'Water availability evaluation (municipal service or groundwater)',
        'Zoning and land use analysis',
        'Seismic design requirements assessment (particularly Boise area)',
        'Comparative cost analysis across sites'
      ],
      tips: [
        'Boise/Treasure Valley (Meridian, Nampa) recommended for optimal infrastructure balance',
        'Meridian and Nampa have industrial parks with shovel-ready sites',
        'Engage local economic development organizations early - very helpful in Idaho',
        'Seismic design Category C or D in Boise area - affects structural costs',
        'Water rights less contentious than Colorado - municipal service preferred',
        'Ada County (Boise/Meridian) and Canyon County (Nampa/Caldwell) both excellent',
        'Idaho Falls viable if government focus or lower costs critical',
        'Avoid very rural sites unless fiber build-out justified'
      ],
      responsibilities: [
        'Real estate: Site identification, negotiation, due diligence coordination',
        'Environmental: Phase I ESA, wetlands/habitat assessment',
        'Geotechnical: Soil boring, seismic site class determination',
        'Engineering: Seismic design requirements, cooling system design',
        'Legal: Title review, water rights assessment'
      ],
      prerequisites: [
        'Utility capacity confirmed from Step 2',
        'Fiber infrastructure verified from Step 3',
        'Geographic focus narrowed (e.g., Treasure Valley)',
        'Budget parameters for land and infrastructure'
      ]
    },
    {
      step: 5,
      title: 'Idaho Department of Commerce Engagement and Incentive Strategy',
      description: 'Engage Idaho Department of Commerce for site selection support and develop comprehensive incentive strategy including TRI and tax exemptions.',
      duration: '4-6 weeks',
      deliverables: [
        'Commerce Department project manager assigned',
        'Tax Reimbursement Incentive (TRI) preliminary assessment',
        'Production equipment sales tax exemption determination strategy',
        'Local incentive opportunities identified (county/city level)',
        'Workforce development program coordination',
        'Incentive value modeling and application timeline',
        'Economic impact analysis for community relations'
      ],
      tips: [
        'Idaho Commerce very proactive - assign project manager for major developments',
        'TRI can reimburse up to 30% of sales tax and payroll tax over 15 years',
        'Production equipment exemption potentially worth $9M on $150M equipment - pursue determination',
        'Job creation and wage requirements reasonable for data centers',
        'Rural counties get higher TRI percentages - factor if considering outside Boise',
        'Commerce coordinates with local EDOs - streamlines incentive packaging',
        'Start incentive applications during permitting - don\'t wait for construction'
      ],
      responsibilities: [
        'Finance: Incentive applications and value quantification',
        'HR: Job creation and wage documentation for TRI',
        'Legal: Incentive agreement negotiation',
        'Government affairs: Commerce and local government coordination'
      ],
      prerequisites: [
        'Site selection narrowed or finalized',
        'Capital investment estimates',
        'Job creation projections (FTE count and wages)',
        'Project timeline for TRI performance periods'
      ]
    },
    {
      step: 6,
      title: 'Utility Service Agreement and Interconnection',
      description: 'Execute detailed interconnection study and negotiate electric service agreement with Idaho Power.',
      duration: '12-20 weeks',
      deliverables: [
        'Completed Idaho Power interconnection study',
        'Electric service agreement with capacity, rates, and delivery timeline',
        'Substation and transmission upgrade requirements (if any)',
        'Cost allocation for utility infrastructure',
        'Schedule 24 or economic development rate negotiation',
        'Renewable energy procurement strategy (if corporate requirement)',
        'Backup power coordination and utility interface'
      ],
      tips: [
        'Idaho Power Schedule 24 (>5 MW) provides favorable rates: $0.048-$0.060/kWh',
        'Interconnection study fees $50K-$100K - reasonable',
        'If substation work required, timeline extends 12-18 months - critical path',
        'Idaho Power experienced with large loads (Micron) - professional process',
        'Negotiate economic development rates for major projects - Idaho Power willing partner',
        'Idaho Power ~50% hydro generation - strong renewable story without mandates',
        'BPA access potential for western Idaho locations - explore for 100% renewable',
        'Push for firm service delivery commitment date in agreement'
      ],
      responsibilities: [
        'Engineering: Technical interconnection requirements and load profile',
        'Legal: Service agreement negotiation',
        'Finance: Rate analysis and long-term cost modeling',
        'Procurement: Renewable energy strategy if required'
      ],
      prerequisites: [
        'Site control (option or purchase agreement)',
        'Preliminary capacity confirmation from Step 2',
        'Defined load profile and phasing plan',
        'Interconnection study application fee paid'
      ]
    },
    {
      step: 7,
      title: 'Environmental Permitting and Water Rights',
      description: 'Obtain required environmental permits from Idaho DEQ and secure water rights or municipal service agreement for cooling.',
      duration: '12-20 weeks',
      deliverables: [
        'Permit to Construct (air quality) from Idaho DEQ for backup generators',
        'Stormwater General Permit from Idaho DEQ',
        'Water right permit from Idaho Department of Water Resources (if appropriating) OR municipal water service agreement',
        'Phase II Environmental Site Assessment (if Phase I identified concerns)',
        'Environmental compliance plan and record-keeping systems',
        'Well drilling permit if using groundwater'
      ],
      tips: [
        'Idaho DEQ permitting efficient and pro-business - 30-60 day air permit typical',
        'Tier I or II air quality permit process for most data centers - straightforward',
        'Stormwater General Permit simple - Notice of Intent filing',
        'Water strategy: prioritize municipal service (Boise, Meridian, Nampa) over independent rights',
        'If groundwater needed: engage IDWR early, 6-12 month permit process',
        'Snake River Basin more restricted than northern Idaho for water',
        'Idaho DEQ responsive - pre-application consultation available',
        'Much simpler permitting than California, Oregon, or Colorado'
      ],
      responsibilities: [
        'Environmental: Permit applications and agency coordination',
        'Engineering: Air emissions calculations, stormwater modeling, water needs',
        'Legal: Water rights application if needed',
        'Compliance: Permit tracking and record-keeping'
      ],
      prerequisites: [
        'Site control finalized',
        'Equipment selections for emissions calculations',
        'Site design for stormwater analysis',
        'Water source identified (municipal vs. groundwater)'
      ]
    },
    {
      step: 8,
      title: 'Local Land Use Approval and Building Permit',
      description: 'Obtain local zoning approval (conditional use permit if needed) and building permit from city or county.',
      duration: '12-24 weeks',
      deliverables: [
        'Conditional Use Permit (if required)',
        'Site plan approval',
        'Public hearing presentations (if required)',
        'Building permit application and approval',
        'Development agreement with local jurisdiction (if applicable)',
        'Impact fees calculated and paid',
        'Final land use approvals and construction authorization'
      ],
      tips: [
        'Idaho land use process structured but efficient - not California complexity',
        'Boise/Treasure Valley: expect 3-6 month conditional use permit process',
        'Industrial zones may allow data centers by-right - verify zoning early',
        'Public hearings generally supportive - data centers viewed positively (jobs, tax revenue)',
        'Building permit review 4-8 weeks in most jurisdictions',
        'IBC 2021 adopted statewide - seismic design required in Boise area',
        'Engage local planning department with pre-application meeting - helpful',
        'Local economic development organizations can facilitate approval process'
      ],
      responsibilities: [
        'Development team: Application management and hearing coordination',
        'Land use attorney: Zoning approval strategy (if conditional use required)',
        'Architect: Site plan and building design',
        'Civil engineer: Grading, drainage, utilities',
        'Government affairs: Local government relationships'
      ],
      prerequisites: [
        'Environmental permits in process or approved',
        'Utility service agreement executed or in negotiation',
        'Preliminary building design complete',
        'Site plan prepared'
      ]
    },
    {
      step: 9,
      title: 'Design Development and Equipment Procurement',
      description: 'Complete construction documents incorporating Idaho-specific requirements (seismic, climate) and procure long-lead equipment.',
      duration: '24-32 weeks',
      deliverables: [
        'Construction documents (architectural, structural, MEP)',
        'Seismic design for Boise area (SDC C or D)',
        'Air-side economization and free cooling system design',
        'Equipment specifications and procurement',
        'Cold weather design (-10°F to -20°F)',
        'Wildfire smoke filtration systems',
        'Final construction cost estimate',
        'Construction schedule',
        'Commissioning plan'
      ],
      tips: [
        'Seismic design mandatory in Boise area - budget 3-5% premium for structural systems',
        'Maximize air-side economization - Idaho climate excellent for free cooling',
        'Design for temperature range -10°F to 105°F (less extreme than Montana)',
        'MERV 13-16 filtration for wildfire smoke particularly if northern Idaho',
        'Idaho has limited local MEP firms with data center experience - likely import design team',
        'Boise State University partnerships possible for design or research',
        'Cold weather protection needed but not Montana -40°F extremes',
        'Snow loads moderate - per IBC requirements for Idaho'
      ],
      responsibilities: [
        'Architect: Construction documents and permit coordination',
        'Structural Engineer: Seismic design, foundation design',
        'MEP Engineer: Free cooling optimization, seismic equipment restraints',
        'Critical facilities consultant: Tier certification planning',
        'Procurement: Long-lead equipment orders'
      ],
      prerequisites: [
        'Building permit approved or in final review',
        'Utility service agreement executed',
        'Environmental permits approved',
        'Final site control and financing'
      ]
    },
    {
      step: 10,
      title: 'Construction, Commissioning, and Operations Launch',
      description: 'Execute construction accounting for Idaho weather, commission systems including seismic verification, and launch operations.',
      duration: '14-18 months',
      deliverables: [
        'Site work and foundation (including seismic considerations)',
        'Building construction with seismic structural systems',
        'MEP systems installation and testing',
        'Utility substation and service connection',
        'Backup power systems installation and testing',
        'Cooling systems commissioning across temperature range',
        'Seismic restraint verification for all critical equipment',
        'Integrated systems commissioning',
        'Certificate of Occupancy',
        'Operations workforce recruitment and training',
        'TRI and incentive compliance documentation'
      ],
      tips: [
        'Idaho construction season longer than Montana - April-November viable',
        'Build 2-3 month weather contingency (vs. 4-6 months Montana)',
        'Boise winters moderate - winter construction possible with planning',
        'Idaho construction costs at or below national average',
        'Local labor available - Boise construction market active',
        'Verify seismic restraints on all UPS, battery, generator, cooling equipment',
        'Test free cooling systems across full temperature range',
        'Coordinate with Idaho Power for substation energization well in advance',
        'Partner with Boise State or College of Western Idaho for technician training',
        'Recruit from Boise tech sector (Micron, HP, startups) for technical roles',
        'Document job creation for TRI compliance - ongoing reporting required'
      ],
      responsibilities: [
        'General contractor: Construction execution and schedule management',
        'Owner\'s representative: Quality control and coordination',
        'Utility: Substation and service line construction',
        'Commissioning agent: Systems testing and seismic verification',
        'HR: Workforce recruitment from Boise tech sector',
        'Operations: Operational readiness and transition',
        'Compliance: TRI reporting and incentive documentation'
      ],
      prerequisites: [
        'All permits and approvals finalized',
        'Equipment procurement completed',
        'Utility infrastructure construction scheduled',
        'Construction financing in place',
        'TRI and incentives approved'
      ]
    }
  ],

  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Idaho Department of Commerce',
      purpose: 'Primary state contact for site selection, incentive programs (TRI), permitting navigation, and comprehensive business support',
      contactType: 'authority',
      typicalEngagement: 'Assigned project manager for major developments, coordinates across state agencies and local governments',
      contactInfo: {
        website: 'https://commerce.idaho.gov',
        phone: '(208) 334-2470',
        email: 'business@commerce.idaho.gov'
      }
    },
    {
      role: 'Primary Electric Utility - Southern/Western Idaho',
      organization: 'Idaho Power Company',
      purpose: 'Investor-owned utility serving Boise/Treasure Valley, I-84 corridor, southern Idaho. Low-cost hydropower-based rates, large customer experience (Micron).',
      contactType: 'utility',
      typicalEngagement: 'Capacity assessment, interconnection study, service agreement, economic development rates for major loads',
      contactInfo: {
        website: 'https://www.idahopower.com/econdev',
        phone: '(208) 388-2323',
        email: 'EconomicDevelopment@idahopower.com'
      }
    },
    {
      role: 'Electric Utility - Northern Idaho',
      organization: 'Avista Corporation',
      purpose: 'Serves Coeur d\'Alene, Post Falls, northern panhandle. Washington-based utility with BPA access.',
      contactType: 'utility',
      typicalEngagement: 'Service for northern Idaho locations, capacity assessment, economic development coordination',
      contactInfo: {
        website: 'https://www.avistautilities.com',
        phone: '(509) 495-4010'
      }
    },
    {
      role: 'State Environmental Regulator',
      organization: 'Idaho Department of Environmental Quality',
      purpose: 'Issues air quality permits, water quality permits, stormwater permits. Pro-business, efficient processes.',
      contactType: 'authority',
      typicalEngagement: 'Permit to Construct (air), stormwater permits, environmental compliance',
      contactInfo: {
        website: 'https://www.deq.idaho.gov',
        phone: '(208) 373-0502'
      }
    },
    {
      role: 'Water Rights Administration',
      organization: 'Idaho Department of Water Resources',
      purpose: 'Administers water rights permits, groundwater management, Snake River Basin adjudication',
      contactType: 'authority',
      typicalEngagement: 'Water right permits, groundwater appropriation, water availability assessments',
      contactInfo: {
        website: 'https://idwr.idaho.gov',
        phone: '(208) 287-4800'
      }
    },
    {
      role: 'Utility Regulator',
      organization: 'Idaho Public Utilities Commission',
      purpose: 'Regulates Idaho Power, Avista, and other investor-owned utilities. Rate cases, service quality, resource planning.',
      contactType: 'authority',
      typicalEngagement: 'Large customer advocacy in rate proceedings, service dispute resolution if needed',
      contactInfo: {
        website: 'https://puc.idaho.gov',
        phone: '(208) 334-0300'
      }
    },
    {
      role: 'Tax Administration and Incentives',
      organization: 'Idaho State Tax Commission',
      purpose: 'Administers sales tax, income tax, property tax. Production equipment exemption determinations.',
      contactType: 'authority',
      typicalEngagement: 'Sales tax exemption applications, TRI coordination, tax compliance',
      contactInfo: {
        website: 'https://tax.idaho.gov',
        phone: '(208) 334-7660'
      }
    },
    {
      role: 'Regional Economic Development - Boise/Ada County',
      organization: 'Prosperity Idaho',
      purpose: 'Economic development organization for Ada County (Boise, Meridian, Eagle)',
      contactType: 'other',
      typicalEngagement: 'Site selection, local incentives, permitting facilitation, workforce development',
      contactInfo: {
        website: 'https://prosperidaho.org',
        phone: '(208) 472-5230'
      }
    },
    {
      role: 'Regional Economic Development - Canyon County',
      organization: 'Canyon County Development Corporation',
      purpose: 'Economic development for Canyon County (Nampa, Caldwell, western Treasure Valley)',
      contactType: 'other',
      typicalEngagement: 'Site selection, industrial park access, local incentives',
      contactInfo: {
        website: 'https://canyoncounty.id.gov',
        phone: '(208) 467-7974'
      }
    },
    {
      role: 'Regional Economic Development - Idaho Falls',
      organization: 'Regional Development Alliance',
      purpose: 'Economic development for eastern Idaho (Idaho Falls, Pocatello region)',
      contactType: 'other',
      typicalEngagement: 'Site selection for eastern Idaho, INL coordination, workforce development',
      contactInfo: {
        website: 'https://rdasei.org',
        phone: '(208) 523-1010'
      }
    },
    {
      role: 'Fiber Infrastructure - Long Haul Primary',
      organization: 'Lumen (formerly CenturyLink)',
      purpose: 'Major long-haul fiber provider connecting Idaho to Seattle, Portland, Salt Lake City, Denver',
      contactType: 'vendor',
      typicalEngagement: 'Fiber connectivity, lit and dark fiber services, bandwidth procurement',
      contactInfo: {
        website: 'https://lumen.com',
        phone: '(877) 453-8353'
      }
    },
    {
      role: 'Fiber Infrastructure - Dark Fiber',
      organization: 'Zayo Group',
      purpose: 'Dark fiber and high-capacity bandwidth provider in Idaho major markets',
      contactType: 'vendor',
      typicalEngagement: 'Dark fiber leasing, dedicated high-capacity circuits, network design',
      contactInfo: {
        website: 'https://zayo.com',
        phone: '(866) 364-4896'
      }
    },
    {
      role: 'Fiber Infrastructure - Regional Provider',
      organization: 'Syringa Networks',
      purpose: 'Idaho-based regional fiber provider with extensive statewide network including rural areas',
      contactType: 'vendor',
      typicalEngagement: 'Regional and statewide connectivity, Idaho market expertise',
      contactInfo: {
        website: 'https://syringanetworks.net',
        phone: '(208) 549-1600'
      }
    },
    {
      role: 'University Engineering Talent Pipeline',
      organization: 'Boise State University - College of Engineering',
      purpose: 'Largest engineering program in Idaho, located in Boise. Computer science, electrical engineering, civil engineering.',
      contactType: 'other',
      typicalEngagement: 'Graduate recruitment, internship programs, research partnerships, customized training',
      contactInfo: {
        website: 'https://boisestate.edu',
        phone: '(208) 426-1000'
      }
    },
    {
      role: 'Technical Workforce Training',
      organization: 'College of Western Idaho',
      purpose: 'Community college serving Treasure Valley with technical programs, facilities training, customized workforce development',
      contactType: 'other',
      typicalEngagement: 'Facilities technician training, HVAC/electrical programs, customized training for data center operations',
      contactInfo: {
        website: 'https://cwidaho.cc',
        phone: '(208) 562-3000'
      }
    },
    {
      role: 'Workforce Development',
      organization: 'Idaho Department of Labor - Workforce Development Division',
      purpose: 'State workforce development programs, Idaho Rebound customized training grants',
      contactType: 'authority',
      typicalEngagement: 'Training grants (Idaho Rebound), recruitment assistance, labor market data',
      contactInfo: {
        website: 'https://labor.idaho.gov',
        phone: '(208) 332-3570'
      }
    },
    {
      role: 'Technology Industry Association',
      organization: 'Trailhead',
      purpose: 'Idaho technology industry association and advocacy organization based in Boise',
      contactType: 'other',
      typicalEngagement: 'Industry networking, policy advocacy, talent pipeline development',
      contactInfo: {
        website: 'https://wearetrailhead.org'
      }
    }
  ],

  estimatedCosts: {
    total: '$130M - $200M for 10-15 MW Tier III facility',
    breakdown: [
      {
        item: 'Land Acquisition (12-20 acres)',
        cost: '$1.5M - $3.5M',
        notes: 'Boise/Treasure Valley $75K-$200K/acre (rising). Idaho Falls $40K-$100K/acre. Twin Falls $30K-$80K/acre.'
      },
      {
        item: 'Fiber Infrastructure (if build-out required)',
        cost: '$500K - $10M',
        notes: 'Boise/Treasure Valley: $500K-$2M for local connection to existing infrastructure. Rural areas: $5M-$10M+ for significant build. Much less than Montana due to better existing infrastructure.'
      },
      {
        item: 'Site Development and Utilities',
        cost: '$7M - $13M',
        notes: 'Site work, utility extensions, substation costs, stormwater infrastructure'
      },
      {
        item: 'Building Construction',
        cost: '$32M - $55M',
        notes: 'Shell and core for 80,000-120,000 sq ft. Idaho at or below national average. Add 3-5% for seismic design in Boise area.'
      },
      {
        item: 'Critical Power Systems',
        cost: '$38M - $65M',
        notes: 'UPS, backup generators, PDUs, switchgear. Seismic restraints required in Boise area add ~$500K-$1M.'
      },
      {
        item: 'Cooling Infrastructure',
        cost: '$20M - $38M',
        notes: 'Air-side economization prioritized for Idaho climate. Mechanical cooling for peak summer. Moderate costs vs. extreme climates.'
      },
      {
        item: 'Fire Suppression and Life Safety',
        cost: '$2.5M - $5.5M',
        notes: 'Pre-action sprinkler, VESDA, clean agent systems, seismic bracing'
      },
      {
        item: 'Security and Monitoring',
        cost: '$1.5M - $3.5M',
        notes: 'Access control, CCTV, intrusion detection, environmental monitoring'
      },
      {
        item: 'Network and Cabling',
        cost: '$3.5M - $7M',
        notes: 'Structured cabling, fiber infrastructure, meet-me room, carrier diversity'
      },
      {
        item: 'Water Systems',
        cost: '$200K - $1M',
        notes: 'Municipal service connection or well drilling plus treatment. Idaho water much cheaper than Colorado. $500K-$2M if water rights purchase needed.'
      },
      {
        item: 'Seismic Design and Equipment Restraints (Boise area)',
        cost: '$2M - $5M',
        notes: 'Structural seismic design (SDC C or D), equipment anchoring and bracing, UPS/battery restraints. Idaho-specific cost not present in Montana/Wyoming.'
      },
      {
        item: 'Wildfire Smoke Filtration',
        cost: '$400K - $1M',
        notes: 'Enhanced MERV 13-16 filtration, air quality monitoring, automated controls. More critical for northern Idaho.'
      },
      {
        item: 'Environmental Permits and Studies',
        cost: '$250K - $600K',
        notes: 'Air quality permit, stormwater, Phase I/II ESA, water rights assessment. Efficient Idaho process keeps costs moderate.'
      },
      {
        item: 'Legal, Permitting, and Entitlement',
        cost: '$1M - $2.5M',
        notes: 'Land use approval, attorneys, water rights counsel if needed. Streamlined Idaho process vs. California/Colorado.'
      },
      {
        item: 'Idaho Commerce Incentive Applications (TRI, etc.)',
        cost: '$100K - $300K',
        notes: 'Consulting for TRI application, production equipment exemption determination, economic impact analysis'
      },
      {
        item: 'Workforce Recruitment and Training',
        cost: '$800K - $2M',
        notes: 'Boise tech sector recruitment, out-of-state hiring, training programs. Competitive but manageable vs. Montana.'
      },
      {
        item: 'Commissioning and Certification',
        cost: '$1.5M - $3.5M',
        notes: 'Integrated systems commissioning, Tier certification, seismic testing verification'
      },
      {
        item: 'Soft Costs and Contingency',
        cost: '$13M - $22M',
        notes: '10-12% contingency for weather delays (2-3 months), seismic design iterations, market growth pressures'
      }
    ],
    notes: 'Idaho costs competitive with national average, below California/Washington, similar to Utah/Colorado. Seismic design in Boise area adds 3-5% vs. non-seismic locations. TRI incentive can reimburse up to 30% of sales tax over 15 years ($2M-$3M value on typical project). Production equipment exemption potentially worth additional $9M if qualified. Idaho offers best cost-infrastructure-business environment balance in Mountain West.',
    currency: 'USD',
    lastUpdated: '2026-01-07'
  },

  timeline: {
    total: '20-32 months from site selection to operations',
    phases: [
      {
        phase: 'Market Assessment and Idaho Value Validation',
        duration: '1-2 months',
        notes: 'Confirm Idaho advantages (power, climate, business environment, infrastructure) align with strategy'
      },
      {
        phase: 'Utility and Fiber Infrastructure Assessment',
        duration: '2-3 months',
        notes: 'Idaho Power capacity confirmation, fiber route mapping (Lumen, Zayo, Syringa), connectivity validation'
      },
      {
        phase: 'Site Selection and Due Diligence',
        duration: '2-3 months',
        notes: 'Target Boise/Treasure Valley. Phase I ESA, geotechnical including seismic, water assessment.'
      },
      {
        phase: 'Idaho Commerce Engagement and Incentive Strategy',
        duration: '1-2 months',
        notes: 'Commerce project manager assignment, TRI preliminary assessment, production equipment exemption strategy'
      },
      {
        phase: 'Utility Interconnection and Service Agreement',
        duration: '3-5 months',
        notes: 'Idaho Power interconnection study, service agreement, Schedule 24 or economic development rates'
      },
      {
        phase: 'Environmental Permitting',
        duration: '3-5 months',
        notes: 'Air quality Permit to Construct (2-3 months), stormwater (1 month), water rights (6-12 months parallel)'
      },
      {
        phase: 'Local Land Use and Building Permit',
        duration: '3-6 months',
        notes: 'Conditional Use Permit if needed (3-5 months), building permit (2-3 months). Efficient Idaho process.'
      },
      {
        phase: 'Incentive Applications (TRI, Exemptions)',
        duration: '2-4 months parallel with permitting',
        notes: 'Tax Reimbursement Incentive, production equipment exemption determination, local incentives'
      },
      {
        phase: 'Design and Equipment Procurement',
        duration: '6-8 months',
        notes: 'Construction documents including seismic design, free cooling optimization, equipment procurement'
      },
      {
        phase: 'Construction',
        duration: '14-18 months',
        notes: 'Including 2-3 month weather contingency. Idaho construction season longer than Montana (April-November viable).'
      },
      {
        phase: 'Commissioning and Launch',
        duration: '2-3 months',
        notes: 'Systems testing including seismic verification, operations transition, TRI compliance documentation'
      }
    ],
    factors: [
      'Idaho Power interconnection - if substation work required, adds 12-18 months to critical path',
      'Fiber infrastructure - Boise/Treasure Valley existing infrastructure minimizes delay vs. rural build-out',
      'Seismic design - Boise area requirements add design time but manageable',
      'Winter weather - 2-3 month construction contingency (less impact than Montana)',
      'Permitting efficiency - Idaho saves 6-12 months vs. California, Colorado, or Washington',
      'TRI and incentive approval - 2-4 months, runs parallel with permitting'
    ],
    criticalPath: [
      'Idaho Power interconnection and service agreement - 12-18 months if infrastructure needed',
      'Local land use approval - 3-6 months including public hearings',
      'Building permit with seismic design review - 2-3 months',
      'Construction weather constraints - 2-3 month contingency for winter'
    ],
    parallelActivities: [
      'Environmental permitting concurrent with land use approval',
      'TRI and incentive applications concurrent with permitting',
      'Design development concurrent with approval processes',
      'Fiber network agreements concurrent with utility coordination',
      'Workforce recruitment concurrent with construction'
    ]
  },

  practicalTips: [
    'Idaho offers "sweet spot" in Mountain West - Montana-like power costs ($0.048-$0.060/kWh) with much better infrastructure, workforce, and market access. Best overall value proposition.',
    'Target Boise/Treasure Valley (Meridian, Nampa specifically) for optimal balance of infrastructure, workforce, fiber connectivity, and costs. This is Idaho\'s data center-ready market.',
    'Idaho Power very responsive and experienced with large loads (Micron). Engage early for capacity assessment and pursue Schedule 24 or economic development rates for best pricing.',
    'Leverage Idaho Tax Reimbursement Incentive (TRI) - can reimburse up to 30% of sales tax and payroll tax over 15 years. Worth $2M-$3M+ on typical project. Start application during permitting.',
    'Pursue production equipment sales tax exemption determination - potentially worth $9M on $150M equipment. Requires Idaho State Tax Commission ruling. Well worth the effort.',
    'Idaho Department of Commerce assigns project managers for major developments - very helpful. Engage early and leverage their facilitation across state agencies.',
    'Seismic design mandatory in Boise area (SDC C or D) - budget 3-5% construction premium and verify all critical equipment properly restrained. Not optional.',
    'Idaho climate excellent for free cooling - air-side economization viable 70-80% of year. PUE of 1.15-1.25 achievable. Design cooling systems to maximize this advantage.',
    'Fiber infrastructure good in Boise/Treasure Valley - Lumen, Zayo, Syringa all present with long-haul connectivity. Rural Idaho much more limited - verify before site selection.',
    'Boise tech ecosystem (Micron, HP, startups) creates workforce advantages but also competition. Partner with Boise State University and College of Western Idaho for talent pipeline.',
    'Idaho permitting 6-12 months faster than California, Washington, or Colorado - significant competitive advantage. DEQ and local governments pro-business and efficient.',
    'Water strategy: prioritize municipal service agreements (Boise, Meridian, Nampa all adequate capacity) over independent water rights. Much simpler than Colorado.',
    'Install enhanced air filtration (MERV 13-16) for wildfire smoke - Idaho experiencing increasing summer fire impacts. Design HVAC for extended recirculation mode.',
    'Idaho construction costs at or below national average (unlike California/Washington premiums). Labor available, material costs reasonable, construction season April-November.',
    'Apple\'s evaluation of Idaho validates market viability for major technology infrastructure. Cite this in stakeholder communications and financing discussions.',
    'Northern Idaho (Coeur d\'Alene) emerging option - Spokane proximity, quality of life, Avista service. Less developed than Boise but worth considering for specific use cases.',
    'Idaho Falls viable if lower costs critical or government/INL connections valuable. Trade connectivity and workforce access for 30-40% cost reduction vs. Boise.',
    'Build 2-3 month weather contingency in construction schedule - Idaho winters moderate but can impact outdoor work November-March. Much better than Montana 4-6 months.',
    'Idaho no sales tax on production equipment (if qualified) PLUS TRI reimbursement on other sales taxes = double tax benefit. Stack incentives for maximum value.',
    'Engage local economic development organizations (Prosperity Idaho, Canyon County) - very helpful for site selection, permitting navigation, and local incentive packaging.'
  ],

  commonMistakes: [
    'Overlooking Idaho entirely in site selection - focusing only on "tier 1" markets (Virginia, Oregon, Texas) while missing Idaho\'s superior cost-infrastructure balance.',
    'Failing to engage Idaho Department of Commerce early - missing assigned project manager support and incentive opportunities. Commerce very proactive if engaged.',
    'Not pursuing Tax Reimbursement Incentive (TRI) - leaving $2M-$3M on table. Application process reasonable and Commerce supports major projects.',
    'Ignoring production equipment sales tax exemption potential - failing to pursue determination could cost $9M. Worth consulting tax experts and Idaho State Tax Commission.',
    'Underestimating seismic design requirements in Boise area - deploying non-seismic design in SDC C or D zone. Code compliance mandatory and costly to retrofit.',
    'Assuming rural Idaho has adequate fiber infrastructure - pursuing low-cost rural sites without connectivity assessment. Fiber build-out costs can exceed land savings.',
    'Not negotiating economic development rates with Idaho Power - accepting standard Schedule 19 tariff. Idaho Power willing to negotiate for major projects.',
    'Overlooking Boise tech sector for workforce recruitment - focusing only on out-of-state hiring. Micron, HP, and startup ecosystem create local talent pool.',
    'Using California or Washington regulatory playbook - over-engineering environmental compliance. Idaho much more streamlined - don\'t overcomplicate.',
    'Failing to maximize free cooling design - not fully leveraging Idaho\'s excellent climate. Air-side economization 70-80% of year possible but requires proper design.',
    'Not partnering with Boise State University or College of Western Idaho for workforce development - missing ready talent pipeline and customized training opportunities.',
    'Underestimating Boise market growth and cost increases - using outdated cost assumptions. Land, labor, housing all rising rapidly though still competitive nationally.',
    'Pursuing very large facility without phased approach - Idaho market still emerging. Consider phased development to match market absorption.',
    'Ignoring wildfire smoke air quality impacts - not installing adequate filtration. Summer smoke events increasing and will impact operations without proper HVAC design.',
    'Not engaging local economic development organizations - trying to navigate alone. Prosperity Idaho, Canyon County Development very helpful and responsive.',
    'Assuming Idaho Power capacity unlimited - skipping formal interconnection study. Even with Micron experience, large loads require infrastructure assessment.',
    'Overlooking water rights process entirely - assuming municipal service automatic. Engage IDWR and confirm water availability strategy early.',
    'Not leveraging Idaho Rebound workforce training grants - missing 50% reimbursement on employee training costs. Free money for technician development programs.',
    'Failing to document and communicate economic impact - not building community support. Idaho receptive to economic development but likes to see job creation and investment.',
    'Using aggressive construction schedule without weather contingency - not accounting for 2-3 month winter impacts. Idaho better than Montana but still requires buffer.'
  ],

  faqs: [
    {
      question: 'Why should I consider Idaho vs. more established data center markets like Oregon, Washington, or Colorado?',
      answer: 'Idaho offers unique combination of advantages that established markets cannot match: (1) POWER COSTS - Idaho Power rates $0.048-$0.060/kWh for large customers, 25-35% below national average and comparable to cheapest markets. ~50% hydropower generation provides strong sustainability positioning. (2) BUSINESS ENVIRONMENT - Strongly pro-business with efficient permitting (6-12 months faster than CA/WA/CO), competitive tax incentives (TRI, production equipment exemption), and responsive state government. (3) INFRASTRUCTURE - Unlike Montana/Wyoming, Idaho (particularly Boise/Treasure Valley) has enterprise-grade fiber from Lumen/Zayo/Syringa, adequate workforce from Micron/HP ecosystem, and proven capacity (Idaho Power serves >100 MW Micron load). (4) COSTS - Construction costs at or below national average, land 50-70% cheaper than Seattle/Portland/Denver, labor 20-30% cheaper than coastal markets. (5) CLIMATE - Excellent for free cooling (70-80% of year), PUE 1.15-1.25 achievable. (6) MARKET POSITION - Emerging market with growth potential, not saturated like Northern Virginia or constrained like California. Apple\'s evaluation validates viability. VERDICT: Idaho delivers Montana economics with Washington-level infrastructure - best of both worlds for many use cases.',
      category: 'Market Positioning',
      relatedCheckpoints: ['idaho-dc-overview']
    },
    {
      question: 'What are Idaho Power rates and how do they compare to other utilities?',
      answer: 'Idaho Power offers some of lowest industrial electricity rates in western United States: (1) SCHEDULE 19 (Large General Service) - $0.050-$0.065/kWh blended rate including demand charges for customers >1 MW. (2) SCHEDULE 24 (Extra Large General Service) - $0.048-$0.060/kWh for loads >5 MW with higher load factor. Better rates for larger, consistent loads. (3) ECONOMIC DEVELOPMENT RATES - Negotiable for major projects creating significant economic impact. Can achieve $0.045-$0.055/kWh for very large customers. (4) GENERATION MIX - ~50% hydroelectric (Hells Canyon Complex, Snake River dams), ~35% natural gas, ~10% coal (declining), ~5% renewables. Strong renewable credentials. (5) BPA ACCESS - Western Idaho has access to Bonneville Power Administration hydropower through Idaho Power purchases. Potential for 100% renewable positioning. COMPARISONS - National average industrial: $0.068/kWh (Idaho Power 25-35% lower), Washington (BPA direct): $0.030-$0.040/kWh (lower but limited availability), Montana (NorthWestern): $0.040-$0.055/kWh (comparable), Oregon (PGE): $0.060-$0.075/kWh (higher), California (PG&E): $0.150-$0.200/kWh (2-3x higher). VALUE - $0.020/kWh savings vs. national average = $1.75M annually for 10 MW facility operating at 90% load factor. Over 15 years: $26M NPV savings.',
      category: 'Energy & Utilities',
      relatedCheckpoints: ['idaho-dc-overview']
    },
    {
      question: 'How does Idaho\'s Tax Reimbursement Incentive (TRI) work for data centers?',
      answer: 'Idaho TRI is performance-based incentive providing significant value: (1) STRUCTURE - Reimburses up to 30% of sales taxes and/or payroll withholding taxes over 15-year period based on county, project type, and economic impact. (2) ELIGIBILITY - Must be new or expanding business in "traded sector" (data centers can qualify), meet minimum capital investment ($500K-$3M varies by county), create minimum jobs (typically 10-20), pay wages at or above county average. Data centers readily meet requirements. (3) SALES TAX COMPONENT - Idaho 6% sales tax on construction materials and equipment. $150M project = $9M sales tax paid. 30% TRI = $2.7M reimbursed over 15 years. (4) PAYROLL TAX COMPONENT - Alternative or additional to sales tax. 30% of employee state income tax withholding reimbursed. 40 employees averaging $80K salary = ~$2.4M withholding over 15 years, 30% TRI = $720K. (5) APPLICATION - Through Idaho Department of Commerce. Discretionary award - not guaranteed but data centers well-positioned due to capital intensity and job creation. Commerce assigns project manager to help. (6) PERFORMANCE-BASED - Must maintain job and investment commitments. Annual reporting required. (7) STACKING - Can combine with production equipment sales tax exemption (if qualified) for additional savings. EXAMPLE VALUE - $150M project qualifying for 30% sales tax TRI = $2.7M, plus payroll TRI = $720K. Total $3.4M+ over 15 years, NPV ~$2.5M. Worth pursuing for any significant Idaho data center project.',
      category: 'Incentives & Tax',
      relatedCheckpoints: ['idaho-dc-overview']
    },
    {
      question: 'Does Idaho offer sales tax exemption for data center equipment like Virginia or Arizona?',
      answer: 'Idaho does not have Virginia/Arizona-style blanket data center sales tax exemption, but has TWO pathways potentially providing similar or better benefit: (1) PRODUCTION EQUIPMENT EXEMPTION (Idaho Code § 63-3622D) - Exempts "production equipment" from 6% sales tax. Manufacturing clearly qualifies. DATA CENTER APPLICABILITY depends on use case and Idaho State Tax Commission interpretation. Cloud services, colocation, managed services may qualify as "production" of computing services. Enterprise internal-use data centers less clear. MUST obtain formal determination from Tax Commission with Commerce Department support. If qualified: $150M equipment at 6% = $9M savings. HUGE if applicable. (2) TAX REIMBURSEMENT INCENTIVE (TRI) - Even if production equipment exemption does not apply, TRI can reimburse up to 30% of sales taxes paid over 15 years. $150M at 6% = $9M paid, 30% TRI = $2.7M reimbursed. COMBINED POTENTIAL - If production equipment exemption applies to servers/IT equipment but not building/MEP, could exempt $60M equipment ($3.6M savings) AND get TRI on remaining $90M construction sales tax ($5.4M paid, $1.6M TRI reimbursement). RECOMMENDATION - Pursue production equipment exemption determination early in project. Engage Idaho State Tax Commission and Commerce Department. Even if denied, TRI provides substantial value. Idaho\'s approach potentially MORE valuable than Virginia\'s blanket exemption when TRI included.',
      category: 'Incentives & Tax',
      relatedCheckpoints: ['idaho-dc-overview']
    },
    {
      question: 'What is the Boise technology ecosystem and how does it support data center workforce needs?',
      answer: 'Boise has emerged as significant secondary tech hub with assets that support data center development: (1) MICRON TECHNOLOGY - Largest private employer in Idaho (7,000+ employees), massive semiconductor manufacturing presence, $15B+ expansion underway. Creates: technical workforce (engineers, facilities technicians, process engineers), political support for tech industry, proof Idaho can support major technology infrastructure, competition for talent but also ecosystem depth. (2) HEWLETT-PACKARD - ~1,000 employees in printing division manufacturing and development. Long-term Idaho presence, adds to tech talent pool. (3) STARTUP ECOSYSTEM - Growing tech startup scene: Cradlepoint (sold to Ericsson), Kount (sold to Equinix - data center relevance!), Clearwater Analytics (publicly traded), plus dozens of smaller companies. Creates entrepreneurial tech culture. (4) BOISE STATE UNIVERSITY - College of Engineering 3,000+ students, Computer Science department, Micron School of Materials Science & Engineering. Talent pipeline for engineering, CS, data center operations roles. Industry partnership programs, internships, research collaborations possible. (5) COLLEGE OF WESTERN IDAHO - Technical training programs, facilities maintenance, HVAC/electrical trades. Partner for data center technician development. (6) WORKFORCE SIZE - ~20,000 technology workers in Boise metro. Small vs. Seattle (250K+) but adequate for data center staffing (30-50 FTE typical facility). (7) RECRUITMENT ADVANTAGES - Quality of life (outdoor recreation, low crime), cost of living (still 30-40% below Seattle despite increases), growing metro amenities, family-friendly. Attracts California and Seattle transplants. CHALLENGES - Micron creates labor market competition, wage pressure increasing, limited experienced data center workforce. STRATEGY - Partner with Boise State/CWI, recruit from Micron/HP for facilities roles, leverage quality of life for out-of-state hiring, offer competitive compensation.',
      category: 'Workforce & Talent',
      relatedCheckpoints: ['idaho-dc-overview']
    },
    {
      question: 'How does seismic risk in southern Idaho impact data center design and costs?',
      answer: 'Southern Idaho including Boise area has MODERATE seismic risk that affects design: (1) SEISMIC CONTEXT - Multiple active fault systems including Boise Fault. Magnitude 6-7 earthquakes possible though infrequent. NOT California-level risk but not negligible. (2) BUILDING CODE - IBC 2021 classifies Boise area as Seismic Design Category C or D depending on specific location and soil conditions. REQUIRES: Special structural detailing, seismic force-resisting systems, equipment anchoring and restraints, rigorous seismic design calculations. (3) STRUCTURAL IMPACTS - Moment frames, braced frames, or shear walls required. Foundation design for seismic loading. Increased reinforcing steel and connections. Structural cost premium 3-5% vs. non-seismic design. (4) EQUIPMENT IMPACTS - ALL critical equipment must be seismically restrained: UPS systems, batteries, switchgear, generators, PDUs, chillers, CRAC/CRAH units, raised floor systems, cable trays, piping. Seismic restraint equipment and installation adds $500K-$1M on typical facility. (5) DESIGN REQUIREMENTS - Structural engineer must perform seismic analysis, design seismic force-resisting systems, specify equipment anchorage. Geotechnical engineer determines seismic site class from soil borings. More design time and cost vs. non-seismic locations. (6) COMMISSIONING - Verify all seismic restraints properly installed per design. Critical for insurance and code compliance. (7) COST IMPACT - Total seismic premium: structural 3-5% ($1M-$2.5M on $50M building), equipment restraints $500K-$1M, engineering fees $200K-$400K. TOTAL $2M-$4M on typical facility. (8) NORTHERN IDAHO - Coeur d\'Alene area has LOWER seismic risk, less stringent requirements. RECOMMENDATION - Budget seismic costs in Boise area, use experienced structural engineer, verify contractor seismic restraint installation, consider northern Idaho if seismic costs problematic.',
      category: 'Technical Design',
      relatedCheckpoints: ['idaho-dc-overview']
    },
    {
      question: 'Which Idaho location is best for data center development?',
      answer: 'Location depends on priorities, but BOISE/TREASURE VALLEY is clear primary target for most use cases: BOISE/TREASURE VALLEY (Meridian, Nampa) - BEST OVERALL: Largest market (350K metro), best fiber infrastructure (Lumen, Zayo, Syringa), Idaho Power excellent service and rates, adequate workforce (Micron, HP, Boise State), quality of life for recruitment, airport connectivity, industrial land available. SPECIFIC SUBMARKETS: Meridian (growing, good infrastructure, industrial parks), Nampa (lower costs, Canyon County incentives, adequate infrastructure), Boise proper (highest costs, limited large sites but best amenities). CHALLENGES: Rising costs (land $75K-$200K/acre), labor competition from Micron, seismic design requirements. VERDICT: Optimal balance for enterprise, cloud, colocation applications. IDAHO FALLS/EASTERN IDAHO - SECONDARY OPTION: Lower costs (land $40K-$100K/acre, labor 30-40% below Boise), Idaho National Laboratory creates technical workforce and research opportunities, Idaho State University talent, Idaho Power service, government/defense market proximity. CHALLENGES: Smaller workforce (150K metro), more limited fiber, more remote from major markets, colder climate, water rights more restricted. VERDICT: Consider if cost savings critical or government/research focus. TWIN FALLS - NICHE LOW-COST: Very low costs (land $30K-$80K/acre), I-84 fiber infrastructure adequate for small/medium facility, Idaho Power service, agricultural diversification support. CHALLENGES: Small market (50K metro), very limited workforce, remote, difficult recruitment. VERDICT: Only for ultra cost-sensitive applications. COEUR D\'ALENE/NORTHERN IDAHO - EMERGING: Quality of life, Spokane proximity (30 miles), growing market, Avista service with BPA access potential, abundant water. CHALLENGES: Smaller market (175K), less developed infrastructure than Boise, Avista rates slightly higher, wildfire smoke risk. VERDICT: Consider for Spokane connectivity leverage or quality of life recruitment. RECOMMENDATION: 90% of projects should target Boise/Treasure Valley (Meridian or Nampa specifically) for best infrastructure-cost balance.',
      category: 'Site Selection',
      relatedCheckpoints: ['idaho-dc-overview']
    },
    {
      question: 'How does Idaho compare to Montana, Wyoming, and Utah for data center development?',
      answer: 'Idaho occupies advantageous middle position among Mountain states: IDAHO vs. MONTANA - Idaho ADVANTAGES: Much better fiber infrastructure (Boise has enterprise fiber vs. Montana sparse), better workforce availability (Boise tech sector vs. Montana 1.1M total population), less extreme climate (-10°F vs. -40°F Montana), faster market access (Seattle 5 hours vs. 8+ hours), more developed economy. Idaho TRADE-OFFS: Slightly higher power costs ($0.048-$0.060/kWh vs. Montana $0.040-$0.055/kWh), seismic design costs Idaho has vs. Montana minimal, moderately higher land/labor costs. VERDICT: Idaho superior for most applications - only pursue Montana if absolute lowest power cost justifies extreme infrastructure challenges. IDAHO vs. WYOMING - Idaho ADVANTAGES: Better fiber infrastructure (Wyoming very limited outside Cheyenne), better workforce (Boise tech sector vs. Wyoming 580K population), Idaho Power 50% hydro renewable story vs. Wyoming coal-heavy, actual tech ecosystem vs. Wyoming resource economy. Wyoming ADVANTAGES: No corporate income tax (Idaho 6.75%), no individual income tax (Idaho progressive up to 5.8%), potentially lower costs. VERDICT: Idaho better developed for data centers - Wyoming advantages marginal vs. infrastructure gaps. IDAHO vs. UTAH - More competitive comparison. Utah ADVANTAGES: Larger market (Salt Lake City 1.2M metro vs. Boise 350K), better fiber infrastructure (major internet hub), more data center precedent (NSA facility, eBay, others), larger tech sector. Idaho ADVANTAGES: Lower power costs (Idaho Power $0.048-$0.060 vs. Rocky Mountain Power $0.060-$0.075), better climate for cooling (Boise cooler than Salt Lake), less market saturation, potentially better incentives (TRI). VERDICT: Utah tier-1.5 market, Idaho tier-2. Choose Utah for larger scale/better connectivity, choose Idaho for better economics/less competition. RANKING FOR DATA CENTERS: 1. Idaho (best balance), 2. Utah (larger market, higher costs), 3. Montana (cheapest power, infrastructure challenges), 4. Wyoming (limited infrastructure).',
      category: 'Market Comparison',
      relatedCheckpoints: ['idaho-dc-overview']
    }
  ],

  regulatoryReferences: [
    {
      name: 'Idaho Public Utilities Commission Regulations',
      type: 'state',
      citation: 'IDAPA 31',
      agency: 'Idaho Public Utilities Commission',
      url: 'https://puc.idaho.gov',
      description: 'Governs IPUC authority over investor-owned utilities including Idaho Power and Avista'
    },
    {
      name: 'Idaho Water Law - Prior Appropriation',
      type: 'state',
      citation: 'Idaho Code § 42-101 et seq.',
      agency: 'Idaho Department of Water Resources',
      url: 'https://idwr.idaho.gov/water-rights/',
      description: 'Establishes prior appropriation doctrine and water rights permitting requirements'
    },
    {
      name: 'Idaho Air Quality Regulations',
      type: 'state',
      citation: 'IDAPA 58.01.01',
      agency: 'Idaho Department of Environmental Quality',
      url: 'https://www.deq.idaho.gov/air-quality/',
      description: 'Permit to Construct requirements for stationary sources including diesel generators'
    },
    {
      name: 'Idaho Sales Tax Exemption for Production Equipment',
      type: 'state',
      citation: 'Idaho Code § 63-3622D',
      agency: 'Idaho State Tax Commission',
      url: 'https://tax.idaho.gov',
      description: 'Exempts production equipment from 6% sales tax. Data center applicability requires determination.'
    },
    {
      name: 'Idaho Tax Reimbursement Incentive (TRI)',
      type: 'state',
      citation: 'Idaho Code § 63-4402',
      agency: 'Idaho Department of Commerce',
      url: 'https://commerce.idaho.gov/grow-your-business/business-advantages/incentives/',
      description: 'Performance-based sales tax and payroll tax reimbursement for qualifying new/expanding businesses'
    }
  ],

  stateSpecificNotes: [
    {
      state: 'idaho',
      requirements: [
        'Permit to Construct (air quality) required from Idaho DEQ for diesel backup generators',
        'Stormwater General Permit for construction disturbance >1 acre',
        'Water right permit from Idaho Department of Water Resources if appropriating groundwater or surface water',
        'Building permit from local jurisdiction - IBC 2021 with seismic design requirements (SDC C or D in Boise area)',
        'Conditional Use Permit may be required depending on local zoning - generally streamlined process',
        'Seismic design mandatory for southern Idaho (Boise area) - equipment anchoring and structural systems',
        'Enhanced air filtration recommended for wildfire smoke impacts (MERV 13-16)',
        'Sales tax on construction/equipment (6%) unless production equipment exemption applies',
        'Tax Reimbursement Incentive (TRI) application recommended - up to 30% reimbursement over 15 years',
        'Fiber infrastructure assessment critical - excellent in Boise/Treasure Valley, limited in rural areas'
      ],
      incentives: [
        'Tax Reimbursement Incentive (TRI) - up to 30% of sales tax and/or payroll tax over 15 years',
        'Production Equipment Sales Tax Exemption - potentially exempts data center servers/equipment (requires determination)',
        'Idaho Rebound - workforce training grants up to 50% reimbursement',
        'Local economic development incentives vary by jurisdiction (property tax abatement, fee waivers, infrastructure support)',
        'Negotiated economic development electricity rates with Idaho Power for major projects',
        'Access to BPA hydropower for 100% renewable positioning (particularly western Idaho)'
      ],
      agencies: [
        'Idaho Department of Commerce (primary economic development, TRI, site selection)',
        'Idaho Public Utilities Commission (utility regulation)',
        'Idaho Department of Environmental Quality (air quality, water quality, environmental permits)',
        'Idaho Department of Water Resources (water rights)',
        'Idaho State Tax Commission (sales tax, income tax, production equipment exemptions)',
        'Idaho Power Company (primary electric utility southern/western Idaho)',
        'Avista Corporation (electric utility northern Idaho)',
        'Local planning and building departments (city/county)',
        'Boise State University, College of Western Idaho (workforce development)'
      ],
      notes: 'Idaho represents optimal balance in Mountain West region: low-cost renewable-heavy electricity ($0.048-$0.060/kWh from Idaho Power), strongly pro-business regulatory environment with efficient permitting, excellent infrastructure in Boise/Treasure Valley (fiber from Lumen/Zayo/Syringa, tech workforce from Micron/HP ecosystem), competitive tax incentives (TRI potentially worth $2M-$3M, production equipment exemption potentially $9M), and cool climate enabling PUE 1.15-1.25. Seismic design requirements in Boise area add $2M-$4M but manageable. Apple evaluation validates emerging data center market. Idaho Department of Commerce assigns project managers for major developments - very supportive. Boise/Treasure Valley (particularly Meridian and Nampa) recommended primary target - best infrastructure, workforce, and connectivity while maintaining cost advantages. Idaho offers Montana economics with Washington-level infrastructure - best of both worlds for many data center applications. Suitable for enterprise, cloud services, colocation, wholesale - versatile market unlike Montana\'s narrow use cases.'
    }
  ],

  permitTypes: [
    {
      name: 'Permit to Construct (Air Quality)',
      agency: 'Idaho Department of Environmental Quality - Air Quality Division',
      timeline: '30-60 days',
      cost: '$500 - $3,000',
      required: true
    },
    {
      name: 'Stormwater General Permit',
      agency: 'Idaho Department of Environmental Quality - Water Quality Division',
      timeline: '15-30 days',
      cost: '$200 - $500',
      required: true
    },
    {
      name: 'Water Right Permit',
      agency: 'Idaho Department of Water Resources',
      timeline: '6-12 months',
      cost: '$200 - $500 application fee',
      required: true
    },
    {
      name: 'Conditional Use Permit (if applicable)',
      agency: 'Local City or County Planning Department',
      timeline: '3-6 months',
      cost: '$3,000 - $20,000',
      required: false
    },
    {
      name: 'Building Permit',
      agency: 'Local City or County Building Department',
      timeline: '4-8 weeks',
      cost: '$75,000 - $400,000',
      required: true
    }
  ],

  prerequisites: [],

  tags: ['idaho', 'mountain', 'data-center', 'idaho-power', 'bpa', 'hydropower', 'boise', 'micron', 'seismic-design', 'tax-reimbursement-incentive', 'treasure-valley'],

  lastUpdated: '2026-01-07',

  contributors: ['Idaho Data Center Development Team']
}];
