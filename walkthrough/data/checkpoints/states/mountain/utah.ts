import { WalkthroughCheckpoint } from '../../../../types/index';

export const UTAH_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'utah-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Utah',
  estimatedDuration: '14-20 months',
  overview: `Utah has emerged as one of the premier data center destinations in the United States, anchored by the Salt Lake City metropolitan area's "Silicon Slopes" technology corridor. The state offers an exceptional combination of low costs, business-friendly policies, aggressive economic development incentives, and strategic connectivity positioning between coastal markets. Major hyperscalers including Meta (Eagle Mountain), Google, and Microsoft have established significant presence, validating Utah's value proposition.

The state's competitive advantages are compelling: no renewable energy mandate (allowing access to low-cost fossil generation while renewables remain optional), abundant land at competitive prices, a young and educated workforce pipeline from universities including University of Utah and Brigham Young University, and extraordinarily aggressive economic development support through the Governor's Office of Economic Opportunity (Go Utah). Utah consistently ranks in the top tier for business climate and has cultivated a reputation for streamlined permitting and pro-development policies.

However, Utah shares water challenges common to the arid West. The Great Salt Lake is at historically low levels, raising environmental and health concerns. The state operates under prior appropriation water law, similar to Colorado, though Utah has been more pragmatic in facilitating water transfers for economic development purposes. Data center developers should expect water efficiency requirements but will find the permitting environment significantly more accommodating than progressive states.

Utah's political environment is conservative and pro-business, with Republican supermajorities in the legislature and a business-focused Governor's Office. This creates a predictable regulatory environment, though developers should still demonstrate environmental stewardship and community benefits. The Salt Lake City metro area exhibits more progressive tendencies but remains far more business-friendly than comparable markets on the coasts.`,

  objectives: [
    'Leverage Utah Governor\'s Office of Economic Opportunity (Go Utah) for comprehensive project support and incentive maximization',
    'Navigate water rights allocation under Utah Division of Water Rights while demonstrating conservation practices',
    'Secure power agreements with Rocky Mountain Power, municipal utilities, or Utah Associated Municipal Power Systems',
    'Utilize aggressive tax incentives including Enterprise Zone credits, Economic Development Tax Increment Financing (EDTIF), and sales tax exemptions',
    'Target strategic locations including Eagle Mountain (Meta data center site), West Jordan, and emerging Tooele County corridor',
    'Engage Salt Lake City Department of Air Quality for air permit requirements (serious ozone non-attainment area)',
    'Leverage skilled workforce from University of Utah, BYU, and robust tech ecosystem',
    'Capitalize on strategic mid-continent location for latency optimization and disaster recovery positioning'
  ],

  requiredDocuments: [
    {
      name: 'Water Rights Application or Change Application',
      description: 'Application to Utah Division of Water Rights for new water right appropriation or change of existing right to industrial use',
      required: true
    },
    {
      name: 'Economic Development Tax Increment Financing (EDTIF) Application',
      description: 'Application to Go Utah for EDTIF agreement providing up to 30% tax credit on new state taxes paid for up to 20 years',
      required: false
    },
    {
      name: 'Enterprise Zone Tax Credit Application',
      description: 'Application for tax credits based on job creation, capital investment, and location in designated enterprise zones',
      required: false
    },
    {
      name: 'Air Quality Approval Order Application',
      description: 'Application to Utah Division of Air Quality for approval order for diesel generators and stationary sources',
      required: true
    },
    {
      name: 'Utah Pollutant Discharge Elimination System (UPDES) Permit',
      description: 'Stormwater discharge permit for construction and operations from Utah Division of Water Quality',
      required: true
    },
    {
      name: 'Local Business License',
      description: 'Business license from city/county where facility will be located',
      required: true
    },
    {
      name: 'Site Development Plan',
      description: 'Detailed site plan showing building, parking, utilities, landscaping for local planning approval',
      required: true
    },
    {
      name: 'Utility Service Agreement',
      description: 'Power purchase agreement with Rocky Mountain Power, municipal utility, or independent power provider',
      required: true
    },
    {
      name: 'Sales Tax Exemption Certificate',
      description: 'Certificate for data center equipment sales tax exemption under Utah Code § 59-12-104',
      required: false
    },
    {
      name: 'Transportation Impact Study',
      description: 'Analysis of traffic impacts for projects generating significant additional traffic',
      required: true
    }
  ],

  technicalStandards: [
    {
      title: 'Utah Data Center Sales Tax Exemption',
      version: '2025',
      reference: 'Utah Code § 59-12-104(41)',
      summary: 'Exempts qualifying data center equipment from state and local sales taxes. Requires minimum $150M investment over 5 years and creation of 25 jobs paying 125% of county average.',
      url: 'https://le.utah.gov/xcode/Title59/Chapter12/59-12-S104.html',
      organization: 'Utah State Legislature',
      mandatory: false
    },
    {
      title: 'Economic Development Tax Increment Financing (EDTIF)',
      version: '2025',
      reference: 'Utah Code § 63N-2-106',
      summary: 'Provides tax credits equal to percentage of new state taxes generated by project. Up to 30% credit for up to 20 years. Discretionary program through Go Utah.',
      url: 'https://business.utah.gov/programs/edtif/',
      organization: 'Governor\'s Office of Economic Opportunity',
      mandatory: false
    },
    {
      title: 'Utah Enterprise Zone Act',
      version: '2025',
      reference: 'Utah Code § 63N-2-201 et seq.',
      summary: 'Provides tax credits for businesses in designated enterprise zones based on job creation, capital investment, and other factors. Statewide program.',
      url: 'https://business.utah.gov/programs/enterprise-zones/',
      organization: 'Governor\'s Office of Economic Opportunity',
      mandatory: false
    },
    {
      title: 'Utah Water Rights Law',
      version: '2025',
      reference: 'Utah Code § 73-3-1 et seq.',
      summary: 'Governs appropriation and use of water in Utah under prior appropriation doctrine. Administered by Division of Water Rights.',
      url: 'https://water.utah.gov/',
      organization: 'Utah Division of Water Rights',
      mandatory: true
    },
    {
      title: 'Utah Air Quality Rules - Approval Orders',
      version: '2024',
      reference: 'UAC R307-401',
      summary: 'Requires approval order from Division of Air Quality for new sources including diesel generators. Salt Lake and Utah counties are serious non-attainment for ozone.',
      url: 'https://deq.utah.gov/air-quality',
      organization: 'Utah Division of Air Quality',
      mandatory: true
    },
    {
      title: 'International Building Code - Utah Amendments',
      version: '2021',
      reference: 'IBC 2021 Utah',
      summary: 'Adopted statewide with Utah-specific amendments. Addresses seismic requirements, energy efficiency, and high-altitude considerations.',
      organization: 'Utah Department of Commerce',
      mandatory: true
    },
    {
      title: 'Rocky Mountain Power Integrated Resource Plan',
      version: '2023',
      reference: 'Docket No. 23-035-10',
      summary: 'Details RMP generation planning including coal retirements, renewable additions, and large customer service capabilities',
      url: 'https://www.rockymountainpower.net/about/regulatory.html',
      organization: 'Rocky Mountain Power',
      mandatory: false
    }
  ],

  risks: [
    {
      title: 'Great Salt Lake Water Crisis and Environmental Scrutiny',
      description: 'Great Salt Lake at historically low levels, exposing toxic dust and creating environmental health concerns. Water use for industrial purposes faces increasing public scrutiny despite business-friendly state government.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Implement water-efficient cooling technologies (air-side economization, closed-loop systems)',
        'Target locations with existing municipal water allocations rather than new agricultural transfers',
        'Prepare robust water conservation and monitoring plan for public relations',
        'Consider Eagle Mountain or Tooele County where water allocation less contentious than Salt Lake County',
        'Engage Utah Division of Water Rights early for pragmatic water use approval pathway',
        'Monitor Great Salt Lake legislative developments and potential new regulations'
      ],
      category: 'regulatory',
      costImpact: '$1M-$3M for water-efficient cooling systems and conservation measures'
    },
    {
      title: 'Salt Lake City Air Quality - Ozone Non-Attainment',
      description: 'Salt Lake and Utah counties designated serious non-attainment for ozone. Strict emissions controls on diesel generators and potential operational limitations during high pollution events.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Specify Tier 4 Final diesel generators with lowest NOx emissions',
        'Consider natural gas generators or fuel cells as alternative to diesel',
        'Implement strict testing protocols to minimize runtime during summer ozone season',
        'Design for maximum utility redundancy to reduce backup generator reliance',
        'Engage Division of Air Quality early for approval order strategy',
        'Consider locations outside Salt Lake/Utah county non-attainment area (Box Elder, Tooele)'
      ],
      category: 'regulatory',
      costImpact: '$500K-$1.5M for enhanced emissions controls and alternative backup power technologies'
    },
    {
      title: 'Rocky Mountain Power Coal Transition Uncertainty',
      description: 'RMP transitioning away from coal but slower than other states. Future rate impacts from renewable integration and coal plant retirements create cost uncertainty.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Negotiate long-term power purchase agreements with rate certainty provisions',
        'Explore Utah Associated Municipal Power Systems (UAMPS) service for potential cost advantages',
        'Monitor Utah Public Service Commission proceedings on RMP resource planning',
        'Consider on-site generation or energy storage for cost hedging',
        'Evaluate renewable energy procurement for corporate customer requirements independent of state mandate',
        'Engage in Public Service Commission rate cases to advocate for data center rate structures'
      ],
      category: 'financial',
      costImpact: 'Potential 10-15% electricity cost increases over 10-year horizon'
    },
    {
      title: 'Seismic Activity - Wasatch Fault',
      description: 'Wasatch Front sits on major fault zone with significant earthquake potential. Salt Lake City area has 7.0+ magnitude earthquake risk.',
      likelihood: 'low',
      impact: 'high',
      mitigations: [
        'Design to IBC 2021 seismic requirements with Utah amendments',
        'Conduct site-specific geotechnical investigation and seismic hazard analysis',
        'Specify seismically-rated equipment and installation (racks, UPS, cooling)',
        'Implement seismic bracing for all critical systems',
        'Consider enhanced business continuity with geographically separated redundancy',
        'Secure earthquake insurance and evaluate deductibles carefully'
      ],
      category: 'technical',
      costImpact: '$2M-$5M for seismic design enhancements on $150M facility'
    },
    {
      title: 'Rapid Growth and Infrastructure Strain',
      description: 'Utah experiencing fastest population and economic growth in US. Transportation infrastructure, housing, and utilities struggling to keep pace. Could impact construction costs and timelines.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Engage utilities 18-24 months in advance for capacity confirmation',
        'Lock in construction pricing early through guaranteed maximum price contracts',
        'Source materials locally or establish firm delivery commitments',
        'Engage workforce housing strategy for construction and operations labor',
        'Monitor Utah Department of Transportation (UDOT) capital projects for access impacts',
        'Consider less congested locations like Tooele County or Eagle Mountain'
      ],
      category: 'operational',
      costImpact: '$3M-$8M potential cost escalation on $150M project due to growth pressures'
    },
    {
      title: 'Workforce Competition in Tech-Heavy Market',
      description: 'Silicon Slopes technology concentration creates intense competition for technical talent. Adobe, Goldman Sachs, Qualtrics, and others competing for same workforce.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Offer compensation packages competitive with tech sector (15-20% premium over facility management baseline)',
        'Partner with University of Utah and BYU for talent pipelines',
        'Develop relationships with Salt Lake Community College technical programs',
        'Implement strong benefits package emphasizing work-life balance valued in Utah culture',
        'Consider remote work policies for non-24/7 operations roles',
        'Leverage Utah quality of life and lower cost of living as recruitment advantage'
      ],
      category: 'operational',
      costImpact: '$200K-$400K annual premium for 50-person facility vs. non-tech markets'
    },
    {
      title: 'Winter Inversion Air Quality Impacts',
      description: 'Salt Lake Valley experiences winter temperature inversions trapping pollution. Can impact outdoor equipment operation and employee health during sustained events.',
      likelihood: 'medium',
      impact: 'low',
      mitigations: [
        'Design outdoor air intakes with enhanced filtration for particulate matter',
        'Plan for reduced outdoor activity and potential operational adjustments during inversions',
        'Monitor Utah Division of Air Quality alerts and automate HVAC responses',
        'Consider employee health programs and air quality monitoring',
        'Locate in areas less prone to inversion (higher elevations, outside valleys)'
      ],
      category: 'operational',
      costImpact: '$200K-$500K for enhanced filtration and air quality systems'
    }
  ],

  detailedContent: `# Data Center Development in Utah: Complete State Guide

## Executive Summary

Utah has rapidly emerged as a tier-one data center market, offering an exceptional value proposition: aggressive economic development incentives (among the best in the nation), low operating costs, business-friendly regulatory environment, strategic mid-continent location, and strong technology workforce. The state's "Silicon Slopes" corridor has attracted major hyperscalers with Meta's Eagle Mountain facility representing the largest data center investment in Utah history.

Key competitive advantages include comprehensive sales tax exemptions for qualifying data centers, Economic Development Tax Increment Financing (EDTIF) credits up to 30% of new state taxes for 20 years, no renewable energy mandate (though renewables available for corporate ESG requirements), and streamlined permitting through pro-development local governments. Utah consistently ranks among the best states for business and has cultivated this reputation through decades of consistent policy.

## Regulatory Environment

### Governor's Office of Economic Opportunity (Go Utah)

Go Utah serves as the state's primary economic development agency and provides comprehensive support for major projects. Unlike many states, Go Utah takes active role in facilitating development:

**Services Provided**:
- Incentive structuring and negotiation (EDTIF, Enterprise Zones, local partnerships)
- Site selection assistance with detailed analysis
- Permitting navigation and agency coordination
- Workforce development coordination with universities and technical colleges
- Political engagement and stakeholder management

**Key Contact**: business.utah.gov or (801) 538-8700

Go Utah has established track record with data center projects and should be first call when considering Utah.

### Utah Public Service Commission (UPSC)

Regulates investor-owned utilities including Rocky Mountain Power (division of PacifiCorp). Unlike some states, UPSC has been pragmatic in approving utility infrastructure for economic development and rates for large customers.

**Key Proceedings**:
- Rocky Mountain Power rate cases and resource planning
- Large customer rate structures and economic development rates
- Renewable energy integration and cost allocation

**Data Center Relevance**: Can intervene in rate proceedings if RMP rates become uncompetitive or service quality issues arise.

### Water Rights Administration

Utah operates under **prior appropriation** doctrine but has been more flexible than Colorado in facilitating water rights changes for economic development.

**Utah Division of Water Rights** administers:
- New water right applications
- Change applications (converting agricultural to industrial use)
- Water right transfers and conveyances
- Water use reporting and enforcement

**Data Center Process**:
1. Identify available water rights (municipal allocation or purchase from agricultural users)
2. File change application if converting existing right
3. Publish notice and address any protests (30-45 day period)
4. Division reviews for impairment of other rights and public interest
5. Approval typically 4-8 months for uncontested applications

**Key Difference from Colorado**: Utah Division of Water Rights more business-oriented and pragmatic in approving industrial water use changes, especially for high-value economic development.

### Air Quality Permitting

**Utah Division of Air Quality (DAQ)** regulates air emissions. Critical considerations:

**Non-Attainment Areas**:
- Salt Lake County: Serious non-attainment for ozone
- Utah County: Serious non-attainment for ozone
- Cache County: Moderate non-attainment for PM2.5

Stricter emissions controls apply in non-attainment areas.

**Approval Order Requirements**:
- Diesel generators: Required for any size in non-attainment areas, >600 HP elsewhere
- Emissions modeling required for large generator installations
- Testing and runtime limitations during ozone season (May-September)
- Best Available Control Technology (BACT) determination

**Timeline**: 60-90 days for approval order, can extend to 120 days for complex sources

**Strategy**: Early engagement with DAQ on BACT determination and operational constraints. Consider natural gas generators or locations outside non-attainment areas.

## Economic Development Incentives

### Data Center Sales Tax Exemption

Utah offers **one of the best sales tax exemptions in the nation** for qualifying data centers.

**Utah Code § 59-12-104(41)**:
- **Exempts**: Computer hardware, software, servers, routers, switches, cooling equipment, UPS systems, generators, and related equipment
- **Requirements**:
  - Minimum $150M capital investment over 5 years
  - Create 25 jobs paying 125% of county average wage
  - Equipment must be used in data center operation
- **Value**: Utah combined state/local sales tax ~6.85%, so exemption worth ~$10M+ on $150M equipment investment

**Application Process**: File sales tax exemption certificate with Utah State Tax Commission. Requires attestation of investment commitment and job creation targets.

### Economic Development Tax Increment Financing (EDTIF)

Utah's **most powerful incentive** for large projects. Discretionary program through Go Utah.

**Structure**:
- Tax credit equal to percentage of **new state taxes** generated by project (income tax withholding, corporate income tax, sales tax on construction)
- Up to **30% credit** typical for large data center projects
- Duration: Up to **20 years**
- Performance-based: Credits only available as taxes actually paid

**Example**: $200M data center creating 50 jobs at $80K average salary
- Annual state income tax withholding: ~$200K
- Corporate income tax: ~$500K (on facility profits)
- 30% EDTIF credit: ~$210K/year for up to 20 years = $4.2M NPV

**Application**: Competitive process through Go Utah. Requires demonstration of:
- Significant capital investment
- Quality job creation (wage thresholds)
- But-for test (project would not occur without incentive)
- Community benefit

**Timeline**: 2-4 months negotiation and approval through Go Utah board

### Enterprise Zone Tax Credits

**Statewide program** available in designated enterprise zones (covers much of industrial/commercial land).

**Credits Available**:
- Tax credit for each new employee: $750-$1,500 per job depending on county
- Additional credits for targeted industries
- Investment tax credits for qualifying equipment
- Clean fuel vehicle credits

**Requirements**:
- Create minimum number of jobs (varies by zone, typically 5-10)
- Pay minimum wage thresholds
- Maintain jobs for 3+ years

**Value**: More modest than EDTIF but easier qualification and faster approval

### Local Incentives

Cities and counties in Utah compete aggressively for data center projects:

**Common Local Incentives**:
- Property tax abatement or PILOT (payment in lieu of taxes) agreements
- Expedited permitting and dedicated project managers
- Impact fee waivers or reductions
- Infrastructure extensions at public cost
- Fee rebates (plan review, building permit, etc.)

**Key Markets**:
- **Eagle Mountain**: Aggressively pursuing data center development, offering comprehensive incentive packages (Meta site)
- **West Jordan**: Established data center presence, pro-development
- **Tooele County**: Emerging market, very aggressive on incentives and lowest costs
- **Salt Lake County**: More limited incentives but best connectivity and labor

### Combined Incentive Value

**Well-structured incentive package** for $200M data center can deliver:
- Sales tax exemption: $10-13M
- EDTIF credits (NPV 20 years): $3-6M
- Enterprise Zone credits: $500K-$1M
- Local incentives: $2-5M
- **Total: $15-25M** (7-12% of capital investment)

This positions Utah among top tier of data center incentive states.

## Utility Landscape

### Rocky Mountain Power (RMP)

**Primary Electric Utility** - Division of PacifiCorp serving most of Utah

**Service Territory**: Salt Lake metro, Utah County (Provo/Orem), much of state outside municipal utility areas

**Generation Portfolio**:
- Coal: ~40% (declining, plant retirements planned)
- Natural gas: ~30%
- Renewables (wind/solar): ~25% and growing
- Hydro: ~5%

**Rates**: Competitive at $0.055-$0.075/kWh for large industrial customers (Schedule 9)

**Large Customer Service**:
- Dedicated economic development team
- Willing to negotiate custom rates for very large loads (50+ MW)
- Interconnection study process similar to other IOUs
- 18-24 month lead time for major substation additions

**Data Center Considerations**:
- No renewable energy mandate, so standard service is fossil-heavy but low-cost
- Renewable energy available through Blue Sky program or custom PPAs for corporate ESG requirements
- RMP transitioning generation mix, expect gradual rate increases

**Contact**: Rocky Mountain Power Economic Development - (888) 221-7070

### Utah Associated Municipal Power Systems (UAMPS)

**Municipal utility consortium** providing wholesale power to municipal utilities statewide.

**Member Utilities Serving Potential Data Center Sites**:
- Provo Power
- Murray City Power
- Spanish Fork City
- Others across state

**Advantages**:
- Potentially more flexible than IOU on custom arrangements
- Public power can offer rate stability
- Faster decision-making than investor-owned utilities

**Challenges**:
- Limited to municipal utility service territories
- May have capacity constraints for very large loads

### Municipal Utilities

Several cities operate their own electric utilities:

**Salt Lake City Department of Public Utilities**: Limited excess capacity, focus on existing customer base

**Provo Power**: Part of UAMPS, serves Utah County, data center-friendly

**Murray City Power**: Serves Murray area, smaller scale but flexible

**Strategy**: Evaluate municipal utility service if site in their territory for potential cost and service advantages.

## Site Selection Considerations

### Salt Lake City Metro

**Core Urban Market**:
- **Pros**: Best connectivity, deepest talent pool, established data center presence, proximity to airport
- **Cons**: Highest land costs ($300K-$600K/acre), air quality non-attainment restrictions, limited large parcels, traffic congestion
- **Best For**: Retail colocation, connectivity-intensive applications, metro access requirements

### Eagle Mountain (Southwest Salt Lake County)

**Emerging Tier-1 Location** - Meta selected for major data center campus

**Advantages**:
- Large parcels available (100+ acres possible)
- Lower land costs ($75K-$200K/acre)
- City aggressively pro-data center with streamlined permitting
- Rocky Mountain Power infrastructure investments to support Meta facility benefit future development
- Less air quality regulatory burden than Salt Lake City proper
- Water allocation available through municipal planning

**Challenges**:
- More remote from Salt Lake City core (40+ miles)
- Fiber connectivity growing but not as dense as urban core (improving)
- Smaller local workforce (longer commutes)

**Status**: Rapidly emerging as Utah's primary data center corridor, similar to Northern Virginia or Phoenix West Valley

**Contact**: Eagle Mountain Economic Development - (801) 789-6300

### West Jordan / South Valley

**Established Data Center Area**:
- Multiple existing data centers (QTS, others)
- Good connectivity and Rocky Mountain Power capacity
- Industrial zoning in place
- Moderate land costs ($150K-$350K/acre)
- Balance of access and cost

### Tooele County (West of Salt Lake)

**Lowest Cost Option**:
- Very low land costs ($25K-$100K/acre)
- Abundant land for campus development
- Less regulatory complexity
- County very pro-development and aggressive on incentives

**Challenges**:
- Limited fiber connectivity (requires extension)
- 30+ miles from Salt Lake City
- Smaller workforce (significant commute)
- Less transmission capacity (requires utility infrastructure investment)

**Best For**: Large hyperscale deployments where cost optimization critical and campus model feasible

### Utah County (Provo/Orem)

**"Silicon Slopes" Tech Hub**:
- Concentrated technology ecosystem (Adobe, Qualtrics, Vivint, etc.)
- Strong university talent (BYU, UVU)
- UAMPS municipal power option
- Lower costs than Salt Lake County

**Considerations**:
- Ozone non-attainment (air quality restrictions)
- Competitive market for sites and labor
- Good option for enterprise/corporate data centers serving Utah County tech sector

## Political and Community Considerations

### Conservative, Pro-Business Government

Utah state government is **consistently Republican** and oriented toward business development:
- Republican supermajorities in legislature
- Pro-business Governor's Office
- Limited regulatory burden philosophy
- Consistent policy environment

**Implication**: Predictable, business-friendly regulatory environment. Less community opposition than progressive states. Faster permitting.

### Great Salt Lake Environmental Concerns

Despite pro-business orientation, **Great Salt Lake crisis** creating environmental awareness:
- Lake at historic lows, exposing lakebed and creating toxic dust concern
- Water conservation increasingly important politically
- Potential for new water use restrictions

**Data Center Strategy**:
- Demonstrate water efficiency and conservation even though not currently mandated
- Prepare public communications on water stewardship
- Monitor legislative developments on water policy

### Mormon/LDS Cultural Influence

Utah has unique cultural environment influenced by Church of Jesus Christ of Latter-day Saints:
- Emphasis on family values, work-life balance
- Lower alcohol consumption (but available)
- Strong education emphasis and emphasis on integrity
- Charitable giving and community service valued

**Workforce Implications**:
- Benefits packages should emphasize family-friendly policies
- Work-life balance important (less willing to sacrifice personal/family time)
- Community engagement and corporate citizenship highly valued
- Professional, respectful workplace culture essential

## Permitting and Approval Process

### Typical Timeline: 14-20 Months (Faster than most states)

**Phase 1: Pre-Development (2-3 months)**
- Go Utah engagement and incentive structuring
- Utility coordination
- Water rights assessment
- Site identification

**Phase 2: Entitlement and Permitting (8-12 months)**
- Local site plan approval
- Air quality approval order (if required)
- Water rights change application (if applicable)
- Stormwater permit (UPDES)
- Building permit application

**Phase 3: Construction (12-16 months)**
- Typical for 10-15 MW facility

**Key Success Factors**:
- Early Go Utah engagement accelerates process significantly
- Local governments generally efficient and business-oriented
- Eagle Mountain and Tooele County particularly streamlined
- Water rights less contentious than Colorado (4-8 months typical vs. 12-18)

## Workforce and Talent

### Strong Technology Ecosystem

**Silicon Slopes** technology concentration provides talent advantages:
- 180,000+ tech workers in Utah
- Rapidly growing software, SaaS, and technology services sector
- Culture of entrepreneurship and technical education

### Educational Institutions

**University of Utah**:
- Strong computer science and engineering programs
- Data center research capabilities
- Career services partnerships available

**Brigham Young University (BYU)**:
- Large engineering program
- Strong computer science
- Disciplined workforce reputation

**Utah Valley University (UVU)**:
- Growing technical programs
- Workforce-oriented education

**Salt Lake Community College**:
- Technical training programs
- Data center infrastructure programs developing
- Customized training partnerships available

### Workforce Characteristics

**Advantages**:
- Young population (median age 31, youngest in US)
- High educational attainment
- Strong work ethic
- Bilingual capabilities (LDS missionary program creates many bilingual workers)

**Challenges**:
- Competition from tech sector for talent
- Lower workforce participation among some demographics
- Cost of living increasing rapidly (though still below coastal markets)

### Wage Benchmarks (2025)

- **Data Center Manager**: $110K-$160K
- **Critical Facilities Engineer**: $85K-$125K
- **Network Engineer**: $80K-$120K
- **Facilities Technician**: $50K-$75K

*Competitive positioning requires 10-15% above baseline due to tech sector competition*

## Cost Benchmarks

### Electricity Costs

- **Rocky Mountain Power Large Industrial**: $0.055-$0.075/kWh (blended, competitive)
- **Municipal Utilities**: Potentially $0.050-$0.065/kWh
- **Renewable Premium**: Add $0.008-$0.015/kWh if 100% renewable required (voluntary in Utah)

**Trend**: Gradual increases as RMP transitions from coal, but remaining competitive nationally

### Land Costs

- **Salt Lake City proper**: $400K-$700K/acre
- **West Jordan/South Valley**: $150K-$350K/acre
- **Eagle Mountain**: $75K-$200K/acre
- **Tooele County**: $25K-$100K/acre

### Water Costs

- **Municipal Service**: $2-$5/1,000 gallons (less expensive than Colorado)
- **Water Rights Purchase**: $8,000-$25,000/acre-foot (significantly less than Colorado due to better availability)

### Construction Costs

- **Tier III Data Center**: $10M-$15M per MW (all-in)
- **Utah Premium**: 0-5% above national average (minimal premium, sometimes at or below national average due to competitive construction market)

### Property Taxes

- **Assessment Rate**: Varies by county, generally lower than coastal states
- **Effective Rate**: 0.6-1.0% of property value typically
- **$100M facility**: $600K-$1M annual property tax (before any abatements)

*Local incentive packages often include property tax abatements reducing effective rate*

## Key Contacts and Resources

### State Agencies

**Governor's Office of Economic Opportunity (Go Utah)**
- 60 East South Temple, Salt Lake City, UT 84111
- (801) 538-8700
- business.utah.gov
- **Primary contact for all economic development**

**Utah Division of Water Rights**
- (801) 538-7240
- water.utah.gov
- Water right applications and changes

**Utah Division of Air Quality**
- (801) 536-4000
- deq.utah.gov/air-quality
- Air quality permits and approval orders

**Utah Public Service Commission**
- (801) 530-6716
- psc.utah.gov
- Utility regulation

### Utilities

**Rocky Mountain Power**
- Economic Development: (888) 221-7070
- rockymountainpower.net/ced

**Utah Associated Municipal Power Systems (UAMPS)**
- (801) 561-5555
- uamps.com

### Regional Economic Development

**Economic Development Corporation of Utah (EDCUtah)**
- (801) 328-8824
- edcutah.org
- Regional economic development organization

**Salt Lake Chamber**
- (801) 364-3631
- slchamber.com

**World Trade Center Utah**
- (801) 359-8999
- wtcutah.com

### Local Economic Development

**Eagle Mountain Economic Development**
- (801) 789-6300
- eaglemountaincity.com/economic-development

**West Jordan Economic Development**
- (801) 569-5100
- wjordan.com

**Tooele County Economic Development**
- (435) 843-3148
- tooeleco.org

## Practical Tips

1. **Engage Go Utah First**: Unlike many states, Go Utah provides genuinely valuable support. Start there for site selection, incentive structuring, and permitting navigation.

2. **Maximize Incentive Stack**: Utah allows combining EDTIF, Enterprise Zone, sales tax exemption, and local incentives. Well-structured package can deliver 7-12% of capital investment.

3. **Eagle Mountain is Emerging Leader**: Meta site validates Eagle Mountain as tier-one location. First-mover advantage remains for additional campus parcels near Meta infrastructure.

4. **Sales Tax Exemption Worth $10M+**: Ensure you structure project to qualify for data center sales tax exemption ($150M investment, 25 jobs at 125% county average wage).

5. **Water Rights More Pragmatic than Colorado**: Utah Division of Water Rights more business-oriented. Still demonstrate conservation, but approval pathway clearer.

6. **Air Quality Non-Attainment Matters**: If in Salt Lake or Utah County, expect stricter diesel generator controls. Consider natural gas or locations outside non-attainment areas.

7. **Consider Municipal Utilities**: UAMPS member utilities can offer rate advantages and flexibility vs. Rocky Mountain Power.

8. **Silicon Slopes Talent But Competition**: Strong workforce but compete with Adobe, Goldman Sachs, tech startups. Offer competitive tech-sector compensation.

9. **Seismic Design Required**: Wasatch Front has earthquake risk. Budget for seismic design and equipment bracing per IBC requirements.

10. **Fast Permitting vs. Other States**: Utah permitting 30-40% faster than California, Colorado progressive cities. Capitalize on speed to market advantage.

## Common Mistakes

1. **Not Engaging Go Utah Early**: Missing comprehensive incentive packages and state support by trying to navigate independently.

2. **Underestimating Sales Tax Exemption Value**: Not structuring project to qualify for $150M threshold. Missing $10M+ benefit.

3. **Ignoring Air Quality in Salt Lake/Utah Counties**: Deploying standard diesel generators in non-attainment areas and facing expensive retrofits or operational restrictions.

4. **Overlooking Eagle Mountain**: Focusing only on established Salt Lake locations and missing lower-cost, highly supportive emerging market.

5. **Assuming Water Rights Like Colorado**: Either over-planning (excessive costs) or under-planning (not demonstrating conservation). Utah is middle ground.

6. **Not Leveraging EDTIF**: Missing most valuable incentive by not applying or poorly structuring application. Work with Go Utah on EDTIF strategy.

7. **Underestimating Seismic Requirements**: Not budgeting for seismic design and equipment bracing. Expensive change orders during construction.

8. **Ignoring Local Incentives**: Accepting standard development terms without negotiating local incentive package (property tax abatement, fee waivers, infrastructure).

9. **Workforce Planning Mismatch**: Trying to hire at national facility management wages without adjusting for Silicon Slopes tech market competition.

10. **Missing Fiber Coordination**: Assuming fiber availability and not coordinating extensions early, especially in Eagle Mountain or Tooele County emerging markets.`,

  stepByStep: [
    {
      step: 1,
      title: 'Go Utah Engagement and Incentive Strategy',
      description: 'Initiate contact with Governor\'s Office of Economic Opportunity to structure comprehensive incentive package and receive site selection support.',
      duration: '4-6 weeks',
      deliverables: [
        'Initial consultation with Go Utah project team',
        'EDTIF preliminary qualification assessment',
        'Enterprise Zone analysis for target locations',
        'Sales tax exemption qualification roadmap',
        'Site selection criteria and recommendation from Go Utah',
        'Local incentive coordination strategy'
      ],
      tips: [
        'Go Utah genuinely helpful unlike some state agencies - leverage their expertise',
        'Discuss EDTIF targets early - understand wage requirements and job creation thresholds',
        'Request Go Utah facilitate utility meetings and local government introductions',
        'Share high-level project parameters but protect confidential details',
        'Utah very competitive for data centers - state will work hard to win project'
      ],
      responsibilities: [
        'Development team: Project overview and requirements definition',
        'Finance: Incentive value modeling and pro forma impact',
        'Legal: Confidentiality and incentive agreement structure',
        'Government affairs: Go Utah relationship management'
      ],
      prerequisites: [
        'Preliminary project scope defined (MW capacity, investment, jobs)',
        'Target market identified (Utah vs. other states)',
        'Executive approval to explore Utah opportunity'
      ]
    },
    {
      step: 2,
      title: 'Utility Coordination and Power Supply Strategy',
      description: 'Engage Rocky Mountain Power or municipal utilities for preliminary capacity assessment and rate structure discussion.',
      duration: '6-10 weeks',
      deliverables: [
        'Preliminary utility capacity confirmation for target sites',
        'Rate structure analysis (Schedule 9 vs. economic development rates)',
        'Substation location mapping and required extensions',
        'Renewable energy option assessment (if needed for corporate requirements)',
        'Interconnection study scope and timeline',
        'Comparison of RMP vs. municipal utility options (if applicable)'
      ],
      tips: [
        'RMP economic development team responsive - engage early',
        'If site in municipal utility territory, evaluate both options',
        'Utah has no renewable mandate, but corporate customers may require renewable energy',
        'Ask about Blue Sky program or custom PPA options for renewable procurement',
        'Understand coal transition timeline and potential rate impacts'
      ],
      responsibilities: [
        'Engineering: Load requirements and technical specifications',
        'Finance: Rate structure analysis and long-term cost modeling',
        'Real estate: Site options evaluation based on utility infrastructure',
        'Procurement: Renewable energy strategy (if applicable)'
      ],
      prerequisites: [
        'Target geographic area identified (Salt Lake metro, Eagle Mountain, Tooele, etc.)',
        'Power capacity requirements defined',
        'Phasing plan outlined'
      ]
    },
    {
      step: 3,
      title: 'Site Selection and Water Rights Assessment',
      description: 'Identify specific candidate sites and evaluate water availability through municipal service or water rights acquisition.',
      duration: '8-12 weeks',
      deliverables: [
        'Shortlist of 3-5 candidate sites with confirmed utility access',
        'Water availability analysis for each site (municipal vs. independent rights)',
        'Water rights cost estimates if purchase required',
        'Preliminary environmental due diligence (Phase I ESA)',
        'Zoning and land use analysis',
        'Fiber connectivity assessment',
        'Seismic hazard evaluation (Wasatch Fault proximity)'
      ],
      tips: [
        'Eagle Mountain offers large parcels, lower costs, and municipal water service',
        'Tooele County lowest cost but requires fiber extension coordination',
        'Prioritize sites with existing municipal water allocations vs. agricultural water rights purchase',
        'Evaluate air quality status - avoid Salt Lake/Utah County non-attainment if many generators planned',
        'Conduct seismic geotechnical investigation - Wasatch Front has significant earthquake risk',
        'Coordinate with Go Utah on site evaluation - they provide detailed analysis'
      ],
      responsibilities: [
        'Real estate: Site identification and evaluation',
        'Engineering: Utility and water infrastructure assessment',
        'Environmental: Phase I ESA and seismic hazard analysis',
        'Legal: Water rights due diligence if purchase required'
      ],
      prerequisites: [
        'Utility preliminary capacity confirmed from Step 2',
        'Target submarket selection (Salt Lake metro vs. Eagle Mountain vs. Tooele)',
        'Water consumption parameters based on cooling technology'
      ]
    },
    {
      step: 4,
      title: 'Local Government Pre-Application and Incentive Negotiation',
      description: 'Engage local city/county government for preliminary project discussion and local incentive package negotiation.',
      duration: '4-8 weeks',
      deliverables: [
        'Pre-application meeting with planning department',
        'Preliminary site plan review',
        'Local incentive package proposal (property tax abatement, fee waivers, infrastructure support)',
        'Expedited permitting commitment',
        'Identification of any community concerns or requirements',
        'Development agreement framework'
      ],
      tips: [
        'Eagle Mountain very aggressive on incentives and streamlined process - leverage this',
        'Tooele County also highly motivated - will negotiate comprehensive packages',
        'Request dedicated project manager for permitting coordination',
        'Discuss PILOT (payment in lieu of taxes) arrangements for property tax management',
        'Utah local governments generally pro-development - negotiation will be constructive',
        'Leverage Go Utah relationships to facilitate local discussions'
      ],
      responsibilities: [
        'Government affairs: Local government relationship and negotiation',
        'Finance: Incentive value analysis and development agreement terms',
        'Development: Project presentation and site plan overview',
        'Legal: Development agreement drafting'
      ],
      prerequisites: [
        'Site selection narrowed to 1-2 finalists',
        'Preliminary project design and site layout',
        'Go Utah support engaged'
      ]
    },
    {
      step: 5,
      title: 'EDTIF and Enterprise Zone Applications',
      description: 'Submit formal applications to Go Utah for Economic Development Tax Increment Financing and Enterprise Zone tax credits.',
      duration: '8-12 weeks',
      deliverables: [
        'EDTIF application with financial projections and economic impact analysis',
        'Enterprise Zone tax credit application and pre-certification',
        'But-for test documentation demonstrating incentive necessity',
        'Job creation commitments and wage documentation',
        'Capital investment timeline and breakdown',
        'EDTIF agreement execution with Go Utah',
        'Enterprise Zone certification'
      ],
      tips: [
        'EDTIF is competitive but data centers typically strong candidates',
        'Emphasize capital investment scale, job quality (wages), and strategic importance',
        'Provide detailed financial projections showing new state tax revenue generation',
        'But-for test requires demonstrating Utah competing with other states - be credible',
        'Go Utah will help structure application - work collaboratively',
        'Enterprise Zone credits easier qualification - ensure site in designated zone'
      ],
      responsibilities: [
        'Finance: Financial modeling and economic impact analysis',
        'HR: Job creation plans and wage commitments',
        'Legal: Incentive agreement negotiation',
        'Government affairs: Go Utah relationship and application coordination'
      ],
      prerequisites: [
        'Site selection finalized',
        'Project financial model completed',
        'Job creation and wage levels defined',
        'Preliminary Go Utah discussions completed (Step 1)'
      ]
    },
    {
      step: 6,
      title: 'Water Rights Application and Allocation',
      description: 'Secure water rights through municipal service agreement or change application with Utah Division of Water Rights.',
      duration: '4-8 months',
      deliverables: [
        'Municipal water service agreement (if available) OR',
        'Water rights change application to Division of Water Rights',
        'Water conservation plan demonstrating efficient use',
        'Publication of notice and protest period management',
        'Division of Water Rights approval',
        'Water use monitoring and reporting plan'
      ],
      tips: [
        'Municipal water service much faster and simpler than change application (2-3 months vs. 6-8 months)',
        'Eagle Mountain and other growing cities have planned water allocations for economic development',
        'If filing change application, engage water rights attorney (less complex than Colorado but still technical)',
        'Demonstrate water conservation through cooling technology choices',
        'Protests less common than Colorado but address proactively if filed',
        'Utah Division of Water Rights more business-friendly than Colorado - pragmatic approach'
      ],
      responsibilities: [
        'Engineering: Water consumption calculations and conservation plan',
        'Legal: Water rights negotiation or change application (if applicable)',
        'Environmental: Water use reporting and monitoring system',
        'Government affairs: Division of Water Rights relationship'
      ],
      prerequisites: [
        'Site selection finalized',
        'Cooling technology selected with water consumption parameters',
        'Municipal water service availability evaluated'
      ]
    },
    {
      step: 7,
      title: 'Air Quality Approval Order (if required)',
      description: 'Obtain approval order from Utah Division of Air Quality for diesel generators and other stationary sources if required.',
      duration: '8-12 weeks',
      deliverables: [
        'Air quality modeling for generator emissions',
        'Approval order application to Division of Air Quality',
        'Best Available Control Technology (BACT) determination',
        'Ozone season operational limitations (if in non-attainment area)',
        'Testing and monitoring protocol',
        'Approval order issuance'
      ],
      tips: [
        'Required for any diesel generators in Salt Lake/Utah County non-attainment areas',
        'Specify Tier 4 Final generators with lowest NOx emissions for easier approval',
        'Consider natural gas generators or fuel cells if in non-attainment area with many generators',
        'Expect operational restrictions during ozone season (May-September) in non-attainment areas',
        'Engage DAQ early to understand BACT requirements and avoid application revisions',
        'Tooele County outside non-attainment area - simpler air permitting'
      ],
      responsibilities: [
        'Engineering: Generator specifications and emissions calculations',
        'Environmental: Air quality modeling and permit application',
        'Operations: Testing protocol and compliance planning',
        'Compliance: Ongoing air quality monitoring and reporting'
      ],
      prerequisites: [
        'Generator and backup power design completed',
        'Site location confirmed (impacts non-attainment status)',
        'Equipment specifications for emissions modeling'
      ]
    },
    {
      step: 8,
      title: 'Site Plan Approval and Building Permit',
      description: 'Obtain local site plan approval and building permit through streamlined Utah process.',
      duration: '12-16 weeks',
      deliverables: [
        'Site development plan approval',
        'Traffic impact study (if required)',
        'Landscape and screening plan approval',
        'UPDES stormwater permit',
        'Building permit application and approval',
        'Construction documents',
        'Fire protection plan approval',
        'Final development agreement execution'
      ],
      tips: [
        'Utah permitting generally faster than most states - 3-4 months typical',
        'Eagle Mountain offers expedited review with dedicated project manager',
        'Coordinate building permit submittal with site plan approval for parallel processing',
        'Utah uses IBC 2021 - verify local amendments and seismic requirements',
        'Traffic studies often required but straightforward in emerging areas like Eagle Mountain',
        'UPDES stormwater permit administered by Division of Water Quality - 45-60 days typical'
      ],
      responsibilities: [
        'Architect: Site plan and building design',
        'Civil engineer: Site grading, drainage, utilities',
        'Traffic engineer: Impact study if required',
        'Development team: Permit coordination and agency management'
      ],
      prerequisites: [
        'Preliminary design completed',
        'Local incentive agreement executed',
        'Water rights secured',
        'Air quality approval (if applicable)'
      ]
    },
    {
      step: 9,
      title: 'Sales Tax Exemption Certification',
      description: 'File for data center equipment sales tax exemption with Utah State Tax Commission if project qualifies.',
      duration: '2-4 weeks',
      deliverables: [
        'Sales tax exemption application to Tax Commission',
        'Attestation of $150M investment commitment over 5 years',
        'Job creation commitment documentation (25 jobs at 125% county average)',
        'Equipment list and purchase plan',
        'Sales tax exemption certificate issuance',
        'Vendor notification and coordination'
      ],
      tips: [
        'Ensure project structured to meet $150M threshold - includes servers, cooling, UPS, generators, all qualifying equipment',
        '25 jobs at 125% county average wage typically achievable for data center',
        'Apply before equipment purchases to avoid sales tax payment and refund process',
        'Coordinate with vendors to use exemption certificate on purchases',
        'Utah sales tax ~6.85% combined, so $150M equipment = $10M+ exemption value',
        'Maintain compliance records for audits - job maintenance required for 5 years'
      ],
      responsibilities: [
        'Finance: Investment tracking and exemption administration',
        'HR: Job creation and wage documentation',
        'Procurement: Vendor coordination on exemption certificate use',
        'Legal: Compliance requirements and audit preparation'
      ],
      prerequisites: [
        'Project scope confirmed at $150M+ investment',
        'Job creation plan meeting 25 job / 125% wage threshold',
        'Equipment procurement timeline defined'
      ]
    },
    {
      step: 10,
      title: 'Utility Service Installation and Construction',
      description: 'Execute construction while coordinating utility infrastructure deployment and maintaining incentive compliance.',
      duration: '12-16 months',
      deliverables: [
        'Site work and foundation (seismic design)',
        'Building construction',
        'MEP systems installation',
        'Utility substation and service installation',
        'Equipment installation utilizing sales tax exemption',
        'Job creation and wage compliance tracking for incentives',
        'Commissioning and testing',
        'Certificate of Occupancy'
      ],
      tips: [
        'Utah construction market competitive - can achieve national average or better pricing',
        'Seismic design critical - Wasatch Fault risk requires proper bracing and anchoring',
        'Coordinate closely with RMP on service installation timeline',
        'Track equipment purchases against sales tax exemption certification',
        'Document job creation and wages for EDTIF and Enterprise Zone compliance',
        'Winter construction viable in Utah valleys (less severe than mountain areas)',
        'Leverage local contractors with data center experience'
      ],
      responsibilities: [
        'General contractor: Construction execution',
        'Utility: Substation and service line installation',
        'Commissioning agent: Systems testing',
        'Compliance: Incentive requirement tracking and reporting',
        'HR: Hiring and wage documentation for incentive compliance'
      ],
      prerequisites: [
        'All permits issued',
        'Utility infrastructure construction agreement',
        'Equipment procurement with sales tax exemption',
        'Financing closed'
      ]
    }
  ],

  keyContacts: [
    {
      role: 'State Economic Development',
      organization: 'Governor\'s Office of Economic Opportunity (Go Utah)',
      purpose: 'Primary state contact for incentives (EDTIF, Enterprise Zones), site selection, permitting coordination, and comprehensive project support',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project completion - ongoing relationship',
      contactInfo: {
        website: 'https://business.utah.gov',
        phone: '(801) 538-8700',
        email: 'business@utah.gov'
      }
    },
    {
      role: 'Investor-Owned Electric Utility',
      organization: 'Rocky Mountain Power (PacifiCorp)',
      purpose: 'Primary electric utility for most of Utah including Salt Lake metro, Utah County, and much of state. Provides service agreements, interconnection, and economic development rates.',
      contactType: 'utility',
      typicalEngagement: 'Capacity assessment, interconnection study, service agreement, renewable energy options',
      contactInfo: {
        website: 'https://www.rockymountainpower.net',
        phone: '(888) 221-7070',
        email: 'economic.development@pacificorp.com'
      }
    },
    {
      role: 'Water Rights Administration',
      organization: 'Utah Division of Water Rights',
      purpose: 'Administers water rights appropriation, change applications, and water use regulation under prior appropriation doctrine',
      contactType: 'authority',
      typicalEngagement: 'Water rights change application, new appropriation, water use reporting',
      contactInfo: {
        website: 'https://water.utah.gov',
        phone: '(801) 538-7240'
      }
    },
    {
      role: 'Air Quality Regulator',
      organization: 'Utah Division of Air Quality',
      purpose: 'Issues approval orders for diesel generators and stationary sources, particularly critical in Salt Lake/Utah County non-attainment areas',
      contactType: 'authority',
      typicalEngagement: 'Approval order application, emissions modeling, operational requirements',
      contactInfo: {
        website: 'https://deq.utah.gov/air-quality',
        phone: '(801) 536-4000',
        email: 'daq@utah.gov'
      }
    },
    {
      role: 'Utility Regulator',
      organization: 'Utah Public Service Commission',
      purpose: 'Regulates Rocky Mountain Power rates, service quality, and resource planning',
      contactType: 'authority',
      typicalEngagement: 'Rate case interventions if needed, monitoring resource planning for data center impacts',
      contactInfo: {
        website: 'https://psc.utah.gov',
        phone: '(801) 530-6716'
      }
    },
    {
      role: 'Local Economic Development - Eagle Mountain',
      organization: 'Eagle Mountain City Economic Development',
      purpose: 'Primary emerging data center market in Utah (Meta site). City offers aggressive incentives, streamlined permitting, and dedicated support.',
      contactType: 'other',
      typicalEngagement: 'Site selection, local incentive negotiation, expedited permitting, infrastructure coordination',
      contactInfo: {
        website: 'https://eaglemountaincity.com/economic-development',
        phone: '(801) 789-6300'
      }
    },
    {
      role: 'Local Economic Development - Tooele County',
      organization: 'Tooele County Economic Development',
      purpose: 'Low-cost alternative west of Salt Lake with aggressive incentives and abundant land',
      contactType: 'other',
      typicalEngagement: 'Site selection, local incentives, infrastructure planning',
      contactInfo: {
        website: 'https://tooeleco.org',
        phone: '(435) 843-3148'
      }
    },
    {
      role: 'Municipal Power Alternative',
      organization: 'Utah Associated Municipal Power Systems (UAMPS)',
      purpose: 'Wholesale power provider to municipal utilities statewide - potential alternative to Rocky Mountain Power in certain service territories',
      contactType: 'utility',
      typicalEngagement: 'Rate comparison, service availability in municipal utility territories',
      contactInfo: {
        website: 'https://www.uamps.com',
        phone: '(801) 561-5555'
      }
    },
    {
      role: 'Regional Economic Development',
      organization: 'Economic Development Corporation of Utah (EDCUtah)',
      purpose: 'Regional economic development organization providing market intelligence and coordination',
      contactType: 'other',
      typicalEngagement: 'Market analysis, regional coordination',
      contactInfo: {
        website: 'https://edcutah.org',
        phone: '(801) 328-8824'
      }
    },
    {
      role: 'Tax Commission',
      organization: 'Utah State Tax Commission',
      purpose: 'Administers sales tax exemption for qualifying data centers and other tax incentive programs',
      contactType: 'authority',
      typicalEngagement: 'Sales tax exemption application, compliance verification',
      contactInfo: {
        website: 'https://tax.utah.gov',
        phone: '(801) 297-2200'
      }
    }
  ],

  estimatedCosts: {
    total: '$120M - $200M for 10-15 MW Tier III facility',
    breakdown: [
      {
        item: 'Land Acquisition',
        cost: '$1M - $10M',
        notes: 'Highly variable: $25K-$100K/acre Tooele County, $75K-$200K/acre Eagle Mountain, $300K-$600K/acre Salt Lake metro. 10-20 acres typical.'
      },
      {
        item: 'Site Development and Utilities',
        cost: '$6M - $12M',
        notes: 'Site work, utility extensions, substation costs. Lower than many states due to competitive market.'
      },
      {
        item: 'Building Construction',
        cost: '$30M - $50M',
        notes: 'Shell and core for 80,000-120,000 sq ft. Utah at or below national average construction costs. Add seismic design requirements.'
      },
      {
        item: 'Critical Power Systems',
        cost: '$35M - $60M',
        notes: 'UPS, backup generators, PDUs, switchgear. Competitive equipment pricing due to scale of Utah market.'
      },
      {
        item: 'Cooling Infrastructure',
        cost: '$20M - $40M',
        notes: 'CRAC/CRAH, chillers, cooling towers. Utah climate allows good economization benefits.'
      },
      {
        item: 'Fire Suppression and Life Safety',
        cost: '$2.5M - $5M',
        notes: 'Pre-action sprinkler, VESDA, clean agent systems'
      },
      {
        item: 'Security and Monitoring',
        cost: '$1.5M - $3M',
        notes: 'Access control, CCTV, intrusion detection, environmental monitoring'
      },
      {
        item: 'Network and Cabling',
        cost: '$3M - $6M',
        notes: 'Structured cabling, fiber infrastructure, meet-me room'
      },
      {
        item: 'Seismic Design and Equipment Bracing',
        cost: '$2M - $4M',
        notes: 'Wasatch Fault proximity requires seismic design enhancements, equipment bracing, structural reinforcement'
      },
      {
        item: 'Water Rights or Service Connection',
        cost: '$500K - $3M',
        notes: 'Municipal service connection ($500K-$1M) or water rights purchase ($1M-$3M if required). Less expensive than Colorado.'
      },
      {
        item: 'Environmental Permits and Studies',
        cost: '$300K - $600K',
        notes: 'Air quality approval order, UPDES permit, Phase I ESA, seismic geotechnical study'
      },
      {
        item: 'Legal, Permitting, and Entitlement',
        cost: '$1M - $2.5M',
        notes: 'Attorneys, incentive agreements, site plan approval. Lower than progressive states due to streamlined process.'
      },
      {
        item: 'Fiber Connectivity Extensions',
        cost: '$500K - $5M',
        notes: 'Varies dramatically by location. Salt Lake metro minimal, Eagle Mountain moderate, Tooele County significant.'
      },
      {
        item: 'Commissioning and Certification',
        cost: '$1.5M - $3M',
        notes: 'Integrated systems commissioning, Uptime Institute Tier Certification'
      },
      {
        item: 'Soft Costs and Contingency',
        cost: '$10M - $20M',
        notes: '8-12% contingency (lower than many states due to predictable permitting environment)'
      },
      {
        item: 'Less: Sales Tax Exemption Value',
        cost: '($10M) - ($13M)',
        notes: 'Utah data center sales tax exemption on qualifying equipment ~$10M+ on $150M equipment spend. SUBTRACT from total cost.'
      }
    ],
    notes: 'Utah total costs 10-20% below Colorado and 20-30% below California for comparable facilities. Sales tax exemption, competitive construction market, and lower land costs (outside Salt Lake core) drive savings. Seismic design adds costs vs. non-seismic regions.',
    currency: 'USD',
    lastUpdated: '2026-01-01'
  },

  timeline: {
    total: '24-36 months from site selection to operations',
    phases: [
      {
        phase: 'Go Utah Engagement and Incentive Structuring',
        duration: '1-2 months',
        notes: 'State economic development coordination and EDTIF/Enterprise Zone application preparation'
      },
      {
        phase: 'Site Selection and Utility Coordination',
        duration: '2-3 months',
        notes: 'Site identification, utility capacity confirmation, preliminary due diligence'
      },
      {
        phase: 'Local Incentive Negotiation',
        duration: '1-2 months',
        notes: 'City/county incentive package negotiation - Utah local governments responsive'
      },
      {
        phase: 'Water Rights Allocation',
        duration: '2-6 months',
        notes: 'Municipal service agreement (2-3 months) or change application (4-6 months). Faster than Colorado.'
      },
      {
        phase: 'Environmental Permitting',
        duration: '3-4 months',
        notes: 'Air quality approval order (if required), UPDES stormwater permit. Parallel with site plan approval.'
      },
      {
        phase: 'Site Plan and Building Permit',
        duration: '3-5 months',
        notes: 'Local site plan approval and building permit. Utah notably faster than most states - streamlined process.'
      },
      {
        phase: 'EDTIF and Enterprise Zone Approval',
        duration: '2-3 months',
        notes: 'State tax incentive final approvals through Go Utah'
      },
      {
        phase: 'Design and Engineering',
        duration: '5-7 months',
        notes: 'Construction documents, seismic design, equipment specifications'
      },
      {
        phase: 'Construction',
        duration: '12-16 months',
        notes: 'Site work, building, MEP installation, commissioning. Standard timeline for 10-15 MW facility.'
      },
      {
        phase: 'Commissioning and Launch',
        duration: '2-3 months',
        notes: 'Integrated testing, Tier certification, operations transition'
      }
    ],
    factors: [
      'Go Utah support significantly accelerates process vs. navigating independently',
      'Eagle Mountain and Tooele County offer fastest local approvals (3-4 months vs. 5-6 in Salt Lake County)',
      'Water rights less contentious than Colorado - municipal service preferred and available in growth areas',
      'Air quality permitting adds time in Salt Lake/Utah County non-attainment areas',
      'Utility infrastructure can be critical path if major extensions required',
      'Seismic geotechnical investigation required early in process'
    ],
    criticalPath: [
      'Utility interconnection study and service agreement - 18-24 month advance coordination needed',
      'Water rights or municipal service agreement - 2-6 months depending on path',
      'Site plan and building permit - 3-5 months (faster than most states)',
      'Air quality approval order if in non-attainment area - 2-3 months'
    ],
    parallelActivities: [
      'Environmental permitting (air, water) concurrent with site plan approval',
      'EDTIF and Enterprise Zone applications concurrent with permitting',
      'Design development concurrent with entitlement process',
      'Sales tax exemption application concurrent with equipment procurement'
    ]
  },

  practicalTips: [
    'Engage Go Utah first - unlike many state agencies, they provide genuinely valuable support on incentives, site selection, and permitting navigation. Don\'t skip this step.',
    'Structure project to qualify for $150M sales tax exemption threshold - delivers $10M+ value and straightforward to achieve for typical data center.',
    'Apply for EDTIF tax credits - up to 30% of new state taxes for 20 years is most valuable long-term incentive. Work with Go Utah on competitive application.',
    'Eagle Mountain emerging as premier location - Meta site validates market, city offers aggressive incentives and streamlined permitting, large parcels available at reasonable prices.',
    'Consider Tooele County for hyperscale cost optimization - lowest land costs, aggressive incentives, but requires fiber extension coordination.',
    'Utah permitting 30-40% faster than California or progressive Colorado cities - leverage speed to market as competitive advantage.',
    'Water rights more pragmatic than Colorado - prioritize municipal service but Division of Water Rights business-friendly on change applications if needed.',
    'Salt Lake/Utah County non-attainment for ozone - if deploying many diesel generators, consider natural gas or locations outside non-attainment areas to avoid strict controls.',
    'Wasatch Fault seismic risk is real - budget for proper seismic design and equipment bracing per IBC requirements. Not optional.',
    'Rocky Mountain Power competitive on rates ($0.055-$0.075/kWh) but evaluate municipal utilities (UAMPS members) if in service territory for potential advantages.',
    'Silicon Slopes creates workforce competition - offer tech-sector competitive compensation (10-15% above standard facility management) to attract talent.',
    'Local incentive packages negotiable - request property tax abatement, fee waivers, infrastructure support. Cities compete aggressively.',
    'No renewable energy mandate in Utah - use low-cost fossil generation but have renewable option available for corporate customers requiring ESG compliance.',
    'Combine EDTIF, Enterprise Zone, sales tax exemption, and local incentives - well-structured package delivers 7-12% of capital investment.',
    'Winter construction viable in Utah valleys - less extreme than mountain Colorado, though plan for some weather contingency.'
  ],

  commonMistakes: [
    'Not engaging Go Utah early - missing comprehensive state support and incentive optimization by trying to navigate independently.',
    'Understructuring project below $150M equipment threshold - missing $10M+ sales tax exemption benefit. Include all qualifying equipment to reach threshold.',
    'Not applying for EDTIF - leaving most valuable long-term incentive (30% of taxes for 20 years) on table by not submitting competitive application.',
    'Overlooking Eagle Mountain - focusing only on established Salt Lake locations and missing emerging tier-one market with better economics and support.',
    'Ignoring seismic design requirements - treating Utah like non-seismic region and facing expensive retrofits during construction. Wasatch Fault is real risk.',
    'Deploying diesel generators in Salt Lake/Utah County non-attainment without air quality coordination - facing strict operational restrictions or costly modifications.',
    'Not negotiating local incentives - accepting standard development terms instead of leveraging city/county competition for property tax and fee benefits.',
    'Underestimating fiber connectivity in emerging markets - assuming availability in Eagle Mountain or Tooele and not coordinating extensions 12+ months in advance.',
    'Trying to apply Colorado water rights approach - either over-complicating (Utah more pragmatic) or under-preparing (still need conservation demonstration).',
    'Not leveraging municipal utility alternatives - staying with Rocky Mountain Power without evaluating UAMPS member utilities in certain territories.',
    'Workforce planning at standard facility wages - missing Silicon Slopes tech market competition and struggling to attract qualified talent.',
    'Skipping EDTIF but-for test preparation - weak justification of incentive necessity leading to lower credit percentage or rejection.',
    'Not coordinating sales tax exemption timing - paying sales tax on equipment and trying to recover via refund instead of using exemption certificate prospectively.',
    'Underbudgeting seismic costs - discovering seismic bracing and design requirements late and facing significant change orders.',
    'Missing local development agreement benefits - not documenting expedited review, dedicated project manager, and infrastructure commitments in binding agreement.'
  ],

  faqs: [
    {
      question: 'What makes Utah competitive for data center development vs. other Mountain states?',
      answer: 'Utah offers exceptional combination of incentives, costs, and business environment: (1) INCENTIVES - Best incentive package in Mountain West: $10M+ sales tax exemption, EDTIF credits worth 30% of new state taxes for 20 years, Enterprise Zone credits, aggressive local incentives. Total package can deliver 7-12% of capital investment. (2) COSTS - Lower than Colorado: electricity $0.055-$0.075/kWh competitive, land costs reasonable outside Salt Lake core (Eagle Mountain $75K-$200K/acre), construction at or below national average. (3) SPEED - Permitting 30-40% faster than progressive states: 3-5 months site plan/building permit vs. 12-18 in Denver/Boulder. (4) BUSINESS CLIMATE - Consistently ranked top tier for business, pro-development government, predictable regulation. (5) LOCATION - Strategic mid-continent positioning, Silicon Slopes technology ecosystem, strong workforce pipeline. Meta chose Utah over other Mountain states for Eagle Mountain facility based on these factors.',
      category: 'Site Selection',
      relatedCheckpoints: ['utah-dc-overview']
    },
    {
      question: 'How do I qualify for Utah data center sales tax exemption?',
      answer: 'Utah Code § 59-12-104(41) provides comprehensive sales tax exemption for qualifying data centers. REQUIREMENTS: (1) Minimum $150M capital investment over 5 years in qualifying equipment (servers, storage, networking, cooling, UPS, generators, related infrastructure), (2) Create minimum 25 jobs, (3) Jobs must pay 125% of county average wage, (4) Equipment must be used in data center operations. PROCESS: Apply to Utah State Tax Commission with attestation of investment commitment and job creation plan. Receive exemption certificate to provide vendors for tax-free purchases. VALUE: Utah combined state/local sales tax ~6.85%, so $150M equipment investment saves $10M+. COMPLIANCE: Maintain investment and job levels for compliance period, document purchases, prepare for potential audit. STRATEGY: Ensure project structured to meet $150M threshold - include all qualifying equipment, phase commitments strategically. This is one of best data center tax incentives nationally.',
      category: 'Incentives & Tax',
      relatedCheckpoints: ['utah-dc-overview']
    },
    {
      question: 'What is EDTIF and how valuable is it for data centers?',
      answer: 'Economic Development Tax Increment Financing (EDTIF) is Utah\'s most valuable long-term incentive. STRUCTURE: Discretionary tax credit equal to percentage of NEW state taxes generated by project (income tax withholding from employees, corporate income tax, sales tax on construction). Typically 30% credit for large data centers, up to 20 years. Performance-based - credits only available as taxes paid. EXAMPLE: $200M data center with 50 jobs at $80K average generates ~$700K annual new state taxes. 30% EDTIF = $210K/year credit x 20 years = $4.2M NPV. QUALIFICATION: Competitive application through Go Utah. Must demonstrate significant capital investment, quality jobs, economic impact, and but-for test (project would not occur without incentive - compare Utah to other states). PROCESS: Work with Go Utah on application strategy, provide detailed financials, negotiate credit percentage and term. 2-4 months typical. STRATEGY: EDTIF combined with sales tax exemption and Enterprise Zone credits creates nation-leading incentive package. Essential to apply.',
      category: 'Incentives & Tax',
      relatedCheckpoints: ['utah-dc-overview']
    },
    {
      question: 'Why is Eagle Mountain emerging as premier Utah data center location?',
      answer: 'Eagle Mountain (southwest Salt Lake County) rapidly emerging as Utah\'s data center corridor: (1) META VALIDATION - Meta selected Eagle Mountain for major data center campus after extensive site selection, validating location. (2) LARGE PARCELS - 100+ acre sites available for campus development at $75K-$200K/acre (vs. $300K-$600K Salt Lake metro). (3) CITY SUPPORT - Eagle Mountain aggressively pro-data center with streamlined permitting (3-4 months), dedicated project managers, comprehensive local incentive packages (property tax abatement, fee waivers, infrastructure support). (4) INFRASTRUCTURE - Rocky Mountain Power investing in transmission and substation capacity to support Meta and future development. Water allocations planned for economic development. (5) ROOM TO GROW - Unlike constrained Salt Lake metro, Eagle Mountain has land for multiple large facilities and expansion. (6) CONNECTIVITY - Fiber growing with Meta site driving provider investment. CHALLENGES: 40 miles from Salt Lake City core (longer employee commutes), fiber less dense than urban core (improving). VERDICT: Eagle Mountain is Utah\'s Northern Virginia equivalent - purpose-built data center corridor with all enabling infrastructure and government support.',
      category: 'Site Selection',
      relatedCheckpoints: ['utah-dc-overview']
    },
    {
      question: 'How does Utah water rights process compare to Colorado?',
      answer: 'Both states use prior appropriation doctrine but Utah significantly more pragmatic for data centers: SIMILARITIES: First in time, first in right system; water rights transfers require formal approval; agricultural to industrial changes require process; Great Basin/Colorado River drought concerns. DIFFERENCES: (1) APPROVAL PROCESS - Utah Division of Water Rights more business-oriented and faster (4-8 months typical vs. 12-18 in Colorado water court). (2) PRAGMATISM - Utah facilitates economic development water transfers; Colorado faces more agricultural opposition and environmental scrutiny. (3) MUNICIPAL SERVICE - Growing Utah cities (Eagle Mountain, Tooele) planning water allocations for economic development; easier path than Colorado. (4) COST - Water rights less expensive ($8K-$25K per acre-foot vs. $15K-$50K in Colorado). STRATEGY: (1) Prioritize municipal water service agreements - available in growth areas, fastest path, (2) If purchasing rights, less complex than Colorado but still engage water attorney, (3) Demonstrate conservation through cooling technology choices, (4) Great Salt Lake concerns increasing scrutiny but not yet impacting approval process like Colorado River issues in Colorado. VERDICT: Utah water rights still requires attention but much smoother path than Colorado.',
      category: 'Regulatory & Legal',
      relatedCheckpoints: ['utah-dc-overview']
    },
    {
      question: 'What are air quality requirements in Salt Lake area?',
      answer: 'Salt Lake and Utah Counties designated SERIOUS NON-ATTAINMENT for ozone under EPA standards, creating strict emissions controls: REQUIREMENTS: (1) APPROVAL ORDER - Required from Utah Division of Air Quality for any diesel generators in non-attainment areas (any size), (2) BEST AVAILABLE CONTROL TECHNOLOGY (BACT) - Must deploy lowest-emission technology; Tier 4 Final diesel minimum, (3) EMISSIONS MODELING - Demonstrate no significant air quality impact, (4) OPERATIONAL RESTRICTIONS - Limited runtime during ozone season (May-September); testing protocols restrictive, (5) MONITORING - Ongoing emissions tracking and reporting. ALTERNATIVES: Natural gas generators have lower NOx emissions and easier approval. Fuel cells or battery storage may avoid approval order entirely. STRATEGY: (1) If many backup generators planned, consider Tooele County or other areas outside non-attainment zone for simpler permitting, (2) If in Salt Lake/Utah County, engage Division of Air Quality early on BACT determination, (3) Design for maximum utility reliability to minimize generator dependence, (4) Budget 8-12 weeks for approval order process. WINTER INVERSION: Salt Lake Valley also experiences winter PM2.5 inversions trapping pollution - enhanced air filtration recommended for outdoor air systems.',
      category: 'Regulatory & Legal',
      relatedCheckpoints: ['utah-dc-overview']
    },
    {
      question: 'What seismic design requirements apply to Utah data centers?',
      answer: 'Wasatch Front (Salt Lake metro) sits on major active fault zone with significant earthquake risk: SEISMIC HAZARD: Wasatch Fault capable of magnitude 7.0+ earthquakes. Salt Lake City, Provo, and surrounding areas face high seismic risk. BUILDING CODE: Utah adopts IBC 2021 with state amendments including seismic design requirements. Seismic Design Category D or E typical for Wasatch Front. REQUIREMENTS: (1) GEOTECHNICAL INVESTIGATION - Site-specific seismic hazard analysis required, (2) STRUCTURAL DESIGN - Enhanced seismic design for building structure (moment frames, shear walls, etc.), (3) EQUIPMENT BRACING - All critical equipment must be seismically braced (server racks, UPS, generators, cooling equipment, raised floor systems, cable trays), (4) ANCHORAGE - Proper floor anchorage for all equipment per ASCE 7 requirements. COST IMPACT: $2M-$5M additional for seismic design and bracing on $150M facility (1.5-3% premium). STRATEGY: (1) Engage structural engineer with seismic expertise early, (2) Specify seismically-rated equipment and installation, (3) Budget appropriately - not optional and expensive to retrofit, (4) Consider enhanced business continuity with geographic redundancy given seismic risk. Earthquake insurance essential.',
      category: 'Technical Design',
      relatedCheckpoints: ['utah-dc-overview']
    },
    {
      question: 'How does Go Utah support data center development?',
      answer: 'Governor\'s Office of Economic Opportunity (Go Utah) provides comprehensive, genuinely valuable support unlike many state agencies: SERVICES: (1) INCENTIVE STRUCTURING - Coordinates EDTIF, Enterprise Zones, sales tax exemption, and local incentive packages for maximum value, (2) SITE SELECTION - Provides detailed site analysis, coordinates utility discussions, facilitates local government meetings, (3) PERMITTING NAVIGATION - Coordinates across state agencies (Water Rights, Air Quality, Tax Commission), expedites approvals, resolves issues, (4) WORKFORCE DEVELOPMENT - Coordinates with universities and technical colleges on customized training programs, (5) POLITICAL ENGAGEMENT - Facilitates Governor\'s Office support, stakeholder management, community engagement. PROCESS: Initial confidential consultation to understand project requirements, competitive but collaborative approach to win project to Utah, ongoing relationship through project completion. UNIQUE VALUE: Go Utah actively facilitates vs. passive information provision. EDTIF application success significantly higher with Go Utah partnership. State genuinely competes for projects. CONTACT: business.utah.gov or (801) 538-8700. Make this first call when considering Utah.',
      category: 'Regulatory & Legal',
      relatedCheckpoints: ['utah-dc-overview']
    }
  ],

  regulatoryReferences: [
    {
      name: 'Utah Data Center Sales Tax Exemption',
      type: 'state',
      citation: 'Utah Code § 59-12-104(41)',
      agency: 'Utah State Tax Commission',
      url: 'https://le.utah.gov/xcode/Title59/Chapter12/59-12-S104.html',
      description: 'Provides sales tax exemption for qualifying data center equipment with $150M minimum investment'
    },
    {
      name: 'Economic Development Tax Increment Financing (EDTIF)',
      type: 'state',
      citation: 'Utah Code § 63N-2-106',
      agency: 'Governor\'s Office of Economic Opportunity',
      url: 'https://business.utah.gov/programs/edtif/',
      description: 'Discretionary tax credit program providing up to 30% credit on new state taxes for up to 20 years'
    },
    {
      name: 'Utah Enterprise Zone Act',
      type: 'state',
      citation: 'Utah Code § 63N-2-201 et seq.',
      agency: 'Governor\'s Office of Economic Opportunity',
      url: 'https://business.utah.gov/programs/enterprise-zones/',
      description: 'Tax credits for job creation and capital investment in designated enterprise zones'
    },
    {
      name: 'Utah Water Rights Law',
      type: 'state',
      citation: 'Utah Code § 73-3-1 et seq.',
      agency: 'Utah Division of Water Rights',
      url: 'https://water.utah.gov/',
      description: 'Governs water appropriation and use under prior appropriation doctrine'
    },
    {
      name: 'Utah Air Quality Rules - Approval Orders',
      type: 'state',
      citation: 'UAC R307-401',
      agency: 'Utah Division of Air Quality',
      url: 'https://deq.utah.gov/air-quality',
      description: 'Requires approval orders for new air emission sources including diesel generators'
    }
  ],

  stateSpecificNotes: [
    {
      state: 'utah',
      requirements: [
        'Data center sales tax exemption available with $150M investment and 25 jobs at 125% county wage',
        'Water rights change application or municipal service agreement required under prior appropriation',
        'Air quality approval order required for diesel generators (any size in non-attainment areas)',
        'UPDES stormwater permit required for construction and operations',
        'Seismic design per IBC 2021 required due to Wasatch Fault - significant structural and equipment bracing costs',
        'Local site plan approval through city/county planning process',
        'Building permit under IBC 2021 with Utah amendments',
        'Business license from local jurisdiction'
      ],
      incentives: [
        'Economic Development Tax Increment Financing (EDTIF) - up to 30% of new state taxes for 20 years',
        'Enterprise Zone tax credits for job creation and capital investment',
        'Data center equipment sales tax exemption (~$10M+ value on $150M equipment)',
        'Local incentives including property tax abatement, fee waivers, expedited permitting',
        'Potential economic development utility rates (negotiated case-by-case)'
      ],
      agencies: [
        'Governor\'s Office of Economic Opportunity (Go Utah) - primary economic development contact',
        'Utah Division of Water Rights - water appropriation and change applications',
        'Utah Division of Air Quality - air quality approval orders',
        'Utah State Tax Commission - sales tax exemption administration',
        'Utah Public Service Commission - utility regulation',
        'Local planning and building departments (city/county specific)',
        'Rocky Mountain Power - primary electric utility',
        'Utah Associated Municipal Power Systems - municipal utility alternative'
      ],
      notes: 'Utah offers premier Mountain West opportunity combining nation-leading incentives (EDTIF + sales tax exemption + Enterprise Zones), competitive costs, and fastest permitting in region. Eagle Mountain emerging as tier-one data center corridor with Meta validation. Go Utah provides exceptional state support - engage early. Key advantages: 30-40% faster permitting than progressive states, no renewable mandate (low-cost power), business-friendly government, strategic mid-continent location, strong tech workforce. Key considerations: seismic design requirements (Wasatch Fault), air quality controls in Salt Lake/Utah County non-attainment areas, water conservation demonstration (though more pragmatic than Colorado), workforce competition with Silicon Slopes tech sector. Combined incentive package can deliver 7-12% of capital investment - best in Mountain West.'
    }
  ],

  permitTypes: [
    {
      name: 'Air Quality Approval Order',
      agency: 'Utah Division of Air Quality',
      timeline: '60-90 days',
      cost: '$2,000 - $8,000',
      required: true
    },
    {
      name: 'UPDES Stormwater Permit',
      agency: 'Utah Division of Water Quality',
      timeline: '45-60 days',
      cost: '$1,000 - $3,000',
      required: true
    },
    {
      name: 'Water Rights Change Application (if applicable)',
      agency: 'Utah Division of Water Rights',
      timeline: '4-8 months',
      cost: '$5,000 - $25,000',
      required: false
    },
    {
      name: 'Site Development Plan Approval',
      agency: 'Local Planning Department',
      timeline: '2-4 months',
      cost: '$5,000 - $25,000',
      required: true
    },
    {
      name: 'Building Permit',
      agency: 'Local Building Department',
      timeline: '1-2 months',
      cost: '$100,000 - $400,000',
      required: true
    }
  ],

  prerequisites: [],

  tags: ['utah', 'mountain', 'data-center', 'sales-tax-exemption', 'edtif', 'eagle-mountain', 'salt-lake-city', 'silicon-slopes', 'rocky-mountain-power'],

  lastUpdated: '2026-01-07',

  contributors: ['Utah Data Center Development Team']
}];
