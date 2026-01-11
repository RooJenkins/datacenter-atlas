/**
 * USA-Specific Phase 1 Checkpoints - Part 1 (Checkpoints 1.1 and 1.2)
 *
 * Focuses on US federal regulations (FISMA, FedRAMP, SEC, HIPAA) and state-specific
 * requirements (CCPA, CDPA, CPA) as well as land use restrictions, FAA regulations,
 * FEMA flood zones, and state tax incentives.
 */

import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_1_CHECKPOINTS_PART1: WalkthroughCheckpoint[] = [
  // ============================================================================
  // CHECKPOINT 1.1: Market Demand Assessment (USA-Specific)
  // ============================================================================
  {
    id: 'usa-phase1-cp1.1',
    phase: 1,
    checkpoint: 1,
    estimatedDuration: '4-6 weeks',
    title: 'Market Demand Assessment - USA Regulatory & Compliance Focus',

    // ---- Section 1: Overview (200 words) ----
    overview: `Market demand assessment in the United States requires not only understanding customer needs but also navigating a complex regulatory landscape spanning federal and state jurisdictions. Data centers serving government agencies must comply with FISMA (Federal Information Security Management Act) and FedRAMP (Federal Risk and Authorization Management Program) requirements. Financial services customers demand SEC compliance, while healthcare clients require HIPAA adherence.

State-level data privacy laws add another layer of complexity. California's CCPA (California Consumer Privacy Act), Colorado's CPA (Colorado Privacy Act), and Virginia's CDPA (Consumer Data Protection Act) impose distinct requirements on data handling and storage. These regulations influence not only customer demand but also facility design, operational procedures, and geographic location decisions.

Understanding the regulatory environment is critical for market positioning. Facilities with pre-certified compliance frameworks command premium pricing, particularly in markets serving government, healthcare, and financial sectors. The ability to demonstrate compliance readiness accelerates sales cycles and reduces customer due diligence timelines. This checkpoint guides you through assessing market demand while accounting for the regulatory requirements that shape customer decisions in the US data center market.`,

    // ---- Section 2: Key Objectives (6 items) ----
    objectives: [
      'Identify target customer segments requiring federal compliance (FISMA, FedRAMP, SEC, HIPAA)',
      'Assess state-specific data privacy law impacts on facility requirements (CCPA, CDPA, CPA)',
      'Quantify market demand for compliance-certified vs. general-purpose capacity',
      'Evaluate competitive positioning based on regulatory certifications and compliance frameworks',
      'Determine geographic markets with highest demand for regulated workloads',
      'Develop compliance roadmap aligned with target customer regulatory requirements',
    ],

    // ---- Section 3: Required Documents (4 docs) ----
    requiredDocuments: [
      {
        name: 'Federal Compliance Market Analysis',
        description: 'Analysis of government and regulated industry demand requiring FISMA, FedRAMP, SEC Rule 17a-4, and HIPAA compliance capabilities',
        required: true,
      },
      {
        name: 'State Privacy Law Impact Assessment',
        description: 'Detailed review of CCPA, CDPA, CPA, and other state privacy laws affecting target markets and their implications for facility design and operations',
        required: true,
      },
      {
        name: 'Regulatory Compliance Gap Analysis',
        description: 'Assessment of current compliance status vs. target certifications required for identified customer segments',
        required: true,
      },
      {
        name: 'Competitive Compliance Positioning Matrix',
        description: 'Comparison of competitor certifications, compliance frameworks, and market positioning in regulated verticals',
        required: false,
      },
    ],

    // ---- Section 4: Technical Standards (3 standards) ----
    technicalStandards: [
      {
        title: 'FISMA (Federal Information Security Management Act)',
        version: '2002 / Updated 2014',
        reference: '44 U.S.C. § 3551 et seq.',
        summary: 'Requires federal agencies and contractors to develop, document, and implement information security programs. Data centers serving federal customers must implement FISMA controls and undergo regular audits.',
        url: 'https://www.cisa.gov/topics/cyber-threats-and-advisories/federal-information-security-modernization-act',
        organization: 'NIST / CISA',
        mandatory: true,
      },
      {
        title: 'FedRAMP (Federal Risk and Authorization Management Program)',
        version: 'Current',
        reference: 'NIST SP 800-53 Rev 5',
        summary: 'Standardized approach to security assessment, authorization, and continuous monitoring for cloud services used by federal agencies. Three impact levels: Low, Moderate, High.',
        url: 'https://www.fedramp.gov/',
        organization: 'GSA',
        mandatory: true,
      },
      {
        title: 'HIPAA Security Rule',
        version: '2003 / Omnibus Rule 2013',
        reference: '45 CFR Parts 160, 162, 164',
        summary: 'Establishes national standards for protecting electronic protected health information (ePHI). Requires administrative, physical, and technical safeguards for healthcare data.',
        url: 'https://www.hhs.gov/hipaa/for-professionals/security/index.html',
        organization: 'HHS / OCR',
        mandatory: true,
      },
    ],

    // ---- Section 5: Risks (3 risks) ----
    risks: [
      {
        title: 'Compliance Certification Delays',
        description: 'FedRAMP authorization can take 6-18 months, delaying ability to serve federal customers and impacting revenue projections.',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Begin FedRAMP authorization process early in facility design phase',
          'Engage third-party assessment organization (3PAO) during planning',
          'Build compliance requirements into design specifications from day one',
          'Consider pursuing FISMA compliance first as stepping stone to FedRAMP',
        ],
        category: 'regulatory',
      },
      {
        title: 'State Privacy Law Fragmentation',
        description: 'Divergent state privacy laws (CCPA vs. CDPA vs. CPA) create operational complexity and potential non-compliance risks if facilities serve multi-state customers.',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Implement most stringent state requirements (typically CCPA) as baseline',
          'Develop data residency capabilities for state-specific compliance',
          'Build flexible access control and data governance frameworks',
          'Monitor emerging state privacy legislation in target markets',
        ],
        category: 'regulatory',
      },
      {
        title: 'Regulatory Requirement Escalation',
        description: 'Federal and state regulations continually evolve, potentially requiring costly facility upgrades or operational changes mid-lease.',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Design facilities with compliance flexibility and upgrade capacity',
          'Include regulatory change provisions in customer contracts',
          'Maintain active relationships with regulatory counsel',
          'Participate in industry groups tracking regulatory developments',
          'Budget 5-10% contingency for compliance-related facility modifications',
        ],
        category: 'regulatory',
      },
    ],

    // ---- Section 6: Detailed Content (500 words) ----
    detailedContent: `## Federal Regulatory Requirements

### FISMA and FedRAMP Compliance
Federal agencies and their contractors represent a significant market segment for US data centers, but serving this market requires rigorous compliance with FISMA and FedRAMP. FISMA establishes minimum security requirements for federal information systems, while FedRAMP provides a standardized approach to security assessment and authorization for cloud services.

FedRAMP operates on three impact levels:
- **Low Impact**: Publicly available information with minimal impact if compromised
- **Moderate Impact**: Data loss would have serious adverse effects (most common level)
- **High Impact**: Data loss would have severe or catastrophic adverse effects

Achieving FedRAMP authorization requires implementing NIST SP 800-53 controls, working with an accredited Third Party Assessment Organization (3PAO), and maintaining continuous monitoring. The process typically takes 6-18 months and costs $250,000-$1,000,000 depending on facility size and complexity.

### Healthcare and HIPAA Requirements
Healthcare organizations require HIPAA-compliant facilities for storing and processing electronic protected health information (ePHI). Key requirements include:
- Physical access controls with biometric authentication
- Encrypted data transmission and storage
- Comprehensive audit logging and monitoring
- Business Associate Agreements (BAAs) with customers
- Regular risk assessments and security training

The healthcare data center market is growing rapidly due to electronic health record (EHR) adoption and telehealth expansion. Demonstrating HIPAA compliance capability is essential for serving health systems, payers, and healthcare technology companies.

### Financial Services and SEC Regulations
Financial services customers require compliance with SEC regulations, particularly Rule 17a-4 governing electronic record retention. Key considerations include:
- Write-once-read-many (WORM) storage capabilities
- Immutable audit trails for all data access
- Specific retention periods (3-7 years depending on record type)
- Disaster recovery capabilities meeting SEC guidance

## State-Level Privacy Laws

### California Consumer Privacy Act (CCPA)
CCPA establishes consumer rights for California residents' personal information, including:
- Right to know what personal information is collected
- Right to delete personal information
- Right to opt-out of sale of personal information
- Non-discrimination for exercising privacy rights

Data centers serving California-based customers must implement systems supporting these rights, including data discovery, access controls, and deletion workflows.

### Colorado Privacy Act (CPA) and Virginia CDPA
Colorado and Virginia have enacted comprehensive privacy laws with similar but not identical requirements to CCPA. Key differences include:
- Different definitions of "sensitive data"
- Varying opt-in vs. opt-out requirements
- Different enforcement mechanisms
- Distinct data protection assessment requirements

### Multi-State Compliance Strategy
With 15+ states now having privacy laws or pending legislation, the most efficient approach is to:
1. Implement the most stringent requirements as a baseline (typically CCPA)
2. Build flexible data governance frameworks supporting state-specific variations
3. Maintain detailed data lineage tracking for multi-state customers
4. Design facilities with data residency capabilities for state-specific requirements`,

    // ---- Section 7: Step-by-Step Process (5 steps) ----
    stepByStep: [
      {
        step: 1,
        title: 'Identify Regulated Customer Segments',
        description: 'Survey target markets to quantify demand from federal agencies, healthcare organizations, and financial services firms. Interview potential customers to understand specific compliance requirements and certification expectations.',
        duration: '2-3 weeks',
        deliverables: ['Customer segment analysis', 'Regulatory requirement matrix'],
        responsibilities: ['Business Development', 'Compliance Officer'],
      },
      {
        step: 2,
        title: 'Assess Federal Compliance Requirements',
        description: 'Determine which federal frameworks apply based on target customers: FISMA for federal agencies, FedRAMP for cloud services, SEC for financial services, HIPAA for healthcare. Evaluate required certification levels (e.g., FedRAMP Moderate vs. High).',
        duration: '2 weeks',
        deliverables: ['Federal compliance roadmap'],
        tips: ['Engage with GSA FedRAMP PMO early for guidance', 'Review existing FedRAMP authorizations as examples'],
        responsibilities: ['Compliance Officer', 'Security Architect'],
      },
      {
        step: 3,
        title: 'Evaluate State Privacy Law Impacts',
        description: 'Analyze applicable state privacy laws based on customer locations and data subjects. Map state requirements to facility design and operational capabilities. Identify data residency requirements that may influence site selection.',
        duration: '2-3 weeks',
        deliverables: ['State privacy law impact assessment', 'Data residency requirements matrix'],
        responsibilities: ['Legal Counsel', 'Compliance Officer'],
      },
      {
        step: 4,
        title: 'Benchmark Competitive Compliance Positioning',
        description: 'Research competitor certifications and compliance frameworks in target markets. Identify market gaps where compliance capabilities provide competitive advantage. Assess pricing premiums for compliant capacity.',
        duration: '2 weeks',
        deliverables: ['Competitive compliance matrix', 'Compliance-based pricing analysis'],
        responsibilities: ['Market Research', 'Sales Leadership'],
      },
      {
        step: 5,
        title: 'Develop Compliance Acquisition Strategy',
        description: 'Create roadmap for obtaining required certifications aligned with facility development timeline. Budget for certification costs, 3PAO assessments, and ongoing compliance monitoring. Identify early-stage compliance activities that can begin during design phase.',
        duration: '3-4 weeks',
        deliverables: ['Compliance certification roadmap', 'Compliance budget model'],
        tips: ['Factor 12-18 month FedRAMP timeline into go-to-market strategy', 'Consider pursuing multiple certifications in parallel to reduce overall timeline'],
        responsibilities: ['Compliance Officer', 'Project Manager', 'CFO'],
      },
    ],

    // ---- Section 8: Key Contacts (4 contacts) ----
    keyContacts: [
      {
        role: 'FedRAMP Program Management Office (PMO)',
        organization: 'General Services Administration (GSA)',
        purpose: 'Official guidance on FedRAMP authorization process, requirements, and 3PAO selection',
        contactType: 'authority',
        typicalEngagement: 'Initial consultation during planning phase, ongoing coordination through authorization',
        contactInfo: {
          website: 'https://www.fedramp.gov',
          email: 'info@fedramp.gov',
        },
      },
      {
        role: 'Third Party Assessment Organization (3PAO)',
        organization: 'Coalfire, Schellman, A-LIGN, Kratos SecureInfo',
        purpose: 'Independent security assessment for FedRAMP authorization and ongoing monitoring',
        contactType: 'consultant',
        typicalEngagement: 'Engage during design phase for FedRAMP planning, formal assessment during commissioning',
      },
      {
        role: 'Healthcare Compliance Consultant',
        organization: 'Clearwater, Protenus, HIPAA Secure Now',
        purpose: 'HIPAA compliance assessment, BAA development, and healthcare-specific security controls',
        contactType: 'consultant',
        typicalEngagement: 'Consult during facility design if targeting healthcare market',
      },
      {
        role: 'Privacy and Data Protection Counsel',
        organization: 'Hogan Lovells, Morrison Foerster, Hunton Andrews Kurth',
        purpose: 'Multi-state privacy law compliance strategy and data residency requirements analysis',
        contactType: 'consultant',
        typicalEngagement: 'Engage during market assessment and site selection phases',
      },
    ],

    // ---- Section 9: Estimated Costs ----
    estimatedCosts: {
      total: '$500,000 - $2,000,000 (compliance certification and initial market assessment)',
      breakdown: [
        { item: 'FedRAMP Authorization (Moderate)', cost: '$250,000 - $750,000', notes: 'Includes 3PAO assessment, remediation, documentation' },
        { item: 'FedRAMP High or DoD IL4/IL5', cost: '$500,000 - $1,500,000', notes: 'Additional controls and assessment rigor' },
        { item: 'HIPAA Compliance Assessment', cost: '$50,000 - $150,000', notes: 'Gap analysis, remediation planning, BAA templates' },
        { item: 'Multi-State Privacy Compliance', cost: '$75,000 - $200,000', notes: 'Legal review, policy development, system design' },
        { item: 'Market Research and Demand Analysis', cost: '$50,000 - $150,000', notes: 'Third-party market research, customer interviews' },
        { item: 'Annual Ongoing Compliance (FedRAMP)', cost: '$100,000 - $300,000/year', notes: 'Continuous monitoring, annual assessment' },
      ],
      notes: 'Costs vary significantly based on facility size, target compliance levels, and existing compliance posture. FedRAMP High and DoD authorizations require substantially more investment than Moderate.',
      currency: 'USD',
      lastUpdated: '2025-Q4',
    },

    // ---- Section 10: Timeline ----
    timeline: {
      total: '8-12 weeks for market assessment; 12-24 months for full compliance certification',
      phases: [
        { phase: 'Market & Customer Segment Analysis', duration: '3-4 weeks' },
        { phase: 'Regulatory Requirements Assessment', duration: '3-4 weeks' },
        { phase: 'Competitive Compliance Benchmarking', duration: '2-3 weeks' },
        { phase: 'Compliance Strategy Development', duration: '2-3 weeks' },
        { phase: 'FedRAMP Authorization (if pursuing)', duration: '12-18 months', notes: 'Parallel to facility development' },
        { phase: 'HIPAA/SEC Compliance Implementation', duration: '6-9 months', notes: 'Can overlap with construction' },
      ],
      criticalPath: ['FedRAMP authorization for federal market entry', 'HIPAA certification for healthcare customers'],
      parallelActivities: ['Market research can proceed while regulatory assessments are underway', 'Multiple compliance frameworks can be pursued simultaneously'],
    },

    // ---- Section 11: Practical Tips (5 tips) ----
    practicalTips: [
      'Start FedRAMP planning during facility design, not after construction. Achieving authorization requires 12-18 months minimum, and retrofitting facilities for compliance is far more expensive than designing-in requirements.',
      'The federal market is highly competitive but also highly profitable. FedRAMP-authorized capacity commands 20-40% pricing premiums over general-purpose capacity in markets like Northern Virginia.',
      'CCPA compliance is often the most stringent state requirement. Implementing CCPA controls typically satisfies most other state privacy laws with minimal additional work.',
      'Healthcare customers increasingly demand not just HIPAA compliance but also HITRUST certification. Consider pursuing HITRUST CSF if targeting healthcare as a primary market segment.',
      'Build relationships with federal agency IT staff and system integrators early. Many federal contracts are sole-source or limited competition based on existing FedRAMP authorizations.',
    ],

    // ---- Section 12: Common Mistakes (4 mistakes) ----
    commonMistakes: [
      'Underestimating FedRAMP timeline and treating it as a post-construction activity. This approach can delay federal market entry by 18+ months and result in missed revenue opportunities.',
      'Assuming all state privacy laws are equivalent. States have different definitions of personal information, consent requirements, and enforcement mechanisms requiring tailored approaches.',
      'Failing to budget for ongoing compliance costs. Annual FedRAMP monitoring, vulnerability scanning, and re-assessments cost $100,000-$300,000/year and must be factored into operating budgets.',
      'Pursuing compliance certifications without validated customer demand. Certifications are expensive and time-consuming—ensure sufficient market demand exists before investing.',
    ],

    // ---- Section 13: FAQs (4 items) ----
    faqs: [
      {
        question: 'Should we pursue FedRAMP Moderate or High authorization?',
        answer: 'FedRAMP Moderate satisfies 85-90% of federal customer requirements and is significantly less expensive and time-consuming than High. Pursue High only if you have confirmed demand from agencies with high-impact systems (DoD, Intelligence Community) or are seeking DoD Impact Level 4/5 authorization. Start with Moderate and upgrade later if demand warrants the investment.',
      },
      {
        question: 'How does CCPA affect data center operations?',
        answer: 'CCPA requires data centers serving California customers to implement systems supporting consumer rights: data discovery, access requests, deletion workflows, and opt-out mechanisms. As an infrastructure provider, you must enable customers to meet CCPA obligations through access controls, data lineage tracking, and audit logging. Consider offering CCPA-compliant data residency options for California-only data storage.',
      },
      {
        question: 'Do we need separate certifications for each federal agency?',
        answer: 'No. FedRAMP provides a "do once, use many times" framework. Once you achieve FedRAMP authorization, any federal agency can leverage that authorization, though individual agencies may require additional security controls or assessments. Focus on obtaining an Agency Authority to Operate (ATO) or JAB Provisional ATO (P-ATO) which provides the broadest reusability.',
      },
      {
        question: 'What is the market size for compliance-certified data center capacity?',
        answer: 'In major federal markets like Northern Virginia, 30-40% of total demand comes from customers requiring FISMA, FedRAMP, or DoD compliance. Healthcare represents another 10-15% requiring HIPAA compliance. Financial services varies by market but typically represents 15-20% in major financial centers. Total regulated market demand can represent 50-60% of total absorption in some markets, justifying the investment in compliance capabilities.',
      },
    ],

    tags: ['USA', 'federal-compliance', 'FISMA', 'FedRAMP', 'HIPAA', 'CCPA', 'state-privacy', 'market-assessment'],
    lastUpdated: '2025-01-07',
    contributors: ['Claude Code Agent - USA Regulatory Specialist'],
  },

  // ============================================================================
  // CHECKPOINT 1.2: Site Identification & Screening (USA-Specific)
  // ============================================================================
  {
    id: 'usa-phase1-cp1.2',
    phase: 1,
    checkpoint: 2,
    estimatedDuration: '4-6 weeks',
    title: 'Site Identification & Screening - USA Federal & State Considerations',

    // ---- Section 1: Overview (200 words) ----
    overview: `Site selection in the United States involves navigating federal land use restrictions, aviation regulations, flood zone designations, and a complex landscape of state and local tax incentives. Federal regulations from the Bureau of Land Management (BLM), Federal Aviation Administration (FAA), and Federal Emergency Management Agency (FEMA) impose constraints that can eliminate sites or require costly mitigation measures.

BLM manages approximately 245 million acres of public land, primarily in western states. Development near or on BLM land faces significant restrictions. FAA regulations impose height limitations near airports and military installations, potentially limiting vertical expansion or requiring expensive lighting systems. FEMA flood zone designations affect insurance costs and may trigger federal floodplain management requirements.

State tax incentives dramatically influence site economics. Virginia Code § 58.1-609.3(18) provides sales tax exemptions for data center equipment. Texas Chapter 313 offers property tax abatements. Oregon Enterprise Zones and Nevada tax abatements can reduce total project costs by 10-30%. Understanding and securing these incentives is essential for project feasibility. This checkpoint guides you through identifying sites while accounting for federal constraints and maximizing state incentive opportunities.`,

    // ---- Section 2: Key Objectives (6 items) ----
    objectives: [
      'Identify candidate sites meeting BLM proximity and federal land use requirements',
      'Evaluate FAA height restrictions and aviation approach/departure zones',
      'Assess FEMA flood zone designations and floodplain management requirements',
      'Analyze state tax incentive programs and qualification criteria for target markets',
      'Screen sites for federal environmental restrictions (wetlands, endangered species, cultural resources)',
      'Develop site scoring methodology incorporating federal constraints and state incentive values',
    ],

    // ---- Section 3: Required Documents (4 docs) ----
    requiredDocuments: [
      {
        name: 'Federal Land Use & Restriction Assessment',
        description: 'Analysis of BLM proximity, FAA height limitations, FEMA flood zones, and other federal constraints for each candidate site',
        required: true,
      },
      {
        name: 'State Tax Incentive Qualification Analysis',
        description: 'Detailed evaluation of applicable state incentives (Virginia, Texas, Oregon, Nevada, etc.) with qualification requirements and estimated benefit values',
        required: true,
      },
      {
        name: 'Site Screening Matrix',
        description: 'Comprehensive scoring of candidate sites incorporating federal constraints, state incentives, and standard site selection criteria',
        required: true,
      },
      {
        name: 'Environmental & Cultural Resource Desktop Review',
        description: 'Preliminary assessment of federal environmental permits required (USACE 404 wetlands, ESA endangered species, NHPA cultural resources)',
        required: false,
      },
    ],

    // ---- Section 4: Technical Standards (3 standards) ----
    technicalStandards: [
      {
        title: 'FAA Advisory Circular 70/7460-1M - Obstruction Marking and Lighting',
        version: '2020',
        reference: 'FAA AC 70/7460-1M',
        summary: 'Defines height limitations near airports and requirements for obstruction lighting. Structures exceeding 200 feet AGL or penetrating imaginary surfaces near airports require FAA Form 7460-1 filing.',
        url: 'https://www.faa.gov/airports/resources/advisory_circulars/',
        organization: 'Federal Aviation Administration',
        mandatory: true,
      },
      {
        title: 'FEMA National Flood Insurance Program (NFIP)',
        version: 'Current',
        reference: '44 CFR Parts 59-77',
        summary: 'Establishes floodplain management criteria for development in Special Flood Hazard Areas (SFHAs). Requires elevation certificates, flood-resistant construction, and flood insurance for buildings in 100-year floodplains.',
        url: 'https://www.fema.gov/floodplain-management',
        organization: 'Federal Emergency Management Agency',
        mandatory: true,
      },
      {
        title: 'BLM Land Use Planning Handbook',
        version: 'H-1601-1 (2005)',
        reference: 'BLM Manual 1600',
        summary: 'Governs land use planning and authorizations for activities on or near BLM-managed lands. Right-of-way (ROW) applications required for utilities crossing BLM lands.',
        url: 'https://www.blm.gov/programs/planning-and-nepa/plans-in-development/planning-101',
        organization: 'Bureau of Land Management',
        mandatory: false,
      },
    ],

    // ---- Section 5: Risks (3 risks) ----
    risks: [
      {
        title: 'FAA Height Restriction Discovery',
        description: 'Late discovery of FAA height restrictions can eliminate vertical expansion options or require expensive obstruction lighting systems, impacting project economics.',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'File FAA Form 7460-1 (Notice of Proposed Construction) during initial site screening',
          'Use FAA preliminary review process before site acquisition',
          'Evaluate imaginary surface penetration for all sites near airports',
          'Budget for obstruction lighting if required ($100,000-$500,000)',
        ],
        category: 'regulatory',
      },
      {
        title: 'FEMA Flood Zone Insurance Costs',
        description: 'Sites in Special Flood Hazard Areas face mandatory flood insurance requirements ($50,000-$500,000+ annually) and elevated construction costs adding 5-15% to project budget.',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Screen all sites using FEMA Flood Map Service Center during initial evaluation',
          'Avoid Zone A and Zone AE sites unless no alternatives exist',
          'If unavoidable, design for elevation above Base Flood Elevation (BFE)',
          'Obtain elevation certificates early to quantify insurance costs',
        ],
        category: 'financial',
      },
      {
        title: 'State Tax Incentive Program Changes',
        description: 'State legislatures can modify or eliminate tax incentive programs mid-project, eliminating anticipated cost savings of 10-30% and threatening project viability.',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Secure binding incentive agreements before site acquisition',
          'Diversify site portfolio across multiple states to reduce single-state policy risk',
          'Structure projects to meet incentive requirements before sunset dates',
          'Maintain relationships with state economic development agencies',
          'Include incentive clawback scenarios in financial pro formas',
        ],
        category: 'regulatory',
      },
    ],

    // ---- Section 6: Detailed Content (500 words) ----
    detailedContent: `## Federal Land Use Restrictions and Requirements

### Bureau of Land Management (BLM) Considerations
The Bureau of Land Management administers 245 million acres of public land, concentrated in 12 western states (Alaska, Arizona, California, Colorado, Idaho, Montana, Nevada, New Mexico, Oregon, Utah, Washington, Wyoming). Data center development near BLM land faces several considerations:

**Direct BLM Land Use**: Locating data centers on BLM land is rare but possible through Right-of-Way (ROW) grants. The process involves environmental review (NEPA), cultural resource surveys, and public comment periods, typically requiring 18-36 months.

**Utility Crossings**: Data centers frequently require power lines, fiber, or water pipelines crossing BLM land. ROW applications require:
- Environmental assessments under NEPA
- Archaeological surveys under National Historic Preservation Act (NHPA)
- Biological assessments for endangered species (Endangered Species Act)
- Application fees and annual rent payments

**Proximity Impacts**: Even without direct BLM interaction, proximity to BLM land can affect:
- Viewshed protection requirements limiting building height/appearance
- Wildfire mitigation requirements in Wildland-Urban Interface areas
- Greater sage-grouse habitat restrictions in key western states

### FAA Height Restrictions and Airport Proximity
FAA regulations protect navigable airspace around airports and heliports through imaginary surfaces extending miles from runways. Key regulatory thresholds:

**Automatic Notification**: Structures exceeding 200 feet above ground level (AGL) anywhere in the US require FAA Form 7460-1 filing.

**Airport Proximity Zones**:
- Primary Surface: Runway area, typically prohibits any construction
- Approach/Departure Surfaces: Slopes extending 10,000-50,000 feet from runway ends
- Horizontal Surface: 150-foot elevation limit extending 5,000-10,000 feet from airport
- Conical Surface: Sloping area beyond horizontal surface

**Mitigation Options**:
- Reduce building height to stay below imaginary surfaces
- Install obstruction lighting (red lights for night, painting for day)
- Request FAA Determination of No Hazard (typical for most data centers under 200 feet)

### FEMA Flood Zones and Floodplain Management
FEMA designates flood zones based on statistical flooding probability:

**High-Risk Zones** (Special Flood Hazard Areas):
- Zone A: 100-year floodplain, no base flood elevation determined
- Zone AE: 100-year floodplain with base flood elevation (BFE)
- Zone AO/AH: Shallow flooding areas
- **Implication**: Mandatory flood insurance, elevated construction requirements

**Moderate-Risk Zones**:
- Zone B/X (shaded): 500-year floodplain
- **Implication**: Flood insurance recommended but not mandatory

**Low-Risk Zones**:
- Zone C/X (unshaded): Minimal flood risk
- **Implication**: Best option for data centers

**Compliance Requirements**: Development in SFHAs requires:
- Local floodplain development permits
- Elevation certificates from licensed surveyors
- Lowest floor elevation above BFE (typically +1 to +2 feet)
- Flood-resistant materials and construction methods
- Annual flood insurance ($50,000-$500,000+ depending on facility value)

## State Tax Incentive Programs

### Virginia - Data Center Equipment Sales Tax Exemption
**Virginia Code § 58.1-609.3(18)**: Exempts qualifying data centers from sales tax on equipment purchases (computers, servers, cooling, power, networking).

**Qualification Requirements**:
- $150 million capital investment over 5 years, OR
- $75 million investment creating 25 jobs, OR
- $25 million investment creating 50 jobs
- Located in "qualifying locality" (most Northern Virginia jurisdictions qualify)

**Benefit Value**: 5.3% sales tax savings on equipment = $5.3M per $100M in equipment purchases

### Texas - Chapter 313 Property Tax Abatements
**Texas Tax Code Chapter 313**: Allows school districts to offer property tax limitations for economic development projects.

**Note**: Chapter 313 expired December 31, 2022, but existing agreements remain in force. Texas has not yet enacted replacement legislation, creating uncertainty for new projects.

**Historical Benefits**: 10-year property tax limitation to appraised value cap, typically saving 60-80% of property taxes during limitation period.

### Oregon - Enterprise Zone Programs
**Oregon Revised Statutes Chapter 285C**: Authorizes Enterprise Zones offering property tax exemptions for qualifying investments.

**Key Programs**:
- **Standard EZ**: 3-5 year property tax exemption on new facility improvements
- **Extended EZ**: Up to 15 years for rural areas with high unemployment
- **Data Center EZ**: Specific zones created for data center development (The Dalles, Prineville, Hillsboro)

**Requirements**: Minimum investment thresholds ($25M-$50M), job creation requirements, community service fees.

### Nevada - Tax Abatements for Data Centers
**Nevada Revised Statutes 360.750-360.755**: Provides sales/use tax abatements and property tax abatements for data centers.

**Benefits**:
- Sales tax abatement on data center equipment
- Property tax abatement on data center equipment (up to 20 years)
- Modified business tax abatement

**Requirements**:
- $25 million minimum capital investment within 5 years
- $1 million average employee wage requirement
- Located in Nevada (no specific zone requirements)`,

    // ---- Section 7: Step-by-Step Process (5 steps) ----
    stepByStep: [
      {
        step: 1,
        title: 'Preliminary Federal Constraint Screening',
        description: 'Use desktop tools to eliminate sites with obvious federal restrictions. Check FEMA Flood Map Service Center for flood zones, FAA Flight Standards District Office for airport proximity, and BLM Surface Management maps for public land conflicts.',
        duration: '1-2 weeks',
        deliverables: ['Federal constraint screening report', 'Eliminated sites list'],
        responsibilities: ['Site Selection Lead', 'GIS Analyst'],
        tips: ['FEMA Map Service Center provides online flood zone lookup by address', 'FAA Preliminary Screening Tool identifies potential height issues'],
      },
      {
        step: 2,
        title: 'State Tax Incentive Research and Targeting',
        description: 'Identify applicable state incentive programs for each target market. Review qualification criteria, benefit values, and application requirements. Contact state economic development agencies for preliminary discussions on project eligibility.',
        duration: '2-3 weeks',
        deliverables: ['State incentive matrix', 'Preliminary incentive values by site'],
        responsibilities: ['Tax Advisor', 'Economic Development Specialist'],
        tips: ['Virginia VEDP and Texas Comptroller have dedicated data center teams', 'Some states offer expedited approvals for data center projects'],
      },
      {
        step: 3,
        title: 'FAA Form 7460-1 Filing for Priority Sites',
        description: 'For sites near airports or planned facilities exceeding 200 feet AGL, file FAA Form 7460-1 Notice of Proposed Construction. FAA provides Determination of No Hazard or requires obstruction mitigation within 30-45 days.',
        duration: '4-6 weeks (FAA review time)',
        deliverables: ['FAA determinations for each site'],
        responsibilities: ['Aviation Consultant', 'Site Selection Lead'],
        prerequisites: ['Preliminary site selection narrowed to top 3-5 candidates'],
      },
      {
        step: 4,
        title: 'Environmental Desktop Assessment',
        description: 'Conduct preliminary environmental review for federal permitting requirements: wetlands (USACE Section 404), endangered species (ESA Section 7), cultural resources (NHPA Section 106). Identify sites with probable federal environmental triggers.',
        duration: '2-3 weeks',
        deliverables: ['Environmental constraint report', 'Probable federal permits matrix'],
        responsibilities: ['Environmental Consultant', 'Permitting Specialist'],
      },
      {
        step: 5,
        title: 'Integrated Site Scoring and Ranking',
        description: 'Develop comprehensive site scoring matrix incorporating federal constraints (FAA height limits, flood zones, BLM conflicts), state incentive values, and standard site criteria (power availability, fiber, land cost). Rank sites and select finalists for detailed due diligence.',
        duration: '2 weeks',
        deliverables: ['Site scoring matrix', 'Top 3 site recommendations with federal/state analysis'],
        responsibilities: ['Site Selection Lead', 'Project Manager'],
      },
    ],

    // ---- Section 8: Key Contacts (4 contacts) ----
    keyContacts: [
      {
        role: 'FAA Flight Standards District Office (FSDO)',
        organization: 'Federal Aviation Administration - Regional Offices',
        purpose: 'Guidance on FAA Form 7460-1 filing, obstruction determinations, and airspace coordination',
        contactType: 'authority',
        typicalEngagement: 'Preliminary consultation during site screening, formal filing for top candidate sites',
        contactInfo: {
          website: 'https://www.faa.gov/about/office_org/field_offices/fsdo',
        },
      },
      {
        role: 'State Economic Development Agency',
        organization: 'Virginia Economic Development Partnership (VEDP), Texas Comptroller, Oregon Business Development Department, Nevada Governor\'s Office of Economic Development',
        purpose: 'Tax incentive program guidance, application support, and project facilitation',
        contactType: 'authority',
        typicalEngagement: 'Engage during site selection to understand incentive requirements and secure preliminary commitments',
        contactInfo: {
          website: 'https://www.vedp.org (Virginia), https://comptroller.texas.gov (Texas)',
        },
      },
      {
        role: 'BLM Field Office',
        organization: 'Bureau of Land Management - State and Field Offices',
        purpose: 'Right-of-way applications, NEPA coordination, and land use authorization for projects on or near BLM land',
        contactType: 'authority',
        typicalEngagement: 'Consult if site requires utility crossings of BLM land or is within viewshed of BLM resources',
      },
      {
        role: 'Floodplain Management Consultant',
        organization: 'AECOM, Stantec, Dewberry, Michael Baker International',
        purpose: 'FEMA flood zone analysis, elevation certificates, floodplain permit assistance, and flood mitigation design',
        contactType: 'consultant',
        typicalEngagement: 'Engage if any candidate sites are in or near FEMA flood zones',
      },
    ],

    // ---- Section 9: Estimated Costs ----
    estimatedCosts: {
      total: '$75,000 - $250,000 (site screening and federal assessment); State incentives can save $5M - $50M+ over project life',
      breakdown: [
        { item: 'Federal Constraint Desktop Screening', cost: '$15,000 - $35,000', notes: 'GIS analysis, FEMA flood maps, FAA preliminary review' },
        { item: 'FAA Form 7460-1 Filings (3-5 sites)', cost: '$10,000 - $25,000', notes: 'Includes aviation consultant fees' },
        { item: 'Environmental Desktop Assessment', cost: '$20,000 - $50,000', notes: 'Wetlands, endangered species, cultural resources' },
        { item: 'State Tax Incentive Analysis', cost: '$15,000 - $40,000', notes: 'Tax advisor review of multi-state programs' },
        { item: 'BLM Right-of-Way Application (if needed)', cost: '$50,000 - $200,000', notes: 'NEPA, surveys, application fees - highly variable' },
        { item: 'Flood Insurance (annual, if in SFHA)', cost: '$50,000 - $500,000/year', notes: 'Based on facility value and flood zone' },
        { item: 'Virginia Sales Tax Exemption Benefit', cost: '$5.3M savings per $100M equipment', notes: '5.3% sales tax saved' },
        { item: 'Oregon Enterprise Zone (15-year)', cost: '$10M - $30M property tax savings', notes: 'Varies by zone and investment size' },
      ],
      notes: 'Federal screening costs are relatively low but can identify issues that eliminate sites. State incentive values can exceed 10-30% of total project costs over incentive periods, making incentive analysis critical to site selection.',
      currency: 'USD',
      lastUpdated: '2025-Q4',
    },

    // ---- Section 10: Timeline ----
    timeline: {
      total: '8-12 weeks for federal screening and state incentive analysis',
      phases: [
        { phase: 'Desktop Federal Constraint Screening', duration: '1-2 weeks', notes: 'Flood maps, FAA zones, BLM proximity' },
        { phase: 'State Incentive Program Research', duration: '2-3 weeks', notes: 'Multi-state comparison and qualification review' },
        { phase: 'FAA Form 7460-1 Filings and Reviews', duration: '4-6 weeks', notes: 'FAA statutory review period' },
        { phase: 'Environmental Desktop Assessment', duration: '2-3 weeks', notes: 'Parallel with FAA reviews' },
        { phase: 'Site Scoring and Recommendation', duration: '1-2 weeks', notes: 'Final analysis and presentation' },
        { phase: 'State Incentive Application (post-selection)', duration: '3-6 months', notes: 'After site selection, before construction' },
      ],
      criticalPath: ['FAA determinations must be received before final site selection', 'State incentive commitments before land purchase'],
      parallelActivities: ['Environmental and FAA reviews can proceed simultaneously', 'State incentive discussions can begin during federal screening'],
    },

    // ---- Section 11: Practical Tips (5 tips) ----
    practicalTips: [
      'File FAA Form 7460-1 early and for multiple sites. FAA reviews are free and take 30-45 days. Finding out late that your site has height restrictions can eliminate vertical expansion options worth millions.',
      'Virginia\'s sales tax exemption requires only $25M investment and 50 jobs - the easiest threshold to meet. This makes Virginia extremely attractive for smaller data centers (2-10MW) compared to states with higher minimums.',
      'FEMA flood zones can change. If a site is near but not in a SFHA, check if FEMA is conducting flood map updates that could rezone the property. Contact local floodplain administrator for upcoming studies.',
      'Texas Chapter 313 expiration creates uncertainty, but Texas lawmakers are considering replacement legislation. Monitor Texas Comptroller announcements if targeting Texas sites - new programs may emerge in 2025-2026.',
      'Oregon\'s The Dalles and Prineville have proven data center markets with established enterprise zones. Their track record with hyperscale clients (Google, Apple, Amazon) de-risks incentive approval compared to untested markets.',
    ],

    // ---- Section 12: Common Mistakes (4 mistakes) ----
    commonMistakes: [
      'Assuming FAA height restrictions only matter for extremely tall buildings. FAA imaginary surfaces extend miles from airports and can affect 80-100 foot buildings in approach zones. Always check, even for low-rise facilities.',
      'Relying on state tax incentives without securing binding agreements. Legislatures can modify programs, and economic development agencies have discretion. Secure written commitments before committing to a site.',
      'Underestimating flood insurance costs. Annual premiums of $200,000-$500,000 for 30+ years represent $6M-$15M+ in NPV costs. A site with 5% lower land cost in a flood zone is rarely cost-effective.',
      'Treating BLM land use as a local issue. BLM permitting is a federal process requiring NEPA, ESA, and NHPA compliance, often taking 18-36 months. This timeline can delay projects by years if discovered late.',
    ],

    // ---- Section 13: FAQs (4 items) ----
    faqs: [
      {
        question: 'Which states have the best data center tax incentives?',
        answer: 'Virginia offers the most accessible program (low investment/job thresholds) with immediate 5.3% sales tax savings. Oregon provides the longest-term benefits with 15-year property tax abatements in rural Enterprise Zones. Nevada combines sales and property tax abatements with no specific geographic zones. Texas historically offered the largest absolute savings via Chapter 313, but program expiration creates uncertainty. The "best" depends on project size, timeline, and location priorities - Virginia for smaller/faster projects, Oregon for long-term rural deployments.',
      },
      {
        question: 'How do I determine if my site is in a FEMA flood zone?',
        answer: 'Use the FEMA Flood Map Service Center (https://msc.fema.gov/portal/home) to search by address or parcel. Enter the site location and view the Flood Insurance Rate Map (FIRM). Look for Zone designations: Zone AE/A/AO = high risk (100-year floodplain), Zone X (shaded) = moderate risk (500-year), Zone X (unshaded) = low risk. If Zone AE, note the Base Flood Elevation (BFE). Confirm with a licensed surveyor for precise elevation certificates.',
      },
      {
        question: 'Do I need an FAA determination for a single-story data center?',
        answer: 'Possibly. The 200-foot AGL threshold triggers automatic FAA review, but airport proximity zones can affect structures as low as 60-80 feet in approach/departure areas. Use the FAA\'s online Notice Criteria Tool (https://oeaaa.faa.gov/oeaaa/external/gisTools/gisAction.jsp) to check if your site location and planned height require notification. Even if not required, consider filing for certainty - it\'s free and prevents future expansion constraints.',
      },
      {
        question: 'Can I still get Texas tax incentives after Chapter 313 expired?',
        answer: 'Existing Chapter 313 agreements remain in force through their 10-year limitation periods, but new applications are not accepted after December 31, 2022. Texas lawmakers are considering replacement legislation (as of 2025), but no program has been enacted yet. Monitor the Texas Comptroller\'s website and consult with Texas economic development officials - new incentives may become available. In the interim, Texas still offers benefits like low overall tax burden, abundant power, and strong market fundamentals.',
      },
    ],

    tags: ['USA', 'BLM', 'FAA', 'FEMA', 'flood-zones', 'state-incentives', 'Virginia', 'Texas', 'Oregon', 'Nevada', 'site-selection'],
    lastUpdated: '2025-01-07',
    contributors: ['Claude Code Agent - USA Federal & State Specialist'],
  },
];
