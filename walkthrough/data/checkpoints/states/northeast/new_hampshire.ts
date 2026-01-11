import { WalkthroughCheckpoint } from '../../../../types/index';

export const NEW_HAMPSHIRE_CHECKPOINTS: WalkthroughCheckpoint[] = [{
  id: 'new-hampshire-dc-overview',
  phase: 1,
  checkpoint: 1,
  title: 'Data Center Development in New Hampshire',
  estimatedDuration: '16-22 months',
  overview: `New Hampshire has emerged as a premier data center destination in the Northeast, offering business-friendly policies, no state income or sales tax, competitive electricity rates, and proximity to Boston. The state actively courts technology companies through the New Hampshire Department of Business and Economic Affairs (BEA) and offers robust incentive programs. New Hampshire operates within ISO New England, providing grid reliability and renewable energy access. The state's regulatory environment is streamlined compared to neighboring states, with the New Hampshire Department of Environmental Services (DES) as the primary environmental regulator. Governor Chris Sununu's administration has championed business development and streamlined permitting, making New Hampshire attractive for data center investment. The state's "Live Free or Die" ethos translates to minimal government intervention and low regulatory burden. Electricity rates average 11-13 cents/kWh for large commercial users, competitive within New England. Strong fiber infrastructure exists along I-93 and Route 101 corridors serving Boston connectivity. New Hampshire's challenges include limited workforce outside Manchester-Nashua corridor and seasonal tourism concerns in northern regions.`,
  objectives: [
    'Navigate New Hampshire\'s streamlined permitting process through DES and local authorities',
    'Leverage tax advantages including no state sales tax on equipment and no corporate income tax',
    'Assess utility options including Eversource and Liberty Utilities service territories',
    'Understand Research and Development Tax Credit and Economic Revitalization Zone benefits',
    'Evaluate northern NH renewable energy resources vs southern NH proximity to Boston',
    'Develop workforce strategy leveraging UNH, SNHU, and community college system',
    'Navigate Site Plan Review and local zoning processes in business-friendly environment',
    'Understand Seacoast and Lakes Region development sensitivities and environmental priorities'
  ],
  requiredDocuments: [
    {
      name: 'Alteration of Terrain Permit',
      description: 'Required from NH DES for projects disturbing >100,000 sq ft or 50,000 sq ft within protected shoreland. Covers erosion control, stormwater management, and site stabilization.',
      required: true
    },
    {
      name: 'Wetlands Permit',
      description: 'Required from NH DES for any impacts to jurisdictional wetlands or wetland buffers. New Hampshire has strict wetlands protection standards.',
      required: true
    },
    {
      name: 'Air Emissions Permit',
      description: 'Temporary or State permits from DES Air Resources Division for backup generators. Tier 4 engines streamline approval.',
      required: true
    },
    {
      name: 'Groundwater Discharge Permit',
      description: 'Required for stormwater infiltration systems or any groundwater discharge. NH DES evaluates aquifer protection.',
      required: true
    },
    {
      name: 'Local Site Plan Approval',
      description: 'Municipal planning board review and approval. Varies by municipality but generally streamlined in business zones.',
      required: true
    },
    {
      name: 'Building Permit',
      description: 'State building code enforced at municipal level. Third-party inspection required for commercial buildings.',
      required: true
    },
    {
      name: 'Utility Interconnection Agreement',
      description: 'Agreement with Eversource or Liberty following ISO-NE procedures for large loads.',
      required: true
    }
  ],
  technicalStandards: [
    {
      title: 'New Hampshire State Building Code',
      version: '2015 IBC/IRC with NH amendments',
      reference: 'RSA 155-A',
      summary: 'Adopts 2015 International Building Code with state modifications. Enforced at municipal level. Third-party inspections required for commercial buildings. Energy code based on 2015 IECC.',
      url: 'https://www.nhbca.org',
      organization: 'NH Building Code Review Board',
      mandatory: true
    },
    {
      title: 'New Hampshire Electrical Code',
      version: 'NEC 2020',
      reference: 'RSA 319-C',
      summary: 'Based on 2020 National Electrical Code. Licensed electricians required. State electrical inspections.',
      organization: 'NH Electricians Board',
      mandatory: true
    },
    {
      title: 'ISO New England Reliability Standards',
      version: 'Current',
      reference: 'ISO-NE Tariff',
      summary: 'Regional grid reliability and interconnection standards. Large loads participate in forward capacity market and energy markets.',
      url: 'https://www.iso-ne.com',
      organization: 'ISO New England',
      mandatory: true
    },
    {
      title: 'Alteration of Terrain Rules',
      version: 'Env-Wq 1500',
      reference: 'NH Admin Rules Env-Wq 1500',
      summary: 'Stormwater and erosion control requirements for land disturbance. Stricter than federal standards in many respects.',
      organization: 'NH Department of Environmental Services',
      mandatory: true
    },
    {
      title: 'ASHRAE 90.1 Energy Standard',
      version: '2013',
      reference: 'Referenced in NH Energy Code',
      summary: 'Energy efficiency standards for commercial buildings. Required for code compliance and utility incentive programs.',
      organization: 'ASHRAE',
      mandatory: true
    }
  ],
  risks: [
    {
      title: 'Wetlands and Environmental Constraints',
      description: 'New Hampshire has extensive wetlands and very strict protection standards. State wetlands jurisdiction broader than federal. Wetlands of significant value require avoidance. Prime wetlands protected by statute.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Comprehensive wetlands delineation during site selection',
        'Avoid prime wetlands and wetlands buffers (100-300 ft depending on type)',
        'Engage wetlands consultant familiar with NH DES standards (Normandeau, Tighe & Bond)',
        'Pre-application consultation with DES Wetlands Bureau',
        'Site selection in previously developed areas to minimize impacts',
        'Budget for mitigation if unavoidable - 2:1 or 3:1 ratios typical'
      ],
      category: 'regulatory',
      costImpact: '$500K-2M for wetlands mitigation and consulting'
    },
    {
      title: 'Limited Workforce in Rural Areas',
      description: 'Tech talent concentrated in Manchester-Nashua and Seacoast (Portsmouth) areas. Northern NH has very limited workforce. Unemployment low (~2-3%) indicating tight labor market.',
      likelihood: 'high',
      impact: 'high',
      mitigations: [
        'Site location within commuting distance of Manchester, Nashua, or Portsmouth',
        'Partnership with UNH, SNHU, community colleges for pipeline',
        'Competitive compensation 10-15% below Boston but above local market',
        'Remote work options for specialized roles',
        'Relocation assistance from Massachusetts',
        'Training programs starting 12-18 months pre-operations'
      ],
      category: 'operational',
      costImpact: '$1-3M for enhanced recruitment and training'
    },
    {
      title: 'Transmission Capacity in Northern NH',
      description: 'Northern New Hampshire has limited transmission infrastructure built for tourism and light industry. Significant upgrades may be required for multi-megawatt facilities.',
      likelihood: 'medium',
      impact: 'high',
      mitigations: [
        'Site selection near major transmission corridors (I-93, Route 101 corridors)',
        'Southern NH has stronger grid serving MA border communities',
        'Early engagement with Eversource or Liberty (18+ months)',
        'Feasibility study before site commitment',
        'Budget $5-12M for transmission infrastructure',
        'Consider proximity to existing industrial load'
      ],
      category: 'technical',
      costImpact: '$5-12M for transmission upgrades'
    },
    {
      title: 'Winter Weather Impacts',
      description: 'Harsh winters with heavy snow and ice storms. Northern NH receives 80-100+ inches annual snowfall. Power outages common during ice storms.',
      likelihood: 'high',
      impact: 'medium',
      mitigations: [
        'Building design for snow loads 80-100 psf (northern regions)',
        '72-hour minimum backup power with cold weather packages',
        'Fuel storage and monitoring for extended outages',
        'Construction scheduling with winter delays budgeted',
        'Snow removal and ice management plans',
        'Heating systems for critical infrastructure'
      ],
      category: 'operational',
      costImpact: '$1-2M for winterization and backup systems'
    },
    {
      title: 'Seacoast Development Sensitivity',
      description: 'Coastal region (Portsmouth, Hampton) has high environmental sensitivity, tourism economy concerns, and strong community activism. Greater Seacoast Chamber protective of quality of life.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Robust community engagement and transparency',
        'Visual impact mitigation and architectural quality',
        'Environmental stewardship demonstration',
        'Local economic benefits emphasis (jobs, taxes)',
        'Consider inland locations (Rochester, Dover) less sensitive',
        'Partner with local business community for advocacy'
      ],
      category: 'regulatory',
      costImpact: '6-12 month potential delay, $500K-1M enhanced design'
    },
    {
      title: 'Water Resource Limitations',
      description: 'While water generally available, DES strictly protects groundwater. Stratified drift aquifers critical to public water supply. Seasonal low flows in some watersheds.',
      likelihood: 'medium',
      impact: 'medium',
      mitigations: [
        'Hydrogeological study confirming sustainable yield',
        'Closed-loop or air-cooled systems to minimize consumption',
        'Avoid wellhead protection areas',
        'Municipal water supply where available',
        'Water reuse and conservation measures',
        'Storage for peak demand reduction'
      ],
      category: 'regulatory',
      costImpact: '$500K-1.5M for closed-loop vs evaporative cooling'
    }
  ],
  detailedContent: `# Data Center Development in New Hampshire: Comprehensive Guide

## Regulatory Environment

### State Oversight
New Hampshire prides itself on minimal government regulation and business-friendly environment. The **New Hampshire Department of Environmental Services (DES)** serves as primary environmental regulator, administering permits for air, water, wetlands, and land disturbance. Unlike neighboring states, NH has no comprehensive environmental review like Massachusetts MEPA or Maine SLODA - permitting is project-specific and relatively streamlined.

The **New Hampshire Public Utilities Commission (PUC)** regulates utilities and oversees large customer rates, renewable energy programs, and interconnection. NH is part of ISO New England regional grid.

**Governor Chris Sununu** (Republican, first elected 2016) has championed regulatory reform and economic development. His administration created the "One Stop Shop" at Department of Business and Economic Affairs for project facilitation.

### Streamlined Permitting
New Hampshire's permitting approach contrasts sharply with Massachusetts and Connecticut:
- No state-level comprehensive environmental review
- Individual permits processed independently
- Emphasis on local control and municipal decision-making
- Pre-application consultations encouraged
- Concurrent processing of state permits common

**Timeline**: State environmental permits typically 6-12 months vs 18-24 months in neighboring states.

### Key Environmental Permits

**Alteration of Terrain (AoT) Permit**: Required for projects disturbing >100,000 sq ft (or 50,000 sq ft in protected shoreland areas). Administered by DES Watershed Management Bureau. Addresses erosion control, stormwater management, and site stabilization. Enhanced requirements in high-quality watersheds. Timeline 4-6 months with complete application.

**Wetlands Permit**: NH has very strict wetlands protection. State jurisdiction broader than federal Clean Water Act. **Prime wetlands** designated by statute receive highest protection (RSA 482-A:15). Wetlands permits require:
- Delineation by certified wetlands scientist
- Functional assessment
- Alternatives analysis
- Mitigation plan if impacts unavoidable (typically 2:1 or 3:1)

Timeline 4-8 months. Mitigation expensive - avoidance strongly preferred.

**Air Permits**: Backup generators require air permits from DES Air Resources Division. **Temporary Permit** for emergency-only operation (<300 hrs/year). **State Permit** for regular testing and maintenance. Tier 4 diesel engines or natural gas streamlines approval. Continuous emissions monitoring may be required for large installations. Timeline 3-6 months.

**Groundwater Discharge Permit**: Required for stormwater infiltration or process water discharge to groundwater. DES evaluates impacts to stratified drift aquifers (critical drinking water source). Enhanced requirements in Wellhead Protection Areas. Timeline 4-6 months.

## Tax Advantages & Economic Development

### No State Sales or Income Tax
New Hampshire's biggest competitive advantage: **no state sales tax on equipment** (5-6% advantage vs neighboring states) and **no corporate income tax** (eliminated for most businesses as of 2024, previously 7.5%). This provides immediate capital cost savings and ongoing operational advantages.

**Business Profits Tax (BPT)**: Reduced from 7.7% to 7.5% (2024) with planned elimination for many businesses. Data centers may qualify for exemptions.

**Business Enterprise Tax (BET)**: 0.55% tax on compensation, interest, and dividends. Lower than most states' corporate income taxes.

### Economic Revitalization Zone Tax Credits
Designated economically distressed areas qualify for:
- Up to 50% reduction in BPT for qualifying businesses
- 75% reduction in BET
- Eligibility based on job creation and investment

Data centers in former mill towns (Manchester, Nashua, Berlin) may qualify.

### Research and Development Tax Credit
10% credit against BPT and BET for qualified R&D expenses. Can be significant for data centers developing proprietary technology or software.

### Community Development Finance Authority (CDFA)
Provides tax credits for investments in qualifying business projects. **Workforce Housing Tax Credit** available for businesses supporting employee housing development.

### Municipal Tax Incentives
Many NH cities and towns offer property tax incentives through:
- **Tax Increment Financing (TIF)**: Municipalities can designate TIF districts and rebate incremental tax revenue to projects
- **Voluntary payments in lieu of taxes (PILOT)**: Negotiate fixed payments vs traditional assessment
- **Economic development incentives**: Varies by municipality

Manchester, Nashua, Concord particularly aggressive with incentive packages.

## Utility Landscape

### Major Utilities

**Eversource Energy**: Largest utility serving southern and coastal NH including Manchester, Nashua, Portsmouth areas. ~60% of state population. Owned by Eversource (regional utility). Robust infrastructure in high-growth areas. Commercial rates 11.5-13 ¢/kWh for large customers.

**Liberty Utilities**: Serves central and northern NH including Concord, Lakes Region, North Country. Smaller system with rural focus. Rates similar 11-13 ¢/kWh. Infrastructure more limited in northern regions.

**Municipal Utilities**: Several towns operate municipal electric including Littleton, Wolfeboro. Very limited capacity but competitive rates.

### Interconnection Process
NH utilities follow ISO-NE standard interconnection procedures:

1. **Feasibility Study** (60-90 days, $10-50K): Preliminary assessment
2. **System Impact Study** (120-180 days, $50-150K): Detailed grid analysis
3. **Facilities Study** (90-120 days, $25-100K): Engineering and costs
4. **Interconnection Agreement** (60-90 days): Terms and schedule

Timeline: 12-18 months for facilities >5 MW. Southern NH has stronger transmission than northern regions.

### Renewable Energy
New Hampshire's Renewable Portfolio Standard (RPS) requires 25.2% renewable energy by 2025. Options:
- **Hydroelectric**: Significant in-state hydro plus imports from Quebec
- **Biomass**: Wood-fired plants in northern NH (Berlin, Tamworth)
- **Wind**: Limited in-state wind but access to regional projects
- **Solar**: Rapidly growing with net metering and REC incentives

**Northern Pass transmission project** (if approved) would bring 1,200 MW Canadian hydro to New England grid through NH.

## Political Climate

### Pro-Business Administration
**Governor Chris Sununu** (Republican) strongly pro-business. Key priorities:
- Regulatory reform and streamlining
- No new taxes (vetoed any sales or income tax proposals)
- Workforce development
- Infrastructure investment
- Energy cost reduction

Sununu's "New Hampshire Advantage" messaging emphasizes low taxes and limited regulation.

### Legislative Environment
New Hampshire Legislature (largest in nation with 400-member House) historically resistant to new regulation and taxation. **"Live Free or Die"** philosophy translates to limited government intervention. Both parties support economic development.

Recent trends:
- Regulatory streamlining initiatives
- Workforce development funding
- Energy infrastructure investment
- Protection of tax advantages

**Business-friendly reputation well-deserved** - NH consistently ranks top 5 for business climate nationally.

### Community Dynamics
Local control is sacred in NH. Town meetings and planning boards have significant authority. Successful projects require:
- Early community engagement
- Demonstration of local benefits (jobs, tax base)
- Environmental responsibility
- Compatibility with community character

Southern NH communities (Manchester-Nashua corridor) more receptive to commercial development. Seacoast and Lakes Region more sensitive due to tourism and quality of life concerns. Northern NH eager for economic development.

## Environmental Considerations

### Water Resources
New Hampshire has abundant surface water but relies heavily on groundwater for drinking water. **Stratified drift aquifers** (sand and gravel deposits) are critical resource. DES strictly protects:
- **Wellhead Protection Areas**: Delineated around public water supplies
- **High-quality waters**: Cold-water fisheries and drinking water sources
- **Stratified drift aquifers**: Essential for water supply

Data center water use scrutinized in drought-prone watersheds. Air cooling or closed-loop systems preferred.

### Wetlands Protection
NH has extensive wetlands under strict state protection:
- **Prime wetlands**: Designated by statute, highest protection (RSA 482-A:15)
- **Wetlands buffers**: 25-100 ft minimum depending on wetland type and value
- **Vernal pools**: Seasonal wetlands supporting amphibians, protected
- **Mitigation requirements**: 2:1 to 3:1 for unavoidable impacts

**Wetlands avoidance essential** - permitting difficult and mitigation expensive.

### Endangered Species
Limited endangered species concerns compared to other states. **Karner blue butterfly** (federally endangered) in pine barrens habitat (rare). State-threatened species include bald eagle, Blanding's turtle, various rare plants. Consultation with NH Fish and Game for habitat assessments.

### Air Quality
Excellent air quality. Part of Northeast Ozone Transport Region. Backup generator emissions regulated but straightforward with modern equipment (Tier 4 engines).

## Labor & Workforce

### Workforce Availability
New Hampshire has educated workforce but limited tech specialization outside Manchester-Nashua and Portsmouth areas.

**Unemployment**: ~2-3% (2024) - very tight labor market, lowest in nation at times
**Population**: 1.4 million - limited labor pool
**Education**: High education levels, strong K-12 system

### Key Institutions
- **University of New Hampshire (UNH)**: Engineering, computer science programs in Durham
- **Southern New Hampshire University (SNHU)**: Large online presence, tech programs in Manchester
- **Dartmouth College**: Elite institution in Hanover, limited data center focus but strong engineering
- **Community College System**: Manchester, Nashua, Berlin locations with technical programs

### Tech Ecosystem
Growing tech sector in Manchester ("Millyard") and Nashua. Companies include Dyn (Oracle), Liberty Mutual, Fidelity Investments tech operations. Competitive for talent with Boston (1-hour commute for many).

### Union Presence
Right-to-work state with limited union presence. Construction trades have some union representation in southern NH but not dominant. Union labor typically 15-25% premium vs non-union.

### Prevailing Wage
Not required for private projects. State-funded projects may trigger prevailing wage under specific circumstances.

## Permitting Timeline

### Typical Sequence (Aggressive Schedule)
1. **Site selection & due diligence** (3-6 months)
2. **Environmental studies** (3-6 months): Wetlands, geotech, environmental assessments
3. **State permits** (6-9 months): AoT, Wetlands, Air, Groundwater - can be concurrent
4. **Local approvals** (3-6 months): Planning board, building permit - often concurrent with state
5. **Utility interconnection** (12-18 months): Parallel process throughout

**Total permitting: 12-18 months** (vs 24+ months in MA or CT) - significant advantage.

### One Stop Shop
NH Dept of Business and Economic Affairs offers **One Stop Shop** program for major projects:
- Single point of contact
- Coordination across state agencies
- Expedited review facilitation
- Problem solving and issue resolution

Highly recommended for data center projects >$50M.

## Cost Considerations

### Land & Development
- **Land costs**: $25,000-100,000/acre (southern NH) vs $5,000-25,000/acre (northern NH)
- **Site development**: $500K-2M depending on conditions
- **Transmission infrastructure**: $5-12M depending on location and capacity

### Construction Costs
- **Building shell**: $150-250/sq ft for robust design
- **MEP systems**: $400-600/sq ft for Tier III
- **Labor rates**: 5-10% below Boston, competitive with other Northeast locations

### Operating Costs
- **Electricity**: 11-13 ¢/kWh for large commercial (mid-range for New England)
- **Labor**: Operations staff $65-95K, engineers $85-130K (10-15% below Boston)
- **Property tax**: 1.8-2.5% of assessed value (varies widely by municipality)

### Tax Advantages vs Neighbors
- **No sales tax**: 5-6% savings vs MA, CT on ~$50M equipment = $2.5-3M
- **No income tax**: Ongoing operational savings vs MA (8%), NY (6.5%)
- **Property tax**: Comparable to MA suburbs, lower than metro Boston

## Success Strategies

### Site Selection Critical
- **Southern NH** (Manchester-Nashua-Salem): Best infrastructure, workforce, Boston proximity. Higher land costs but lower project risk.
- **Seacoast** (Portsmouth-Dover-Rochester): Strong infrastructure, educated workforce, quality of life. Tourism sensitivity and environmental concerns.
- **Capital Region** (Concord): Good balance of infrastructure and costs. State government presence.
- **Northern NH**: Lowest costs, renewable energy resources (hydro, biomass). Workforce and infrastructure challenges.

### Leverage NH Advantage
Emphasize in marketing and siting:
- No sales tax (capital cost savings)
- No income tax (operational advantage)
- Streamlined permitting (speed to market)
- Business-friendly government
- Boston proximity without Boston costs

### Utility Engagement Essential
Southern NH has good infrastructure but northern regions require early utility engagement (18+ months) for capacity assessment and upgrades.

### Community Relations
NH communities value:
- Property tax benefits without service burden (data centers low impact)
- Quality jobs (emphasize wages and benefits)
- Environmental stewardship
- Good corporate citizenship

Build support through transparency and demonstrated benefits.
`,
  stepByStep: [
    {
      step: 1,
      title: 'Site Selection & Market Assessment',
      description: 'Identify optimal location balancing infrastructure, workforce, costs, and market access. Southern NH offers best overall package but northern NH may suit specific use cases.',
      duration: '3-6 months',
      deliverables: [
        'Site evaluation matrix for 3-5 candidate locations',
        'Utility capacity assessment from Eversource or Liberty',
        'Fiber infrastructure verification (Consolidated, Zayo, Lightower)',
        'Workforce availability analysis',
        'Environmental constraints screening',
        'Preliminary financial proforma with tax advantages',
        'Market analysis for colocation potential if applicable'
      ],
      tips: [
        'Manchester-Nashua corridor offers optimal infrastructure and workforce',
        'Seacoast (Portsmouth area) excellent quality of life but environmental sensitivity',
        'Northern NH lowest costs but infrastructure and workforce limitations',
        'Proximity to I-93 and Route 101 corridors critical for connectivity',
        'Former industrial sites (old mills) may have incentives and infrastructure'
      ],
      responsibilities: [
        'Real estate broker specializing in NH industrial/data center properties',
        'Utility account managers for capacity assessment',
        'Economic development officials from NH BEA and municipalities',
        'Site selection consultant for comparative analysis'
      ]
    },
    {
      step: 2,
      title: 'One Stop Shop Enrollment & Utility Coordination',
      description: 'Engage NH Department of Business and Economic Affairs One Stop Shop program and formalize utility engagement for large load interconnection.',
      duration: '1-2 months initial, ongoing throughout project',
      deliverables: [
        'One Stop Shop enrollment and project manager assignment',
        'Utility interconnection application submitted',
        'Feasibility study initiated',
        'Pre-application meetings scheduled with DES and local officials',
        'Fiber provider letters of intent',
        'Economic incentive preliminary assessment'
      ],
      tips: [
        'One Stop Shop provides single point of contact across state agencies - invaluable',
        'Start utility process immediately - 12-18 month timeline',
        'Multiple fiber carriers essential (Consolidated, Zayo, Lightower primary)',
        'Pre-application meetings with DES save time later - identify issues early',
        'Engage municipal officials informally before formal applications'
      ],
      responsibilities: [
        'Project director for One Stop Shop coordination',
        'Electrical engineer for utility interconnection application',
        'Telecom consultant for fiber negotiations',
        'Government relations for municipal relationship building'
      ]
    },
    {
      step: 3,
      title: 'Environmental Due Diligence',
      description: 'Conduct comprehensive environmental studies required for state and local permits. NH wetlands protection particularly stringent - thorough assessment critical.',
      duration: '3-6 months',
      deliverables: [
        'Phase I & II Environmental Site Assessments',
        'Wetlands delineation by certified scientist',
        'Wetlands functional assessment',
        'Rare species habitat evaluation',
        'Geotechnical investigation',
        'Traffic impact study',
        'Stormwater management preliminary design',
        'Visual impact assessment'
      ],
      tips: [
        'NH wetlands jurisdiction broader than federal - use NH-certified delineator',
        'Prime wetlands require avoidance - identify early in site selection',
        'Hire NH-based environmental consultant (Normandeau, Tighe & Bond, Environmental Consulting & Restoration)',
        'Wetlands mitigation expensive (2:1 to 3:1) - avoidance critical',
        'Stratified drift aquifer assessment important for water permits'
      ],
      responsibilities: [
        'Environmental consultant for all studies',
        'Wetlands scientist (NH-certified)',
        'Civil engineer for stormwater design',
        'Geotechnical engineer',
        'Traffic engineer if required'
      ]
    },
    {
      step: 4,
      title: 'State Environmental Permits',
      description: 'Obtain required permits from NH DES including Alteration of Terrain, Wetlands, Air Quality, and Groundwater Discharge. These can be processed concurrently.',
      duration: '6-9 months',
      deliverables: [
        'Alteration of Terrain permit application and approval',
        'Wetlands permit (if impacts unavoidable)',
        'Air emissions permit for backup generators',
        'Groundwater discharge permit for stormwater',
        'Drinking water approval if private well',
        'Stormwater pollution prevention plan'
      ],
      tips: [
        'Pre-application meetings with each DES bureau streamline review',
        'Complete applications critical - incompleteness causes delays',
        'Tier 4 diesel or natural gas generators preferred for air permitting',
        'Closed-loop cooling simplifies water permitting significantly',
        'One Stop Shop can help coordinate DES reviews',
        'AoT and wetlands permits can be combined in application'
      ],
      responsibilities: [
        'Environmental consultant for permit applications',
        'Civil engineer for AoT and stormwater design',
        'Mechanical engineer for air emissions calculations',
        'One Stop Shop project manager for DES coordination'
      ]
    },
    {
      step: 5,
      title: 'Local Planning Board & Permits',
      description: 'Obtain municipal site plan approval and building permits. Process varies by municipality but generally streamlined in business-friendly NH.',
      duration: '3-6 months',
      deliverables: [
        'Planning board site plan approval',
        'Building permit',
        'Electrical, plumbing, mechanical permits',
        'Fire marshal approval',
        'Highway access permit if needed',
        'Any local special permits (wetlands, etc.)'
      ],
      tips: [
        'Attend planning board informally before formal application',
        'Larger cities (Manchester, Nashua) have professional staff and clear process',
        'Smaller towns may have part-time volunteer boards - be patient',
        'Emphasize property tax benefits and low service impact',
        'Address traffic, visual, and environmental concerns proactively',
        'Planning board approval often requires state permits first'
      ],
      responsibilities: [
        'Architect for site plan and building permits',
        'Civil engineer for site plan and engineering',
        'Attorney for planning board presentations',
        'General contractor for building permit coordination'
      ]
    },
    {
      step: 6,
      title: 'Economic Incentive Applications',
      description: 'Apply for state and local economic incentives including ERZ tax credits, municipal TIF, and any available grants or financing programs.',
      duration: '2-4 months',
      deliverables: [
        'Economic Revitalization Zone application if eligible',
        'R&D tax credit documentation',
        'Municipal TIF agreement (if applicable)',
        'CDFA financing application if needed',
        'Workforce training grants from NH Dept of Labor',
        'Utility energy efficiency incentive applications'
      ],
      tips: [
        'One Stop Shop helps identify all available incentives',
        'ERZ benefits significant but limited to designated areas',
        'Municipal TIF requires local legislative approval - build support',
        'No sales tax means no equipment sales tax exemption to apply for (automatic)',
        'Energy efficiency programs from utilities can fund upgrades',
        'Document job creation and investment for incentive compliance'
      ],
      responsibilities: [
        'CFO for financial applications and documentation',
        'Economic development consultant for incentive optimization',
        'Legal counsel for TIF and other agreements',
        'HR for workforce training grant applications'
      ]
    },
    {
      step: 7,
      title: 'Utility Interconnection Completion',
      description: 'Complete ISO-NE interconnection studies and execute interconnection agreement. This process runs parallel to permitting but must be completed before construction.',
      duration: '12-18 months total',
      deliverables: [
        'Feasibility study completed',
        'System impact study completed',
        'Facilities study completed',
        'Interconnection agreement executed',
        'Construction timeline for utility infrastructure',
        'Equipment specifications and procurement',
        'Coordination agreement with utility for construction'
      ],
      tips: [
        'Budget $100-250K for ISO-NE study costs',
        'Transmission upgrades in southern NH typically $5-8M vs $8-12M in north',
        'Transformer and switchgear lead times 12-18 months - order early',
        'Coordination with utility construction critical path',
        'Consider utility financing for infrastructure upgrades',
        'Natural gas availability for backup generators limited in rural areas'
      ],
      responsibilities: [
        'Electrical engineer for technical coordination',
        'Utility project managers',
        'ISO-NE interconnection staff',
        'Equipment vendors for specifications and delivery'
      ]
    },
    {
      step: 8,
      title: 'Workforce Development & Recruitment',
      description: 'Develop workforce pipeline and recruit operations staff. NH\'s tight labor market requires proactive planning 12-18 months ahead of operations.',
      duration: '12-18 months',
      deliverables: [
        'Partnership agreements with UNH, SNHU, community colleges',
        'Training curriculum for data center operations',
        'Recruitment strategy and compensation benchmarking',
        'Internship and co-op program structure',
        'Retention incentives and benefits package',
        'NH Dept of Labor workforce grant applications'
      ],
      tips: [
        'UNH (Durham) and SNHU (Manchester) primary higher education partners',
        'NH Community College System has campuses in Manchester, Nashua, Concord, Berlin',
        'Competitive pay essential in tight market - benchmark against Boston',
        'Relocation assistance from Massachusetts can tap larger talent pool',
        'Remote work options for some specialized roles',
        'Apprenticeships for facilities and operations roles'
      ],
      responsibilities: [
        'HR director for recruitment and compensation',
        'Operations director for technical requirements and training',
        'Educational institution liaisons',
        'Training vendors for specialized data center programs'
      ]
    }
  ],
  keyContacts: [
    {
      role: 'Economic Development & One Stop Shop',
      organization: 'NH Department of Business and Economic Affairs (BEA)',
      purpose: 'Single point of contact for major projects, permitting coordination, incentive programs, site selection assistance',
      contactType: 'authority',
      typicalEngagement: 'Initial consultation through project completion',
      contactInfo: {
        website: 'https://www.nheconomy.com',
        phone: '(603) 271-2341',
        email: 'nheconomy@livefreenh.gov'
      }
    },
    {
      role: 'Environmental Permitting',
      organization: 'NH Department of Environmental Services (DES)',
      purpose: 'All environmental permits: AoT, wetlands, air, water, waste management',
      contactType: 'authority',
      typicalEngagement: 'Pre-application through permit issuance and compliance',
      contactInfo: {
        website: 'https://www.des.nh.gov',
        phone: '(603) 271-3503',
        email: 'webmaster@des.nh.gov'
      }
    },
    {
      role: 'Utility Regulation',
      organization: 'NH Public Utilities Commission (PUC)',
      purpose: 'Utility oversight, rate cases, renewable energy programs, interconnection oversight',
      contactType: 'authority',
      typicalEngagement: 'Monitoring utility service and rates',
      contactInfo: {
        website: 'https://www.puc.nh.gov',
        phone: '(603) 271-2431'
      }
    },
    {
      role: 'Electric Utility - Southern NH',
      organization: 'Eversource Energy',
      purpose: 'Electric service for southern and coastal NH including Manchester, Nashua, Portsmouth',
      contactType: 'utility',
      typicalEngagement: 'Interconnection through ongoing service',
      contactInfo: {
        website: 'https://www.eversource.com',
        phone: '(800) 662-7764'
      }
    },
    {
      role: 'Electric Utility - Central/Northern NH',
      organization: 'Liberty Utilities',
      purpose: 'Electric service for central and northern NH including Concord, Lakes Region',
      contactType: 'utility',
      typicalEngagement: 'Interconnection through ongoing service',
      contactInfo: {
        website: 'https://www.libertyutilities.com',
        phone: '(800) 799-4151'
      }
    },
    {
      role: 'Grid Operator',
      organization: 'ISO New England',
      purpose: 'Regional grid operations, interconnection studies, wholesale markets',
      contactType: 'authority',
      typicalEngagement: 'Large load interconnection and market participation',
      contactInfo: {
        website: 'https://www.iso-ne.com',
        phone: '(413) 540-4200'
      }
    },
    {
      role: 'Telecommunications',
      organization: 'Consolidated Communications',
      purpose: 'Primary fiber provider in NH with extensive network',
      contactType: 'vendor',
      typicalEngagement: 'Site evaluation through ongoing service',
      contactInfo: {
        website: 'https://www.consolidated.com'
      }
    },
    {
      role: 'Workforce Development',
      organization: 'University of New Hampshire',
      purpose: 'Engineering and CS talent pipeline, research partnerships, co-op programs',
      contactType: 'other',
      typicalEngagement: 'Workforce development and recruitment',
      contactInfo: {
        website: 'https://www.unh.edu',
        phone: '(603) 862-1234'
      }
    },
    {
      role: 'Environmental Consulting',
      organization: 'Normandeau Associates',
      purpose: 'NH-based environmental consultant with deep DES relationships',
      contactType: 'consultant',
      typicalEngagement: 'Environmental studies through permitting and compliance',
      contactInfo: {
        website: 'https://www.normandeau.com'
      }
    },
    {
      role: 'Regional Economic Development',
      organization: 'Greater Manchester Chamber of Commerce',
      purpose: 'Largest city economic development, advocacy, community connections',
      contactType: 'other',
      typicalEngagement: 'Community relations and business networking',
      contactInfo: {
        website: 'https://www.manchester-chamber.org'
      }
    }
  ],
  estimatedCosts: {
    total: '$145-210M for 50 MW facility',
    breakdown: [
      {
        item: 'Land acquisition (40-80 acres)',
        cost: '$1-6M',
        notes: 'Southern NH $75-100K/acre; northern NH $10-25K/acre'
      },
      {
        item: 'Site development',
        cost: '$4-8M',
        notes: 'Grading, utilities, stormwater, access roads'
      },
      {
        item: 'Transmission infrastructure',
        cost: '$5-12M',
        notes: 'Substation and interconnection; southern NH lower end'
      },
      {
        item: 'Building shell (100,000 sq ft)',
        cost: '$15-25M',
        notes: 'Reinforced design, 5-10% below Boston costs'
      },
      {
        item: 'Power systems',
        cost: '$35-50M',
        notes: 'UPS, generators, switchgear, distribution'
      },
      {
        item: 'Cooling systems',
        cost: '$18-30M',
        notes: 'Air cooling recommended for permitting simplicity'
      },
      {
        item: 'Fire suppression',
        cost: '$5-8M',
        notes: 'Pre-action systems and monitoring'
      },
      {
        item: 'IT infrastructure',
        cost: '$30-50M',
        notes: 'Racks, networking, cabling - client dependent'
      },
      {
        item: 'Professional fees & permitting',
        cost: '$2-4M',
        notes: 'Significantly lower than MA/CT due to streamlined process'
      },
      {
        item: 'Contingency (10%)',
        cost: '$12-18M',
        notes: 'Weather, market conditions, scope changes'
      }
    ],
    notes: 'NH offers 5-10% lower construction costs than Boston metro. No sales tax provides immediate $2.5-3M savings on $50M equipment purchase. Property taxes vary widely by municipality but offset by no income tax for operations. Total cost competitive with or below neighboring states.',
    currency: 'USD',
    lastUpdated: '2024-Q4'
  },
  timeline: {
    total: '40-48 months from site identification to operations',
    phases: [
      {
        phase: 'Site selection and feasibility',
        duration: '4-6 months',
        notes: 'Site identification, utility coordination, environmental screening'
      },
      {
        phase: 'Permitting',
        duration: '12-16 months',
        notes: 'State permits (6-9 mo), local approvals (3-6 mo) - significant time savings vs MA/CT'
      },
      {
        phase: 'Utility interconnection',
        duration: '12-18 months',
        notes: 'Parallel with permitting; ISO-NE studies and agreement'
      },
      {
        phase: 'Design and procurement',
        duration: '6-8 months',
        notes: 'Final engineering, long-lead equipment orders'
      },
      {
        phase: 'Construction',
        duration: '18-22 months',
        notes: 'Site work, shell, MEP, commissioning'
      }
    ],
    factors: [
      'Streamlined permitting provides 6-12 month advantage vs MA/CT',
      'Utility interconnection timeline similar to other ISO-NE states (12-18 months)',
      'Winter weather limits exterior construction November-March',
      'Wetlands permitting can extend timeline if complex mitigation required',
      'Equipment lead times 12-18 months for transformers and generators'
    ],
    criticalPath: [
      'Utility interconnection (longest lead)',
      'Long-lead equipment procurement',
      'Wetlands permitting if impacts unavoidable',
      'Building shell construction (weather dependent)'
    ]
  },
  practicalTips: [
    'Engage NH One Stop Shop immediately - invaluable for navigating state agencies and accelerating approvals',
    'No sales tax provides immediate $2.5-3M+ savings on equipment - significant capital advantage',
    'Southern NH (Manchester-Nashua corridor) offers best balance of infrastructure, workforce, and market access',
    'Wetlands avoidance critical - NH protection standards very strict and mitigation expensive',
    'Utility engagement 18 months minimum - transmission infrastructure variable by location',
    'Pre-application meetings with DES save significant time - identify and resolve issues early',
    'Competitive workforce market - compensation must match or exceed Boston suburbs',
    'Municipal TIF agreements negotiable - cities compete for quality projects',
    'Emphasize property tax benefits to local community - data centers low service burden',
    'Air-cooled systems simplify permitting significantly vs evaporative cooling',
    'Multiple fiber carriers essential - Consolidated, Zayo, Lightower primary providers',
    'Former mill buildings and brownfields may offer incentives and existing infrastructure',
    'ISO-NE capacity market participation can offset $1-2M annually in operating costs',
    'Winter construction planning essential - exterior work limited November-March',
    'Community engagement important even in business-friendly environment - transparency builds support'
  ],
  commonMistakes: [
    'Underestimating wetlands constraints - delineation and avoidance must be first priority',
    'Inadequate utility due diligence - transmission capacity varies significantly across state',
    'Assuming fast workforce availability - tight labor market requires 12-18 month recruitment timeline',
    'Not engaging One Stop Shop early - missing out on coordination and facilitation benefits',
    'Overlooking municipal TIF opportunities - significant property tax savings available',
    'Inadequate winter weather planning - construction delays and operational resilience',
    'Single fiber carrier - diversity essential, limited carriers in rural areas',
    'Not leveraging no sales tax advantage in financial planning and marketing',
    'Underestimating community engagement needs in quality-of-life focused areas (Seacoast, Lakes)',
    'Inadequate backup power for ice storm resilience - 72-hour minimum essential',
    'Not budgeting for wetlands mitigation if avoidance impossible - 2:1 to 3:1 ratios expensive',
    'Assuming all NH locations equal - infrastructure and workforce vary dramatically',
    'Insufficient coordination between state permits - concurrent processing possible but requires management'
  ],
  faqs: [
    {
      question: 'What are the main tax advantages of New Hampshire for data centers?',
      answer: 'NH offers compelling tax advantages: (1) No state sales tax - provides immediate 5-6% savings vs neighboring states (e.g., $2.5-3M on $50M equipment); (2) No corporate income tax for most businesses (BPT/BET being phased out or reduced); (3) Competitive property taxes that can be reduced through municipal TIF agreements. These combine for significant capital and operational savings vs Massachusetts, Connecticut, or New York.',
      category: 'Costs & Economics'
    },
    {
      question: 'How does NH permitting compare to neighboring states?',
      answer: 'NH permitting significantly faster and simpler than MA or CT. No state-level comprehensive environmental review (like MA MEPA or ME SLODA). Individual permits (AoT, wetlands, air, water) processed independently, typically 6-9 months combined vs 18-24+ months in neighboring states. One Stop Shop program provides coordination. This translates to 6-12 month time-to-market advantage. However, wetlands protection very strict - avoidance essential.',
      category: 'Permitting'
    },
    {
      question: 'What is the One Stop Shop and how does it help?',
      answer: 'One Stop Shop is NH Dept of Business and Economic Affairs program providing single point of contact for major economic development projects. Benefits: (1) Coordinates across state agencies (DES, DOT, etc.); (2) Expedites permit review and identifies issues early; (3) Helps navigate incentive programs; (4) Problem-solving and issue resolution; (5) Connect with local officials and resources. Highly recommended for projects >$50M investment. Free service, significant value.',
      category: 'Permitting'
    },
    {
      question: 'How is the workforce situation in New Hampshire?',
      answer: 'NH has educated workforce but tight labor market (unemployment ~2-3%, often lowest in nation). Tech talent concentrated in Manchester-Nashua and Portsmouth (Seacoast) areas. Northern and rural NH very limited workforce. Strategies: (1) Site within commuting distance of population centers; (2) Competitive compensation (10-15% below Boston but above local market); (3) Partner with UNH, SNHU for pipeline; (4) Relocation assistance from Massachusetts; (5) Training programs starting 12-18 months pre-operations. Quality of life good for recruitment.',
      category: 'Workforce'
    },
    {
      question: 'Which region of NH is best for data centers?',
      answer: 'Southern NH (Manchester-Nashua-Salem corridor) offers best overall package: strong transmission infrastructure, fiber connectivity, workforce access, proximity to Boston, reasonable costs. Seacoast (Portsmouth-Dover) excellent quality of life and infrastructure but environmental sensitivity and higher costs. Capital Region (Concord) good balance. Northern NH lowest costs and renewable energy access but infrastructure and workforce challenges. Most data centers should target southern NH unless specific requirements (e.g., renewable hydro, low-cost land) favor northern regions.',
      category: 'Site Selection'
    },
    {
      question: 'What are electricity rates and utility options?',
      answer: 'NH electricity rates 11-13 ¢/kWh for large commercial customers, mid-range for New England. Utilities: Eversource (southern/coastal NH - 60% of population, strong infrastructure); Liberty (central/northern NH - more rural, limited capacity in some areas). Both part of ISO-NE with access to regional markets and renewable energy. Southern NH has stronger transmission infrastructure. Rate volatility managed through supply contracts and ISO-NE capacity market. Lower than MA/CT, higher than ME, competitive overall.',
      category: 'Costs & Economics'
    },
    {
      question: 'What are the main environmental permitting challenges?',
      answer: 'Primary challenge: **Wetlands protection**. NH has very strict standards, broader jurisdiction than federal, with prime wetlands requiring avoidance. Mitigation expensive (2:1 to 3:1) if impacts unavoidable. Other permits relatively straightforward: AoT (4-6 months), Air (3-6 months with Tier 4 engines), Groundwater discharge (4-6 months). Key strategies: (1) Comprehensive wetlands delineation during site selection; (2) Avoid prime wetlands and buffers; (3) Air-cooled systems to minimize water use; (4) Pre-application with DES to identify issues. Total state permitting 6-9 months with clean site.',
      category: 'Permitting'
    },
    {
      question: 'Are there economic incentives available?',
      answer: 'Yes, several: (1) Economic Revitalization Zone tax credits - up to 50% BPT reduction, 75% BET reduction in designated areas; (2) Municipal TIF - rebate 50-75% of incremental property taxes for 10-20 years; (3) R&D tax credits - 10% of qualified expenses; (4) Workforce training grants; (5) CDFA financing programs. No sales tax exemption application needed (no sales tax to exempt). One Stop Shop helps identify all available programs. Manchester, Nashua, Concord particularly aggressive with incentive packages.',
      category: 'Costs & Economics'
    },
    {
      question: 'How does NH political climate affect data centers?',
      answer: 'Very favorable. Governor Chris Sununu (Republican) strongly pro-business with regulatory streamlining emphasis. Legislature (both parties) traditionally supports economic development and opposes new taxes/regulations. "Live Free or Die" culture means minimal government intervention. Recent initiatives: regulatory reform, workforce development, infrastructure investment, business climate improvement. Bipartisan support for data center development. Local control important - municipal support essential but generally achievable with demonstrated benefits. Consistent top rankings for business climate nationally.',
      category: 'Political & Regulatory'
    },
    {
      question: 'What are typical project timelines in NH?',
      answer: 'Total timeline 40-48 months from site identification to operations, faster than neighboring states. Breakdown: Site selection (4-6 mo), Permitting (12-16 mo - significant advantage vs MA/CT), Utility interconnection (12-18 mo parallel), Design (6-8 mo), Construction (18-22 mo). Key factors: Streamlined state permitting saves 6-12 months vs MA/CT; wetlands complexity can add time; utility interconnection similar to other ISO-NE states; winter weather affects construction schedule. One Stop Shop helps maintain schedule through state processes.',
      category: 'Timeline'
    }
  ],
  regulatoryReferences: [
    {
      name: 'NH State Building Code',
      type: 'state',
      citation: 'RSA 155-A',
      agency: 'NH Building Code Review Board',
      url: 'https://www.nhbca.org',
      description: 'Adopts 2015 IBC with NH amendments. Enforced at municipal level with third-party inspections for commercial buildings.'
    },
    {
      name: 'Alteration of Terrain Rules',
      type: 'state',
      citation: 'Env-Wq 1500',
      agency: 'NH Department of Environmental Services',
      url: 'https://www.des.nh.gov',
      description: 'Regulates projects disturbing >100,000 sq ft (or 50,000 sq ft in protected areas). Addresses erosion control, stormwater, and site stabilization.'
    },
    {
      name: 'Wetlands Protection Act',
      type: 'state',
      citation: 'RSA 482-A',
      agency: 'NH Department of Environmental Services',
      description: 'Comprehensive wetlands protection including prime wetlands (RSA 482-A:15). State jurisdiction broader than federal. Requires delineation, functional assessment, avoidance or mitigation.'
    },
    {
      name: 'Air Pollution Control',
      type: 'state',
      citation: 'RSA 125-C & Env-A 600',
      agency: 'NH DES Air Resources Division',
      description: 'Regulates air emissions including backup generators. Temporary permits for emergency-only operation, State permits for regular testing. Part of Northeast Ozone Transport Region.'
    },
    {
      name: 'Economic Revitalization Zone Tax Credits',
      type: 'state',
      citation: 'RSA 162-N',
      agency: 'NH Dept of Business and Economic Affairs',
      description: 'Tax credits for businesses in designated economically distressed areas. Up to 50% BPT reduction, 75% BET reduction based on job creation and investment.'
    },
    {
      name: 'Business Profits Tax',
      type: 'state',
      citation: 'RSA 77-A',
      agency: 'NH Department of Revenue Administration',
      description: 'State business profits tax, currently 7.5% (2024) with planned reductions/elimination for many businesses. Data centers may qualify for exemptions.'
    }
  ],
  stateSpecificNotes: [
    {
      state: 'new_hampshire',
      requirements: [
        'Alteration of Terrain permit for projects disturbing >100,000 sq ft',
        'Wetlands permit if any impacts to jurisdictional wetlands or buffers',
        'Air emissions permit for backup generators (Temporary or State)',
        'Groundwater discharge permit for stormwater infiltration',
        'Local planning board site plan approval',
        'State building code enforced at municipal level with third-party inspections',
        'ISO New England interconnection procedures for large loads',
        'Prime wetlands (RSA 482-A:15) require avoidance or extraordinary justification'
      ],
      incentives: [
        'No state sales tax (5-6% immediate savings on equipment)',
        'No corporate income tax (BPT/BET being phased out/reduced)',
        'Economic Revitalization Zone: 50% BPT reduction, 75% BET reduction',
        'Municipal TIF: 50-75% property tax rebate for 10-20 years (negotiable)',
        'R&D Tax Credit: 10% of qualified research expenses',
        'Workforce training grants from NH Department of Labor',
        'CDFA financing and tax credits for qualifying projects',
        'Utility energy efficiency incentive programs'
      ],
      agencies: [
        'NH Department of Business and Economic Affairs (BEA) - One Stop Shop',
        'NH Department of Environmental Services (DES) - all environmental permits',
        'NH Public Utilities Commission (PUC) - utility oversight',
        'Municipal planning boards - site plan and local approvals',
        'NH Electricians Board - electrical code enforcement',
        'NH Department of Labor - workforce programs',
        'NH Department of Revenue Administration - tax compliance'
      ],
      notes: 'New Hampshire offers significant advantages for data centers: no sales or income tax, streamlined permitting (12-16 months vs 24+ in neighboring states), One Stop Shop coordination, and pro-business political climate. However, wetlands protection very strict (avoidance essential), workforce tight particularly outside southern NH, and transmission infrastructure varies by region. Southern NH (Manchester-Nashua corridor) provides optimal balance of infrastructure, workforce, and costs. Governor Sununu administration strongly supportive of economic development with regulatory streamlining emphasis.'
    }
  ],
  tags: ['northeast', 'new-hampshire', 'no-sales-tax', 'iso-ne', 'streamlined-permitting', 'business-friendly'],
  lastUpdated: '2024-01-07',
  contributors: ['NH BEA Data', 'ISO-NE Information', 'Eversource/Liberty Utility Data']
}];
