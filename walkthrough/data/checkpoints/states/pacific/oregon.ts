import { WalkthroughCheckpoint } from '../../../../types/index';

export const OREGON_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'oregon-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in Oregon',
  estimatedDuration: '12-18 months for permitting and construction',
  overview: `Oregon has established itself as a premier Pacific Northwest data center market, offering a compelling combination of low-cost hydropower from the Bonneville Power Administration system (3-5 cents/kWh), no state sales tax (unique among major data center states), aggressive property tax abatements in Enterprise Zones, and proximity to major West Coast markets. The state hosts major hyperscale facilities from Meta (Prineville—4.5M SF campus), Google (The Dalles—$1.8B invested), Amazon AWS (multiple sites including 400-acre expansion), and Flexential (Hillsboro expansion). Oregon's 136 data centers operated by 37 providers demonstrate market maturity, with Hillsboro posting 0.2% vacancy (lowest among eight primary US markets per CBRE). However, Oregon faces growing challenges: the 2025 POWER Act created a new classification for large energy users (20+ MW) requiring infrastructure cost-sharing, utility watchdogs accuse Portland General Electric of skirting cost allocation laws, water usage concerns mount in communities like Boardman (30+ data centers straining resources), and energy demand growth outpaces West's supply capacity. Despite these emerging issues, Oregon remains highly competitive due to no sales tax (saving $16M+ on $200M equipment vs. states with sales tax), Enterprise Zone property tax exemptions for 15 years ($29M foregone in Crook County alone in 2024), and BPA hydropower access. For developers seeking low costs, renewable energy, and favorable tax treatment, Oregon delivers exceptional value.`,
  objectives: [
    'Leverage Oregon\'s unique no-sales-tax advantage (saves $16-20M on $200M equipment vs. states with 8-10% rates)',
    'Secure property tax abatements through Enterprise Zone programs (Beaverton, Hillsboro, The Dalles, Prineville offer 15-year exemptions)',
    'Access low-cost Bonneville Power Administration (BPA) hydropower through Portland General Electric or PacifiCorp',
    'Navigate Oregon\'s POWER Act (2025) requiring large energy users (20+ MW) to share infrastructure costs and pay fair rates',
    'Address utility cost allocation disputes—Oregon CUB and watchdogs fighting to ensure data centers pay infrastructure costs',
    'Comply with water use oversight in water-stressed communities (Boardman, Prineville) where 30+ data centers strain supplies',
    'Understand Oregon\'s regulatory environment (less stringent than California CEQA but more oversight than Washington)',
    'Position within established data center ecosystems (Hillsboro tech corridor, The Dalles, Prineville) for workforce and infrastructure'
  ],
  requiredDocuments: [
    {
      name: 'Enterprise Zone Property Tax Exemption Application',
      description: 'Application to local Enterprise Zone for 3-15 year property tax abatement on qualifying capital investments. Available in Hillsboro, Beaverton, The Dalles, Prineville, and other zones. Savings substantial given hyperscale facility assessments.',
      required: false
    },
    {
      name: 'PGE or PacifiCorp Large Customer Power Application',
      description: 'Application for electric service from Portland General Electric (Hillsboro, Portland area) or PacifiCorp (The Dalles, Eastern Oregon). Post-POWER Act, applications for 20+ MW loads subject to infrastructure cost-sharing requirements.',
      required: true
    },
    {
      name: 'Oregon Land Use Planning Approval',
      description: 'Compliance with Oregon\'s statewide land use planning system. Conditional use permits, comprehensive plan amendments if necessary, and local land use approvals.',
      required: true
    },
    {
      name: 'Building Permits and Code Compliance',
      description: 'State and local building permits. Oregon State Building Code applies statewide. Energy efficiency requirements less stringent than California Title 24.',
      required: true
    },
    {
      name: 'Water Rights and Supply Verification',
      description: 'Oregon Water Resources Department permits for water use. Critical in water-stressed areas. Boardman and Prineville facing water supply constraints from existing data center development.',
      required: true
    },
    {
      name: 'Air Quality Permits (DEQ)',
      description: 'Oregon Department of Environmental Quality air contaminant discharge permits for backup generators. Less complex than California CARB but still required.',
      required: true
    },
    {
      name: 'Environmental Review (if applicable)',
      description: 'Oregon environmental review process if project has significant impacts. Less burdensome than California CEQA or Washington SEPA for most data centers.',
      required: false
    }
  ],
  technicalStandards: [
    {
      title: 'Oregon State Building Code',
      version: 'Current Edition',
      reference: 'ORS 455',
      summary: 'Statewide building code based on International Building Code with Oregon amendments. Energy efficiency requirements included but less stringent than California Title 24.',
      url: 'https://www.oregon.gov/bcd/',
      organization: 'Oregon Building Codes Division',
      mandatory: true
    },
    {
      title: 'Oregon POWER Act (2025)',
      version: 'Enacted 2025',
      reference: 'HB 3630',
      summary: 'Creates new classification for large energy users (20+ MW) including data centers. Requires infrastructure cost-sharing, long-term contracts, and customer protections. Addresses ratepayer impact of massive data center loads.',
      url: 'https://www.opb.org/article/2025/06/05/oregon-data-centers-cryptocurrency-business-environment-power-electricity/',
      organization: 'Oregon Public Utility Commission',
      mandatory: true
    },
    {
      title: 'Oregon Enterprise Zone Program',
      version: 'Current',
      reference: 'ORS 285C.050-285C.250',
      summary: 'Provides property tax exemptions (typically 3-15 years) for qualifying investments in designated Enterprise Zones. Major incentive for data center development in Hillsboro, Beaverton, The Dalles, Prineville.',
      url: 'https://www.oregon4biz.com/Oregon-Business/Tax-Incentives/',
      organization: 'Business Oregon',
      mandatory: false
    },
    {
      title: 'Uptime Institute Tier Standards',
      version: 'Tier II-III typical',
      reference: 'Uptime Institute Tier Classification',
      summary: 'Oregon hyperscale operators typically build Tier II or Tier III facilities. Low power costs make redundancy affordable.',
      organization: 'Uptime Institute',
      mandatory: false
    }
  ],
  risks: [
    {
      title: 'POWER Act Infrastructure Cost Allocation',
      description: 'Oregon\'s 2025 POWER Act requires large energy users (20+ MW) to share infrastructure costs through new industrial customer classification. Utility watchdogs accuse PGE of skirting law. Oregon Public Utility Commission reviewing implementation (decision expected April 2026). Cost allocation uncertain.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Engage Oregon PUC proceedings on POWER Act implementation',
        'Negotiate long-term contracts with utilities incorporating cost-sharing framework',
        'Budget for infrastructure contributions similar to California Rule 30 or Washington PUD models',
        'Demonstrate economic benefits to ratepayer base in regulatory filings',
        'Monitor April 2026 PUC decision on PGE plan for cost allocation guidance',
        'Consider facilities under 20 MW threshold to avoid POWER Act classification (not practical for hyperscale)'
      ],
      category: 'regulatory',
      costImpact: 'Uncertain pending PUC decisions; potentially $10-50M infrastructure cost-sharing requirements'
    },
    {
      title: 'Utility Rate Increases and Ratepayer Disputes',
      description: 'Data center growth at PGE has been equivalent to adding 162,400 families since 2016 (95% industrial demand growth vs. 3.5% residential). Ratepayer advocates argue data centers should pay full infrastructure costs. PacifiCorp rates 50% higher than 2020; minimal rate decrease announced (96 cents average household). Ongoing rate pressure.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Lock in long-term power contracts with rate certainty provisions',
        'Even with rate increases, Oregon power (4-6 cents/kWh projected) far cheaper than California (20-35 cents)',
        'Demonstrate job creation and tax revenue benefits to counter ratepayer opposition',
        'Engage Oregon Citizens\' Utility Board (CUB) and watchdog groups proactively',
        'On-site renewable generation can reduce grid dependency and ratepayer impact arguments'
      ],
      category: 'financial',
      costImpact: 'Potential 1-2 cent/kWh rate increases over time; still economically competitive'
    },
    {
      title: 'Water Supply Constraints in Key Markets',
      description: 'Over 30 data centers in Boardman (population 4,000) creating water pollution and supply concerns. Prineville and other Eastern Oregon communities facing water stress. Evaporative cooling facilities consume millions of gallons daily in arid regions. Growing community and regulatory scrutiny.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Design air-cooled or closed-loop systems to minimize water consumption',
        'Conduct thorough water supply assessment and secure long-term water rights early',
        'Use reclaimed/recycled water where available instead of potable supplies',
        'Engage Oregon Water Resources Department early for permitting',
        'Avoid locations with existing water stress (Boardman, Prineville) or demonstrate sustainable water use',
        'Community engagement addressing water conservation measures critical'
      ],
      category: 'operational',
      costImpact: '$5-15M additional for air cooling vs. evaporative; potential project denial in water-constrained areas'
    },
    {
      title: 'Limited Job Creation vs. Tax Incentive Value',
      description: 'Data centers create substantial construction jobs but limited permanent employment (20-50 positions typical). Crook County Schools saw net loss of $29M from tax abatement programs in 2024 despite data center construction. Critics question whether tax breaks justified given low job creation. Political risk to incentive programs.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Emphasize construction jobs (hundreds during build-out), property taxes paid, and community investments',
        'Commit to local hiring and training programs for permanent positions',
        'Demonstrate economic multiplier effects beyond direct employment',
        'Engage school districts and local governments on community benefit agreements',
        'Even if Enterprise Zone exemptions eliminated, Oregon no-sales-tax advantage ($16M+ savings) remains',
        'Monitor legislative developments on tax incentive programs'
      ],
      category: 'regulatory',
      costImpact: 'Potential loss of property tax exemptions (15-year Enterprise Zone savings); sales tax advantage not at risk'
    },
    {
      title: 'Energy Demand Outpacing Western Supply',
      description: 'Energy demand from data centers growing faster than West can supply per industry experts. BPA hydropower finite. PGE and PacifiCorp adding capacity but struggling to keep pace with AI-driven data center growth. Grid interconnection delays possible.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Apply for power service 12-18 months before construction to secure capacity',
        'Consider on-site generation or power purchase agreements with renewable developers',
        'Phase project development to align with utility capacity expansion',
        'Evaluate locations with existing substation capacity vs. requiring major upgrades',
        'Engage utilities early in planning process for realistic capacity and timeline expectations'
      ],
      category: 'technical',
      costImpact: '12-24 month delays possible if grid capacity constrained; potential infrastructure cost-sharing'
    }
  ],
  detailedContent: `
# Data Center Development in Oregon: No Sales Tax, Low Power Costs, Growing Scrutiny

## Executive Summary

Oregon occupies a unique position in the Pacific data center landscape: it offers Washington-like low-cost hydropower (3-5 cents/kWh from BPA), California-proximity to major markets, and the nation's only major data center market with NO STATE SALES TAX—a $16-20 million advantage on $200 million in equipment purchases. Add aggressive Enterprise Zone property tax abatements (15 years in Hillsboro, The Dalles, Prineville), 100% renewable BPA hydropower, and established hyperscale ecosystems (Meta's 4.5M SF Prineville campus, Google's $1.8B+ The Dalles investment), and Oregon's value proposition is compelling.

However, success has bred challenges. The 2025 POWER Act created new requirements for large energy users (20+ MW) to share infrastructure costs after data center growth added the equivalent of 162,400 families to PGE's system. Utility watchdogs accuse PGE of skirting the law. Water concerns mount in Boardman (30+ data centers in town of 4,000) and Prineville. Critics note Crook County Schools lost $29M in revenue from tax abatements in 2024 despite data center construction. Energy demand growth outpaces the West's supply capacity.

Despite emerging headwinds, Oregon remains highly competitive. No sales tax is a permanent structural advantage worth $16M+ per project. Even with POWER Act cost-sharing and rate increases, Oregon power costs (4-6 cents/kWh) are one-tenth of California's. Hillsboro's 0.2% vacancy rate (lowest in nation) demonstrates enduring demand. For developers navigating Oregon's evolving regulatory landscape thoughtfully, exceptional economics and market access await.

## Oregon's No-Sales-Tax Advantage: Permanent Cost Savings

Oregon is the ONLY major data center market with no state sales tax—a structural advantage competitors cannot match:

**Savings Comparison (on $200M Equipment Investment):**
- Washington with exemption: $0 (through 2048 program)
- Oregon: $0 (permanent—no sales tax exists)
- California: $16-18M (8-9% combined state/local)
- Texas: $13M (6.5% state rate)
- Virginia: $8-10M (4-5% combined rates)

**Key Implications:**
- Unlike Washington's tax exemption (program-dependent, subject to legislative changes), Oregon's no-sales-tax is constitutional/statutory—cannot be easily eliminated
- No certification process, paperwork, or compliance requirements—tax simply doesn't exist
- Applies to ALL equipment and construction materials, not just qualifying "data center equipment"
- Provides certainty over project lifecycle—no risk of program expiration

CBRE ranks Portland 2nd in nation for tax incentives, with taxes representing only 2.7% of data center project cost vs. national average 8.7%. Cushman & Wakefield found Oregon's tax climate among most favorable globally, behind only Hong Kong.

## Enterprise Zone Property Tax Abatements: 15-Year Savings

Oregon's Enterprise Zone program provides substantial property tax relief:

**Major Data Center Enterprise Zones:**
- **Hillsboro**: 15-year property tax exemption; nation's hottest market tied with Northern Virginia per Cushman & Wakefield
- **Beaverton**: 15-year exemption; Portland metro area
- **The Dalles**: 15-year exemption; Google's location
- **Prineville**: 15-year exemption; Meta's 4.5M SF campus

**Economic Impact:**
- Crook County (Prineville) schools: $29 million net revenue loss from tax abatements in 2024
- Demonstrates substantial value of exemptions (though creating political controversy)
- Given $500M-$1B hyperscale facility assessments, 15-year exemptions worth tens of millions

**Eligibility:**
- Qualifying capital investment thresholds vary by zone
- Typically requires job creation commitments (though data centers create few permanent jobs)
- May require first-source hiring agreements or other community benefits

**Strategic Consideration:**
- Even if Enterprise Zone exemptions eliminated due to political pressure, Oregon's no-sales-tax advantage ($16M+) remains
- Combined sales tax + property tax savings create Oregon's competitive position
- Eastern Oregon zones (The Dalles, Prineville) face less political scrutiny than Portland metro

## Low-Cost Hydropower: BPA and Oregon Utilities

Oregon's power costs rival Washington's due to Bonneville Power Administration access:

**Utility Providers:**

**Portland General Electric (PGE)**—Portland metro, Hillsboro, Beaverton
- Serves most Willamette Valley including major tech corridor
- Power rates historically 8-10 cents/kWh for large industrial (now rising)
- BPA hydropower supplemented with other sources
- Data center growth: +95% industrial demand 2016-2025 vs. +3.5% residential
- POWER Act requires infrastructure cost-sharing for 20+ MW users

**PacifiCorp/Pacific Power**—The Dalles, Eastern Oregon
- Serves Google's The Dalles facility and Eastern Oregon
- Access to BPA hydropower
- Rates 50% higher than 2020 (though recent small rate decrease announced)
- Generally lower costs than PGE

**Electricity Cost Comparison:**
- Oregon (PGE/PacifiCorp): 3-5 cents/kWh baseline; 4-6 cents projected with POWER Act
- Washington (BPA PUDs): 2-3 cents/kWh
- California: 20-35 cents/kWh
- National average: 8-12 cents/kWh

**10-Year Electricity Costs (10 MW, 80% utilization):**
- Oregon @ 5 cents/kWh: $35M
- Washington @ 3 cents: $21M
- California @ 25 cents: $175M

Oregon costs $14M more than Washington over 10 years but $140M less than California.

## The POWER Act (2025): New Regulatory Framework

Oregon's 2025 POWER Act fundamentally changed data center economics:

**Key Provisions:**
- Creates new industrial customer classification for users exceeding 20 MW
- Requires infrastructure cost-sharing mechanisms
- Mandates customer protections and long-term contracts
- Focuses on large energy users with "massive impact on electrical grid"

**Legislative Intent (Rep. Pam Marsh):**
> "A 30-megawatt data center will use as much electricity as the City of Ashland and can be constructed in less than two years, and the number of data centers requesting service is unparalleled."

**Rate Impact:**
- Pre-POWER Act: Data centers paid ~8 cents/kWh at PGE; residential paid 20 cents
- Goal: Ensure large users pay fair share of infrastructure costs
- Oregon Public Utility Commission reviewing PGE plan (decision expected April 2026)

**Utility Watchdog Allegations:**
- Oregon Citizens' Utility Board (CUB) and watchdogs accuse PGE of skirting POWER Act
- Claim PGE not properly implementing infrastructure cost-sharing requirements
- Ongoing regulatory proceedings creating uncertainty

**Developer Implications:**
- Budget for infrastructure cost contributions (10-20% of costs possible)
- Negotiate long-term contracts incorporating POWER Act requirements
- Engage in PUC proceedings to influence implementation
- Even with cost-sharing, Oregon power costs still 1/5 of California's

## Major Oregon Data Center Markets

### Hillsboro: Portland Metro Tech Corridor

**Market Characteristics:**
- 0.2% vacancy rate—lowest among eight primary US data center markets (CBRE, H1 2025)
- Flexential acquired prime property for 350,000 SF, 27 MW Hillsboro 6 facility (September 2025)
- Meta (Facebook) major presence with expansion plans
- Enterprise Zone offering 15-year property tax exemptions
- High-capacity fiber, clean energy options, close to tech workforce

**Advantages:**
- Proximity to Portland tech talent and companies
- Established ecosystem with experienced contractors
- PGE service (though facing POWER Act cost-sharing)
- Intel and tech industry infrastructure

**Challenges:**
- Higher land costs than Eastern Oregon
- PGE rate pressures and POWER Act implementation
- More political scrutiny than rural areas

### The Dalles: Google's Billion-Dollar Bet

**Market Characteristics:**
- Google invested $1.8+ billion since 2006; expanding for AI and cloud
- Columbia River Gorge location on Oregon-Washington border
- Enterprise Zone 15-year property tax exemption
- PacifiCorp service with BPA hydropower access

**Advantages:**
- Proven hyperscale location (Google success)
- Lower land costs than Portland metro
- Columbia River water access (though permitting complex)
- Cool climate from gorge winds

**Challenges:**
- Wind energy resource conflicts (gorge is major wind farm area)
- Scenic area restrictions on development
- Water permitting for Columbia River withdrawal
- Smaller workforce pool than Portland metro

### Prineville: Meta's 4.5 Million Square Foot Campus

**Market Characteristics:**
- Meta began operations 2011; grew to 4.5M SF campus powered by 100% renewable energy
- Crook County, Central Oregon high desert
- Enterprise Zone property tax exemptions (though $29M school district revenue loss controversial)

**Advantages:**
- Established Meta ecosystem—suppliers, contractors, community acceptance
- Lower costs than Portland metro
- Enterprise Zone incentives

**Challenges:**
- Water stress in high desert environment
- Community concerns over tax revenue losses to schools
- Small town (population ~10,000)—limited workforce
- Political backlash over tax breaks vs. jobs created

### Boardman: Cautionary Tale of Overconcentration

**Market Characteristics:**
- 30+ data centers built since 2011 in town of ~4,000 people
- Water pollution and supply concerns mounting
- Community pushback increasing

**Lessons:**
- Overconcentration creates water, power, and political challenges
- Small communities can be overwhelmed by data center growth
- Water resources particularly critical in Eastern Oregon desert
- Developer engagement and sustainability measures essential

## Water Resources: Growing Constraint

Oregon's water challenges vary by region but growing statewide:

**Eastern Oregon (The Dalles, Prineville, Boardman):**
- Arid climate with limited water supplies
- Columbia River access (The Dalles) but permitting complex
- Groundwater aquifers in Prineville/Boardman facing depletion
- 30+ Boardman data centers creating pollution and supply concerns

**Portland Metro (Hillsboro, Beaverton):**
- More abundant water but evaporative cooling still controversial
- Municipal water supply more reliable than Eastern Oregon
- Wastewater treatment plants potential source of reclaimed water

**Cooling System Recommendations:**
- Air cooling eliminates water permitting battles (at cost of 20-30% higher energy)
- Even with higher energy use, Oregon power at 5 cents/kWh cheaper than evaporative in CA at 25+ cents
- Closed-loop systems reduce consumption vs. evaporative
- Reclaimed water preferred over potable supplies where available

## Community Relations and Political Environment

Oregon's data center politics shifting from welcoming to scrutinizing:

**Economic Benefits Argument:**
- Substantial construction jobs (hundreds during build-out)
- Property tax revenues (even with exemptions, facilities eventually pay)
- Infrastructure investments (Amazon receives $100M annually in Oregon tax breaks but invests in facilities)
- Renewable energy alignment with Oregon environmental values

**Community Concerns:**
- Limited permanent jobs (20-50 typical) vs. tax incentive scale
- School district revenue losses ($29M Crook County 2024)
- Water consumption in arid regions (Boardman, Prineville)
- Ratepayer cost allocation (Oregon CUB advocacy)
- Energy demand growth straining grid

**Developer Engagement Strategy:**
- Early, sustained community outreach before applications
- Emphasize renewable energy (BPA hydro 100% clean)
- Commit to water conservation and recycling
- Local hiring and training programs
- Community benefit agreements (schools, libraries, infrastructure)
- Demonstrate economic multiplier effects beyond direct jobs

## Cost Analysis: Oregon's Enduring Competitiveness

**10 MW Data Center, 10-Year TCO:**

| Cost Category | Oregon | California | Savings |
|--------------|--------|------------|---------|
| Land | $4M | $15M | $11M |
| Construction | $90M | $130M | $40M |
| Electricity (10yr) | $35M | $175M | $140M |
| Interconnection | $8M | $75M | $67M |
| Sales Tax | $0 | $16M | $16M |
| Permitting | $2M | $8M | $6M |
| Operations (10yr) | $28M | $35M | $7M |
| Property Tax (10yr)* | $8M | $20M | $12M |
| **Total TCO** | **$175M** | **$474M** | **$299M** |

*Assumes Enterprise Zone exemption for first 15 years; property taxes paid years 16-20+

**Oregon saves $299M (63%) over California despite higher costs than Washington.**

Even if POWER Act adds infrastructure costs and Enterprise Zones eliminated, Oregon's no-sales-tax and low power costs maintain substantial advantage.

## Strategic Recommendations

**Choose Oregon Over California If:**
- Power cost savings critical ($140M over 10 years for 10 MW)
- Sales tax elimination valuable ($16M on $200M equipment)
- Renewable energy important (BPA hydro 100% clean)
- Faster permitting essential (12-18 months vs. 36-72)

**Choose Oregon Over Washington If:**
- No-sales-tax permanence preferred over Washington's program-dependent exemption
- Slightly higher power costs ($35M vs. $21M over 10 years) acceptable for other advantages
- Portland metro workforce access important
- Washington PUD capacity constraints problematic

**Choose Washington Over Oregon If:**
- Absolute lowest power costs essential (2-3 cents vs. 3-5 cents)
- POWER Act cost-sharing unacceptable
- Grant/Chelan PUD capacity available

**Key Considerations:**
- Oregon POWER Act creates uncertainty—monitor April 2026 PUC decision
- Water resources critical—air cooling recommended despite energy penalty
- Enterprise Zone tax breaks at political risk—don't depend entirely on them
- Oregon's permanent no-sales-tax advantage Washington/California cannot match

## Conclusion

Oregon delivers exceptional data center economics through the unique combination of no sales tax (permanent $16M+ advantage), aggressive Enterprise Zone property tax abatements (15 years), and low-cost BPA hydropower (3-5 cents/kWh—one-tenth of California). Established hyperscale ecosystems in Hillsboro, The Dalles, and Prineville demonstrate market viability.

The 2025 POWER Act and emerging community concerns create headwinds requiring careful navigation, but Oregon's fundamental advantages remain intact. Even with infrastructure cost-sharing and rate increases, Oregon power costs are 1/5 of California's. The no-sales-tax benefit cannot be replicated by program-dependent incentives in other states.

For developers willing to engage communities thoughtfully, address water conservation proactively, and participate constructively in POWER Act implementation, Oregon offers a compelling value proposition: world-class economics with renewable energy, established ecosystems, and West Coast market access.
  `,
  stepByStep: [
    {
      step: 1,
      title: 'Market Selection and Site Identification',
      description: 'Choose between Hillsboro/Portland metro (workforce access, higher costs), The Dalles (proven Google location), or Prineville (Meta ecosystem, water concerns). Evaluate Enterprise Zone availability and utility service.',
      duration: '3-6 months',
      deliverables: ['Market comparison (Hillsboro vs. The Dalles vs. Prineville)', 'Enterprise Zone eligibility assessment', 'Utility service availability (PGE vs. PacifiCorp)', 'Water supply verification', 'Site acquisition or lease agreement'],
      tips: ['Hillsboro offers 0.2% vacancy—tightest market; Prineville has water stress; The Dalles proven but scenic area restrictions', 'Verify Enterprise Zone status before purchase—property tax savings substantial', 'Engage utility early for capacity assessment given POWER Act uncertainties']
    },
    {
      step: 2,
      title: 'Utility Power Application and POWER Act Navigation',
      description: 'Submit power service application to PGE or PacifiCorp. For 20+ MW loads, POWER Act requires infrastructure cost-sharing and long-term contracts. Oregon PUC decision expected April 2026.',
      duration: '6-12 months',
      deliverables: ['Power service application', 'Load forecast and schedule', 'POWER Act classification determination', 'Infrastructure cost-sharing agreement', 'Long-term power contract negotiation'],
      tips: ['POWER Act implementation uncertain—engage PUC proceedings', 'Budget for infrastructure contributions similar to CA Rule 30', 'Lock in rates through long-term contracts for certainty', 'Monitor April 2026 PUC decision on PGE plan']
    },
    {
      step: 3,
      title: 'Enterprise Zone Application and Tax Planning',
      description: 'Apply for Enterprise Zone property tax exemption (3-15 years depending on zone and investment). No sales tax in Oregon—permanent advantage requiring no application.',
      duration: '2-4 months',
      deliverables: ['Enterprise Zone application', 'Investment and job creation commitments', 'First-source hiring agreement (if required)', 'Property tax exemption approval'],
      tips: ['Emphasize construction jobs and community benefits', 'Property tax savings worth tens of millions over 15 years', 'Even without Enterprise Zone, no sales tax saves $16M+ on equipment']
    },
    {
      step: 4,
      title: 'Land Use Approvals and Permitting',
      description: 'Navigate Oregon land use planning system. Obtain conditional use permits, comprehensive plan consistency, and local approvals. Generally streamlined compared to California.',
      duration: '4-8 months',
      deliverables: ['Land use application', 'Comprehensive plan consistency finding', 'Conditional use permit', 'Building permit applications', 'Public hearing approvals'],
      tips: ['Oregon land use planning less complex than California but more structured than Washington', 'Community engagement essential—address water, jobs, tax concerns proactively', 'The Dalles and Prineville communities experienced with data centers']
    },
    {
      step: 5,
      title: 'Water Rights and Environmental Permits',
      description: 'Secure water rights from Oregon Water Resources Department. Obtain air quality permits from DEQ for generators. Address environmental concerns (salmon habitat if near Columbia River).',
      duration: '4-8 months',
      deliverables: ['Water rights permit (if evaporative cooling)', 'Air contaminant discharge permit (generators)', 'Stormwater permits', 'Environmental review (if required)'],
      tips: ['Air cooling eliminates water permitting complexity', 'Boardman and Prineville water-stressed—sustainability measures critical', 'Columbia River withdrawals (The Dalles) require extensive permitting']
    },
    {
      step: 6,
      title: 'Design, Construction, and Commissioning',
      description: 'Complete facility design, construction, and commissioning. Leverage Oregon contractor ecosystem (Hillsboro, Portland area). Commission and energize.',
      duration: '14-20 months',
      deliverables: ['Construction documents', 'Equipment procurement (no sales tax!)', 'Building construction', 'MEP installation', 'Commissioning', 'Utility energization'],
      tips: ['No sales tax on ALL equipment and materials—not just qualifying items', 'Cool climate aids cooling efficiency', 'Established contractor base in Hillsboro/Portland', 'Engage community during construction—tours, job fairs, local hiring']
    }
  ],
  keyContacts: [
    {
      role: 'Business Oregon',
      organization: 'State of Oregon',
      purpose: 'Economic development, Enterprise Zones, incentive programs',
      contactType: 'authority',
      typicalEngagement: 'Enterprise Zone applications, site selection, incentive navigation',
      contactInfo: { website: 'https://www.oregon4biz.com/', phone: '503-986-0123' }
    },
    {
      role: 'Oregon Public Utility Commission',
      organization: 'State of Oregon',
      purpose: 'Utility regulation, POWER Act implementation, rate proceedings',
      contactType: 'authority',
      typicalEngagement: 'POWER Act compliance, rate cases, infrastructure cost allocation',
      contactInfo: { website: 'https://www.oregon.gov/puc/', phone: '503-373-7394' }
    },
    {
      role: 'Portland General Electric (PGE) - Large Power',
      organization: 'Investor-Owned Utility',
      purpose: 'Electric service Portland metro, Hillsboro, Willamette Valley',
      contactType: 'utility',
      typicalEngagement: 'Power service applications, POWER Act compliance, interconnection',
      contactInfo: { website: 'https://portlandgeneral.com/', phone: '503-464-8000' }
    },
    {
      role: 'PacifiCorp/Pacific Power - Key Accounts',
      organization: 'Investor-Owned Utility',
      purpose: 'Electric service The Dalles, Eastern Oregon',
      contactType: 'utility',
      typicalEngagement: 'Power service, interconnection (serves Google The Dalles)',
      contactInfo: { website: 'https://www.pacificpower.net/', phone: '888-221-7070' }
    },
    {
      role: 'Oregon Department of Environmental Quality (DEQ)',
      organization: 'State of Oregon',
      purpose: 'Air quality permits, water quality, environmental compliance',
      contactType: 'authority',
      typicalEngagement: 'Generator air permits, stormwater permits',
      contactInfo: { website: 'https://www.oregon.gov/deq/', phone: '503-229-5696' }
    }
  ],
  estimatedCosts: {
    total: '$160-200 million for 10 MW facility (all-in 10-year TCO)',
    breakdown: [
      { item: 'Land (Hillsboro/The Dalles/Prineville)', cost: '$3-5M', notes: 'Higher in Hillsboro, lower in Eastern OR' },
      { item: 'Construction', cost: '$80-95M', notes: 'Competitive with Washington, lower than California' },
      { item: 'Equipment (NO SALES TAX)', cost: '$100M', notes: 'Saves $8-16M vs. states with sales tax' },
      { item: 'Electricity (10yr @ 5¢/kWh)', cost: '$35M', notes: 'vs. $21M WA, $175M CA' },
      { item: 'POWER Act Infrastructure (if applicable)', cost: '$5-20M', notes: 'Uncertain pending PUC decisions' },
      { item: 'Property Tax (10yr, with 15yr Enterprise Zone)', cost: '$8-12M', notes: 'First 15 years exempt; taxes years 16-20+' },
      { item: 'Operations (10yr)', cost: '$25-35M', notes: 'Staffing, maintenance, compliance' }
    ],
    currency: 'USD',
    lastUpdated: '2026-01-07'
  },
  timeline: {
    total: '12-18 months from site selection to operation',
    phases: [
      { phase: 'Site Selection', duration: '3-6 months' },
      { phase: 'Utility Application & POWER Act', duration: '6-12 months', notes: 'Critical path; PUC decision April 2026' },
      { phase: 'Enterprise Zone Application', duration: '2-4 months' },
      { phase: 'Land Use Permits', duration: '4-8 months' },
      { phase: 'Environmental Permits', duration: '4-8 months' },
      { phase: 'Construction', duration: '14-20 months' }
    ],
    criticalPath: ['Utility power application and POWER Act compliance', 'Construction'],
    parallelActivities: ['Permitting concurrent with utility application', 'Design during permitting']
  },
  practicalTips: [
    'Oregon\'s no-sales-tax is PERMANENT advantage—unlike Washington\'s program-dependent exemption',
    'Apply for Enterprise Zone property tax exemption despite political scrutiny—savings substantial',
    'Monitor April 2026 Oregon PUC decision on POWER Act implementation for cost allocation clarity',
    'Design air cooling to avoid water permitting battles—even with higher energy use, OR power costs justify it',
    'Hillsboro 0.2% vacancy = tightest market; act quickly on available sites',
    'Even if POWER Act adds costs and Enterprise Zones eliminated, OR still saves $280M+ vs. CA over 10 years',
    'Engage Oregon CUB and ratepayer advocates proactively—demonstrate economic benefits',
    'The Dalles and Prineville proven hyperscale locations but water stress real—sustainability measures essential',
    'Budget for POWER Act infrastructure cost-sharing (10-20% of costs) until PUC provides clarity',
    'No sales tax on ALL materials and equipment—not just qualifying items like WA exemption'
  ],
  commonMistakes: [
    'Assuming Oregon permitting as easy as Washington—more land use planning requirements',
    'Not engaging in POWER Act PUC proceedings—regulatory outcome affects project economics',
    'Overlooking water supply constraints in Prineville, Boardman, Eastern Oregon',
    'Designing evaporative cooling without early water rights application—permitting delayed',
    'Not applying for Enterprise Zone exemption—leaving tens of millions in tax savings on table',
    'Ignoring community job creation concerns—limited permanent employment creates political risk',
    'Assuming PGE rates stable—data center growth driving rate pressure and POWER Act implementation',
    'Not budgeting for infrastructure cost-sharing under POWER Act—PUC may require significant contributions'
  ],
  faqs: [
    {
      question: 'How does Oregon\'s no-sales-tax advantage compare to Washington\'s sales tax exemption?',
      answer: 'Oregon has NO state sales tax (constitutional/statutory)—permanent advantage requiring no application, certification, or compliance. Washington offers 100% sales tax EXEMPTION through 2048 requiring Department of Revenue certification and qualifying equipment. Both save $16M+ on $200M equipment vs. states with 8-10% sales tax. Oregon\'s advantage: cannot be legislatively eliminated (no tax exists); no program risk; applies to ALL purchases. Washington\'s advantage: extended through 2048 with recent expansion. Both extremely valuable; Oregon\'s structurally more permanent.',
      category: 'Incentives/Economic Development'
    },
    {
      question: 'What is Oregon\'s POWER Act and how does it affect data center costs?',
      answer: 'The 2025 POWER Act creates new industrial customer classification for energy users exceeding 20 MW (primarily data centers). Requires infrastructure cost-sharing mechanisms, customer protections, and long-term contracts. Responds to data center growth adding equivalent of 162,400 families to PGE system since 2016. Oregon PUC reviewing implementation (decision expected April 2026). Likely adds infrastructure cost contributions similar to California Rule 30 or Washington PUD models ($10-50M possible). Utility watchdogs accuse PGE of skirting requirements. Outcome uncertain but developers should budget for cost-sharing. Even with POWER Act costs, Oregon power (4-6 cents/kWh projected) remains 1/5 of California\'s.',
      category: 'Regulatory/Costs'
    },
    {
      question: 'Where are Oregon\'s major data center markets and what are their characteristics?',
      answer: 'Three primary markets: (1) HILLSBORO/Portland Metro: 0.2% vacancy (lowest in nation), Flexential expansion, Meta presence, Enterprise Zone, PGE service, tech workforce, higher costs. (2) THE DALLES: Google $1.8B+ investment since 2006, Columbia Gorge, PacifiCorp/BPA power, Enterprise Zone, proven hyperscale location. (3) PRINEVILLE: Meta 4.5M SF campus (100% renewable), Enterprise Zone, Central Oregon high desert, water stress concerns, $29M school district revenue loss controversial. All offer Enterprise Zone property tax exemptions; water constraints vary (Hillsboro best, Prineville/Boardman challenging).',
      category: 'Market Selection'
    }
  ],
  tags: ['oregon', 'pacific', 'no-sales-tax', 'BPA', 'hydropower', 'hillsboro', 'the-dalles', 'prineville', 'enterprise-zone', 'POWER-act', 'PGE', 'pacificorp'],
  lastUpdated: '2026-01-07',
  contributors: ['Claude Opus 4.5']
}];
