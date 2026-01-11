import { WalkthroughCheckpoint } from '../../../../types/index';

export const NEW_MEXICO_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'new-mexico-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in New Mexico',
  estimatedDuration: '6-12 months',
  overview: `New Mexico represents an emerging and strategically positioned data center market in the Southwest, offering unique advantages for operators seeking cost-competitive environments with renewable energy resources and proximity to major markets. The state's location at the crossroads of the Southwest (bordering Texas, Arizona, Colorado, Oklahoma, and Mexico), aggressive economic development incentives, abundant solar energy potential, and low land costs create compelling opportunities for hyperscale and enterprise facilities. Facebook/Meta's Los Lunas data center campus (under development as of 2023-2024) validates New Mexico's viability as a Tier 2 data center market.

New Mexico's electricity market operates with vertically integrated utilities—Public Service Company of New Mexico (PNM, serving Albuquerque and Santa Fe), El Paso Electric (southern New Mexico including Las Cruces), and Southwestern Public Service (SPS/Xcel Energy in eastern New Mexico). The state mandates aggressive renewable energy standards (50% by 2030, 80% by 2040, 100% carbon-free by 2045), driving utility solar and wind procurement and creating long-term renewable PPA opportunities. However, New Mexico faces critical water scarcity challenges similar to Arizona, with the Rio Grande, Pecos River, and groundwater aquifers severely depleted due to multi-decade drought, agricultural demand, and climate change. Water availability is THE existential constraint requiring water-efficient cooling systems and proactive permitting.`,

  objectives: [
    'Understand New Mexico\'s competitive advantages: strategic location, renewable energy mandates, aggressive economic incentives',
    'Navigate water scarcity challenges: Rio Grande/Pecos River depletion, groundwater over-pumping, water rights complexity',
    'Leverage New Mexico economic development programs: High Wage Jobs Tax Credit, gross receipts tax exemptions, Industrial Revenue Bonds',
    'Evaluate major markets: Albuquerque metro (largest), Las Cruces (southern border), Santa Fe, Farmington',
    'Address extreme climate challenges: high desert heat, cold winters, water scarcity, and cooling system design',
    'Engage Public Service Company of New Mexico (PNM), El Paso Electric, and SPS/Xcel Energy for power procurement',
    'Capitalize on abundant solar energy resources (300+ days sunshine annually) and renewable energy mandates',
    'Understand New Mexico environmental permitting and water rights acquisition (Office of the State Engineer)',
  ],

  requiredDocuments: [
    {
      name: 'Water Rights Permit (New Mexico Office of the State Engineer)',
      description: 'Required for all groundwater or surface water withdrawals. New Mexico operates prior appropriation doctrine ("first in time, first in right"). Water rights are scarce and expensive—often must purchase existing rights.',
      required: true,
    },
    {
      name: 'New Mexico High Wage Jobs Tax Credit Application',
      description: 'Income tax credit for creating jobs paying 160%+ of county average wage. Data centers qualify for 10% of wage credit over 4 years.',
      required: false,
    },
    {
      name: 'New Mexico Gross Receipts Tax (GRT) Exemption for Data Centers',
      description: 'Exempts qualifying data center equipment from state gross receipts tax (5.125% state + local rates). Requires minimum investment and job creation thresholds.',
      required: false,
    },
    {
      name: 'Industrial Revenue Bond (IRB) Financing',
      description: 'Tax-exempt bond financing for data center construction offered by local governments. Reduces borrowing costs and property tax obligations.',
      required: false,
    },
    {
      name: 'Utility Service Agreement (PNM, El Paso Electric, or SPS/Xcel)',
      description: 'Power supply agreement with regulated utility. Includes rate schedule selection, service extension costs, and reliability guarantees.',
      required: true,
    },
    {
      name: 'New Mexico Environment Department (NMED) Air Quality Permit',
      description: 'Required for emergency diesel generators >10 MMBTU/hr heat input. Covers emissions limits (NOx, PM, CO) and monitoring requirements.',
      required: true,
    },
    {
      name: 'Local Building Permits and Site Plan Approval',
      description: 'City/county building permits, zoning compliance, site plan review. Timeline varies (3-9 months) by jurisdiction.',
      required: true,
    },
  ],

  technicalStandards: [
    {
      title: 'New Mexico Energy Transition Act (Renewable Energy Standards)',
      version: '2019',
      reference: 'NMSA 1978 § 62-16-1 et seq.',
      summary: 'Mandates 50% renewable energy by 2030, 80% by 2040, 100% carbon-free by 2045. Utilities must procure solar/wind, creating PPA opportunities for data centers.',
      url: 'https://www.nmlegis.gov',
      organization: 'New Mexico Legislature',
      mandatory: true,
    },
    {
      title: 'New Mexico Air Quality Standards (20.2 NMAC)',
      version: 'Current',
      reference: '20.2 NMAC',
      summary: 'State air emissions standards for stationary sources including emergency generators. Defines permit requirements and emission limits.',
      url: 'https://www.env.nm.gov',
      organization: 'New Mexico Environment Department (NMED)',
      mandatory: true,
    },
    {
      title: 'New Mexico Water Rights Administration (NMSA Chapter 72)',
      version: 'Current',
      reference: 'NMSA 1978 Chapter 72',
      summary: 'Governs surface water and groundwater rights under prior appropriation doctrine. Water rights are property rights that can be bought, sold, or leased.',
      url: 'https://www.ose.state.nm.us',
      organization: 'New Mexico Office of the State Engineer',
      mandatory: true,
    },
    {
      title: 'TIA-942 Rated-3 or Rated-4 Design Standard',
      version: 'TIA-942-B',
      reference: 'ANSI/TIA-942-B',
      summary: 'Industry standard for data center reliability. Rated-3 (concurrently maintainable) or Rated-4 (fault tolerant) recommended for New Mexico climate extremes.',
      organization: 'TIA',
      mandatory: false,
    },
    {
      title: 'ASHRAE TC 9.9 Thermal Guidelines',
      version: '2021',
      reference: 'ASHRAE TC 9.9',
      summary: 'Data center environmental conditions. New Mexico high desert climate (hot summers 90-100°F, cold winters 10-20°F) requires flexible thermal design.',
      organization: 'ASHRAE',
      mandatory: false,
    },
  ],

  risks: [
    {
      title: 'Water Scarcity and Rio Grande/Pecos River Depletion',
      description: 'New Mexico faces existential water crisis: Rio Grande at lowest flows in centuries, Pecos River severely depleted, groundwater aquifers overdrawn. Multi-decade drought and climate change reduce water availability. Water rights operate under prior appropriation doctrine—senior rights holders take priority, leaving limited availability for new users. Data center cooling is water-intensive, creating regulatory and sustainability challenges.',
      likelihood: 'high',
      impact: 'critical',
      mitigations: [
        'Prioritize air-cooled or hybrid cooling systems to minimize water consumption (<0.1 gallons/kWh)',
        'Purchase existing water rights from agricultural users (expensive but necessary—budget $5M-20M)',
        'Partner with wastewater treatment plants for recycled water (Albuquerque offers programs)',
        'Implement closed-loop cooling with maximum water reuse (10+ cycles)',
        'Target sites with existing municipal water service (Albuquerque Water Utility, Las Cruces Utilities)',
        'Engage Office of the State Engineer (OSE) EARLY to understand water rights availability and permitting timeline (12-24 months)',
        'Consider liquid cooling for high-density racks to improve efficiency vs. evaporative cooling',
      ],
      category: 'operational',
      costImpact: '$10M-30M for water rights acquisition and water-efficient cooling systems; permitting delays 12-24 months',
    },
    {
      title: 'Water Rights Complexity and Prior Appropriation Doctrine',
      description: 'New Mexico water rights are governed by prior appropriation ("first in time, first in right"). Senior rights holders (often agriculture established in 1800s-early 1900s) have priority during shortages. New water rights permits rarely granted—must purchase existing rights from willing sellers. Legal complexity, interstate compacts (Rio Grande Compact, Pecos River Compact), and tribal water rights create regulatory uncertainty.',
      likelihood: 'high',
      impact: 'critical',
      mitigations: [
        'Hire water rights attorneys licensed in New Mexico familiar with prior appropriation and interstate compacts',
        'Budget $5M-20M to purchase existing water rights from agricultural users (prices escalating rapidly)',
        'Conduct title search and due diligence on water rights to verify seniority, priority date, and transferability',
        'Engage Office of the State Engineer (OSE) pre-application to confirm water rights transfer approvals',
        'Explore municipal water service agreements to avoid groundwater rights complexity',
        'Monitor Rio Grande Compact administration and federal/state/tribal water rights negotiations',
      ],
      category: 'regulatory',
      costImpact: '$5M-20M water rights acquisition; legal/consulting fees $1M-3M; 12-24 month permitting timeline',
    },
    {
      title: 'Extreme Climate and Cooling Efficiency Challenges',
      description: 'New Mexico high desert climate presents cooling challenges: hot summers (90-100°F in Albuquerque, 100-105°F in Las Cruces), cold winters (10-20°F lows), low humidity, high solar radiation, and extreme diurnal temperature swings (40-50°F day/night variation). Water scarcity limits evaporative cooling options.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Design for ASHRAE A1-A4 thermal envelopes with hot aisle containment and cold aisle isolation',
        'Deploy air-cooled chillers or indirect evaporative cooling (if water available) for efficiency',
        'Oversize cooling infrastructure for 100-105°F design day conditions (Las Cruces)',
        'Leverage free cooling during cold winter months (November-March) when ambient <40°F',
        'Implement liquid cooling for high-density racks to improve PUE and reduce water consumption',
        'Use thermal energy storage to exploit diurnal temperature swings (pre-cool at night, coast during day)',
        'Install solar shading and reflective roofing to reduce heat island effects',
      ],
      category: 'technical',
      costImpact: '$10M-25M for water-efficient cooling; PUE penalty 0.15-0.3 vs. temperate climates',
    },
    {
      title: 'Utility Demand Charges and Time-of-Use Rate Exposure',
      description: 'New Mexico utilities (PNM, El Paso Electric, SPS/Xcel) impose demand charges based on peak monthly kW draw and time-of-use rates. Data centers face summer on-peak pricing (higher rates during afternoon hours) and demand charge ratcheting.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Negotiate custom rate schedules with utility for large loads (>20 MW) to reduce demand charges',
        'Deploy battery energy storage systems (BESS) to shave peak demand and reduce demand charges by 15-30%',
        'Implement workload scheduling to shift non-critical loads off-peak during summer afternoons',
        'Install onsite solar to offset daytime consumption and reduce peak demand',
        'Use thermal energy storage to shift cooling load to off-peak periods',
        'Model detailed electricity cost scenarios with demand charge sensitivity analysis',
      ],
      category: 'financial',
      costImpact: '$3M-10M/year incremental electricity costs; BESS investment $8M-25M',
    },
    {
      title: 'Limited Fiber Connectivity and Latency to Major Markets',
      description: 'New Mexico has fewer fiber providers and routes than Tier 1 markets (Northern Virginia, DFW, Phoenix). Long-haul latency to major cloud regions (AWS us-west-2, Azure West, GCP us-west1) ranges 10-20 ms. Inter-state fiber diversity limited.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Target sites near major fiber corridors (I-25, I-40, I-10) with multiple carrier access',
        'Negotiate diverse fiber entry points (minimum 2, ideally 3) to mitigate outage risk',
        'Explore CenturyLink/Lumen, Zayo, Level 3, Cox Business fiber availability during site selection',
        'Deploy SD-WAN and traffic optimization for applications sensitive to 15-25 ms latency',
        'Position New Mexico facilities for regional/backup workloads rather than ultra-low-latency use cases',
        'Coordinate with New Mexico Department of Information Technology (DoIT) to attract additional fiber investment',
      ],
      category: 'technical',
      costImpact: '$3M-8M for diverse fiber procurement; ongoing connectivity costs 15-25% higher than Tier 1 markets',
    },
    {
      title: 'Workforce Availability and Talent Recruitment',
      description: 'New Mexico has smaller data center talent pool compared to DFW, Phoenix, or Denver. Albuquerque metro population 915,000 (vs. Phoenix 5M, DFW 8M). Specialized skills (hyperscale operations, advanced networking, AI/ML infrastructure) require recruitment from out-of-state or extensive training.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Partner with University of New Mexico (UNM), New Mexico State University (NMSU), Central New Mexico Community College for workforce development',
        'Offer competitive compensation packages with relocation assistance to attract out-of-state talent',
        'Leverage New Mexico High Wage Jobs Tax Credit (10% of wage credit) to fund training and development',
        'Cross-train existing IT workforce from national labs (Sandia, Los Alamos) and military (Kirtland AFB, White Sands)',
        'Implement remote operations model with centralized NOC in larger markets (DFW, Phoenix, Denver)',
        'Provide comprehensive onboarding and certification programs (CDCP, DCCA)',
      ],
      category: 'operational',
      costImpact: '$2M-5M/year additional labor costs vs. established markets; training program investment $1M-3M',
    },
  ],

  detailedContent: `
# New Mexico Data Center Development: Comprehensive Guide

## Market Overview

New Mexico is an **emerging, strategically positioned data center market** offering cost competitiveness, renewable energy resources, and proximity to major Southwest markets. Key drivers:

- **Strategic location**: Borders Texas, Arizona, Colorado, Oklahoma, and Mexico; proximity to El Paso, Phoenix, Denver markets
- **Renewable energy mandates**: 50% renewable by 2030, 100% carbon-free by 2045, driving solar/wind procurement
- **Abundant solar resources**: 300+ days sunshine annually, lowest solar LCOE in U.S. region ($18-28/MWh)
- **Aggressive economic incentives**: High Wage Jobs Tax Credit, gross receipts tax exemptions, Industrial Revenue Bonds
- **Low land and labor costs**: Industrial land $15K-50K/acre (40-60% cheaper than Phoenix/DFW), labor costs 10-20% below coastal states
- **Right-to-work state**: Minimal union presence, flexible workforce management
- **Hyperscaler validation**: Facebook/Meta Los Lunas data center campus (under development 2023-2024)

**Critical challenges:**
- **Water scarcity**: Rio Grande at historic lows, groundwater over-pumping, water rights expensive and complex
- **Limited fiber diversity**: Fewer carriers than Tier 1 markets, higher connectivity costs
- **Smaller workforce**: Requires out-of-state recruitment and training investment

**Major data center markets:**
- **Albuquerque metro**: Largest market (915K population), PNM service territory, national labs adjacency (Sandia, Kirtland AFB)
- **Los Lunas (Albuquerque suburb)**: Facebook/Meta campus location, cheaper land, Valencia County incentives
- **Las Cruces**: Southern New Mexico, El Paso Electric service, proximity to El Paso/Juarez, cheaper costs
- **Santa Fe**: State capital, smaller market, higher costs, scenic/environmental constraints
- **Farmington**: Northwestern corner, cheap land, SPS/Xcel service, remote location

---

## Water Crisis: THE Critical Constraint

### Rio Grande and Pecos River Depletion

New Mexico's water resources are in **existential crisis**:

**Rio Grande:**
- **Historic lows**: Flows at lowest levels in 400+ years (tree ring studies)
- **Agricultural demand**: 80%+ of water allocated to agriculture (chile, pecans, alfalfa)
- **Climate change**: Snowpack in Colorado/New Mexico declining 20-30%, reducing runoff
- **Interstate compacts**: Rio Grande Compact (1938) allocates water between Colorado, New Mexico, Texas—frequent disputes
- **Elephant Butte Reservoir**: Major storage at 5-10% capacity (2021-2024), exposing "dead pool" risk

**Pecos River:**
- **Severely depleted**: Over-appropriated for agriculture, oil/gas development
- **Pecos River Compact**: Interstate agreement with Texas creates delivery obligations
- **Groundwater depletion**: Roswell Basin aquifer dropping 100+ feet in some areas

**Groundwater:**
- **Albuquerque Basin aquifer**: Declining but managed under Albuquerque Water Authority conservation programs
- **Mimbres Basin**: Over-appropriated, new permits denied
- **Estancia Basin**: Severe over-pumping, land subsidence

### Prior Appropriation Doctrine ("First in Time, First in Right")

New Mexico water law operates under **prior appropriation doctrine**:
- **Seniority matters**: Water rights granted chronologically, senior rights holders take priority during shortages
- **Agricultural dominance**: Most senior rights held by agriculture (established 1800s-early 1900s)
- **New permits rare**: Office of the State Engineer (OSE) rarely grants new surface water or groundwater permits in over-appropriated basins
- **Transferability**: Water rights can be bought, sold, or leased—data centers must purchase existing rights from willing sellers
- **Prices escalating**: Agricultural water rights selling for $5,000-20,000/acre-foot (data center may need 100-500 acre-feet/year)

**Data center implications:**
- **Water rights acquisition CRITICAL**: Budget $5M-20M to purchase existing water rights before site selection
- **Legal complexity**: Hire water rights attorneys familiar with OSE, interstate compacts, tribal water rights
- **Permitting timeline**: 12-24 months for OSE review and approval of water rights transfers
- **Municipal water preferred**: Albuquerque Water Utility, Las Cruces Utilities offer service agreements avoiding groundwater rights complexity

---

## Economic Development and Tax Incentives

New Mexico offers **competitive economic incentives** to attract data centers:

### New Mexico High Wage Jobs Tax Credit

**NMSA 1978 § 7-9G-2**: Income tax credit for creating high-wage jobs.

**Eligibility requirements:**
- **Rural areas**: Jobs paying 160%+ of county average wage
- **Urban areas (Albuquerque)**: Jobs paying 160%+ of county average wage (~$70K+ for Bernalillo County)
- **Manufacturing jobs**: Data centers qualify under manufacturing/technology category

**Benefits:**
- **10% of wages credit** for 4 years
- **Example**: 100 employees at $80K average wage = $8M payroll × 10% = $800K/year × 4 years = **$3.2M total credit**

### Gross Receipts Tax (GRT) Exemption for Data Centers

New Mexico imposes **gross receipts tax (GRT)** instead of traditional sales tax:
- **State rate**: 5.125%
- **Local rates**: 2-4% (combined 7-9% typical)

**Data center equipment exemption**: Qualifying data center equipment exempt from GRT.

**Eligibility** (varies by local ordinance):
- **Minimum investment**: $50M-100M (local jurisdictions set thresholds)
- **Job creation**: 10-25 FTE jobs
- **Capital equipment**: Servers, storage, networking, cooling, generators, UPS

**Savings**: 7-9% on $500M equipment purchase = **$35M-45M**

### Industrial Revenue Bonds (IRBs)

**NMSA 1978 § 3-32-1 et seq.**: Local governments authorized to issue tax-exempt bonds for industrial development.

**Benefits:**
- **Lower interest rates**: Tax-exempt bonds 1-2% lower than taxable debt
- **Property tax abatement**: IRB-financed property often exempt from property tax during bond term (10-20 years)
- **Financing flexibility**: Up to 100% of project costs

**Process**: Negotiate with city/county economic development departments to issue IRBs on behalf of data center.

### Other Incentives

- **Technology Jobs Tax Credit**: Additional credit for technology sector jobs (supplements High Wage Jobs Tax Credit)
- **Investment Tax Credit**: Credit for manufacturing equipment purchases (varies by jurisdiction)
- **Property tax abatements**: Negotiated with local governments (25-75% reductions for 5-10 years)

---

## Utility Landscape and Power Procurement

New Mexico operates a **regulated utility market** with vertically integrated utilities under New Mexico Public Regulation Commission (NMPRC) oversight.

### Major Utilities

**Public Service Company of New Mexico (PNM)**:
- **Coverage**: Albuquerque metro, Santa Fe, northern/central New Mexico
- **Customers**: 540,000+ electric customers
- **Ownership**: PNM Resources (acquired by Avangrid/Iberdrola 2020)
- **Rates**: Competitive industrial rates $0.08-0.11/kWh
- **Renewable energy**: 40%+ renewable (solar, wind) targeting 100% carbon-free by 2045
- **Large load programs**: Custom rate schedules for data centers >20 MW

**El Paso Electric (EPE)**:
- **Coverage**: Southern New Mexico (Las Cruces, Deming, southern border)
- **Customers**: 470,000+ electric customers (New Mexico + West Texas)
- **Ownership**: JPMorgan Infrastructure Investments Fund
- **Rates**: Competitive pricing $0.08-0.10/kWh
- **Renewable energy**: Growing solar portfolio in southern New Mexico
- **Interconnection**: Tied to El Paso/West Texas grid (separate from PNM)

**Southwestern Public Service (SPS/Xcel Energy)**:
- **Coverage**: Eastern New Mexico (Clovis, Hobbs, Carlsbad)
- **Customers**: 90,000+ in New Mexico (part of Xcel's multi-state system)
- **Ownership**: Xcel Energy
- **Rates**: Competitive industrial pricing
- **Renewable energy**: Access to Xcel's extensive wind portfolio (Texas Panhandle, eastern New Mexico)

### Power Procurement Strategies

**Utility service agreements**: Negotiate custom rate schedules for large loads:
- **Demand charge optimization**: Reduce ratcheted demand charges with flat rate structures
- **Time-of-use rates**: Shift loads to off-peak periods for cost savings
- **Economic development rates**: Special pricing for job creation and investment milestones

**Solar PPAs**: New Mexico solar resources among best in U.S.:
- **Solar LCOE**: $18-28/MWh, highly competitive
- **Utility-scale solar**: 10-15 year fixed-price PPAs with solar developers
- **Onsite solar**: Behind-the-meter solar + battery storage for grid independence and demand charge reduction
- **Federal Investment Tax Credit (ITC)**: 30% for solar projects

**Wind PPAs**: Eastern New Mexico wind resources:
- **Wind LCOE**: $20-30/MWh
- **SPS/Xcel wind portfolio**: Access to Texas Panhandle and eastern New Mexico wind farms
- **Long-term hedging**: 10-15 year fixed-price contracts eliminate electricity cost volatility

---

## Water Resources and Permitting

### Office of the State Engineer (OSE) Water Rights Administration

**Critical agency**: OSE administers ALL surface water and groundwater rights in New Mexico.

**Water rights permitting process:**
1. **Determine water source**: Groundwater (wells) or surface water (Rio Grande, Pecos River, municipal supply)
2. **Check water availability**: Contact OSE to verify if basin/aquifer is closed to new appropriations
3. **Purchase existing rights (typical)**: Identify willing sellers (agricultural users, municipalities) and negotiate price ($5K-20K/acre-foot)
4. **File transfer application**: Submit application to OSE to transfer water rights from seller to data center use
5. **OSE review**: Technical review, public notice, protest period (6-12 months)
6. **Approval and priority date**: OSE issues permit with priority date (seniority) from original appropriation

**Timeline**: 12-24 months for water rights transfer approval (longer if protests filed).

**Costs**: $5M-20M for water rights acquisition + $500K-2M legal/consulting fees.

### Municipal Water Service (Alternative to Groundwater)

**Albuquerque Water Utility Authority**:
- **Service area**: Albuquerque metro, Los Lunas (Facebook/Meta location)
- **Sources**: Aquifer storage and recovery (ASR), surface water from Rio Grande (limited), recycled water
- **Industrial rates**: $3-6 per 1,000 gallons
- **Capacity**: Limited for new large users—requires pre-application and capacity study

**Las Cruces Utilities**:
- **Service area**: Las Cruces metro
- **Sources**: Groundwater wells, limited surface water
- **Industrial rates**: $2-5 per 1,000 gallons
- **Capacity**: More available than Albuquerque but still constrained

**Advantages**: Avoids water rights purchase and OSE permitting complexity, but capacity limited and costs escalating.

---

## Environmental Permitting

### New Mexico Environment Department (NMED)

**Air Quality Bureau**:
- **Emergency generator permits**: Required for >10 MMBTU/hr heat input or >50 HP
- **Emissions limits**: NOx, PM10, PM2.5, CO, VOC thresholds
- **Permit types**: General permits (4-6 months) for standard generators, Title V (9-12 months) for major sources
- **Albuquerque metro**: Moderate ozone non-attainment area may require enhanced NOx controls

**Water Quality Bureau**:
- **Discharge permits**: Required for cooling tower blowdown, stormwater runoff (New Mexico Pollutant Discharge Elimination System - NPDES)
- **Timeline**: 4-6 months for standard permits

**Timeline**: 6-12 months total for air and water permits (can run parallel to water rights permitting).

---

## Labor and Workforce

### Right-to-Work State

New Mexico is **right-to-work** (NMSA 1978 § 50-1-2), prohibiting mandatory union membership.

**Benefits for data centers:**
- **Labor cost savings**: 10-20% lower wages than unionized coastal states
- **Workforce flexibility**: Easier staffing adjustments, no union work rules

### Workforce Availability

**Skilled labor:**
- **Data center technicians**: Emerging talent pool (Facebook/Meta Los Lunas expanding local workforce)
- **IT professionals**: Growing pool from Albuquerque tech sector, national labs (Sandia, Los Alamos)
- **Electrical contractors**: Experienced workforce from industrial and energy sectors
- **Training programs**: University of New Mexico (UNM), New Mexico State University (NMSU), Central New Mexico Community College

**Typical wages:**
- **Data center technicians**: $45K-65K (vs. $55K-75K in Phoenix/DFW)
- **Facilities engineers**: $65K-90K (vs. $80K-110K in Phoenix/DFW)
- **Electricians**: $50K-70K (vs. $60K-85K in Phoenix/DFW)
- **Construction labor**: $35K-50K (vs. $40K-60K in Phoenix/DFW)

**Workforce development**: High Wage Jobs Tax Credit provides 10% wage credit over 4 years—use to fund training, certifications, onboarding.

---

## Site Selection Criteria

### Albuquerque Metro (including Los Lunas)

**Pros**:
- **Largest market**: 915K metro population, state capital adjacency (Santa Fe 60 miles north)
- **PNM service territory**: Renewable energy access, custom rate schedules
- **Fiber connectivity**: CenturyLink/Lumen, Zayo, Level 3 presence (improving)
- **Workforce**: Largest talent pool in state, national labs workforce (Sandia, Kirtland AFB)
- **Land availability**: Abundant industrial land at $20K-50K/acre
- **Facebook/Meta validation**: Los Lunas campus under development (Valencia County)

**Cons**:
- **Water constraints**: Albuquerque Basin aquifer managed but capacity limited for new large users
- **Higher costs**: More expensive than Las Cruces or Farmington (still cheap vs. Phoenix/DFW)

**Target areas**:
- **Los Lunas** (Valencia County): Facebook/Meta location, cheaper land, county incentives, PNM service
- **South Albuquerque**: Industrial zones, highway access (I-25, I-40)
- **Rio Rancho**: Western suburb, Intel adjacency, fiber connectivity

### Las Cruces

**Pros**:
- **Lower costs**: Land $15K-35K/acre, cheapest labor in state
- **El Paso Electric service**: Competitive rates, southern New Mexico solar access
- **Proximity to El Paso/Juarez**: Cross-border workforce and connectivity potential
- **Water**: Groundwater more available than Albuquerque (but still constrained)

**Cons**:
- **Smaller market**: 220K metro population, limited workforce
- **Fiber limitations**: Fewer carriers than Albuquerque
- **Heat**: Hotter climate than Albuquerque (100-105°F summer peaks)

### Santa Fe

**Pros**:
- **Capital city**: Government IT demand, high-income demographics
- **PNM service**: Renewable energy access

**Cons**:
- **Expensive land**: $50K-100K/acre due to scenic/environmental constraints
- **Limited industrial zoning**: Focus on tourism, arts, government
- **Small market**: 150K metro population

### Farmington

**Pros**:
- **Cheapest costs**: Land $10K-25K/acre, lowest in state
- **SPS/Xcel service**: Wind energy access from Texas Panhandle

**Cons**:
- **Remote location**: Northwestern corner, 180 miles from Albuquerque
- **Small market**: 45K population, limited workforce
- **Declining economy**: Oil/gas sector downturn impacting region

---

## Cooling System Design for High Desert Climate

New Mexico's high desert climate requires specialized cooling approaches:

**Climate characteristics:**
- **Hot summers**: 90-100°F in Albuquerque, 100-105°F in Las Cruces
- **Cold winters**: 10-20°F lows in Albuquerque, 20-30°F in Las Cruces
- **Low humidity**: 20-40% relative humidity (excellent for evaporative cooling if water available)
- **High solar radiation**: 300+ days sunshine annually (cooling load from solar gain)
- **Diurnal swings**: 40-50°F temperature variation day to night (thermal energy storage opportunity)

**Cooling options:**

**Air-cooled chillers**: Zero water consumption (critical given water scarcity) but efficiency penalty at 100°F+ ambient (PUE 1.6-2.0).

**Indirect evaporative cooling (IEC)**: High efficiency (PUE 1.2-1.4) with moderate water consumption (0.4-0.6 gallons/kWh). Viable if water rights secured.

**Hybrid cooling**: Air-cooled baseline with evaporative boost during extreme heat (May-September). Balances water efficiency and PUE.

**Liquid cooling**: Direct-to-chip or rear-door heat exchangers for high-density racks. Minimizes facility cooling load and water consumption.

**Thermal energy storage (TES)**: Exploit diurnal temperature swings—pre-cool chilled water at night (60-70°F ambient), coast through afternoon heat (95-100°F). Reduces demand charges and peak cooling load.

**Free cooling**: Leverage cold winter months (November-March) when ambient <40°F for direct air economization.

---

## Conclusion

New Mexico offers **compelling value proposition** for cost-conscious data center operators: strategic Southwest location, aggressive renewable energy mandates (100% carbon-free by 2045), competitive economic incentives (High Wage Jobs Tax Credit, GRT exemptions, IRBs), and low land/labor costs (40-60% cheaper than Phoenix/DFW). Facebook/Meta's Los Lunas campus validates market viability. However, operators must proactively address **water scarcity challenges**—Rio Grande/Pecos River depletion, groundwater over-pumping, and prior appropriation doctrine complexity require early water rights acquisition ($5M-20M), water-efficient cooling systems, and 12-24 month permitting timelines. Limited fiber diversity and workforce availability necessitate investment in connectivity and training. New Mexico is ideal for **regional data centers serving Southwest markets**, backup/DR sites, and facilities prioritizing renewable energy and cost efficiency over ultra-low latency.
`,

  stepByStep: [
    {
      step: 1,
      title: 'Water Rights Availability Assessment (CRITICAL FIRST STEP)',
      description: 'Before any site selection, engage New Mexico Office of the State Engineer (OSE) to assess water rights availability in target basins/aquifers. Determine if new permits possible or if must purchase existing rights. Identify potential water rights sellers (agricultural users, municipalities).',
      duration: '1-3 months',
      deliverables: [
        'OSE basin/aquifer status report (open, closed, over-appropriated)',
        'Water rights availability assessment for candidate regions',
        'Identification of potential water rights sellers and preliminary pricing ($5K-20K/acre-foot)',
        'Municipal water service capacity assessment (Albuquerque Water Utility, Las Cruces Utilities)',
      ],
      tips: [
        'This is THE critical constraint in New Mexico—DO NOT proceed without confirmed water strategy',
        'OSE rarely grants new permits in over-appropriated basins—plan to purchase existing rights',
        'Budget $5M-20M for water rights acquisition (100-500 acre-feet typical for data center)',
        'Engage water rights attorney licensed in New Mexico EARLY in process',
      ],
      responsibilities: ['Water rights attorney', 'OSE', 'Water resources consultant', 'Municipal water utilities'],
    },
    {
      step: 2,
      title: 'Market Selection and Site Screening',
      description: 'Identify target market (Albuquerque/Los Lunas, Las Cruces, Santa Fe, Farmington) based on water availability, utility rates, fiber connectivity, land costs, workforce, and economic incentive programs. Screen sites for utility service territory (PNM, EPE, SPS/Xcel) and water source access.',
      duration: '2-3 months',
      deliverables: [
        'Market analysis report comparing Albuquerque, Los Lunas, Las Cruces markets',
        'Site screening matrix with 5-10 candidate sites ranked by water availability, costs, incentives',
        'Utility service territory maps (PNM, EPE, SPS/Xcel) with rate comparisons',
        'Water source analysis (groundwater basin, municipal water service, recycled water)',
      ],
      tips: [
        'Los Lunas (Valencia County) offers Facebook/Meta validation, PNM service, cheaper land than Albuquerque',
        'Las Cruces cheaper costs but hotter climate and smaller workforce',
        'Target sites with existing municipal water service to simplify water rights permitting',
      ],
      responsibilities: ['Real estate team', 'Engineering team', 'Economic development consultant'],
      prerequisites: ['Water rights availability confirmed from Step 1'],
    },
    {
      step: 3,
      title: 'Water Rights Acquisition or Municipal Water Agreement',
      description: 'Purchase existing water rights from willing sellers (agricultural users) OR negotiate long-term water service agreement with municipal utility (Albuquerque Water Utility, Las Cruces Utilities). File water rights transfer application with OSE if purchasing existing rights.',
      duration: '12-24 months',
      deliverables: [
        'Water rights purchase agreement with seller ($5M-20M typical)',
        'OSE water rights transfer application and supporting documentation',
        'OSE approval of water rights transfer with priority date',
        'OR: Municipal water service agreement with capacity commitment',
      ],
      tips: [
        'Water rights transfers take 12-24 months for OSE review—START EARLY',
        'Conduct title search and due diligence on water rights seniority and transferability',
        'Public notice and protest period (6-9 months) can delay approval—budget contingency time',
        'Municipal water service simpler but capacity limited—requires pre-application study',
      ],
      responsibilities: ['Water rights attorney', 'OSE', 'Water rights seller', 'Municipal water utility'],
      prerequisites: ['Site selection finalized', 'Water strategy confirmed (rights purchase vs. municipal service)'],
    },
    {
      step: 4,
      title: 'Economic Development Pre-Application and Incentive Scoping',
      description: 'Engage New Mexico Economic Development Department to discuss High Wage Jobs Tax Credit eligibility, gross receipts tax exemption certification, and Industrial Revenue Bond financing. Negotiate preliminary terms with local economic development corporations.',
      duration: '2-4 months',
      deliverables: [
        'High Wage Jobs Tax Credit eligibility assessment (wage thresholds, job counts)',
        'Gross Receipts Tax exemption pre-certification with local jurisdiction',
        'Industrial Revenue Bond (IRB) feasibility study and financing term sheet',
        'Incentive financial model showing $20M-60M NPV benefit',
      ],
      tips: [
        'High Wage Jobs Tax Credit requires 160%+ county average wage (~$70K+ in Bernalillo County)',
        'Gross receipts tax exemption thresholds vary by locality ($50M-100M investment typical)',
        'IRB financing offers tax-exempt interest rates (1-2% lower) and potential property tax abatement',
      ],
      responsibilities: ['Economic development team', 'New Mexico Economic Development Dept', 'Local EDC'],
    },
    {
      step: 5,
      title: 'Utility Pre-Application and Power Procurement',
      description: 'Engage utility (PNM, El Paso Electric, or SPS/Xcel) for service feasibility assessment. Discuss interconnection timeline, service extension costs, and custom rate schedule options for large loads. Begin solar/wind energy PPA negotiations.',
      duration: '2-3 months',
      deliverables: [
        'Utility pre-application meeting summary with service feasibility assessment',
        'Interconnection cost estimate and timeline (6-12 months typical)',
        'Custom rate schedule proposal with demand charge and time-of-use analysis',
        'Solar/wind energy PPA term sheet (10-15 year contract, $18-30/MWh)',
      ],
      tips: [
        'New Mexico utilities offer custom rate schedules for loads >20 MW—negotiate demand charge reductions',
        'Solar PPAs in New Mexico highly competitive ($18-28/MWh)—lock in long-term renewable pricing',
        'Coordinate early if load >50 MW to understand transmission-level interconnection requirements',
      ],
      responsibilities: ['Engineering team', 'Utility account manager', 'Energy procurement team'],
      prerequisites: ['Site selection finalized', 'Load requirements confirmed (MW)'],
    },
    {
      step: 6,
      title: 'Environmental Permitting (Air Quality, Water Discharge)',
      description: 'Apply for NMED air quality permit for emergency diesel generators. Obtain water discharge permit for cooling tower blowdown (if applicable). File stormwater permit for construction activities.',
      duration: '6-12 months',
      deliverables: [
        'NMED air quality permit for emergency generators',
        'NMED water discharge permit (NPDES) for cooling tower blowdown',
        'Stormwater permit and Stormwater Pollution Prevention Plan (SWPPP)',
        'Environmental site assessment (Phase I/II) to identify contamination risks',
      ],
      tips: [
        'Albuquerque metro is moderate ozone non-attainment area—may require enhanced NOx controls for generators',
        'Use Tier 4 diesel generators to minimize emissions and expedite permitting',
        'NMED permits can run parallel to water rights permitting to compress timeline',
      ],
      responsibilities: ['Environmental consultant', 'NMED', 'Air quality engineer'],
      prerequisites: ['Site acquisition complete', 'Generator sizing and fuel type finalized'],
    },
    {
      step: 7,
      title: 'Design for Water-Efficient Cooling and High Desert Climate',
      description: 'Complete detailed engineering with water-efficient cooling systems (air-cooled, hybrid, or liquid cooling) to address water scarcity. Design for high desert climate extremes (90-105°F summer heat, 10-30°F winter cold, low humidity, diurnal temperature swings).',
      duration: '6-9 months',
      deliverables: [
        'Water-efficient cooling system design (air-cooled, hybrid, or liquid cooling)',
        'Thermal design for ASHRAE A1-A4 envelopes with hot/cold aisle containment',
        'Thermal energy storage (TES) system to exploit diurnal temperature swings',
        'Free cooling strategy for cold winter months (Nov-Mar)',
        'Final electrical/mechanical/architectural drawings',
      ],
      tips: [
        'Air-cooled chillers eliminate water consumption but suffer PUE penalty (1.6-2.0) at 100°F+ heat',
        'Hybrid cooling (air + evaporative) balances efficiency and water use if water rights secured',
        'Thermal energy storage (ice/chilled water) exploits 40-50°F diurnal swings to reduce peak load',
        'Leverage free cooling during cold winters (Nov-Mar) when ambient <40°F',
      ],
      responsibilities: ['Mechanical engineer', 'Thermal engineer', 'MEP design team'],
      prerequisites: ['Water rights/municipal service confirmed', 'Cooling water budget defined'],
    },
    {
      step: 8,
      title: 'Construction and Quality Assurance',
      description: 'Execute construction with emphasis on water-efficient systems, high desert climate resilience, and quality control. Conduct third-party inspections to validate cooling performance and water consumption targets.',
      duration: '18-24 months',
      deliverables: [
        'Building shell construction (raised floor, hot/cold aisle containment)',
        'MEP system installation (electrical, water-efficient cooling, generators, UPS)',
        'Water-efficient cooling commissioning (air-cooled or hybrid systems)',
        'Local building permits and certificates of occupancy',
        'Third-party inspection validating water consumption <0.2 gallons/kWh (if water-efficient design)',
      ],
      tips: [
        'Schedule concrete pours during mild weather (Apr-May, Sep-Oct) to avoid summer heat curing issues',
        'Test cooling systems at 100-105°F design day conditions during commissioning',
        'Validate thermal energy storage performance if deployed',
      ],
      responsibilities: ['General contractor', 'MEP subcontractors', 'Commissioning agent'],
    },
    {
      step: 9,
      title: 'Commissioning and Climate Validation Testing',
      description: 'Commission all electrical, mechanical, and IT systems. Perform integrated systems testing (IST) including generator load testing, water-efficient cooling performance validation, and thermal energy storage testing. Validate free cooling during winter months.',
      duration: '3-6 months',
      deliverables: [
        'Integrated systems test (IST) report with pass/fail results',
        'Generator full-load testing (N+1 configuration)',
        'Cooling system performance testing at 100-105°F ambient conditions',
        'Water consumption validation (<0.2 gallons/kWh target for water-efficient systems)',
        'Free cooling validation during winter months (Nov-Mar)',
        'Commissioning report and facility acceptance',
      ],
      tips: [
        'Schedule cooling commissioning during summer (Jun-Aug) to validate 100°F+ performance',
        'Validate winter free cooling during cold months (Nov-Mar) when ambient <40°F',
        'Monitor water consumption closely to ensure compliance with water rights permit limits',
      ],
      responsibilities: ['Commissioning agent', 'MEP contractors', 'Utility', 'IT team'],
    },
  ],

  keyContacts: [
    {
      role: 'New Mexico Office of the State Engineer (OSE)',
      organization: 'OSE',
      purpose: 'Administer ALL surface water and groundwater rights in New Mexico. Issue water rights permits, approve transfers, enforce prior appropriation doctrine.',
      contactType: 'authority',
      typicalEngagement: 'Water rights transfer applications, basin/aquifer status assessments, permit approvals',
      contactInfo: {
        website: 'https://www.ose.state.nm.us',
        phone: '505-827-6091',
      },
    },
    {
      role: 'New Mexico Economic Development Department',
      organization: 'NM Economic Development Dept',
      purpose: 'Administer High Wage Jobs Tax Credit, coordinate economic development incentives, support site selection.',
      contactType: 'authority',
      typicalEngagement: 'High Wage Jobs Tax Credit applications, incentive negotiations, local jurisdiction introductions',
      contactInfo: {
        website: 'https://gonm.biz',
        phone: '505-827-0300',
      },
    },
    {
      role: 'Public Service Company of New Mexico (PNM)',
      organization: 'PNM',
      purpose: 'Primary electric utility serving Albuquerque metro, Santa Fe, northern/central New Mexico. Power supply, interconnection services, custom rate schedules.',
      contactType: 'utility',
      typicalEngagement: 'Service feasibility studies, interconnection applications, rate schedule negotiations, solar PPA coordination',
      contactInfo: {
        website: 'https://www.pnm.com',
        phone: '505-241-2700',
      },
    },
    {
      role: 'El Paso Electric',
      organization: 'El Paso Electric',
      purpose: 'Electric utility serving southern New Mexico (Las Cruces, Deming) and West Texas. Power supply and interconnection services.',
      contactType: 'utility',
      typicalEngagement: 'Large load service agreements, interconnection studies, economic development rates',
      contactInfo: {
        website: 'https://www.epelectric.com',
        phone: '575-523-3533',
      },
    },
    {
      role: 'New Mexico Environment Department (NMED)',
      organization: 'NMED',
      purpose: 'State environmental regulator for air quality, water discharge, hazardous waste. Issues permits for generators, cooling systems, stormwater.',
      contactType: 'authority',
      typicalEngagement: 'Air quality permit applications, water discharge permits (NPDES), environmental compliance',
      contactInfo: {
        website: 'https://www.env.nm.gov',
        phone: '505-827-2855',
      },
    },
    {
      role: 'Albuquerque Water Utility Authority',
      organization: 'Albuquerque Water Utility',
      purpose: 'Municipal water provider for Albuquerque metro and surrounding areas (including Los Lunas). Alternative to purchasing water rights—provides service agreements for large users.',
      contactType: 'utility',
      typicalEngagement: 'Industrial water service agreements, capacity assessments, recycled water programs',
      contactInfo: {
        website: 'https://www.abcwua.org',
        phone: '505-842-9286',
      },
    },
    {
      role: 'Valencia County Economic Development',
      organization: 'Valencia County',
      purpose: 'Economic development support for Los Lunas area (Facebook/Meta campus location). Negotiate local incentives, expedite permitting, infrastructure coordination.',
      contactType: 'authority',
      typicalEngagement: 'Local incentive negotiations (GRT exemptions, property tax abatements), permitting coordination',
      contactInfo: {
        website: 'https://www.co.valencia.nm.us',
        phone: '505-866-2073',
      },
    },
    {
      role: 'Solar Energy Developer (New Mexico PPAs)',
      organization: 'NextEra Energy, First Solar, Cypress Creek Renewables',
      purpose: 'Develop utility-scale solar projects in New Mexico (abundant resource). Negotiate long-term PPAs for data center power procurement.',
      contactType: 'vendor',
      typicalEngagement: '10-15 year fixed-price solar PPA negotiations ($18-28/MWh typical)',
      contactInfo: {
        website: 'https://www.nexteraenergy.com',
      },
    },
    {
      role: 'Data Center Construction General Contractor',
      organization: 'Jaynes Corporation, FCI Constructors, Bohannan Huston',
      purpose: 'Regional design-build general contractors with New Mexico experience. Manage high desert construction challenges, water-efficient systems, MEP subcontractors.',
      contactType: 'vendor',
      typicalEngagement: 'Design-build contracting, construction management, water-efficient cooling implementation',
    },
  ],

  estimatedCosts: {
    total: '$650M - $950M (400 MW hyperscale facility)',
    breakdown: [
      {
        item: 'Land Acquisition (80-120 acres)',
        cost: '$2M - $6M',
        notes: 'Albuquerque/Los Lunas: $20K-50K/acre; Las Cruces: $15K-35K/acre (40-70% cheaper than Phoenix/DFW)',
      },
      {
        item: 'Building and Shell (500,000 sq ft)',
        cost: '$145M - $185M',
        notes: 'Raised floor, hot/cold aisle containment, high desert climate insulation',
      },
      {
        item: 'Electrical Infrastructure (400 MW)',
        cost: '$245M - $365M',
        notes: 'Includes dual substations, N+1 UPS systems, N+1 generators, switchgear, PDUs (10-20% lower costs than coastal states)',
      },
      {
        item: 'Water-Efficient Cooling Systems',
        cost: '$100M - $150M',
        notes: 'Air-cooled or hybrid cooling to minimize water consumption; sized for 100-105°F summer heat',
      },
      {
        item: 'Water Rights Acquisition',
        cost: '$5M - $20M',
        notes: 'Purchase existing water rights from agricultural users (100-500 acre-feet at $5K-20K/acre-foot). CRITICAL cost.',
      },
      {
        item: 'Water Infrastructure (if municipal service)',
        cost: '$3M - $10M',
        notes: 'Water pipeline extensions, storage tanks, recycled water systems (alternative to water rights purchase)',
      },
      {
        item: 'Utility Interconnection and Service Extensions',
        cost: '$8M - $22M',
        notes: 'PNM/EPE/SPS transmission line extensions, substation upgrades, protection equipment',
      },
      {
        item: 'Environmental Permitting and Mitigation',
        cost: '$2M - $5M',
        notes: 'NMED air/water permits, stormwater management, environmental consultant fees',
      },
      {
        item: 'Thermal Energy Storage (TES) for Diurnal Optimization',
        cost: '$8M - $18M',
        notes: 'Ice or chilled water storage to exploit 40-50°F diurnal temperature swings, reduce demand charges',
      },
      {
        item: 'Fiber Connectivity and Diverse Routes',
        cost: '$5M - $12M',
        notes: 'Higher than Tier 1 markets due to fewer carrier options; budget for diverse entry points',
      },
      {
        item: 'IT Equipment (Servers, Networking, Storage)',
        cost: '$120M - $180M',
        notes: 'Customer-provided or co-location equipment (excluded from facility capex)',
      },
    ],
    notes: 'Costs assume 400 MW hyperscale facility with N+1 redundancy, water-efficient cooling (air-cooled or hybrid), and water rights acquisition. New Mexico offers 25-35% lower total capex vs. Phoenix/DFW due to cheap land, labor, and construction costs. High Wage Jobs Tax Credit provides $2M-4M over 4 years (10% of $50M-100M cumulative wages). Gross Receipts Tax exemption saves $35M-45M on equipment purchases. Industrial Revenue Bonds reduce financing costs 1-2% and may include property tax abatement. Total incentives $40M-80M.',
    currency: 'USD',
    lastUpdated: '2025-Q1',
  },

  timeline: {
    total: '32-44 months (site acquisition to commissioning)',
    phases: [
      {
        phase: 'Water Rights Availability Assessment',
        duration: '1-3 months',
        notes: 'CRITICAL FIRST STEP: Assess OSE basin status, identify water rights sellers, evaluate municipal service',
      },
      {
        phase: 'Site Selection and Acquisition',
        duration: '2-3 months',
        notes: 'Market analysis, site screening, water source verification, due diligence, purchase agreement',
      },
      {
        phase: 'Water Rights Acquisition or Municipal Water Agreement',
        duration: '12-24 months',
        notes: 'LONGEST LEAD TIME: Purchase existing rights, OSE transfer approval, OR negotiate municipal service. CRITICAL PATH.',
      },
      {
        phase: 'Economic Development Incentive Negotiations',
        duration: '2-4 months',
        notes: 'High Wage Jobs Tax Credit, GRT exemption, IRB financing. Run parallel to water permitting.',
      },
      {
        phase: 'Utility Interconnection and Service Agreement',
        duration: '6-12 months',
        notes: 'PNM/EPE/SPS feasibility studies, service extensions, rate schedule negotiations. Run in parallel.',
      },
      {
        phase: 'Environmental Permitting (NMED Air/Water)',
        duration: '6-12 months',
        notes: 'Air quality permits, water discharge permits, stormwater permits. Can overlap with water rights.',
      },
      {
        phase: 'Detailed Design and Engineering',
        duration: '6-9 months',
        notes: 'Final electrical/mechanical/architectural drawings, water-efficient cooling design, thermal optimization',
      },
      {
        phase: 'Construction',
        duration: '18-24 months',
        notes: 'Site prep, building shell, MEP installation, IT infrastructure. Longest phase.',
      },
      {
        phase: 'Commissioning and Testing',
        duration: '3-6 months',
        notes: 'Integrated systems testing, water-efficient cooling validation, thermal energy storage testing',
      },
    ],
    factors: [
      'Water rights acquisition timeline (12-24 month variance)—CRITICAL PATH',
      'OSE protest period and public comment (add 3-6 months if challenges filed)',
      'Utility interconnection complexity (varies by distance to transmission infrastructure)',
      'NMED permit public comment periods (add 2-4 months if triggered for Albuquerque ozone area)',
      'High desert construction challenges (summer heat, winter cold: seasonal productivity impacts)',
    ],
    criticalPath: [
      'Water rights acquisition or municipal water agreement—START IMMEDIATELY (12-24 months)',
      'Utility service agreement and interconnection approval',
      'NMED air quality permit for emergency generators',
      'Long-lead electrical equipment procurement (transformers, UPS, chillers: 12-18 months)',
    ],
    parallelActivities: [
      'Run water rights permitting parallel to utility interconnection studies',
      'Process NMED environmental permits during water rights review',
      'Negotiate economic development incentives during design phase',
      'Procure long-lead equipment during permitting to compress timeline',
    ],
  },

  practicalTips: [
    'WATER RIGHTS ARE THE CRITICAL PATH: Engage Office of the State Engineer (OSE) BEFORE site acquisition. Budget $5M-20M for existing rights purchase. Timeline 12-24 months.',
    'Prior appropriation doctrine: "First in time, first in right." New permits rarely granted—plan to purchase agricultural water rights from willing sellers.',
    'Hire water rights attorney licensed in New Mexico familiar with OSE, Rio Grande Compact, and tribal water rights. Legal complexity is significant.',
    'Los Lunas (Valencia County) offers Facebook/Meta validation, PNM service, cheaper land than Albuquerque, and Valencia County incentives.',
    'High Wage Jobs Tax Credit requires 160%+ county average wage (~$70K+ in Bernalillo County). Pre-qualify job types and wage levels with NM Economic Development.',
    'Gross Receipts Tax exemption thresholds vary by locality ($50M-100M investment). Pre-certify with city/county before equipment purchases.',
    'Industrial Revenue Bonds (IRBs) offer tax-exempt financing (1-2% lower rates) and potential property tax abatement. Negotiate with local government.',
    'Design for high desert climate: 90-105°F summer heat, 10-30°F winter cold, 40-50°F diurnal swings. Use thermal energy storage to exploit temperature variation.',
    'Water-efficient cooling is mandatory: Air-cooled chillers (zero water) or hybrid (minimal water). Budget PUE penalty 0.15-0.3 vs. evaporative.',
    'New Mexico renewable energy mandates (100% carbon-free by 2045) create aggressive solar/wind PPA opportunities. Lock in $18-28/MWh long-term pricing.',
    'Budget 3 diverse fiber entry points to mitigate outage risk. New Mexico has fewer carriers than Tier 1 markets—connectivity costs 15-25% higher.',
    'Leverage national labs workforce (Sandia, Los Alamos) and military (Kirtland AFB) for IT talent recruitment and cross-training opportunities.',
  ],

  commonMistakes: [
    'Skipping water rights assessment before site acquisition. Projects fail if water unavailable—OSE rarely grants new permits in over-appropriated basins.',
    'Underestimating water rights acquisition timeline. OSE transfer approvals take 12-24 months with public notice and protest periods. START EARLY.',
    'Assuming new water permits are obtainable. New Mexico operates prior appropriation doctrine—must purchase existing rights from willing sellers.',
    'Choosing water-intensive evaporative cooling. New Mexico water scarcity requires air-cooled or hybrid systems—budget PUE penalty vs. Arizona/Texas.',
    'Overlooking water rights legal complexity. Interstate compacts (Rio Grande, Pecos River) and tribal rights create specialized legal issues—hire NM attorneys.',
    'Failing to pre-certify High Wage Jobs Tax Credit and GRT exemption eligibility. Application timelines 3-6 months—engage early to capture credits.',
    'Ignoring thermal energy storage (TES) opportunity. High desert 40-50°F diurnal swings create excellent TES economics for demand charge reduction.',
    'Underbudgeting fiber connectivity. New Mexico has fewer carriers than Tier 1 markets—connectivity costs 15-25% higher, longer procurement timelines.',
    'Skipping workforce development planning. New Mexico talent pool smaller than Phoenix/DFW—budget $2M-5M/year for training and out-of-state recruitment.',
    'Assuming municipal water service solves water challenges. Albuquerque Water Utility and Las Cruces Utilities have limited capacity for new large users—pre-application required.',
  ],

  faqs: [
    {
      question: 'How do I secure water rights for a data center in New Mexico?',
      answer: 'New Mexico water rights governed by prior appropriation doctrine ("first in time, first in right"). Office of the State Engineer (OSE) rarely grants NEW water rights permits in over-appropriated basins (Rio Grande, Pecos River, most aquifers). Data centers must: (1) Purchase existing water rights from willing sellers (typically agricultural users) at $5,000-20,000/acre-foot (budget $5M-20M for 100-500 acre-feet), (2) File water rights transfer application with OSE to transfer from agricultural to industrial use, (3) OSE review includes technical analysis, public notice, protest period (6-12 months), (4) OSE approves transfer with priority date from original appropriation. Alternative: Negotiate long-term water service agreement with municipal utility (Albuquerque Water Utility, Las Cruces Utilities) if capacity available. Timeline: 12-24 months. Engage water rights attorney licensed in New Mexico EARLY.',
      category: 'Water Resources',
    },
    {
      question: 'What economic incentives does New Mexico offer for data centers?',
      answer: 'New Mexico provides competitive incentive packages: (1) High Wage Jobs Tax Credit—10% of wages tax credit for 4 years for jobs paying 160%+ county average wage (example: 100 employees at $80K avg = $800K/year × 4 years = $3.2M total), (2) Gross Receipts Tax (GRT) Exemption—data center equipment exempt from 7-9% combined state/local GRT ($35M-45M savings on $500M purchase, thresholds vary $50M-100M investment), (3) Industrial Revenue Bonds (IRBs)—tax-exempt financing (1-2% lower rates) with potential property tax abatement during bond term, (4) Technology Jobs Tax Credit—supplements High Wage Jobs Credit for tech sector. Total incentive value: $40M-80M for typical hyperscale project.',
      category: 'Economic Development',
    },
    {
      question: `How does New Mexico's water crisis compare to Arizona's?`,
      answer: 'New Mexico faces similar CRITICAL water challenges as Arizona: (1) Rio Grande at lowest flows in 400+ years, Pecos River severely depleted, groundwater aquifers overdrawn, (2) Multi-decade drought and climate change reducing water availability 20-30%, (3) Prior appropriation doctrine means senior agricultural rights holders take priority—limited water for new users, (4) Interstate compacts (Rio Grande, Pecos River) create delivery obligations to Texas, limiting in-state availability. KEY DIFFERENCE: New Mexico does NOT have Arizona-style development moratoriums (yet), but water rights must be purchased from existing holders ($5M-20M) vs. Arizona Certificate of Assured Water Supply process. Both states require water-efficient cooling (air-cooled or hybrid) and proactive water strategy BEFORE site selection.',
      category: 'Water Resources',
    },
    {
      question: 'Which New Mexico utility offers best rates and renewable energy for data centers?',
      answer: 'Depends on location. **PNM (Albuquerque/Los Lunas)**: Largest utility, serves central/northern New Mexico, competitive rates $0.08-0.11/kWh, 40%+ renewable (solar/wind) targeting 100% carbon-free by 2045, custom rate schedules for large loads >20 MW, Facebook/Meta Los Lunas campus uses PNM. **El Paso Electric (Las Cruces)**: Southern New Mexico, competitive pricing $0.08-0.10/kWh, growing solar portfolio, proximity to El Paso/Texas grid. **SPS/Xcel (eastern NM)**: Part of Xcel Energy multi-state system, access to extensive wind portfolio (Texas Panhandle, eastern NM), competitive rates. RECOMMENDATION: PNM (Albuquerque/Los Lunas) offers best combination of renewable energy access, large load programs, and market validation (Facebook/Meta).',
      category: 'Power & Utilities',
    },
    {
      question: 'What cooling system should I use in New Mexico given water scarcity and high desert climate?',
      answer: 'New Mexico high desert climate (90-105°F summer heat, 10-30°F winter cold, low humidity 20-40%, 40-50°F diurnal swings) combined with water scarcity requires specialized approach: (1) Air-cooled chillers—zero water consumption (critical) but PUE penalty 1.6-2.0 at 100°F+ heat, (2) Hybrid cooling—air-cooled baseline with evaporative boost during extreme heat (May-Sep), balances efficiency and water use if water rights secured, (3) Indirect evaporative cooling (IEC)—moderate water consumption (0.4-0.6 gal/kWh) with better PUE (1.2-1.4), viable if water available, (4) Liquid cooling—direct-to-chip or rear-door heat exchangers for high-density racks, minimizes facility load, (5) Thermal energy storage (TES)—exploit 40-50°F diurnal swings to pre-cool at night, coast through afternoon heat, reduces demand charges. RECOMMENDATION: Hybrid cooling (air + minimal evaporative) with thermal energy storage for optimal balance of water efficiency, PUE, and demand charge management.',
      category: 'Cooling & Thermal Management',
    },
    {
      question: 'Why did Facebook/Meta choose Los Lunas, New Mexico for a data center?',
      answer: 'Facebook/Meta Los Lunas campus (Valencia County, south of Albuquerque) announced 2023-2024 validates New Mexico market. Key factors: (1) Cost competitiveness—land $20K-40K/acre (vs. $100K-200K/acre Phoenix/DFW), labor costs 15-25% lower, (2) PNM renewable energy access—40%+ renewable (solar/wind), 100% carbon-free by 2045 aligns with Meta sustainability goals, (3) Aggressive incentives—Valencia County GRT exemptions, property tax abatements, High Wage Jobs Tax Credit ($3M-5M over 4 years), (4) Water strategy—likely municipal water service agreement with Albuquerque Water Utility (Los Lunas in service area), (5) Strategic location—proximity to Albuquerque metro workforce, I-25/I-40 fiber corridors, 5-8 ms latency to Phoenix/Denver. Meta\'s investment proves New Mexico viable for hyperscale IF water challenges addressed proactively.',
      category: 'Market Validation',
    },
  ],

  regulatoryReferences: [
    {
      name: 'New Mexico High Wage Jobs Tax Credit',
      type: 'state',
      citation: 'NMSA 1978 § 7-9G-2',
      agency: 'New Mexico Economic Development Department',
      url: 'https://gonm.biz',
      description: 'Income tax credit for creating jobs paying 160%+ county average wage. Data centers qualify for 10% of wages credit over 4 years.',
    },
    {
      name: 'New Mexico Water Rights Administration',
      type: 'state',
      citation: 'NMSA 1978 Chapter 72',
      agency: 'New Mexico Office of the State Engineer (OSE)',
      url: 'https://www.ose.state.nm.us',
      description: 'Governs ALL surface water and groundwater rights under prior appropriation doctrine. Water rights are property rights that can be bought, sold, or leased.',
    },
    {
      name: 'New Mexico Energy Transition Act',
      type: 'state',
      citation: 'NMSA 1978 § 62-16-1 et seq.',
      agency: 'New Mexico Legislature',
      url: 'https://www.nmlegis.gov',
      description: 'Mandates 50% renewable energy by 2030, 80% by 2040, 100% carbon-free by 2045. Utilities must procure solar/wind, creating PPA opportunities.',
    },
    {
      name: 'New Mexico Gross Receipts Tax Exemption for Data Centers',
      type: 'local',
      agency: 'Local governments (varies by jurisdiction)',
      description: 'Exempts qualifying data center equipment from state and local gross receipts tax (7-9% combined). Thresholds vary ($50M-100M investment typical).',
    },
    {
      name: 'New Mexico Industrial Revenue Bond Act',
      type: 'state',
      citation: 'NMSA 1978 § 3-32-1 et seq.',
      agency: 'Local governments',
      description: 'Authorizes cities/counties to issue tax-exempt bonds for industrial development. Provides lower financing costs and potential property tax abatement.',
    },
    {
      name: 'New Mexico Air Quality Standards',
      type: 'state',
      citation: '20.2 NMAC',
      agency: 'New Mexico Environment Department (NMED)',
      url: 'https://www.env.nm.gov',
      description: 'State air emissions standards for stationary sources including emergency generators. Defines permit requirements and emission limits.',
    },
  ],

  tags: ['new-mexico', 'southwest', 'water-scarcity', 'rio-grande', 'prior-appropriation', 'high-wage-jobs-tax-credit', 'solar-energy', 'pnm', 'albuquerque', 'los-lunas', 'facebook-meta', 'high-desert'],

  lastUpdated: '2025-01-07',

  contributors: ['New Mexico Data Center Market Analysis Team', 'Water Rights Specialists', 'High Desert Climate Engineers'],
}];
