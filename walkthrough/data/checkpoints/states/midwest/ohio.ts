import { WalkthroughCheckpoint } from '../../../../types/index';

export const OHIO_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'ohio-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Ohio',
  estimatedDuration: '18-36 months',
  overview: `Ohio has emerged as one of the nation's premier data center markets, particularly in the Columbus suburb of New Albany, which has become a major hub for hyperscale facilities. Since 2017, data centers in Ohio have received $2.5 billion in state and local tax incentives, attracting investments from Google ($7.2 billion), Amazon Web Services ($23.8 billion through 2030), Meta ($4 billion), and Microsoft. The state's advantageous position within the PJM grid territory, strong fiber infrastructure, JobsOhio's aggressive economic development programs, and generous tax exemptions have created a highly competitive environment for data center development.

However, this rapid expansion has created significant challenges. With over 200 data centers already operating and 30 gigawatts worth of proposed projects seeking grid connections (compared to the state's 9.4 GW peak load in 2023), utilities like American Electric Power have instituted moratoriums on new connections. FERC's December 2025 order requiring PJM to establish new co-location rules by February 2026 will reshape how data centers connect to the grid. Energy costs are rising dramatically, with capacity prices jumping from $29/MWh to $270/MWh in recent auctions, and ratepayer concerns are mounting as data center demand threatens to drive up electricity bills statewide.`,
  objectives: [
    'Navigate Ohio\'s Data Center Tax Exemption program and secure up to 50 years of sales tax exemptions',
    'Understand JobsOhio\'s incentive programs and local economic development structures',
    'Assess PJM grid interconnection requirements and navigate the new FERC-mandated co-location rules',
    'Evaluate utility partnerships with AEP Ohio, Duke Energy, or FirstEnergy and understand take-or-pay provisions',
    'Navigate local permitting in high-growth areas like New Albany, Springfield, and Jerome Township',
    'Address community concerns and political resistance to data center expansion',
    'Develop strategies for reliable power access amid grid constraints and utility moratoriums'
  ],
  requiredDocuments: [
    {
      name: 'JobsOhio Data Center Tax Exemption Application',
      description: 'Application for Ohio Revised Code Section 122.175 tax exemption requiring minimum $100M investment over 3 years and $1.5M annual payroll',
      required: true
    },
    {
      name: 'Ohio Tax Credit Authority Approval',
      description: 'State-level approval for 15-year (100%) or longer-term tax exemptions on qualifying equipment and construction materials',
      required: true
    },
    {
      name: 'Local Property Tax Abatement Agreement',
      description: 'Negotiated with county/city for typically 75% property tax abatements lasting 15-30 years',
      required: true
    },
    {
      name: 'PJM Interconnection Service Agreement (ISA)',
      description: 'Grid connection agreement with PJM Interconnection for facilities requiring >100MW. Must comply with new FERC co-location rules effective February 2026',
      required: true
    },
    {
      name: 'Utility Service Agreement',
      description: 'Power purchase agreement with AEP Ohio, Duke Energy, or FirstEnergy including take-or-pay provisions for loads >100MW',
      required: true
    },
    {
      name: 'Environmental Impact Assessment',
      description: 'Required for large-scale developments, addressing water usage, cooling systems, and environmental compliance',
      required: false
    },
    {
      name: 'Local Zoning and Building Permits',
      description: 'Municipal approvals for construction, often with expedited review in economic development zones',
      required: true
    },
    {
      name: 'Community Benefits Agreement',
      description: 'Increasingly expected to address local concerns about utility costs, traffic, environmental impact',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'PJM Manual 14D: Generator Operational Requirements',
      version: 'Revision 51 (2025)',
      reference: 'PJM-M14D',
      summary: 'Operational requirements for generators and co-located loads in PJM territory, updated to reflect FERC December 2025 order on co-location arrangements',
      url: 'https://www.pjm.com/library/manuals.aspx',
      organization: 'PJM Interconnection',
      mandatory: true
    },
    {
      title: 'Ohio Revised Code Section 122.175',
      version: 'Current through 2025',
      reference: 'ORC 122.175',
      summary: 'State law governing data center tax exemptions. Requires $100M minimum investment, $1.5M annual payroll, and creates 5-20 FTE jobs',
      url: 'https://codes.ohio.gov/ohio-revised-code/section-122.175',
      organization: 'Ohio General Assembly',
      mandatory: true
    },
    {
      title: 'ASHRAE TC 9.9 Data Center Power Equipment Standards',
      version: '2021',
      reference: 'ASHRAE-TC9.9',
      summary: 'Industry standards for data center thermal management and power distribution',
      organization: 'ASHRAE',
      mandatory: false
    },
    {
      title: 'Uptime Institute Tier Certification',
      version: 'Tier III/IV Standards',
      reference: 'UI-TIER',
      summary: 'Industry-standard reliability and redundancy certifications for mission-critical facilities',
      organization: 'Uptime Institute',
      mandatory: false
    },
    {
      title: 'Ohio Building Code',
      version: '2023 Edition',
      reference: 'OBC-2023',
      summary: 'State building code based on International Building Code with Ohio amendments',
      organization: 'Ohio Board of Building Standards',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Grid Interconnection Delays and Moratoriums',
      description: 'AEP Ohio has instituted a moratorium on new data center connections due to overwhelming demand (30 GW of requests vs. 9.4 GW state peak load). Even with FERC\'s new rules, interconnection queues are backed up 3-5 years.',
      likelihood: 'high',
      impact: 'critical',
      mitigations: [
        'Consider behind-the-meter generation or co-location with existing power plants',
        'Engage early with utilities and PJM (18-24 months before construction)',
        'Explore alternative utility territories (Duke Energy, FirstEnergy) with available capacity',
        'Build contingency timeline assuming 36-48 month interconnection process',
        'Monitor FERC rulings and PJM tariff changes closely for strategic advantage'
      ],
      category: 'technical',
      costImpact: '$50-200M in delayed revenue; potential project cancellation'
    },
    {
      title: 'Rapidly Escalating Electricity Costs',
      description: 'PJM capacity auction prices have surged from $29/MWh to $270/MWh, a 930% increase driven by data center demand and power plant retirements. Ratepayers are seeing 17-20% annual bill increases.',
      likelihood: 'high',
      impact: 'critical',
      mitigations: [
        'Lock in long-term PPAs with fixed pricing or renewable energy contracts',
        'Negotiate take-or-pay agreements that guarantee capacity but include price caps',
        'Invest in on-site generation (natural gas, solar + storage, SMRs) to hedge grid prices',
        'Consider demand response programs to reduce peak costs',
        'Build financial models with 15-20% annual electricity cost escalation assumptions'
      ],
      category: 'financial',
      costImpact: '$30-80M additional operating costs over 10 years for 100MW facility'
    },
    {
      title: 'Political and Community Backlash',
      description: 'Growing local resistance to data centers due to utility cost increases, minimal job creation (120 jobs for $1.3B Springfield facility), environmental concerns, and stranded asset fears. Jerome Township passed a moratorium through January 2026.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Proactive community engagement including public forums and benefits agreements',
        'Commit to local hiring, training programs, and community investment funds',
        'Design closed-loop cooling systems to minimize water usage',
        'Guarantee ratepayer protections through dedicated transmission infrastructure',
        'Work with utilities to structure tariffs that prevent cost-shifting to residential customers',
        'Consider smaller, distributed facilities rather than massive hyperscale campuses'
      ],
      category: 'regulatory',
      costImpact: '$5-25M in community benefits; 6-18 month permitting delays'
    },
    {
      title: 'Tax Incentive Clawbacks and Political Risk',
      description: 'Ohio has awarded $2.5B in tax breaks since 2017, but public scrutiny is increasing. Future administrations or legislative changes could modify or eliminate incentives, especially as concerns about cost-shifting to ratepayers grow.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Secure locked-in agreements with JobsOhio and local governments before breaking ground',
        'Include force majeure clauses for changes in tax policy',
        'Diversify facilities across multiple jurisdictions to reduce single-point policy risk',
        'Maintain job creation and payroll commitments to avoid clawback triggers',
        'Build financial models assuming 50% of incentives may be at risk over facility lifetime'
      ],
      category: 'regulatory',
      costImpact: '$50-300M in lost tax benefits over 15-30 year abatement period'
    },
    {
      title: 'Utility Stranded Asset Risk',
      description: 'Utilities are building massive transmission infrastructure ($500M+ for single facilities). If data centers fail to materialize or go bankrupt, ratepayers could be stuck with stranded assets, creating regulatory backlash.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Negotiate utility agreements with developer-funded infrastructure options',
        'Provide creditworthy guarantees or letters of credit to utilities',
        'Structure phased development tied to grid infrastructure completion',
        'Consider hybrid models with partial self-funding of transmission upgrades',
        'Engage Ohio Public Utilities Commission early to structure fair cost allocation'
      ],
      category: 'financial',
      costImpact: '$100-500M in transmission infrastructure costs'
    },
    {
      title: 'FERC Regulatory Changes Affecting Co-Location',
      description: 'FERC\'s December 2025 order requires PJM to implement new co-location tariff rules by February 2026, creating uncertainty around behind-the-meter generation arrangements and interconnection priorities.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Monitor PJM\'s tariff filing to FERC in February 2026 for new service classifications',
        'Work with experienced energy attorneys to navigate new Firm/Non-Firm Contract Demand services',
        'Consider filing interconnection requests under both old and new frameworks',
        'Engage with PJM stakeholder process to influence implementation',
        'Build flexibility into facility design to accommodate multiple power delivery models'
      ],
      category: 'regulatory',
      costImpact: '$10-50M in redesigned interconnection infrastructure'
    },
    {
      title: 'Competition for Prime Sites',
      description: 'New Albany and surrounding Columbus suburbs are nearly built out. Competition for remaining sites with grid access, fiber connectivity, and willing local governments is intense.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Expand site search to secondary markets: Dayton, Toledo, Youngstown corridors',
        'Consider adaptive reuse of former industrial sites with existing utility infrastructure',
        'Partner with real estate developers early for land control',
        'Explore emerging markets like Springfield (new $1.3B facility approved)',
        'Be willing to invest in grid extensions to access less competitive areas'
      ],
      category: 'operational',
      costImpact: '$5-20M in premium land costs; $10-100M in grid extension costs'
    }
  ],
  detailedContent: `# Ohio Data Center Development: Comprehensive Guide

## Market Overview

Ohio's data center market has exploded over the past five years, transforming the state into a top-tier destination for hyperscale facilities. The Columbus region, particularly New Albany, has emerged as the "Silicon Heartland," with over $40 billion in commitments from tech giants through 2030.

### Key Market Drivers

**Strategic Location in PJM Territory**: Ohio sits at the center of the PJM Interconnection grid, serving 65 million people across 13 states. This provides access to one of the world's most liquid electricity markets and extensive transmission infrastructure. However, this advantage is now creating challenges as PJM capacity prices have surged from $29/MWh to $270/MWh—a 930% increase driven by data center demand outpacing generation additions.

**Fiber Connectivity Hub**: Columbus is a major fiber crossroads with multiple dark fiber routes connecting East Coast and Midwest markets. This network effect has created clustering benefits, with hyperscalers building multiple facilities to achieve redundancy and low-latency interconnection.

**Aggressive Incentive Programs**: Ohio's Data Center Tax Exemption program offers full sales tax exemption (5.75% state rate) on computer equipment, mechanical and electrical systems, cooling infrastructure, and power equipment for facilities investing $100M+ over three years. Combined with local property tax abatements (typically 75% for 15-30 years), total incentives can reach $200-500M for large projects.

**Pro-Business Regulatory Environment**: JobsOhio, the state's privatized economic development corporation, provides streamlined permitting, dedicated site selection support, and workforce development programs. However, this pro-business stance is now facing political headwinds as ratepayer costs escalate.

## The New Albany Phenomenon

New Albany, a Columbus suburb of 10,000 residents, has become an unlikely data center capital:

- **Google**: $600M+ initial investment with ongoing expansion
- **Amazon Web Services**: $23.8 billion committed through 2030 (up from $13.8B), with 100% tax abatement for 15 years, then 75% for another 15 years
- **Meta**: $4 billion in facilities
- **Microsoft**: $420M facility with 100% property tax abatement for 15 years
- **Vantage Data Centers**: Multiple facilities expanding the campus ecosystem

### Why New Albany?

1. **Legacy Infrastructure**: Early AWS presence created grid capacity and fiber connectivity
2. **Cooperative Local Government**: City officials have consistently approved aggressive tax abatements
3. **Land Availability**: Agricultural land conversion with minimal environmental constraints
4. **Proximity to Columbus**: Access to workforce and enterprise customers
5. **Network Effects**: Once established, clustering creates self-reinforcing advantages

### New Albany's Growing Pains

The success has bred challenges:
- Transmission constraints requiring $500M+ in grid upgrades for single facilities
- Local political resistance emerging (though not yet as strong as in neighboring communities)
- Water and cooling infrastructure approaching capacity
- Community concerns about minimal direct job creation (most facilities employ 50-200 FTEs)

## State Regulatory Framework

### Ohio Public Utilities Commission (PUCO)

PUCO regulates investor-owned utilities (AEP Ohio, Duke Energy, FirstEnergy) and oversees:
- Rate cases and tariff approvals
- Transmission infrastructure investments
- Large load customer agreements
- Energy efficiency and renewable portfolio standards

Recent PUCO activity has focused on balancing utility requests for data center-specific tariffs against ratepayer protection. The commission is under political pressure from Governor's office to contain residential rate increases.

### Ohio Tax Credit Authority (OTCA)

OTCA must approve all Data Center Tax Exemption applications. The process typically takes 60-90 days and requires:
- Detailed project plans showing $100M+ investment over 3 years
- Proof of $1.5M annual payroll commitment
- Job creation estimates (5-20 FTEs minimum)
- Economic impact analysis
- Environmental and community impact assessment

### Ohio EPA

Environmental permitting for data centers focuses on:
- Stormwater management (NPDES permits)
- Air quality permits for backup generators (diesel or natural gas)
- Water withdrawal permits for cooling (increasingly scrutinized)
- Wetland impacts and mitigation

Ohio EPA has generally been supportive of data center development but is tightening water usage requirements in response to environmental advocacy.

## Utility Landscape

### AEP Ohio (American Electric Power)

**Territory**: Central and southern Ohio, including Columbus
**Data Center Stance**: Instituted moratorium on new connections in 2024 due to overwhelming demand
**Grid Status**: 30 GW of data center requests in queue vs. 9.4 GW state peak load

**Key Challenges**:
- Transmission infrastructure severely constrained
- Pushing for data center-specific tariffs with minimum purchase requirements and exit fees
- Requesting PUCO approval for cost recovery mechanisms that protect residential ratepayers
- Building out generation portfolio to meet demand (mix of natural gas, renewables, exploring SMRs)

**Strategy for Developers**:
- Engage AEP 24-36 months before target online date
- Consider co-location with existing generation assets
- Be prepared for significant cost-sharing on transmission upgrades ($100-500M)
- Explore behind-the-meter generation options to reduce grid dependency

### Duke Energy Ohio

**Territory**: Southwest Ohio, including Cincinnati
**Data Center Stance**: Actively courting data centers with take-or-pay provisions
**Advantage**: Less saturated than AEP territory, more available capacity

**Take-or-Pay Provisions**: Duke announced in 2025 that all agreements for customers with >100MW demand will require minimum payment guarantees regardless of actual usage. This protects Duke from stranded asset risk but increases developer financial commitment.

**Strategy for Developers**:
- Cincinnati region offers less competition than Columbus
- Duke has better financial incentive to build out capacity
- Negotiate take-or-pay terms carefully with creditworthy guarantees
- Consider phased development to scale minimum payments with actual capacity

### FirstEnergy

**Territory**: Northern and eastern Ohio, including Cleveland, Akron, Toledo
**Data Center Activity**: Limited hyperscale activity to date
**Opportunity**: Underserved market with existing industrial infrastructure

**Strategy for Developers**:
- Cleveland offers potential for adaptive reuse of former industrial sites
- Less political resistance than Columbus region
- May require more grid investment but faces less queue competition

## Tax Incentive Deep Dive

### State Data Center Tax Exemption

**Qualifying Criteria**:
- Minimum $100M investment over 3 years
- $1.5M annual payroll
- 5-20 full-time equivalent jobs
- Facility must be at least 25,000 sq ft dedicated to data center equipment

**Exempt Purchases**:
- Computer equipment and servers
- Cooling and HVAC systems
- Electrical switchgear and UPS systems
- Backup power generation equipment and fuel
- Racks, cabling, physical security systems
- Construction materials for data center structure

**Exemption Terms**:
- Projects under $750M: 25-year exemption
- Projects over $750M: Up to 50-year exemption
- Renewable with additional investment commitments

**Total Value**: For a $1B facility, sales tax savings = $57.5M (5.75% state rate) over exemption period

### Local Property Tax Abatements

**Typical Structure**:
- 100% real property abatement for 10-15 years
- 75% abatement for subsequent 15 years
- Total abatement period: 25-30 years

**Personal Property Tax**: Ohio taxes business equipment (servers, racks, etc.) as personal property. Local abatements typically cover 75% of assessed value.

**Community Reinvestment Areas (CRAs)**: Designated zones where municipalities can offer enhanced abatements in exchange for investment commitments and community benefits.

**Total Value**: For a $1B facility, property tax savings = $150-300M over 30 years

### Job Creation Tax Credits

While data centers don't generate many jobs, Ohio offers tax credits for new job creation:
- $1,000-$6,000 per FTE created, based on county economic distress
- Credits against corporate income tax
- Generally minor compared to sales/property tax benefits for capital-intensive data centers

## PJM Grid and Interconnection

### PJM Interconnection Process

**New Queue Process (2024-2025 Reforms)**:
1. **Feasibility Study** (60-90 days, $50-100K): Initial assessment of grid impact
2. **System Impact Study** (180-270 days, $200-500K): Detailed analysis of necessary upgrades
3. **Facilities Study** (120-180 days, $100-300K): Engineering specifications for interconnection
4. **Interconnection Service Agreement**: Final contract including cost allocation for network upgrades

**Timeline**: 18-36 months from initial application to executed ISA, potentially longer given current queue congestion

**Costs**: $50M-$500M in transmission upgrades depending on location and capacity

### FERC December 2025 Order Impact

FERC's order requires PJM to file revised tariffs by February 16, 2026, creating three new transmission service types:
1. **Firm Contract Demand Transmission Service**: Guaranteed capacity for co-located loads
2. **Non-Firm Contract Demand Transmission Service**: Interruptible service at lower cost
3. **Interim, Non-Firm Transmission Service**: Bridge service during construction

**Implications for Ohio Developers**:
- Behind-the-meter arrangements with existing power plants may become more attractive
- Clearer rules but potentially higher costs for co-location
- Need to re-evaluate interconnection strategies in Q1 2026 once PJM files implementation plan
- Opportunities for developers who move quickly to claim priority under new framework

### Co-Location Opportunities

Ohio has several large power plants suitable for co-location:
- **Nuclear**: Davis-Besse, Perry (limited availability)
- **Natural Gas**: Multiple combined-cycle plants with expansion potential
- **Coal-to-Gas Conversions**: Several retiring coal plants could host data centers + new gas generation

**Advantages**:
- Bypasses transmission congestion
- Potentially faster interconnection
- Price stability through direct PPA
- May qualify for clean energy credentials (nuclear, gas with carbon capture)

**Challenges**:
- Limited available sites
- FERC rules still evolving
- Higher upfront capital for generation infrastructure
- Permitting complexity

## Political Landscape

### State Government

**Governor Mike DeWine (Republican)**: Generally pro-business and supportive of data center development, but facing growing pressure from constituents about rising electricity costs. Has directed ratepayer advocate to scrutinize utility profits and cost allocations.

**Ohio General Assembly**: Republican supermajority has been very supportive of tax incentives and economic development. However, some rural legislators are questioning whether benefits justify costs, especially as their constituents see utility bills rise while data center jobs go to Columbus suburbs.

**Key Political Risks**:
- Potential modification or sunset of Data Center Tax Exemption in future legislative sessions
- PUCO rate case decisions increasingly scrutinizing cost-shifting to residential ratepayers
- Growing bipartisan concern about "giveaways" to out-of-state tech companies

### Local Politics

**New Albany**: Historically very pro-data center, but facing emerging skepticism as buildout approaches saturation. City council elections in 2026 may shift composition toward more cautious approach.

**Jerome Township**: Passed moratorium on data center development through January 2026, reflecting growing backlash in previously rural communities.

**Springfield**: Just approved $1.3B data center despite community concerns, but required more extensive community benefits package than earlier projects.

**Trend**: Local governments are becoming more demanding of:
- Community benefits agreements
- Guaranteed ratepayer protections
- Local hiring commitments
- Environmental safeguards
- Traffic and infrastructure mitigation

## Workforce and Labor

### Talent Pool

**Construction**: Ohio has strong union construction workforce, particularly in Columbus, Cleveland, Cincinnati. Prevailing wage requirements apply to projects receiving state incentives.

**Operations**: Smaller pool of data center operations talent. Competition for experienced facility managers, electrical/mechanical engineers, and network operations specialists.

**Average Salaries**:
- Data Center Facility Manager: $90-130K
- Electrical Engineer: $75-110K
- HVAC Technician: $55-80K
- Network Engineer: $80-120K
- Security Operations: $45-65K

### Union Considerations

Ohio is not a right-to-work state. Construction workforce is heavily unionized:
- **IBEW (International Brotherhood of Electrical Workers)**: Dominates electrical work
- **Pipefitters and Plumbers**: HVAC and cooling systems
- **Iron Workers, Operating Engineers**: Structural and site work

**Labor Relations Climate**: Generally cooperative with data center projects given high wages and skilled trade demand. Developers should engage unions early in project planning.

### Workforce Development

JobsOhio and local community colleges offer:
- Data center technician training programs
- Customized training grants for new facilities
- Incumbent worker training funds
- Apprenticeship programs (IBEW, etc.)

**Strategy**: Partner with Columbus State Community College, Sinclair Community College, or other regional institutions to develop talent pipeline.

## Environmental Considerations

### Water Usage and Cooling

Ohio's water resources are generally abundant, but evaporative cooling is coming under scrutiny:
- Average 100MW data center uses 1-5 million gallons/day
- Closed-loop cooling systems becoming preferred or required
- Great Lakes water withdrawals subject to Great Lakes Compact (affects northern Ohio)

**Best Practices**:
- Design for closed-loop or air-cooled systems to minimize water consumption
- Implement water recycling and treatment
- Conduct thorough water availability assessment early in site selection
- Engage Ohio EPA and local water authorities proactively

### Renewable Energy and Sustainability

While not mandated, sustainability commitments are increasingly expected:
- **Corporate Power Purchase Agreements**: Microsoft, Google, Meta, Amazon all have renewable energy targets
- **Ohio Renewable Portfolio**: State has weak renewable standard, but corporate buyers drive market
- **PPA Options**: Solar farms in southern/western Ohio, wind in northern Ohio, nuclear RECs available

**Challenges**:
- PJM grid is heavily coal/gas (though transitioning)
- Renewable PPAs may not match 24/7 data center load profile
- Need for storage or firm backup creates cost premium

**Opportunities**:
- Ohio is attracting significant solar development
- Potential for data center-anchored renewable projects
- Small modular reactor (SMR) deployments could serve co-located facilities by 2030s

## Permitting and Approvals

### Typical Timeline

**Site Selection and Acquisition**: 3-6 months
**Tax Incentive Approvals** (JobsOhio, OTCA, Local): 6-9 months
**Environmental Permits** (EPA, wetlands): 4-8 months
**Utility Interconnection** (PJM queue): 18-36 months
**Local Zoning and Building Permits**: 3-6 months
**Construction**: 18-24 months

**Total Project Timeline**: 36-60 months from initial site identification to operations

### Parallel Processing

**Critical Path**: Grid interconnection is almost always the longest pole. Start PJM queue process immediately upon site identification, even before finalizing purchase.

**Parallel Tracks**:
- Tax incentive negotiations can proceed during feasibility study
- Environmental permits during system impact study
- Building permits during facilities study
- Procurement and early site work during ISA negotiation

## Cost Breakdown for 100MW Facility

### Capital Costs
- **Land and Site Development**: $10-25M (50-100 acres)
- **Building Shell**: $80-120M (400,000 sq ft)
- **Power Infrastructure**: $100-150M (utility service, switchgear, UPS, generators)
- **Cooling Systems**: $60-90M (chillers, cooling towers, distribution)
- **IT Infrastructure**: $200-300M (racks, servers, networking - customer-provided in colo model)
- **Transmission Upgrades**: $50-200M (PJM-mandated network upgrades)
- **Soft Costs**: $40-60M (engineering, legal, permitting, financing)

**Total CapEx**: $540-945M ($5.4-9.5M per MW)

### Incentive Value
- **Sales Tax Exemption**: $30-55M (5.75% on ~$600-950M in qualifying purchases)
- **Property Tax Abatement**: $100-200M (NPV over 25 years)
- **Net Effective CapEx**: $400-690M after incentives

### Operating Costs (Annual)
- **Electricity**: $40-60M (100MW at $45-70/MWh blended rate, escalating)
- **Staff**: $8-12M (100-150 FTEs at $80-120K fully loaded)
- **Maintenance**: $10-15M (parts, contractors, repairs)
- **Property Taxes**: $5-10M (on non-abated portion)
- **Insurance**: $3-5M
- **Other**: $4-8M (security, connectivity, supplies)

**Total OpEx**: $70-110M/year

### Revenue (Colo Model)
- **Retail Pricing**: $120-180/kW/month
- **100MW Gross**: $144M-216M annually
- **85% Utilization**: $122-184M annually

**Target Operating Margin**: 40-55% EBITDA

## Keys to Success in Ohio Market

### 1. Grid Strategy is Everything
Don't underestimate interconnection complexity. Budget 36+ months and $100-300M for grid connection. Consider:
- Behind-the-meter co-location to bypass queue
- Secondary markets (Cincinnati, Toledo) with less congestion
- Relationships with AEP/Duke executives and PJM stakeholders
- Flexibility to pivot if preferred site has insurmountable grid challenges

### 2. Community Engagement Up Front
Political climate is shifting. Projects that succeed in 2025-2030 will:
- Conduct extensive public outreach before filing permits
- Offer meaningful community benefits packages ($5-15M)
- Commit to local hiring and training programs
- Address environmental concerns proactively (water, cooling, noise)
- Work with utilities on ratepayer protection mechanisms

### 3. Leverage but Don't Depend on Incentives
Ohio's tax benefits are generous but potentially vulnerable to political changes. Structure deals assuming:
- 50% of incentives may be at risk over 25-year horizon
- Future clawback provisions may be added
- Property tax abatements may be shortened in renewals
- Sales tax exemption could sunset by 2035

### 4. Diversify Power Risk
With electricity costs escalating rapidly:
- Lock in long-term PPAs with fixed or capped pricing
- Investigate on-site generation (solar + storage, natural gas, SMRs)
- Participate in demand response programs
- Design for high PUE efficiency to minimize consumption
- Model scenarios with 15-20% annual cost increases

### 5. Build Relationships with JobsOhio
JobsOhio operates differently from traditional state EDCs:
- Privatized structure allows faster decisions
- Deep industry expertise and site selection support
- Can navigate OTCA and local governments effectively
- Critical partner for workforce development

Engage JobsOhio at earliest stages; they can streamline path significantly.`,
  stepByStep: [
    {
      step: 1,
      title: 'Preliminary Site Selection and Market Assessment',
      description: 'Identify target markets within Ohio based on grid capacity, fiber connectivity, land availability, and local political environment. Engage JobsOhio for site selection support.',
      duration: '1-2 months',
      deliverables: [
        'Shortlist of 3-5 potential sites with preliminary due diligence',
        'Initial meetings with JobsOhio and regional economic development organizations',
        'Utility territory mapping and preliminary capacity assessment',
        'Fiber connectivity verification for shortlisted sites'
      ],
      tips: [
        'Focus on sites with existing industrial zoning to expedite permitting',
        'Verify PJM substation proximity and available transmission capacity',
        'Consider secondary markets (Dayton, Cincinnati, Toledo) to avoid Columbus saturation',
        'Request JobsOhio\'s confidential site database and incentive modeling'
      ],
      prerequisites: [
        'Defined power and space requirements',
        'Budget authorization for due diligence and land control',
        'Internal alignment on timeline and risk tolerance'
      ]
    },
    {
      step: 2,
      title: 'Utility Engagement and Grid Feasibility',
      description: 'Initiate discussions with serving utility (AEP, Duke, FirstEnergy) and begin PJM interconnection queue process. This is the critical path item that drives overall timeline.',
      duration: '18-36 months',
      deliverables: [
        'PJM Feasibility Study identifying preliminary upgrade costs',
        'System Impact Study detailing network upgrade requirements',
        'Facilities Study with engineering specs for interconnection',
        'Executed Interconnection Service Agreement (ISA)',
        'Utility service agreement with pricing and terms'
      ],
      tips: [
        'File PJM queue application immediately upon site identification—this 18-36 month process is your longest lead time',
        'Budget $50-100K for feasibility study, $200-500K for system impact study, $100-300K for facilities study',
        'Expect $50-200M+ in transmission upgrade costs; negotiate cost-sharing with utility',
        'Consider behind-the-meter co-location arrangements to potentially bypass queue',
        'Monitor FERC and PJM developments closely; new February 2026 tariff rules may create strategic opportunities',
        'If AEP moratorium is in effect, seriously evaluate Duke (Cincinnati) or FirstEnergy (northern Ohio) territories'
      ],
      responsibilities: [
        'Electrical engineering team to lead technical assessments',
        'Legal counsel for ISA negotiation',
        'Finance team to model upgrade cost impacts',
        'Executive leadership to maintain utility relationships'
      ],
      prerequisites: [
        'Site under control (option, LOI, or ownership)',
        'Defined load profile and power requirements',
        'Financial capacity to fund studies and potential upgrades'
      ]
    },
    {
      step: 3,
      title: 'Tax Incentive Application and Negotiation',
      description: 'Apply for state Data Center Tax Exemption through JobsOhio and Ohio Tax Credit Authority, while negotiating local property tax abatements with county and municipality.',
      duration: '6-9 months',
      deliverables: [
        'Completed JobsOhio Data Center Tax Exemption application',
        'Ohio Tax Credit Authority approval for sales tax exemption',
        'Negotiated Community Reinvestment Area (CRA) agreement with local government',
        'Property tax abatement agreement (typically 75% for 15-30 years)',
        'Job creation and payroll commitments documented'
      ],
      tips: [
        'Engage JobsOhio early—they will guide you through OTCA process and advocate for your project',
        'Be prepared to commit to $100M+ investment over 3 years and $1.5M annual payroll',
        'Local negotiations are increasingly scrutinized—offer community benefits package proactively',
        'Document all qualifying equipment purchases to maximize exemption value',
        'For projects >$750M, push for 50-year exemption term',
        'Build in clawback protection if you fail to meet investment/job commitments'
      ],
      responsibilities: [
        'Finance team to prepare investment schedules and economic impact analysis',
        'Legal to negotiate agreement terms and clawback provisions',
        'Government relations to manage local political dynamics',
        'HR to develop workforce plans supporting job commitments'
      ],
      prerequisites: [
        'Committed site (utility feasibility should be progressing)',
        'Board approval for investment level and job commitments',
        'Community engagement plan developed'
      ]
    },
    {
      step: 4,
      title: 'Environmental Permitting and Compliance',
      description: 'Obtain necessary environmental permits from Ohio EPA and other agencies, including stormwater, air quality, and water withdrawal permits.',
      duration: '4-8 months',
      deliverables: [
        'NPDES stormwater permit',
        'Air quality permits for backup generators (diesel or natural gas)',
        'Water withdrawal permits if using evaporative cooling',
        'Wetland delineation and mitigation plan if applicable',
        'Environmental impact assessment'
      ],
      tips: [
        'Ohio EPA is generally supportive but increasingly focused on water usage—design closed-loop cooling if possible',
        'Engage environmental consultants early to identify potential issues',
        'Coordinate with local water authorities on supply and discharge capacity',
        'For sites near wetlands, budget for mitigation banking or restoration',
        'Air permits for diesel generators can face local opposition—consider natural gas or Tier 4 Final engines',
        'Factor climate goals into design—corporate sustainability commitments are increasingly important'
      ],
      responsibilities: [
        'Environmental engineering team to prepare permit applications',
        'Legal to manage regulatory compliance strategy',
        'Sustainability team to align with corporate ESG goals',
        'Community relations to address environmental concerns publicly'
      ],
      prerequisites: [
        'Site environmental assessment completed',
        'Preliminary facility design with cooling and power systems defined',
        'Water and wastewater capacity confirmed with local utilities'
      ]
    },
    {
      step: 5,
      title: 'Local Zoning, Building Permits, and Community Approvals',
      description: 'Secure local zoning approvals, building permits, and conduct community engagement to build support for the project.',
      duration: '3-6 months',
      deliverables: [
        'Zoning approval or variance if needed',
        'Building permits for data center facility',
        'Site development permits (grading, utilities)',
        'Traffic impact study and mitigation plan',
        'Community benefits agreement (if applicable)'
      ],
      tips: [
        'Attend township/city council meetings early to introduce project and address concerns',
        'Prepare for opposition related to utility costs, environmental impact, and traffic',
        'Offer community benefits package: local hiring, training programs, infrastructure upgrades, community investment fund',
        'Work with local officials to develop talking points addressing ratepayer protection',
        'Consider hosting public forums to hear community input',
        'For controversial projects, hire local counsel with relationships to elected officials'
      ],
      responsibilities: [
        'Government relations to lead community engagement',
        'Legal to navigate zoning and permitting requirements',
        'Communications team to develop messaging and public materials',
        'Operations to present facility design and address technical questions'
      ],
      prerequisites: [
        'Tax incentives approved (gives local officials political cover)',
        'Environmental permits on track (addresses key community concern)',
        'Utility agreement executed (demonstrates project viability)'
      ]
    },
    {
      step: 6,
      title: 'Financing, Final Design, and Procurement',
      description: 'Secure project financing, complete detailed engineering design, and procure major equipment and construction services.',
      duration: '6-9 months',
      deliverables: [
        'Construction financing closed (debt/equity)',
        '100% design drawings and specifications',
        'Major equipment procurement contracts (chillers, generators, UPS, switchgear)',
        'General contractor selection and GMP contract',
        'IT infrastructure procurement plan (if owner-operated)'
      ],
      tips: [
        'Ohio\'s sales tax exemption applies to construction materials and equipment—ensure vendors understand exemption certificate requirements',
        'Long lead items (generators, switchgear, chillers) can be 52+ weeks—order early',
        'For union construction, engage IBEW, Pipefitters, and other trades during preconstruction',
        'Structure financing to accommodate tax incentive clawback provisions',
        'Consider tax-exempt bond financing through state/local development authorities',
        'Build contingency for transmission upgrade costs that may exceed initial estimates'
      ],
      responsibilities: [
        'Finance team to close construction and permanent financing',
        'Engineering to complete design and manage procurement',
        'Legal to negotiate construction contracts and equipment purchases',
        'Project management to develop construction schedule and coordinate trades'
      ],
      prerequisites: [
        'All permits approved or on clear path to approval',
        'Interconnection Service Agreement executed with PJM',
        'Tax incentives finalized',
        'Board approval for full project funding'
      ]
    },
    {
      step: 7,
      title: 'Construction and Commissioning',
      description: 'Execute construction of facility, install equipment, and commission systems for operational readiness.',
      duration: '18-24 months',
      deliverables: [
        'Completed building shell and core',
        'Installed electrical, mechanical, and cooling systems',
        'IT infrastructure deployment (racks, networking, servers)',
        'Commissioned and tested backup power systems',
        'Energized utility service and PJM interconnection',
        'Certificate of occupancy',
        'Uptime Institute Tier certification (if pursued)'
      ],
      tips: [
        'Maintain close coordination with utility on service installation timeline—delays are common',
        'Union labor requires careful scheduling and jurisdictional coordination—engage experienced construction manager',
        'Budget 10-15% contingency for unforeseen conditions and change orders',
        'Commission all systems thoroughly—downtime post-launch is extremely costly',
        'Plan phased deployment to bring capacity online incrementally',
        'Conduct tabletop exercises for emergency response before going live'
      ],
      responsibilities: [
        'General contractor to manage construction execution',
        'Project management to coordinate schedule and budget',
        'Engineering to oversee commissioning and system testing',
        'Operations team to prepare for facility handover and ramp-up'
      ],
      prerequisites: [
        'All financing closed',
        'Equipment procured with delivery schedules confirmed',
        'Construction permits in hand',
        'Utility service agreement finalized with online date coordinated'
      ]
    },
    {
      step: 8,
      title: 'Operations Ramp-Up and Performance Monitoring',
      description: 'Transition facility to full operations, onboard customers (if colocation), and establish ongoing performance monitoring and compliance.',
      duration: '6-12 months',
      deliverables: [
        'Fully staffed operations team',
        'Customer onboarding complete (colocation model)',
        'Monitoring and management systems operational',
        'Compliance reporting established (tax incentives, environmental)',
        'Preventive maintenance programs implemented',
        'Performance benchmarks met (PUE, uptime, efficiency)'
      ],
      tips: [
        'Maintain detailed records of qualifying purchases for tax exemption compliance and potential audits',
        'Monitor job creation and payroll commitments to avoid clawback triggers',
        'Track utility costs closely—escalation can significantly impact financial projections',
        'Engage with PJM on market participation opportunities (demand response, frequency regulation)',
        'Build relationships with local community—you\'ll need goodwill for future expansions',
        'Consider joining industry associations (7x24 Exchange, Uptime Institute) for best practices'
      ],
      responsibilities: [
        'Operations team to manage day-to-day facility performance',
        'Finance to monitor financial performance and compliance',
        'Legal to ensure ongoing regulatory and contractual compliance',
        'Sales/marketing to drive utilization (colocation model)'
      ],
      prerequisites: [
        'Facility commissioned and energized',
        'Staff hired and trained',
        'Customer contracts in place (colocation)',
        'Insurance and risk management programs active'
      ]
    }
  ],
  keyContacts: [
    {
      role: 'JobsOhio - Data Center Sector Lead',
      organization: 'JobsOhio',
      purpose: 'Primary state economic development contact for site selection, incentives, and regulatory navigation',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project announcement; ongoing support for expansions',
      contactInfo: {
        website: 'https://www.jobsohio.com',
        phone: '614-224-6446'
      }
    },
    {
      role: 'Ohio Tax Credit Authority',
      organization: 'Ohio Development Services Agency',
      purpose: 'Approves Data Center Tax Exemption applications and monitors compliance',
      contactType: 'authority',
      typicalEngagement: 'Tax incentive application process and annual reporting',
      contactInfo: {
        website: 'https://development.ohio.gov',
        phone: '614-466-4551'
      }
    },
    {
      role: 'AEP Ohio - Economic Development',
      organization: 'American Electric Power',
      purpose: 'Utility service for central/southern Ohio data centers; grid interconnection coordination',
      contactType: 'utility',
      typicalEngagement: 'Early site feasibility through construction and ongoing service',
      contactInfo: {
        website: 'https://www.aepohio.com/business',
        phone: '800-672-2231'
      }
    },
    {
      role: 'Duke Energy Ohio - Economic Development',
      organization: 'Duke Energy',
      purpose: 'Utility service for southwest Ohio (Cincinnati region) data centers',
      contactType: 'utility',
      typicalEngagement: 'Site selection, power planning, and service delivery',
      contactInfo: {
        website: 'https://www.duke-energy.com/ohio-business',
        phone: '800-544-6900'
      }
    },
    {
      role: 'FirstEnergy - Economic Development',
      organization: 'FirstEnergy Corp.',
      purpose: 'Utility service for northern Ohio (Cleveland, Toledo, Akron)',
      contactType: 'utility',
      typicalEngagement: 'Economic development projects and service planning',
      contactInfo: {
        website: 'https://www.firstenergycorp.com/business',
        phone: '888-544-4877'
      }
    },
    {
      role: 'PJM Interconnection - Customer Service',
      organization: 'PJM Interconnection LLC',
      purpose: 'Grid operator managing interconnection queue and transmission service',
      contactType: 'utility',
      typicalEngagement: 'Interconnection studies, ISA negotiation, ongoing grid operations',
      contactInfo: {
        website: 'https://www.pjm.com',
        phone: '610-666-8980'
      }
    },
    {
      role: 'Ohio Public Utilities Commission',
      organization: 'State of Ohio',
      purpose: 'Regulates utilities, approves rates and tariffs, oversees service quality',
      contactType: 'authority',
      typicalEngagement: 'Monitoring utility proceedings affecting data centers; occasional intervention',
      contactInfo: {
        website: 'https://puco.ohio.gov',
        phone: '614-466-3016'
      }
    },
    {
      role: 'Ohio EPA - Division of Air Pollution Control',
      organization: 'Ohio Environmental Protection Agency',
      purpose: 'Issues air quality permits for backup generators',
      contactType: 'authority',
      typicalEngagement: 'Permit applications and compliance',
      contactInfo: {
        website: 'https://epa.ohio.gov/divisions-and-offices/air-pollution-control',
        phone: '614-644-2270'
      }
    },
    {
      role: 'One Columbus - Economic Development',
      organization: 'Columbus Region Economic Development',
      purpose: 'Regional site selection support, local incentives coordination',
      contactType: 'authority',
      typicalEngagement: 'Site selection and local government coordination',
      contactInfo: {
        website: 'https://columbusregion.com',
        phone: '614-225-6063'
      }
    },
    {
      role: 'Data Center Counsel (Law Firm)',
      organization: 'Various (e.g., Vorys, Bricker & Eckler, Porter Wright)',
      purpose: 'Legal expertise in Ohio data center development, incentives, utility regulation',
      contactType: 'consultant',
      typicalEngagement: 'Project legal counsel from site acquisition through operations',
      contactInfo: {
        website: 'Varies by firm'
      }
    },
    {
      role: 'Data Center Engineering Consultant',
      organization: 'Various (e.g., Burns & McDonnell, AECOM, Henderson Engineers)',
      purpose: 'Design, engineering, and commissioning services for data center facilities',
      contactType: 'consultant',
      typicalEngagement: 'Design phase through construction and commissioning',
      contactInfo: {
        website: 'Varies by firm'
      }
    }
  ],
  estimatedCosts: {
    total: '$540M - $945M for 100MW facility (before incentives); $400M - $690M net effective cost',
    breakdown: [
      {
        item: 'Land and Site Development (50-100 acres)',
        cost: '$10M - $25M',
        notes: 'Higher in New Albany/Columbus; lower in secondary markets'
      },
      {
        item: 'Building Shell and Core (400,000 sq ft)',
        cost: '$80M - $120M',
        notes: 'Standard tilt-up construction with high-bay data halls'
      },
      {
        item: 'Power Infrastructure (utility service, switchgear, UPS, generators)',
        cost: '$100M - $150M',
        notes: 'Critical systems with N+1 or 2N redundancy'
      },
      {
        item: 'Cooling Systems (chillers, towers, distribution)',
        cost: '$60M - $90M',
        notes: 'Closed-loop systems increasingly required'
      },
      {
        item: 'IT Infrastructure (racks, servers, networking)',
        cost: '$200M - $300M',
        notes: 'Typically customer-provided in colocation model'
      },
      {
        item: 'Transmission and Grid Upgrades (PJM-mandated)',
        cost: '$50M - $200M',
        notes: 'Highly variable by location; can exceed $500M in constrained areas'
      },
      {
        item: 'Engineering, Legal, Permitting, Financing (soft costs)',
        cost: '$40M - $60M',
        notes: '8-10% of hard costs'
      },
      {
        item: 'Sales Tax Exemption (incentive)',
        cost: '($30M) - ($55M)',
        notes: '5.75% exemption on qualifying equipment and materials'
      },
      {
        item: 'Property Tax Abatement (NPV over 25 years)',
        cost: '($100M) - ($200M)',
        notes: 'Typically 75% abatement for 15-30 years'
      },
      {
        item: 'Annual Operating Costs (electricity, staff, maintenance)',
        cost: '$70M - $110M/year',
        notes: 'Electricity costs escalating 15-20% annually in current environment'
      }
    ],
    notes: 'Costs are for a 100MW hyperscale facility. Grid interconnection costs are the most uncertain variable and can significantly exceed estimates. Incentive values assume full qualification and compliance over abatement period. Operating cost projections include assumption of significant electricity price escalation due to PJM capacity market dynamics.',
    currency: 'USD',
    lastUpdated: '2026-01-07'
  },
  timeline: {
    total: '36-60 months from site identification to operations',
    phases: [
      {
        phase: 'Site Selection and Preliminary Due Diligence',
        duration: '1-2 months',
        notes: 'Can be accelerated with JobsOhio support'
      },
      {
        phase: 'PJM Interconnection Process (CRITICAL PATH)',
        duration: '18-36 months',
        notes: 'Feasibility, System Impact, and Facilities Studies; ISA execution. Current queue congestion may extend timeline.'
      },
      {
        phase: 'Tax Incentive Applications and Approvals',
        duration: '6-9 months',
        notes: 'State and local incentives; can run parallel to interconnection process'
      },
      {
        phase: 'Environmental Permitting',
        duration: '4-8 months',
        notes: 'Ohio EPA and local environmental approvals'
      },
      {
        phase: 'Local Zoning and Building Permits',
        duration: '3-6 months',
        notes: 'Can be expedited in cooperative jurisdictions; may face delays with community opposition'
      },
      {
        phase: 'Financing and Final Design',
        duration: '6-9 months',
        notes: 'Parallel with late-stage permitting'
      },
      {
        phase: 'Construction and Commissioning',
        duration: '18-24 months',
        notes: 'Can be phased for earlier partial deployment'
      },
      {
        phase: 'Operations Ramp-Up',
        duration: '6-12 months',
        notes: 'Customer onboarding and performance optimization'
      }
    ],
    factors: [
      'PJM interconnection queue is single longest timeline driver—start immediately',
      'Grid upgrade costs and timelines can exceed initial estimates significantly',
      'Community opposition can add 6-18 months to local permitting',
      'Long-lead equipment (generators, switchgear) requires early procurement',
      'Utility coordination for service installation often creates delays',
      'FERC regulatory changes (February 2026 PJM tariff) may impact interconnection approach'
    ],
    criticalPath: [
      'PJM interconnection process (18-36 months)',
      'Transmission infrastructure construction (12-24 months)',
      'Major equipment procurement and delivery (12-18 months)',
      'Building construction and MEP installation (18-24 months)'
    ],
    parallelActivities: [
      'Tax incentive applications during interconnection studies',
      'Environmental permitting during System Impact Study',
      'Local zoning approvals during Facilities Study',
      'Financing and design during late-stage permitting',
      'Equipment procurement during early construction'
    ]
  },
  practicalTips: [
    'Engage JobsOhio at the earliest possible stage—they have deep relationships with utilities, local governments, and state agencies that can streamline your path significantly.',
    'File your PJM interconnection queue application the moment you have site control. This 18-36 month process is your critical path, and delays here cascade through the entire project.',
    'Budget conservatively for grid upgrades. Initial estimates of $50-100M can balloon to $200-500M+ depending on transmission constraints. Build significant contingency into financial models.',
    'Don\'t assume AEP capacity is available in Columbus region. With the moratorium and 30 GW queue, seriously evaluate Duke Energy (Cincinnati) or FirstEnergy (northern Ohio) territories as alternatives.',
    'Monitor FERC and PJM developments obsessively. The February 2026 tariff filing implementing new co-location rules could create strategic advantages for developers who move quickly.',
    'Proactive community engagement is no longer optional. Budget $5-15M for community benefits packages and dedicate senior leadership time to public forums and elected official relationships.',
    'Design for closed-loop or air-cooling systems even if not required. Water usage is becoming a flashpoint, and future regulations will likely tighten restrictions.',
    'Lock in long-term power purchase agreements with fixed or capped pricing. With PJM capacity prices up 930% in three years, electricity cost risk is existential for project economics.',
    'Consider behind-the-meter co-location with existing power plants to bypass interconnection queues and gain pricing stability. Several Ohio sites are available, and FERC\'s new rules may make this more attractive.',
    'Maintain meticulous records of all qualifying equipment purchases for sales tax exemption compliance. Ohio can audit projects years later, and disallowed exemptions trigger significant liabilities.',
    'Structure financing and business plans assuming 50% of tax incentives are at risk over the facility\'s lifetime. Political winds are shifting, and future administrations may modify or eliminate programs.',
    'For union construction, engage IBEW, Pipefitters, and other trades during preconstruction planning. Ohio has strong unions, and cooperative relationships prevent costly disputes.',
    'Build phased development plans that bring capacity online incrementally. This reduces capital-at-risk if market conditions change and provides operational experience before full build-out.',
    'Don\'t overlook secondary markets. Springfield just approved a $1.3B facility; Dayton, Toledo, and Cincinnati offer less competition and potentially smoother permitting than saturated Columbus.',
    'Join industry groups like 7x24 Exchange, Uptime Institute, and Infrastructure Masons for networking, best practices, and intelligence on regulatory developments.',
    'Develop relationships with Ohio state legislators and PUCO commissioners. Data center policy is evolving rapidly, and having trusted relationships provides early warning of changes.',
    'If targeting hyperscale tenants (Google, Amazon, Microsoft, Meta), understand their renewable energy requirements and build clean energy strategies into site selection from day one.',
    'Budget for professional community relations support. Ohio projects are facing increasing opposition, and expert navigators who understand local politics are worth their weight in gold.'
  ],
  commonMistakes: [
    'Underestimating PJM interconnection timeline and costs. Developers routinely budget 12-18 months and $50M, only to face 36+ months and $200-500M in reality. This destroys financial models and delays revenue.',
    'Assuming Ohio\'s generous incentives are locked in forever. Political climate is shifting as ratepayer costs rise. Failing to model scenarios where incentives are reduced or eliminated creates nasty surprises.',
    'Skipping community engagement until permitting phase. By the time you file applications, opposition has organized and local officials face political pressure to deny or delay. Engage 12+ months early.',
    'Relying solely on AEP Ohio for Columbus-area projects. AEP\'s moratorium is real, and their queue is backed up for years. Developers waste months pursuing dead-end sites when Duke or FirstEnergy alternatives exist.',
    'Designing for evaporative cooling without assessing water politics. Even in water-rich Ohio, usage is increasingly controversial. Building open-loop systems without closed-loop fallback creates regulatory risk.',
    'Negotiating utility agreements without take-or-pay expertise. Duke and others are inserting minimum payment provisions that can cost tens of millions if facilities underperform. Get experienced counsel.',
    'Ignoring FERC and PJM regulatory developments. The December 2025 FERC order and February 2026 PJM tariff filing will reshape interconnection economics. Developers who don\'t track this miss strategic opportunities.',
    'Failing to budget adequate contingency for transmission upgrades. PJM studies routinely identify unforeseen needs, and costs escalate during detailed engineering. 20-30% contingency is prudent, not excessive.',
    'Treating JobsOhio like a traditional state EDC. JobsOhio is privatized, well-funded, and deeply connected. Developers who engage them superficially miss out on site selection support, local coordination, and regulatory navigation that saves months and millions.',
    'Locking in site before confirming grid feasibility. Land is cheaper than losing deposits on sites with insurmountable transmission constraints. Get utility pre-feasibility before exercising purchase options.',
    'Underinvesting in legal counsel with Ohio data center experience. Data center law intersects utility regulation, tax policy, environmental compliance, and local government in complex ways. Generalist attorneys are out of their depth.',
    'Assuming local officials will rubber-stamp projects because of tax incentives. New Albany\'s cooperative approach is becoming the exception. Jerome Township\'s moratorium and Springfield\'s community resistance signal a new reality requiring political sophistication.',
    'Failing to model electricity cost escalation aggressively. With PJM capacity prices up 930%, flat or modest escalation assumptions are wishful thinking. Model 15-20% annual increases to stress-test project viability.',
    'Neglecting renewable energy strategy until operations. Hyperscale tenants increasingly require 24/7 carbon-free energy matching. Retrofitting renewable PPAs and RECs is more expensive than planning from the start.',
    'Overlooking workforce development partnerships. Data center talent is scarce, and competition is fierce. Developers who don\'t partner with community colleges and training programs face staffing challenges and miss local hiring commitments.',
    'Treating environmental permits as afterthoughts. Ohio EPA is tightening scrutiny, and wetland or water permit issues can derail projects late in the process. Conduct thorough environmental due diligence before committing to sites.',
    'Signing NDAs with local governments without considering public disclosure risks. Leaked details create community backlash and undermine trust. Be strategic about confidentiality while recognizing public projects eventually become public.',
    'Failing to build relationships with local elected officials early. Township trustees, city council members, and county commissioners hold veto power over zoning and incentives. Cold-calling them during permitting is too late.'
  ],
  faqs: [
    {
      question: 'What is the minimum investment required to qualify for Ohio\'s Data Center Tax Exemption?',
      answer: 'The minimum investment is $100 million over a three-year period, with an additional requirement of maintaining at least $1.5 million in annual payroll and creating 5-20 full-time equivalent jobs. Projects under $750 million qualify for a 25-year exemption, while those exceeding $750 million can receive up to 50 years of sales tax exemption on qualifying equipment and construction materials.',
      category: 'Incentives'
    },
    {
      question: 'How long does the PJM interconnection process take in Ohio, and what does it cost?',
      answer: 'The PJM interconnection process typically takes 18-36 months from initial queue application to executed Interconnection Service Agreement (ISA), though current queue congestion can extend this timeline. The process involves three studies: Feasibility Study (60-90 days, $50-100K), System Impact Study (180-270 days, $200-500K), and Facilities Study (120-180 days, $100-300K). Total transmission upgrade costs typically range from $50-200M but can exceed $500M in highly constrained areas like the Columbus region. FERC\'s December 2025 order requiring new PJM tariff rules by February 2026 may impact this process.',
      category: 'Grid and Utilities',
      relatedCheckpoints: ['ohio-dc-overview']
    },
    {
      question: 'Is AEP Ohio still accepting new data center interconnection requests?',
      answer: 'AEP Ohio instituted a moratorium on new data center connections in 2024 due to overwhelming demand, with 30 gigawatts of proposed projects in their queue compared to Ohio\'s entire peak load of 9.4 GW. While AEP hasn\'t formally closed the queue, they are prioritizing existing commitments and requiring extensive pre-qualification and cost-sharing for new requests. Developers should seriously consider alternative utility territories: Duke Energy (Cincinnati/southwest Ohio) or FirstEnergy (Cleveland/northern Ohio) both have more available capacity and are actively courting data center projects. For AEP territory, behind-the-meter co-location with existing generation may be the most viable path.',
      category: 'Grid and Utilities'
    },
    {
      question: 'What are property tax abatements typically worth for a $1 billion data center in Ohio?',
      answer: 'Local property tax abatements in Ohio typically provide 75-100% exemption for 15-30 years. For a $1 billion facility, this translates to $150-300 million in tax savings (net present value) over the abatement period. The standard structure is 100% abatement for the first 10-15 years, then 75% for an additional 15 years. These are negotiated individually with counties and municipalities through Community Reinvestment Area (CRA) agreements. However, local political environments are becoming more demanding, and developers should expect to offer community benefits packages ($5-15M) and ratepayer protection commitments to secure these abatements.',
      category: 'Incentives'
    },
    {
      question: 'How much are electricity costs rising in Ohio, and what can developers do to mitigate this risk?',
      answer: 'PJM capacity auction prices have surged from $29/MWh to $270/MWh over the past three years—a 930% increase driven by data center demand and power plant retirements. Residential customers are seeing 17-20% annual bill increases. For data center developers, this creates significant financial risk. Mitigation strategies include: (1) locking in long-term PPAs with fixed or capped pricing before capacity markets rise further; (2) investing in on-site generation such as solar + storage, natural gas, or future small modular reactors to hedge against grid prices; (3) participating in PJM demand response programs to reduce peak costs; (4) designing for maximum energy efficiency (low PUE) to minimize consumption; and (5) building financial models assuming 15-20% annual electricity cost escalation to stress-test project viability.',
      category: 'Grid and Utilities'
    },
    {
      question: 'What is FERC\'s December 2025 order, and how does it affect Ohio data center developers?',
      answer: 'On December 18, 2025, FERC directed PJM to reform its tariff rules for co-located loads (such as data centers paired with power plants) by February 16, 2026. FERC found PJM\'s existing rules lacked clarity around rates and service terms for behind-the-meter arrangements. The new framework will create three transmission service types: Firm Contract Demand Service, Non-Firm Contract Demand Service, and Interim Non-Firm Service. For Ohio developers, this means: (1) clearer rules for co-location arrangements, potentially making them more attractive; (2) possible higher costs for dedicated transmission service; (3) strategic opportunities for those who file interconnection requests early under the new framework; and (4) need to closely monitor PJM\'s February filing to understand implementation details. Developers should work with experienced energy counsel to navigate these changes.',
      category: 'Regulatory'
    },
    {
      question: 'What is the political climate around data centers in Ohio, and is it changing?',
      answer: 'Ohio\'s political climate has historically been very pro-data center, with Republican state leadership aggressively pursuing tech investment through JobsOhio and generous tax incentives. However, this is changing rapidly. Growing concerns include: (1) electricity bills rising 17-20% annually as data centers strain the grid; (2) minimal job creation (100-200 FTEs for billion-dollar facilities); (3) fears of ratepayers subsidizing utility infrastructure for out-of-state tech companies; and (4) environmental impacts. Jerome Township passed a data center moratorium through January 2026, and even historically supportive communities are demanding more concessions. Governor DeWine, while still pro-business, has directed Ohio\'s ratepayer advocate to scrutinize utility cost allocations. Developers should expect significantly more community engagement requirements, larger community benefits packages, and more scrutiny of ratepayer protection mechanisms compared to projects approved in 2020-2023.',
      category: 'Political'
    },
    {
      question: 'Is New Albany still the best location for data centers in Ohio?',
      answer: 'New Albany remains attractive due to established grid infrastructure, fiber connectivity, and proven local support, but it\'s approaching saturation. Constraints include: (1) limited remaining land suitable for hyperscale development; (2) transmission infrastructure straining under cumulative load; (3) competition driving up land costs; and (4) emerging local political concerns. Alternative Ohio markets worth serious consideration include: Springfield (recently approved $1.3B facility), Cincinnati/southwest Ohio (Duke Energy territory with more available capacity), Dayton corridor (industrial infrastructure and less competition), and Toledo/northern Ohio (FirstEnergy territory, adaptive reuse opportunities). For developers prioritizing speed and certainty, New Albany\'s proven track record still offers value. For those prioritizing cost and flexibility, secondary markets increasingly make sense.',
      category: 'Site Selection'
    },
    {
      question: 'What renewable energy options are available for data centers in Ohio?',
      answer: 'Ohio renewable energy options include: (1) Wind Power: Northern Ohio has moderate wind resources; several wind farms operational with PPA opportunities; (2) Solar: Southern and western Ohio have good solar irradiance; large-scale solar farms increasingly common; (3) Nuclear RECs: Ohio has nuclear plants (Davis-Besse, Perry) that can provide carbon-free RECs; (4) Renewable PPAs: Virtual PPAs with out-of-state wind/solar projects are common for corporate buyers; (5) On-Site Generation: Rooftop or adjacent solar with battery storage for partial self-supply. Challenges include PJM grid being coal/gas-heavy (though transitioning), renewable generation not matching 24/7 data center load profile without storage, and premium costs for firm renewable power. Major hyperscalers (Google, Amazon, Microsoft, Meta) all have aggressive renewable commitments and typically require 100% renewable matching through combination of direct PPAs and REC purchases. Developers should integrate renewable energy strategy into site selection from day one.',
      category: 'Sustainability'
    },
    {
      question: 'What are typical construction timelines and costs for a 100MW data center in Ohio?',
      answer: 'For a 100MW hyperscale facility in Ohio: Construction Duration: 18-24 months from groundbreaking to commissioning. Total Project Timeline: 36-60 months from site identification to operations (interconnection is critical path). Capital Costs: $540-945M total ($5.4-9.5M per MW) including land ($10-25M), building shell ($80-120M), power infrastructure ($100-150M), cooling systems ($60-90M), IT infrastructure ($200-300M, often customer-provided in colocation), transmission upgrades ($50-200M+), and soft costs ($40-60M). Net Cost After Incentives: $400-690M (sales tax exemption saves $30-55M; property tax abatement NPV of $100-200M). Annual Operating Costs: $70-110M (electricity $40-60M, staff $8-12M, maintenance $10-15M, other $12-23M). Note that transmission costs are highly variable and can significantly exceed initial estimates in constrained locations.',
      category: 'Costs and Timeline'
    },
    {
      question: 'What community benefits are data center developers expected to provide in Ohio?',
      answer: 'Community benefits expectations are rising rapidly in Ohio. Typical packages now include: (1) Financial Commitments: $5-15M in community investment funds, infrastructure improvements (roads, water, broadband), or direct payments to municipalities; (2) Local Hiring: Commitments to hire 20-40% of construction workforce locally and prioritize Ohio residents for permanent positions; (3) Workforce Development: Partnerships with community colleges for training programs, apprenticeships, and education grants; (4) Ratepayer Protections: Guarantees that residential customers won\'t subsidize transmission infrastructure through dedicated cost allocation or developer-funded upgrades; (5) Environmental Commitments: Closed-loop water systems, renewable energy usage, habitat preservation, or carbon offset programs; (6) Tax Revenue Sharing: Some communities now expect data centers to share a portion of tax savings with schools or other public services. These are increasingly non-negotiable in communities that have seen backlash elsewhere. Proactive offers during initial engagement improve political outcomes.',
      category: 'Community Relations'
    },
    {
      question: 'Should I consider behind-the-meter co-location with a power plant in Ohio?',
      answer: 'Behind-the-meter co-location is increasingly attractive in Ohio due to: (1) bypassing PJM interconnection queues (18-36 month process with uncertain costs); (2) price stability through direct PPAs with generator; (3) potential for clean energy credentials if co-located with nuclear or gas + carbon capture; and (4) FERC\'s February 2026 tariff rules may provide clearer framework and economic benefits. Ohio opportunities include co-location at natural gas combined-cycle plants, coal-to-gas conversion sites, and potentially nuclear facilities (Davis-Besse, Perry). Challenges include: limited number of suitable sites, higher upfront capital for generation infrastructure, complex permitting requiring both data center and generation approvals, and evolving FERC/PJM rules creating regulatory uncertainty. For developers facing multi-year interconnection delays in AEP territory or seeking price certainty amid capacity market volatility, co-location warrants serious evaluation. Work with experienced energy counsel to structure arrangements optimally under new FERC framework.',
      category: 'Grid and Utilities'
    }
  ],
  regulatoryReferences: [
    {
      name: 'Ohio Revised Code Section 122.175 - Data Center Tax Exemption',
      type: 'state',
      citation: 'ORC § 122.175',
      agency: 'Ohio General Assembly',
      url: 'https://codes.ohio.gov/ohio-revised-code/section-122.175',
      description: 'Establishes sales and use tax exemption for qualifying data centers with minimum $100M investment, $1.5M annual payroll, and job creation requirements. Administered by JobsOhio and Ohio Tax Credit Authority.'
    },
    {
      name: 'PJM Manual 14D: Generator Operational Requirements',
      type: 'federal',
      citation: 'PJM-M14D (Revision 51, 2025)',
      agency: 'PJM Interconnection LLC',
      url: 'https://www.pjm.com/library/manuals.aspx',
      description: 'Operational requirements for generators and co-located loads in PJM territory, updated to reflect FERC December 2025 order on co-location arrangements.'
    },
    {
      name: 'FERC Order on PJM Co-Located Loads',
      type: 'federal',
      citation: 'FERC Docket ER25-195-000 (December 18, 2025)',
      agency: 'Federal Energy Regulatory Commission',
      description: 'Directs PJM to reform tariff rules for co-located loads by February 16, 2026, establishing three new transmission service types and clarifying interconnection terms for data centers paired with generation.'
    },
    {
      name: 'Ohio Building Code',
      type: 'state',
      citation: 'OBC 2023 Edition',
      agency: 'Ohio Board of Building Standards',
      url: 'https://www.com.ohio.gov/divisions-and-programs/ohio-board-of-building-standards',
      description: 'State building code based on International Building Code with Ohio-specific amendments. Governs data center facility construction, electrical systems, and life safety.'
    },
    {
      name: 'NPDES Stormwater Permits',
      type: 'state',
      citation: 'Ohio EPA NPDES Program',
      agency: 'Ohio Environmental Protection Agency',
      url: 'https://epa.ohio.gov/divisions-and-offices/surface-water/permits-and-registrations/npdes',
      description: 'National Pollutant Discharge Elimination System permits required for stormwater management at construction sites over 1 acre and industrial facilities.'
    },
    {
      name: 'Air Pollution Control Permits',
      type: 'state',
      citation: 'OAC 3745-31 (Permit to Install and Operate)',
      agency: 'Ohio EPA - Division of Air Pollution Control',
      url: 'https://epa.ohio.gov/divisions-and-offices/air-pollution-control',
      description: 'Air quality permits required for backup generators (diesel or natural gas). Includes emissions limits, monitoring requirements, and operational restrictions.'
    }
  ],
  tags: [
    'ohio',
    'midwest',
    'hyperscale',
    'tax-incentives',
    'PJM',
    'AEP',
    'Duke Energy',
    'JobsOhio',
    'New Albany',
    'Columbus',
    'grid-interconnection',
    'FERC',
    'co-location',
    'renewable-energy'
  ],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Opus 4.5']
}];
