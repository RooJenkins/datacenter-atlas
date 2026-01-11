/**
 * Phase 2: Site Control & Due Diligence
 * 5 Checkpoints covering land acquisition and site validation
 */

import { WalkthroughCheckpoint } from '../../types/index';

export const PHASE_2_CHECKPOINTS: WalkthroughCheckpoint[] = [
  // ============================================================================
  // Checkpoint 2.1: Site Acquisition Strategy
  // ============================================================================
  {
    id: 'us-dc-2-1',
    phase: 2,
    checkpoint: 1,
    title: 'Site Acquisition Strategy',
    estimatedDuration: '2-4 months',

    overview: `Site acquisition is one of the most consequential decisions in data center development, as the land you control will define your facility's potential for decades. This checkpoint covers evaluating acquisition structures (purchase vs lease vs option), negotiating terms that protect your investment while maintaining flexibility, and securing the land rights necessary to proceed with development.

The optimal acquisition strategy depends on your capital structure, timeline, and risk tolerance. Outright purchase provides maximum control and long-term cost certainty but requires significant upfront capital. Ground leases reduce initial capital requirements but introduce landlord risk and may limit financing options. Options provide flexibility to control sites during due diligence with minimal capital at risk.

Key considerations include ensuring the purchase agreement includes appropriate contingencies for due diligence findings, securing adequate time for entitlement processes, and structuring the deal to accommodate your development timeline. Working with experienced land use attorneys and commercial real estate brokers familiar with data center transactions is essential.`,

    objectives: [
      'Evaluate and select optimal acquisition structure (purchase, lease, option)',
      'Negotiate purchase agreement with appropriate contingencies and protections',
      'Secure adequate due diligence and entitlement periods',
      'Structure financing and escrow arrangements',
      'Coordinate with development timeline and capital availability',
      'Identify and mitigate title and survey issues early',
      'Establish relationships with key local stakeholders',
      'Document all material site conditions and representations',
    ],

    requiredDocuments: [
      {
        name: 'Letter of Intent (LOI)',
        description: 'Non-binding term sheet outlining key deal terms before formal negotiation',
        required: true,
      },
      {
        name: 'Purchase and Sale Agreement (PSA)',
        description: 'Binding contract with contingencies for due diligence, financing, and entitlements',
        required: true,
      },
      {
        name: 'Title Commitment',
        description: 'Preliminary title report identifying ownership and encumbrances',
        required: true,
      },
      {
        name: 'ALTA Survey',
        description: 'Detailed boundary and topographic survey meeting ALTA/NSPS standards',
        required: true,
      },
      {
        name: 'Ground Lease Agreement',
        description: 'Long-term lease (50-99 years) if not purchasing outright',
        required: false,
      },
      {
        name: 'Option Agreement',
        description: 'Right to purchase within specified period for defined price',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'ALTA/NSPS Land Title Survey Standards',
        version: '2021',
        reference: 'Minimum Standard Detail Requirements',
        summary: 'Defines survey accuracy and content requirements for commercial transactions',
      },
      {
        title: 'ASTM E2018',
        version: '2015',
        reference: 'Standard Guide for Property Condition Assessments',
        summary: 'Framework for evaluating physical condition of commercial properties',
      },
    ],

    risks: [
      {
        title: 'Title Defects',
        description: 'Undiscovered liens, easements, or ownership disputes could delay or prevent development',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Order preliminary title report early in process',
          'Require title insurance with extended coverage',
          'Allow adequate time for title curative work',
          'Include title contingency in purchase agreement',
        ],
      },
      {
        title: 'Seller Default',
        description: 'Seller fails to close or convey marketable title',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Require earnest money deposit in escrow',
          'Include specific performance remedies in PSA',
          'Verify seller financial capacity',
          'Record memorandum of agreement if permitted',
        ],
      },
      {
        title: 'Entitlement Failure',
        description: 'Unable to obtain necessary zoning or permits within contingency period',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Conduct preliminary zoning analysis before LOI',
          'Negotiate adequate entitlement contingency period',
          'Engage local land use counsel early',
          'Build relationships with planning staff',
        ],
      },
    ],

    detailedContent: `## Acquisition Structure Options

### Outright Purchase

**Advantages:**
- Full control and ownership
- No ongoing rent obligations
- Maximum financing flexibility
- Long-term cost certainty
- Asset appreciation potential

**Disadvantages:**
- Highest upfront capital requirement
- Assumes all ownership risks
- Less flexibility to exit if plans change

**Typical Terms:**
- Purchase price: $50,000-$500,000+ per acre depending on location
- Earnest money: 1-5% of purchase price
- Due diligence period: 60-120 days
- Closing timeline: 30-60 days after contingency satisfaction

### Ground Lease

**Advantages:**
- Lower upfront capital (no land purchase)
- Rent may be tax-deductible operating expense
- Landlord retains property tax obligation
- Potential inflation protection through fixed rent

**Disadvantages:**
- Creates landlord dependency
- May limit financing options
- Improvements revert to landlord at lease end
- Less control over land use

**Typical Terms:**
- Lease term: 50-99 years with renewal options
- Ground rent: 5-8% of land value annually
- Escalations: CPI or fixed percentage increases
- Purchase option often included

### Option Agreement

**Advantages:**
- Minimal capital at risk during due diligence
- Time to validate site feasibility
- Flexibility to walk away if issues arise
- Locks in purchase price

**Disadvantages:**
- Option fee typically non-refundable
- Limited exclusivity period
- May lose site if option expires
- Seller may be unwilling to grant option

**Typical Terms:**
- Option fee: 1-3% of purchase price (credited at closing)
- Option period: 6-24 months
- Extension fees: Additional 0.5-1% per extension
- Exercise mechanics clearly defined

## Purchase Agreement Key Terms

### Contingencies

**Due Diligence Contingency:**
- Period: 60-120 days minimum
- Right to terminate for any reason during period
- Full refund of earnest money if terminated
- Access to property for inspections and testing

**Financing Contingency:**
- Period: 30-60 days after due diligence
- Specific loan terms that must be achieved
- Good faith efforts to obtain financing
- Right to terminate if financing unavailable

**Entitlement Contingency:**
- Period: 6-18 months depending on jurisdiction
- Specific approvals required (zoning, permits)
- Milestone checkpoints for progress
- Right to terminate if approvals denied

### Representations and Warranties

Seller should represent:
- Authority to sell and convey marketable title
- No pending litigation affecting property
- No undisclosed environmental conditions
- Compliance with all laws and regulations
- No undisclosed contracts or agreements affecting property
- Accuracy of operating statements and tenant information

### Title Insurance

**Standard Coverage:**
- Defects in title
- Outstanding liens and encumbrances
- Lack of legal access
- Forgery and fraud in chain of title

**Extended Coverage (Recommended):**
- Survey matters
- Mechanic's liens
- Rights of parties in possession
- Zoning compliance
- Building permit compliance

## Due Diligence Coordination

### Parallel Workstreams

Coordinate multiple due diligence activities simultaneously:

1. **Legal Due Diligence** (Title, Survey, Contracts)
2. **Environmental Due Diligence** (Phase I/II ESA)
3. **Geotechnical Investigation** (Soil, Groundwater)
4. **Utility Analysis** (Power, Water, Fiber)
5. **Zoning/Entitlement Analysis** (Land Use, Permits)
6. **Market Validation** (Demand, Pricing)

### Decision Points

Establish clear decision points throughout due diligence:
- Day 30: Title and environmental findings review
- Day 60: Geotechnical and utility assessment
- Day 90: Zoning strategy and timeline confirmed
- Day 120: Final go/no-go decision`,

    stepByStep: [
      {
        step: 1,
        title: 'Execute Letter of Intent',
        description: 'Negotiate and sign non-binding LOI outlining key deal terms',
        duration: '1-2 weeks',
        deliverables: ['Signed LOI'],
        tips: ['Keep LOI simple but cover key business terms', 'Include exclusivity period'],
      },
      {
        step: 2,
        title: 'Engage Transaction Team',
        description: 'Assemble team of attorneys, surveyors, and title company',
        duration: '1 week',
        deliverables: ['Engagement letters', 'Team contact list'],
      },
      {
        step: 3,
        title: 'Order Title Commitment',
        description: 'Request preliminary title report and copies of all exceptions',
        duration: '2-3 weeks',
        deliverables: ['Title commitment', 'Exception documents'],
      },
      {
        step: 4,
        title: 'Commission ALTA Survey',
        description: 'Order boundary and topographic survey meeting ALTA/NSPS standards',
        duration: '3-4 weeks',
        deliverables: ['ALTA survey', 'Survey certificate'],
      },
      {
        step: 5,
        title: 'Negotiate Purchase Agreement',
        description: 'Draft and negotiate PSA with appropriate contingencies',
        duration: '2-4 weeks',
        deliverables: ['Executed PSA', 'Escrow instructions'],
      },
      {
        step: 6,
        title: 'Conduct Due Diligence',
        description: 'Execute parallel due diligence workstreams per PSA timeline',
        duration: '60-120 days',
        deliverables: ['Due diligence reports', 'Decision memo'],
      },
      {
        step: 7,
        title: 'Satisfy Contingencies',
        description: 'Complete all contingency requirements or negotiate extensions',
        duration: 'Per PSA timeline',
        deliverables: ['Contingency satisfaction notices'],
      },
      {
        step: 8,
        title: 'Close Transaction',
        description: 'Fund purchase, record deed, obtain title policy',
        duration: '1-2 weeks',
        deliverables: ['Recorded deed', 'Title policy', 'Closing statement'],
      },
    ],

    keyContacts: [
      {
        role: 'Commercial Real Estate Broker',
        organization: 'CBRE, JLL, Cushman & Wakefield',
        purpose: 'Site sourcing and transaction negotiation',
      },
      {
        role: 'Land Use Attorney',
        organization: 'Local law firm with zoning expertise',
        purpose: 'PSA negotiation and entitlement strategy',
      },
      {
        role: 'Title Company',
        organization: 'First American, Chicago Title, Fidelity',
        purpose: 'Title insurance and escrow services',
      },
      {
        role: 'Land Surveyor',
        organization: 'Licensed professional land surveyor',
        purpose: 'ALTA survey and boundary determination',
      },
    ],

    estimatedCosts: {
      total: '$100,000 - $500,000 (excluding land cost)',
      breakdown: [
        { item: 'Legal fees (transaction)', cost: '$50,000 - $150,000' },
        { item: 'ALTA survey', cost: '$15,000 - $50,000' },
        { item: 'Title insurance', cost: '$10,000 - $100,000' },
        { item: 'Broker commission', cost: '1-3% of purchase price' },
        { item: 'Due diligence consultants', cost: '$25,000 - $100,000' },
      ],
      notes: 'Land costs vary dramatically by location - from $50K/acre rural to $2M+/acre prime markets',
    },

    timeline: {
      total: '2-4 months',
      phases: [
        { phase: 'LOI negotiation', duration: '1-2 weeks' },
        { phase: 'PSA negotiation', duration: '2-4 weeks' },
        { phase: 'Due diligence period', duration: '60-120 days' },
        { phase: 'Closing', duration: '2-4 weeks' },
      ],
      factors: [
        'Seller motivation and responsiveness',
        'Complexity of title issues',
        'Entitlement timeline requirements',
        'Financing requirements',
      ],
    },

    practicalTips: [
      'Always get title insurance - even small issues can become major problems',
      'Negotiate PSA before spending significant money on due diligence',
      'Include extension options in your contingency periods - things always take longer',
      'Build relationships with the seller - you may need their cooperation post-closing',
      'Document all verbal representations in writing',
      'Visit the site multiple times at different times of day',
      'Talk to neighboring property owners about site history',
      'Understand the sellers motivation - it affects negotiation dynamics',
      'Have backup sites identified in case primary falls through',
      'Consider whether seller will accept promissory note for portion of price',
    ],

    commonMistakes: [
      'Inadequate due diligence period - always need more time than expected',
      'Weak contingency language that seller can dispute',
      'Failing to verify utility availability before signing PSA',
      'Not recording memorandum of purchase agreement to protect position',
      'Underestimating entitlement timeline and complexity',
      'Skipping environmental due diligence on "clean looking" sites',
      'Not verifying seller actually owns what they claim to sell',
      'Ignoring access and easement requirements',
    ],

    faqs: [
      {
        question: 'Should I purchase or lease land for a data center?',
        answer: 'Purchase is generally preferred for data centers given the long-term nature of the investment and the difficulty of relocating. Ground leases can work but introduce landlord risk and may limit financing options. Consider purchase if you have adequate capital and plan to operate long-term.',
      },
      {
        question: 'How much earnest money is typical for data center land deals?',
        answer: 'Typically 1-5% of purchase price, with the amount often increasing ("going hard") at various milestones. Initial deposit is usually fully refundable during due diligence, then portions become non-refundable as contingencies are satisfied.',
      },
      {
        question: 'How long should my due diligence period be?',
        answer: 'Minimum 60 days for straightforward sites, 90-120 days is safer. If significant entitlement work is needed, negotiate 6-18 months with clear milestones. Always include extension options even if they cost additional fees.',
      },
      {
        question: 'What is an ALTA survey and why do I need one?',
        answer: 'An ALTA survey is a detailed land survey meeting American Land Title Association standards. It shows boundaries, easements, encroachments, and improvements. Required for title insurance extended coverage and essential for understanding exactly what you are buying.',
      },
      {
        question: 'Can I lock in a site while completing due diligence without buying it?',
        answer: 'Yes, through an option agreement or a purchase agreement with extended contingencies. Options typically cost 1-3% of purchase price but give you exclusive right to purchase for a defined period while you validate feasibility.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 2.2: Environmental Site Assessment
  // ============================================================================
  {
    id: 'us-dc-2-2',
    phase: 2,
    checkpoint: 2,
    title: 'Environmental Site Assessment',
    estimatedDuration: '4-8 weeks',

    overview: `Environmental due diligence is critical to understanding potential contamination liability and regulatory compliance requirements for your data center site. This checkpoint covers Phase I Environmental Site Assessments (ESAs), Phase II investigations when warranted, and strategies for managing environmental risk.

Under CERCLA (Superfund) and state environmental laws, property owners can be held strictly liable for contamination on their property regardless of who caused it. A properly conducted Phase I ESA provides "innocent landowner" or "bona fide prospective purchaser" defense that can protect you from Superfund liability for pre-existing contamination.

Beyond liability protection, environmental assessments identify operational constraints such as wetlands, endangered species habitat, or air quality restrictions that could affect facility design and permitting. Early identification of these issues allows time to develop mitigation strategies or pursue alternative sites if impacts are prohibitive.`,

    objectives: [
      'Conduct ASTM-compliant Phase I Environmental Site Assessment',
      'Identify recognized environmental conditions (RECs) requiring further investigation',
      'Complete Phase II subsurface investigation if RECs identified',
      'Establish innocent landowner defense for pre-existing contamination',
      'Identify wetlands, endangered species, or other ecological constraints',
      'Understand air quality and emissions permitting requirements',
      'Evaluate groundwater conditions and potential use restrictions',
      'Develop environmental risk mitigation strategy',
    ],

    requiredDocuments: [
      {
        name: 'Phase I Environmental Site Assessment',
        description: 'ASTM E1527-21 compliant assessment of recognized environmental conditions',
        required: true,
      },
      {
        name: 'Phase II Environmental Site Assessment',
        description: 'Subsurface investigation with soil and groundwater sampling if RECs identified',
        required: false,
      },
      {
        name: 'Wetland Delineation Report',
        description: 'Survey of jurisdictional wetlands and waters on or adjacent to site',
        required: false,
      },
      {
        name: 'Endangered Species Assessment',
        description: 'Evaluation of threatened or endangered species habitat on site',
        required: false,
      },
      {
        name: 'Historical Aerial Photographs',
        description: 'Aerial imagery showing historical site use and development',
        required: true,
      },
      {
        name: 'Environmental Lien Search',
        description: 'Search for recorded environmental liens or activity use limitations',
        required: true,
      },
    ],

    technicalStandards: [
      {
        title: 'ASTM E1527-21',
        version: '2021',
        reference: 'Standard Practice for Phase I Environmental Site Assessments',
        summary: 'Defines requirements for Phase I ESA to qualify for CERCLA liability protection',
      },
      {
        title: 'ASTM E1903-19',
        version: '2019',
        reference: 'Standard Practice for Phase II Environmental Site Assessments',
        summary: 'Guidance for subsurface investigation to evaluate recognized environmental conditions',
      },
      {
        title: 'CERCLA/Superfund',
        version: '42 U.S.C. §9601',
        reference: 'Comprehensive Environmental Response, Compensation, and Liability Act',
        summary: 'Federal law establishing liability framework for contaminated properties',
      },
      {
        title: 'EPA All Appropriate Inquiries Rule',
        version: '40 CFR Part 312',
        reference: 'Requirements for CERCLA liability protection',
        summary: 'Defines investigation requirements to qualify for innocent landowner defense',
      },
    ],

    risks: [
      {
        title: 'Undiscovered Contamination',
        description: 'Contamination not identified during Phase I could result in cleanup liability',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Use qualified, experienced environmental consultant',
          'Review historical records thoroughly',
          'Conduct Phase II if any RECs identified',
          'Obtain environmental insurance if residual risk',
        ],
      },
      {
        title: 'Wetland Impacts',
        description: 'Presence of jurisdictional wetlands could limit developable area or require mitigation',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Complete wetland delineation early in process',
          'Design site layout to avoid wetland impacts',
          'Budget for mitigation if impacts unavoidable',
          'Engage Army Corps of Engineers early',
        ],
      },
      {
        title: 'Air Quality Restrictions',
        description: 'Site location in non-attainment area could limit generator operations',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Verify attainment status for criteria pollutants',
          'Understand generator emission limits',
          'Consider Tier 4 generators if in non-attainment area',
          'Evaluate alternative backup power strategies',
        ],
      },
    ],

    detailedContent: `## Phase I Environmental Site Assessment

### Purpose and Scope

A Phase I ESA is a systematic review of a property's environmental condition to identify recognized environmental conditions (RECs) that may indicate contamination. The assessment includes:

**Records Review:**
- Historical aerial photographs and maps
- Fire insurance (Sanborn) maps
- City directories and building permits
- Environmental database searches (federal, state, tribal)
- Previous environmental reports for the property

**Site Reconnaissance:**
- Visual inspection of property and adjoining properties
- Identification of potential sources of contamination
- Observation of staining, stressed vegetation, or odors
- Documentation of current and historical uses

**Interviews:**
- Current and past owners and occupants
- Local government officials
- State environmental agency staff
- Neighboring property owners

### Recognized Environmental Conditions

Phase I ESAs categorize findings as:

**REC (Recognized Environmental Condition):**
The presence or likely presence of hazardous substances or petroleum products in, on, or at the property due to release or likely release.

**CREC (Controlled REC):**
A past release that has been addressed but with controls in place (deed restrictions, monitoring, etc.).

**HREC (Historical REC):**
A past release that has been addressed to regulatory standards with no controls required.

**De Minimis Condition:**
A condition that does not present a threat to human health or environment and would not be subject to enforcement action.

## Phase II Environmental Site Assessment

### When Required

Phase II investigation is warranted when:
- Phase I identifies RECs requiring further evaluation
- Historical uses suggest potential contamination
- Lender or investor requires additional assurance
- Regulatory agency requests investigation

### Investigation Scope

**Soil Investigation:**
- Soil borings at locations of concern
- Laboratory analysis for petroleum, metals, VOCs, SVOCs
- Comparison to applicable screening levels
- Delineation of contamination extent if found

**Groundwater Investigation:**
- Installation of monitoring wells
- Groundwater sampling and analysis
- Determination of flow direction
- Evaluation of potential receptors

**Other Testing:**
- Soil gas surveys for vapor intrusion
- Geophysical surveys for buried tanks
- Asbestos and lead paint surveys for existing buildings

### Cost Considerations

Phase II costs vary significantly based on:
- Number of borings and wells required
- Laboratory analysis parameters
- Site access constraints
- Need for health and safety protocols
- Regulatory oversight requirements

## Wetlands and Ecological Considerations

### Wetland Jurisdiction

Wetlands may be regulated under:
- Clean Water Act Section 404 (federal)
- State wetland protection laws
- Local wetland ordinances

**Determination Process:**
1. Desktop review of NWI maps and hydric soils
2. Field delineation by qualified wetland scientist
3. Jurisdictional determination by Army Corps of Engineers
4. Permit application if impacts proposed

### Mitigation Requirements

If wetland impacts unavoidable:
- Mitigation ratios typically 1:1 to 3:1
- On-site mitigation preferred by agencies
- Mitigation banking available in many areas
- Permitting timeline 6-18 months typical

### Endangered Species

Under Endangered Species Act:
- Consultation required if federal nexus exists
- Species surveys may be seasonally limited
- Habitat conservation plans may be required
- Timeline can extend significantly if issues found

## Air Quality Considerations

### Attainment Status

EPA designates areas as attainment or non-attainment for:
- Ozone
- Particulate Matter (PM2.5, PM10)
- Carbon Monoxide
- Nitrogen Dioxide
- Sulfur Dioxide
- Lead

Non-attainment areas have stricter permitting requirements for new emission sources including backup generators.

### Generator Emissions

Data center backup generators are significant emission sources:
- NOx and PM are primary pollutants of concern
- Tier 4 engines significantly reduce emissions
- Annual run-hour limits often imposed
- Emergency vs non-emergency classification matters`,

    stepByStep: [
      {
        step: 1,
        title: 'Select Environmental Consultant',
        description: 'Engage qualified environmental professional with data center experience',
        duration: '1 week',
        deliverables: ['Consultant proposal', 'Engagement letter'],
        tips: ['Verify E&O insurance coverage', 'Check references on similar projects'],
      },
      {
        step: 2,
        title: 'Initiate Phase I ESA',
        description: 'Authorize Phase I and provide available site documentation',
        duration: '3-4 weeks',
        deliverables: ['Phase I ESA report'],
      },
      {
        step: 3,
        title: 'Review Phase I Findings',
        description: 'Evaluate RECs identified and determine need for Phase II',
        duration: '1 week',
        deliverables: ['REC evaluation memo', 'Phase II scope if needed'],
      },
      {
        step: 4,
        title: 'Conduct Phase II Investigation',
        description: 'If warranted, complete subsurface investigation to evaluate RECs',
        duration: '3-6 weeks',
        deliverables: ['Phase II ESA report'],
      },
      {
        step: 5,
        title: 'Complete Wetland Delineation',
        description: 'Survey and delineate any wetlands on or adjacent to site',
        duration: '2-4 weeks',
        deliverables: ['Wetland delineation report'],
      },
      {
        step: 6,
        title: 'Evaluate Air Quality Requirements',
        description: 'Determine attainment status and generator permitting requirements',
        duration: '1-2 weeks',
        deliverables: ['Air quality assessment memo'],
      },
      {
        step: 7,
        title: 'Develop Risk Mitigation Strategy',
        description: 'Create plan to address identified environmental risks',
        duration: '1-2 weeks',
        deliverables: ['Environmental risk mitigation plan'],
      },
    ],

    keyContacts: [
      {
        role: 'Environmental Consultant',
        organization: 'ERM, Ramboll, Tetra Tech, Terracon',
        purpose: 'Phase I/II ESA, wetland delineation, air quality analysis',
      },
      {
        role: 'State Environmental Agency',
        organization: 'State DEQ/DEP',
        purpose: 'Regulatory guidance and file review',
      },
      {
        role: 'Army Corps of Engineers',
        organization: 'USACE District Office',
        purpose: 'Wetland jurisdiction and Section 404 permits',
      },
      {
        role: 'Environmental Attorney',
        organization: 'Specialized environmental law firm',
        purpose: 'Liability analysis and risk allocation',
      },
    ],

    estimatedCosts: {
      total: '$15,000 - $150,000+',
      breakdown: [
        { item: 'Phase I ESA', cost: '$3,000 - $6,000' },
        { item: 'Phase II ESA (if needed)', cost: '$15,000 - $100,000+' },
        { item: 'Wetland delineation', cost: '$5,000 - $15,000' },
        { item: 'Endangered species survey', cost: '$5,000 - $20,000' },
        { item: 'Environmental insurance', cost: 'Varies by risk' },
      ],
      notes: 'Phase II costs vary dramatically based on extent of investigation needed',
    },

    timeline: {
      total: '4-8 weeks (longer if Phase II needed)',
      phases: [
        { phase: 'Phase I ESA', duration: '3-4 weeks' },
        { phase: 'Phase I review and Phase II scoping', duration: '1 week' },
        { phase: 'Phase II investigation (if needed)', duration: '3-6 weeks' },
        { phase: 'Wetland/ecological studies', duration: '2-4 weeks (parallel)' },
      ],
      factors: [
        'Complexity of site history',
        'Whether Phase II is required',
        'Seasonal limitations on ecological surveys',
        'Agency response times',
      ],
    },

    practicalTips: [
      'Order Phase I as early as possible - it takes longer than you expect',
      'Use a consultant experienced in data center sites specifically',
      'Always get Phase II if Phase I identifies RECs - dont take the risk',
      'Check state voluntary cleanup programs that may limit future liability',
      'Environmental insurance can fill gaps in coverage',
      'Review all previous environmental reports for the property',
      'Talk to state regulators before buying if known contamination exists',
      'Factor wetland permit timeline into your project schedule',
      'Understand that Phase I reports expire after 180 days under CERCLA',
      'Keep original signed Phase I reports - they are legal documents',
    ],

    commonMistakes: [
      'Using cheapest consultant without verifying qualifications',
      'Not allowing adequate time for Phase I completion',
      'Skipping Phase II when RECs are identified to save money',
      'Failing to update Phase I if closing is delayed beyond 180 days',
      'Ignoring adjoining property conditions that could migrate',
      'Not verifying consultant carries adequate E&O insurance',
      'Assuming greenfield sites have no environmental issues',
      'Neglecting air quality analysis until permitting phase',
    ],

    faqs: [
      {
        question: 'What is the difference between Phase I and Phase II ESA?',
        answer: 'Phase I is a records review and site inspection that identifies potential contamination - it involves no soil or groundwater sampling. Phase II involves actual subsurface investigation with soil borings and groundwater monitoring wells to evaluate conditions identified in Phase I.',
      },
      {
        question: 'How long is a Phase I ESA valid?',
        answer: 'Under CERCLA, the Phase I must be conducted within 180 days of property acquisition. If closing is delayed, the report may need to be updated. The database search portion must be conducted within 180 days, and the site inspection and interviews within 1 year.',
      },
      {
        question: 'Do I need a Phase I ESA for greenfield agricultural land?',
        answer: 'Yes. Agricultural land often has issues including pesticide contamination, underground storage tanks for farm equipment fuel, and illegal dumping. A Phase I is essential for any property to establish CERCLA liability protection.',
      },
      {
        question: 'What happens if contamination is found?',
        answer: 'Options include: renegotiating purchase price, requiring seller to remediate before closing, obtaining environmental insurance, enrolling in state voluntary cleanup program, or walking away from the deal if contamination is too severe.',
      },
      {
        question: 'What is environmental insurance and do I need it?',
        answer: 'Environmental insurance covers cleanup costs and third-party claims for contamination. Its particularly valuable when Phase I identifies conditions but no Phase II is conducted, or when residual risk remains after investigation. Costs vary based on coverage and site risk.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 2.3: Geotechnical Investigation
  // ============================================================================
  {
    id: 'us-dc-2-3',
    phase: 2,
    checkpoint: 3,
    title: 'Geotechnical Investigation',
    estimatedDuration: '4-6 weeks',

    overview: `Geotechnical investigation provides critical information about subsurface soil and groundwater conditions that directly impact foundation design, construction costs, and long-term facility performance. Data centers have unique geotechnical requirements due to their heavy floor loads, vibration sensitivity, and critical infrastructure.

A comprehensive geotechnical program includes soil borings, laboratory testing, and engineering analysis to characterize soil bearing capacity, groundwater levels, seismic risk, and potential geologic hazards. This information informs foundation design decisions that can significantly impact project cost and schedule.

For data centers, particular attention is paid to soil conditions that could cause differential settlement under heavy equipment loads, vibration transmission from nearby sources, and groundwater conditions that could affect below-grade construction. Sites in seismic zones require additional analysis to ensure structures can withstand design-level earthquakes.`,

    objectives: [
      'Characterize subsurface soil and rock conditions across the site',
      'Determine soil bearing capacity for foundation design',
      'Identify groundwater levels and seasonal variations',
      'Evaluate seismic risk and design requirements',
      'Assess potential for settlement under heavy loads',
      'Identify geologic hazards (sinkholes, liquefaction, expansive soils)',
      'Provide foundation recommendations and alternatives',
      'Estimate earthwork quantities for site grading',
    ],

    requiredDocuments: [
      {
        name: 'Geotechnical Investigation Report',
        description: 'Comprehensive report with boring logs, lab results, and engineering recommendations',
        required: true,
      },
      {
        name: 'Boring Location Plan',
        description: 'Site plan showing boring locations and depths',
        required: true,
      },
      {
        name: 'Laboratory Test Results',
        description: 'Soil classification, strength testing, consolidation testing results',
        required: true,
      },
      {
        name: 'Seismic Hazard Analysis',
        description: 'Site-specific seismic design parameters if in seismic zone',
        required: false,
      },
      {
        name: 'Geologic Hazard Assessment',
        description: 'Evaluation of sinkholes, landslides, or other geologic hazards',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'ASCE 7',
        version: '2022',
        reference: 'Minimum Design Loads and Associated Criteria',
        summary: 'Defines seismic design categories and site classification requirements',
      },
      {
        title: 'IBC Chapter 18',
        version: '2021',
        reference: 'Soils and Foundations',
        summary: 'Building code requirements for geotechnical investigation and foundation design',
      },
      {
        title: 'ASTM D1586',
        version: '2018',
        reference: 'Standard Penetration Test (SPT)',
        summary: 'Standard method for soil sampling and penetration resistance testing',
      },
    ],

    risks: [
      {
        title: 'Poor Soil Conditions',
        description: 'Weak or compressible soils could require expensive deep foundations',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Complete geotechnical investigation before finalizing site selection',
          'Evaluate alternative foundation systems',
          'Budget contingency for soil improvement',
          'Consider ground improvement techniques',
        ],
      },
      {
        title: 'High Groundwater',
        description: 'Shallow groundwater complicates excavation and may require dewatering',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'Install groundwater monitoring wells',
          'Evaluate seasonal water level variations',
          'Design for hydrostatic pressure if below-grade construction',
          'Consider waterproofing requirements',
        ],
      },
      {
        title: 'Seismic Risk',
        description: 'Site in high seismic zone requires special design and construction measures',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Complete site-specific seismic hazard analysis',
          'Design to appropriate seismic category',
          'Consider seismic isolation for critical equipment',
          'Evaluate liquefaction potential',
        ],
      },
    ],

    detailedContent: `## Geotechnical Investigation Program

### Scope Development

Investigation scope depends on:
- Site size and building footprint
- Anticipated structural loads
- Geologic setting and known conditions
- Local code requirements
- Project phase (feasibility vs final design)

**Typical Boring Program:**
- Minimum one boring per 2,500-5,000 SF of building footprint
- Borings at anticipated column and wall locations
- Additional borings at critical equipment locations
- Depth to competent bearing stratum or 25-50 feet minimum

### Field Investigation Methods

**Standard Penetration Test (SPT):**
- Most common exploration method
- Provides soil samples and blow counts
- Correlates to soil strength properties
- Performed at regular intervals (typically 5 feet)

**Cone Penetration Test (CPT):**
- Continuous strength profile
- Faster than borings
- No soil samples obtained
- Good for stratigraphic profiling

**Rock Coring:**
- Required when rock is encountered
- Determines rock quality and strength
- Important for foundation in rock
- Core recovery and RQD documented

### Laboratory Testing

**Classification Tests:**
- Grain size analysis
- Atterberg limits
- Moisture content
- Unit weight

**Strength Tests:**
- Unconfined compression
- Triaxial compression
- Direct shear

**Consolidation Testing:**
- Settlement prediction
- Time rate of settlement
- Important for heavy floor loads

## Foundation Design Considerations

### Data Center Specific Requirements

**Heavy Floor Loads:**
- Server halls: 250-350 PSF typical
- Battery rooms: 400-500 PSF
- Generator areas: 500+ PSF
- Concentrated loads at rack locations

**Vibration Sensitivity:**
- Spinning disk storage sensitive to vibration
- Evaluate nearby vibration sources
- Consider isolation requirements
- Design foundations to minimize transmission

**Settlement Limits:**
- Total settlement typically limited to 1 inch
- Differential settlement limited to 1/2 inch over 50 feet
- More stringent for raised floor systems
- Critical for precision equipment

### Foundation Alternatives

**Spread Footings:**
- Suitable for competent bearing soils
- Most economical when conditions allow
- Requires adequate bearing capacity
- Settlement must be within limits

**Mat Foundation:**
- Distributes loads over large area
- Reduces bearing pressure
- Useful for variable soil conditions
- More expensive than spread footings

**Deep Foundations:**
- Required for weak or compressible soils
- Options include driven piles, drilled shafts
- Higher cost but reliable performance
- May be required by code in some conditions

**Ground Improvement:**
- Aggregate piers, stone columns
- Dynamic compaction
- Soil mixing
- Can make marginal sites viable

## Seismic Design Considerations

### Site Classification

ASCE 7 defines site classes A through F based on soil conditions:
- Class A: Hard rock
- Class B: Rock
- Class C: Dense soil/soft rock
- Class D: Stiff soil (default)
- Class E: Soft clay
- Class F: Special study required

Site class affects seismic design forces - softer soils amplify ground motion.

### Seismic Design Category

Based on:
- Site class
- Spectral response accelerations
- Building risk category

Data centers are typically Risk Category III or IV, resulting in higher design requirements.

### Special Considerations

**Liquefaction:**
- Loose, saturated sands can liquefy during earthquakes
- Causes loss of bearing capacity and settlement
- Mitigation through ground improvement or deep foundations

**Lateral Spreading:**
- Ground movement toward free face
- Common near water bodies
- Can damage utilities and foundations

**Slope Stability:**
- Seismic loading reduces stability
- Important for sites with significant topography`,

    stepByStep: [
      {
        step: 1,
        title: 'Select Geotechnical Engineer',
        description: 'Engage geotechnical firm with data center experience',
        duration: '1 week',
        deliverables: ['Proposal', 'Engagement letter'],
      },
      {
        step: 2,
        title: 'Develop Investigation Plan',
        description: 'Define boring locations, depths, and testing requirements',
        duration: '1 week',
        deliverables: ['Boring location plan', 'Investigation scope'],
      },
      {
        step: 3,
        title: 'Obtain Access and Permits',
        description: 'Coordinate site access and any required drilling permits',
        duration: '1-2 weeks',
        deliverables: ['Access agreement', 'Permits'],
      },
      {
        step: 4,
        title: 'Execute Field Investigation',
        description: 'Complete soil borings and field testing',
        duration: '1-2 weeks',
        deliverables: ['Field boring logs', 'Soil samples'],
      },
      {
        step: 5,
        title: 'Laboratory Testing',
        description: 'Complete soil classification and strength testing',
        duration: '2-3 weeks',
        deliverables: ['Laboratory test results'],
      },
      {
        step: 6,
        title: 'Engineering Analysis',
        description: 'Analyze data and develop recommendations',
        duration: '1-2 weeks',
        deliverables: ['Draft geotechnical report'],
      },
      {
        step: 7,
        title: 'Report and Design Coordination',
        description: 'Finalize report and coordinate with structural engineer',
        duration: '1 week',
        deliverables: ['Final geotechnical report'],
      },
    ],

    keyContacts: [
      {
        role: 'Geotechnical Engineer',
        organization: 'Terracon, Kleinfelder, Schnabel, GEI',
        purpose: 'Subsurface investigation and foundation recommendations',
      },
      {
        role: 'Structural Engineer',
        organization: 'Design team structural consultant',
        purpose: 'Foundation design based on geotechnical recommendations',
      },
      {
        role: 'Drilling Contractor',
        organization: 'Licensed drilling contractor',
        purpose: 'Execute boring program per geotechnical specifications',
      },
    ],

    estimatedCosts: {
      total: '$25,000 - $100,000',
      breakdown: [
        { item: 'Soil borings (per boring)', cost: '$1,500 - $3,000' },
        { item: 'Laboratory testing', cost: '$5,000 - $15,000' },
        { item: 'Engineering and reporting', cost: '$10,000 - $30,000' },
        { item: 'Seismic hazard analysis (if required)', cost: '$5,000 - $15,000' },
        { item: 'Groundwater monitoring', cost: '$3,000 - $10,000' },
      ],
      notes: 'Costs depend on number of borings, site access, and complexity of conditions',
    },

    timeline: {
      total: '4-6 weeks',
      phases: [
        { phase: 'Scoping and mobilization', duration: '1-2 weeks' },
        { phase: 'Field investigation', duration: '1-2 weeks' },
        { phase: 'Laboratory testing', duration: '2-3 weeks' },
        { phase: 'Analysis and reporting', duration: '1-2 weeks' },
      ],
      factors: [
        'Site access and drilling permits',
        'Weather conditions',
        'Laboratory turnaround time',
        'Complexity of subsurface conditions',
      ],
    },

    practicalTips: [
      'Get geotechnical report early - it drives foundation design and cost',
      'Share preliminary building loads with geotechnical engineer',
      'Include boring locations at critical equipment areas',
      'Install groundwater monitoring wells during investigation',
      'Consider phased investigation if site is large or variable',
      'Ask about ground improvement options if soils are marginal',
      'Review local geologic maps and nearby project reports',
      'Plan investigation to support both design and construction phases',
    ],

    commonMistakes: [
      'Insufficient boring density for large building footprints',
      'Not extending borings deep enough for settlement analysis',
      'Ignoring seasonal groundwater variations',
      'Underestimating data center floor loads in design criteria',
      'Not coordinating boring locations with structural layout',
      'Waiting until design phase to complete investigation',
      'Ignoring vibration considerations in geotechnical scope',
    ],

    faqs: [
      {
        question: 'How many soil borings do I need for a data center site?',
        answer: 'Typically one boring per 2,500-5,000 SF of building footprint, plus additional borings at critical equipment locations. For a 100,000 SF building, expect 20-40 borings minimum. More may be needed for variable conditions.',
      },
      {
        question: 'What if the geotechnical report recommends deep foundations?',
        answer: 'Deep foundations (piles or drilled shafts) add $15-40 per SF to foundation costs. Evaluate whether ground improvement could allow spread footings at lower cost. Get structural engineer involved early to optimize design.',
      },
      {
        question: 'How does seismic design affect data center costs?',
        answer: 'Sites in Seismic Design Category D or higher may add 5-15% to structural costs. Equipment anchorage and bracing requirements also increase. Consider these costs when comparing sites in different seismic zones.',
      },
      {
        question: 'Can I use a geotechnical report from a previous project on the site?',
        answer: 'Possibly for preliminary planning, but you will need site-specific investigation for your building locations. Existing reports help understand conditions but dont substitute for new investigation at your building footprint.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 2.4: Zoning & Land Use Verification
  // ============================================================================
  {
    id: 'us-dc-2-4',
    phase: 2,
    checkpoint: 4,
    title: 'Zoning & Land Use Verification',
    estimatedDuration: '2-4 weeks (verification), 6-18 months (entitlement)',

    overview: `Zoning and land use verification confirms that your intended data center use is permitted on the site and identifies any approvals or variances required before development can proceed. This checkpoint is critical because zoning limitations can fundamentally affect project feasibility, timeline, and cost.

Data centers are classified differently across jurisdictions - some treat them as warehouses or light industrial, others as utilities or technology uses requiring special permits. Understanding the specific zoning classification and applicable development standards is essential before committing to a site.

Beyond use permissions, zoning codes regulate building height, setbacks, lot coverage, parking, landscaping, noise, and visual screening - all of which affect site layout and design. Many jurisdictions are updating their codes specifically for data centers, creating both opportunities and challenges for developers.`,

    objectives: [
      'Verify data center use is permitted in current zoning district',
      'Identify required approvals (by-right, conditional use, variance, rezoning)',
      'Understand applicable development standards and limitations',
      'Assess timeline and risk for any required entitlements',
      'Identify community concerns and opposition potential',
      'Evaluate need for development agreements or incentives',
      'Coordinate with economic development agencies',
      'Develop entitlement strategy and timeline',
    ],

    requiredDocuments: [
      {
        name: 'Zoning Verification Letter',
        description: 'Official confirmation of zoning district and permitted uses',
        required: true,
      },
      {
        name: 'Zoning Code Analysis',
        description: 'Detailed review of applicable development standards',
        required: true,
      },
      {
        name: 'Comprehensive Plan Review',
        description: 'Analysis of future land use designation and consistency',
        required: true,
      },
      {
        name: 'Conditional Use Application',
        description: 'Application for conditional or special use permit if required',
        required: false,
      },
      {
        name: 'Site Plan Application',
        description: 'Detailed site plan for planning commission review',
        required: false,
      },
      {
        name: 'Variance Application',
        description: 'Request for relief from specific code requirements',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'Local Zoning Ordinance',
        version: 'Current',
        reference: 'Varies by jurisdiction',
        summary: 'Defines permitted uses, development standards, and approval processes',
      },
      {
        title: 'Comprehensive Plan/General Plan',
        version: 'Current',
        reference: 'Varies by jurisdiction',
        summary: 'Long-range planning document guiding land use decisions',
      },
    ],

    risks: [
      {
        title: 'Use Not Permitted',
        description: 'Data center use may require rezoning or be prohibited entirely',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Verify zoning before signing PSA',
          'Include entitlement contingency in purchase agreement',
          'Engage land use counsel early',
          'Consider alternative sites if entitlement risk is high',
        ],
      },
      {
        title: 'Community Opposition',
        description: 'Neighbors or advocacy groups may oppose the project',
        likelihood: 'high',
        impact: 'high',
        mitigations: [
          'Engage community early and proactively',
          'Address concerns about noise, traffic, and visual impact',
          'Consider community benefits agreements',
          'Work with economic development agency as ally',
        ],
      },
      {
        title: 'Extended Approval Timeline',
        description: 'Entitlement process takes longer than anticipated',
        likelihood: 'high',
        impact: 'medium',
        mitigations: [
          'Build realistic timeline with local counsel input',
          'Submit complete applications to avoid delays',
          'Attend planning meetings before your hearing',
          'Maintain good relationships with staff',
        ],
      },
    ],

    detailedContent: `## Zoning Classifications for Data Centers

### Common Classifications

Data centers may be classified under various categories:
- **Light Industrial (M-1, I-1)**: Often allows data centers by-right
- **Heavy Industrial (M-2, I-2)**: Usually permits data centers
- **Technology/Research Park**: May require specific approval
- **Commercial/Office**: May allow with conditional use permit
- **Utility**: Some jurisdictions classify data centers as utilities

### Development Standards

Key standards affecting data centers:
- **Height limits**: May restrict building or equipment height
- **Setbacks**: Distance from property lines
- **Lot coverage**: Maximum percentage of impervious surface
- **Floor Area Ratio (FAR)**: Building area relative to lot size
- **Parking**: Usually lower than standard industrial
- **Landscaping**: Screening and buffer requirements
- **Noise**: Decibel limits at property line

## Approval Processes

### By-Right Development

If data center is permitted use:
- Administrative site plan review
- Building permit application
- Timeline: 2-6 months typically
- Lowest risk path

### Conditional/Special Use Permit

If data center requires conditional approval:
- Planning commission and/or city council hearing
- Public notice and comment period
- Staff report with recommendation
- Conditions of approval common
- Timeline: 4-12 months
- Moderate risk

### Rezoning

If property must be rezoned:
- Comprehensive plan amendment may be required
- Multiple public hearings
- Political considerations significant
- Timeline: 6-18 months
- Higher risk

### Variance

If relief from specific standard needed:
- Board of appeals or planning commission
- Must demonstrate hardship
- Use variances generally harder than dimensional
- May be combined with other approvals

## Community Engagement Strategy

### Common Concerns

Communities often raise concerns about:
- **Noise**: Generator testing, cooling equipment
- **Traffic**: Construction and operations
- **Visual impact**: Building scale, equipment screening
- **Water use**: Cooling water consumption
- **Economic benefit**: Jobs, tax revenue
- **Environmental**: Energy use, sustainability

### Engagement Approach

**Pre-Application:**
- Meet with immediate neighbors
- Present to community groups
- Brief elected officials
- Identify and address concerns early

**During Application:**
- Attend community meetings
- Respond to questions promptly
- Offer site visits
- Commit to mitigation measures

**Community Benefits:**
- Local hiring commitments
- Infrastructure improvements
- Community donations
- Tax revenue sharing

## Special Considerations

### State Data Center Incentive Programs

Many states offer incentives:
- Sales tax exemptions on equipment
- Property tax abatements
- Utility rate reductions
- Expedited permitting

Requirements often include:
- Minimum capital investment
- Job creation commitments
- Wage requirements
- Local content provisions

### Development Agreements

For large projects, consider:
- Vesting of entitlements
- Fee certainty
- Infrastructure commitments
- Timeline guarantees
- Incentive packages`,

    stepByStep: [
      {
        step: 1,
        title: 'Obtain Zoning Verification',
        description: 'Request official zoning verification letter from planning department',
        duration: '1-2 weeks',
        deliverables: ['Zoning verification letter'],
      },
      {
        step: 2,
        title: 'Analyze Development Standards',
        description: 'Review applicable code sections with land use counsel',
        duration: '1-2 weeks',
        deliverables: ['Zoning analysis memo'],
      },
      {
        step: 3,
        title: 'Meet with Planning Staff',
        description: 'Pre-application meeting to discuss requirements and process',
        duration: '1-2 weeks',
        deliverables: ['Meeting notes', 'Application checklist'],
      },
      {
        step: 4,
        title: 'Develop Entitlement Strategy',
        description: 'Define approval path, timeline, and community engagement approach',
        duration: '1-2 weeks',
        deliverables: ['Entitlement strategy memo'],
      },
      {
        step: 5,
        title: 'Engage Community Stakeholders',
        description: 'Meet with neighbors, community groups, and elected officials',
        duration: '2-4 weeks',
        deliverables: ['Community outreach summary'],
      },
      {
        step: 6,
        title: 'Prepare and Submit Applications',
        description: 'Complete application packages with required documents',
        duration: '2-4 weeks',
        deliverables: ['Submitted applications'],
      },
      {
        step: 7,
        title: 'Navigate Approval Process',
        description: 'Respond to staff comments, attend hearings, obtain approvals',
        duration: '3-12 months',
        deliverables: ['Approved entitlements'],
      },
    ],

    keyContacts: [
      {
        role: 'Land Use Attorney',
        organization: 'Local firm with zoning expertise',
        purpose: 'Code analysis, application preparation, hearing representation',
      },
      {
        role: 'Planning Department',
        organization: 'City/County planning staff',
        purpose: 'Application review and staff recommendations',
      },
      {
        role: 'Economic Development Agency',
        organization: 'State/Local EDC',
        purpose: 'Incentives and political support',
      },
      {
        role: 'Community Relations Consultant',
        organization: 'Local government affairs firm',
        purpose: 'Community engagement and political strategy',
      },
    ],

    estimatedCosts: {
      total: '$50,000 - $300,000+',
      breakdown: [
        { item: 'Land use attorney', cost: '$30,000 - $150,000' },
        { item: 'Application fees', cost: '$5,000 - $50,000' },
        { item: 'Traffic study', cost: '$15,000 - $40,000' },
        { item: 'Environmental impact analysis', cost: '$20,000 - $100,000' },
        { item: 'Community outreach', cost: '$10,000 - $50,000' },
      ],
      notes: 'Costs vary dramatically based on approval complexity and opposition',
    },

    timeline: {
      total: '2-4 weeks (verification) to 6-18 months (full entitlement)',
      phases: [
        { phase: 'Zoning verification and analysis', duration: '2-4 weeks' },
        { phase: 'Pre-application meetings', duration: '2-4 weeks' },
        { phase: 'Application preparation', duration: '4-8 weeks' },
        { phase: 'Staff review', duration: '2-4 months' },
        { phase: 'Public hearings', duration: '1-3 months' },
      ],
      factors: [
        'Current zoning vs required zoning',
        'Level of discretionary approval required',
        'Community support or opposition',
        'Staff capacity and workload',
      ],
    },

    practicalTips: [
      'Verify zoning before making any offers - it determines feasibility',
      'Build relationships with planning staff - they influence outcomes',
      'Engage community early and often - surprises create opposition',
      'Be generous with community benefits - they smooth approvals',
      'Hire local land use counsel - relationships matter',
      'Attend planning meetings before your hearing - learn the dynamics',
      'Over-prepare for public hearings - you only get one chance',
      'Document all staff guidance in writing',
      'Consider design changes that address community concerns',
      'Budget for extended timeline - approvals always take longer',
    ],

    commonMistakes: [
      'Assuming industrial zoning permits data centers without verification',
      'Underestimating time required for discretionary approvals',
      'Ignoring community concerns until opposition organizes',
      'Submitting incomplete applications that get rejected',
      'Not engaging economic development agency as ally',
      'Failing to address noise and visual impact proactively',
      'Relying solely on legal rights without political strategy',
      'Not including adequate contingency period in PSA',
    ],

    faqs: [
      {
        question: 'How do I know if data centers are permitted in a zoning district?',
        answer: 'Request a zoning verification letter from the planning department and review the zoning ordinance for your districts use table. Data centers may be listed as such, or classified under computing, technology, warehouse, or utility uses depending on jurisdiction.',
      },
      {
        question: 'What is a conditional use permit and how long does it take?',
        answer: 'A conditional use permit (also called special use) allows uses not permitted by-right but appropriate with conditions. It typically requires planning commission approval with public notice. Timeline is usually 4-12 months depending on jurisdiction and complexity.',
      },
      {
        question: 'How can I speed up the entitlement process?',
        answer: 'Submit complete applications, respond quickly to staff comments, engage community proactively, work with economic development agency, hire experienced local counsel, and consider voluntary commitments that address staff concerns.',
      },
      {
        question: 'What if neighbors oppose my data center project?',
        answer: 'Engage them early to understand concerns. Address noise, traffic, and visual impacts through design. Offer community benefits. Work with economic development agency to emphasize jobs and tax revenue. Consider a community benefits agreement.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 2.5: Title & Legal Due Diligence
  // ============================================================================
  {
    id: 'us-dc-2-5',
    phase: 2,
    checkpoint: 5,
    title: 'Title & Legal Due Diligence',
    estimatedDuration: '3-4 weeks',

    overview: `Title and legal due diligence ensures you will receive clear, marketable title to the property and identifies any legal restrictions that could affect development or operations. This checkpoint covers reviewing title commitments, resolving exceptions, understanding easements and encumbrances, and ensuring all legal requirements for development are satisfied.

Beyond clear title, legal due diligence examines existing contracts affecting the property (leases, service contracts, licenses), compliance with covenants and restrictions, and any pending or threatened litigation. For data centers, particular attention is paid to utility easements, access rights, and any use restrictions that could limit operations.

Coordination with title insurance underwriters is critical to ensure adequate coverage for your investment. Extended coverage policies provide protection against many issues not covered by standard policies and are essential for commercial development projects.`,

    objectives: [
      'Review title commitment and identify all exceptions',
      'Analyze impact of easements on development plans',
      'Resolve or insure over title defects',
      'Verify legal access to public roads',
      'Review and assign existing contracts affecting property',
      'Confirm compliance with CC&Rs and deed restrictions',
      'Identify any litigation affecting title',
      'Obtain title insurance with extended coverage',
    ],

    requiredDocuments: [
      {
        name: 'Title Commitment',
        description: 'Preliminary title report with Schedule B exceptions',
        required: true,
      },
      {
        name: 'Copies of All Exceptions',
        description: 'Recorded documents for each Schedule B exception',
        required: true,
      },
      {
        name: 'ALTA Survey',
        description: 'Survey certified to title company showing encroachments and easements',
        required: true,
      },
      {
        name: 'Legal Access Opinion',
        description: 'Attorney opinion confirming legal access to public road',
        required: true,
      },
      {
        name: 'Title Insurance Policy',
        description: 'Owners policy with extended coverage endorsements',
        required: true,
      },
      {
        name: 'Contract Assignment Agreements',
        description: 'Assignment of leases, service contracts, warranties',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'ALTA Title Insurance Standards',
        version: 'Current',
        reference: 'American Land Title Association',
        summary: 'Defines standard coverage, endorsements, and policy forms',
      },
      {
        title: 'ALTA Survey Standards',
        version: '2021',
        reference: 'ALTA/NSPS Minimum Standard Detail Requirements',
        summary: 'Survey requirements for title insurance purposes',
      },
    ],

    risks: [
      {
        title: 'Undisclosed Easements',
        description: 'Easements not shown on title could affect building location',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Order comprehensive title search including unrecorded matters',
          'Require ALTA survey showing all visible evidence of easements',
          'Verify utility locations with each provider',
          'Obtain title insurance coverage for survey matters',
        ],
      },
      {
        title: 'Access Issues',
        description: 'Property may lack legal access to public road',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Obtain legal opinion on access',
          'Verify access easements are perpetual and assignable',
          'Confirm access roads can accommodate construction traffic',
          'Obtain access title insurance endorsement',
        ],
      },
      {
        title: 'Use Restrictions',
        description: 'CC&Rs or deed restrictions may limit data center use',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Review all recorded restrictions carefully',
          'Obtain estoppel certificates from HOA if applicable',
          'Negotiate restriction modifications if needed',
          'Verify data center use is not prohibited',
        ],
      },
    ],

    detailedContent: `## Title Review Process

### Title Commitment Components

**Schedule A:**
- Property description
- Current owner
- Amount of coverage
- Type of policy

**Schedule B-I (Requirements):**
- Items that must be satisfied before policy issues
- Payment of taxes
- Recording of deed
- Release of mortgages

**Schedule B-II (Exceptions):**
- Matters excluded from coverage
- Easements and rights-of-way
- Covenants and restrictions
- Mineral rights
- Survey matters (unless extended coverage)

### Common Title Exceptions

**Standard Exceptions:**
- Rights of parties in possession
- Survey matters
- Mechanic's liens
- Taxes not yet due

**Specific Exceptions:**
- Recorded easements
- CC&Rs
- Prior deeds of trust
- Pending litigation
- Judgments and liens

### Extended Coverage

Standard policies exclude many important matters. Extended coverage (ALTA Owner's Policy) includes:
- Rights of parties in possession
- Survey matters
- Mechanic's liens not of record
- Taxes not yet due
- Mining claims

## Easement Analysis

### Types of Easements

**Utility Easements:**
- Electric transmission and distribution
- Gas pipelines
- Water and sewer lines
- Telecommunications conduits
- Storm drainage

**Access Easements:**
- Ingress and egress rights
- Shared driveways
- Emergency access

**Conservation Easements:**
- Environmental restrictions
- Development limitations
- May significantly restrict use

### Impact Assessment

For each easement, determine:
- Location relative to proposed improvements
- Width and extent of rights granted
- Whether it can be relocated
- Impact on site layout and design
- Cost to work around or relocate

### Easement Relocation

If easement conflicts with development:
- Contact easement holder to negotiate
- Offer equivalent alternative location
- Pay relocation costs
- Document agreement in recorded instrument
- Obtain title insurance coverage

## Access Verification

### Legal Access Requirements

Property must have:
- Legal right to access public road
- Physical ability to reach property
- Access suitable for intended use
- Rights that run with the land

### Access Analysis

Verify:
- Chain of title for access rights
- Width adequate for trucks and emergency vehicles
- No restrictions on commercial use
- Rights are perpetual (not just during sellers ownership)
- Rights are assignable to successors

### Access Improvements

May need to:
- Upgrade private roads to support construction
- Obtain road maintenance agreements
- Arrange shared cost for road improvements
- Coordinate with other users

## Contract Review

### Existing Contracts

Review and address:
- Existing leases (tenant rights)
- Service contracts (maintenance, security)
- Utility contracts
- Equipment leases
- License agreements

### Assignment Process

For contracts to be assumed:
- Review assignment provisions
- Obtain consent if required
- Execute assignment agreement
- Notify counterparty
- Update contract records`,

    stepByStep: [
      {
        step: 1,
        title: 'Order Title Commitment',
        description: 'Request title commitment with copies of all exceptions',
        duration: '1-2 weeks',
        deliverables: ['Title commitment', 'Exception documents'],
      },
      {
        step: 2,
        title: 'Review Schedule B Exceptions',
        description: 'Analyze each exception for impact on development',
        duration: '1 week',
        deliverables: ['Exception analysis memo'],
      },
      {
        step: 3,
        title: 'Coordinate with ALTA Survey',
        description: 'Ensure survey shows all easements and encroachments',
        duration: '2-3 weeks (parallel)',
        deliverables: ['ALTA survey with title certification'],
      },
      {
        step: 4,
        title: 'Verify Legal Access',
        description: 'Confirm adequate legal access to public road',
        duration: '1 week',
        deliverables: ['Access verification memo'],
      },
      {
        step: 5,
        title: 'Resolve Title Issues',
        description: 'Clear objectionable exceptions or negotiate solutions',
        duration: '2-4 weeks',
        deliverables: ['Title curative documents'],
      },
      {
        step: 6,
        title: 'Review Existing Contracts',
        description: 'Analyze contracts affecting property for assignment',
        duration: '1-2 weeks',
        deliverables: ['Contract review memo', 'Assignment agreements'],
      },
      {
        step: 7,
        title: 'Obtain Title Insurance',
        description: 'Secure owners policy with extended coverage',
        duration: 'At closing',
        deliverables: ['Title insurance policy'],
      },
    ],

    keyContacts: [
      {
        role: 'Title Company',
        organization: 'First American, Chicago Title, Fidelity',
        purpose: 'Title search, commitment, insurance',
      },
      {
        role: 'Real Estate Attorney',
        organization: 'Transaction counsel',
        purpose: 'Exception analysis, contract review',
      },
      {
        role: 'Land Surveyor',
        organization: 'Licensed professional surveyor',
        purpose: 'ALTA survey preparation and certification',
      },
      {
        role: 'Utility Companies',
        organization: 'Electric, gas, water, telecom providers',
        purpose: 'Easement verification and relocation',
      },
    ],

    estimatedCosts: {
      total: '$25,000 - $150,000',
      breakdown: [
        { item: 'Title search and commitment', cost: '$2,000 - $5,000' },
        { item: 'Title insurance premium', cost: '0.5-1.0% of purchase price' },
        { item: 'ALTA survey', cost: '$15,000 - $50,000' },
        { item: 'Legal fees (title review)', cost: '$5,000 - $25,000' },
        { item: 'Easement relocation (if needed)', cost: '$10,000 - $100,000+' },
      ],
      notes: 'Title insurance premium is one-time cost based on coverage amount',
    },

    timeline: {
      total: '3-4 weeks',
      phases: [
        { phase: 'Title commitment', duration: '1-2 weeks' },
        { phase: 'Exception review', duration: '1 week' },
        { phase: 'Issue resolution', duration: '1-3 weeks' },
        { phase: 'Policy issuance', duration: 'At closing' },
      ],
      factors: [
        'Complexity of title history',
        'Number and nature of exceptions',
        'Cooperation of third parties',
        'Availability of title curative documents',
      ],
    },

    practicalTips: [
      'Order title early - complex issues take time to resolve',
      'Get copies of all exception documents - dont just rely on descriptions',
      'Have attorney review title, not just title company',
      'Verify utility easement locations match actual utility locations',
      'Dont assume recorded easements are where the survey shows them',
      'Get estoppel certificates from any HOA or association',
      'Consider title insurance as investment protection, not just requirement',
      'Document any verbal representations about title in writing',
    ],

    commonMistakes: [
      'Accepting title commitment without reviewing exception documents',
      'Assuming standard exceptions dont matter',
      'Not verifying access rights before closing',
      'Underestimating time to resolve title curative matters',
      'Failing to get extended coverage title insurance',
      'Ignoring easements that might conflict with development',
      'Not reviewing existing contracts until after closing',
      'Assuming title insurance covers everything',
    ],

    faqs: [
      {
        question: 'What is the difference between standard and extended title coverage?',
        answer: 'Standard coverage protects against defects in the chain of title. Extended coverage (ALTA policy) also covers survey matters, rights of parties in possession, mechanic liens, and other matters typically excluded. Extended coverage costs slightly more but is essential for development properties.',
      },
      {
        question: 'What are Schedule B exceptions and do they matter?',
        answer: 'Schedule B exceptions are matters excluded from title insurance coverage - typically easements, restrictions, and other recorded matters. They absolutely matter. An easement across your building pad could derail your project. Always review each exception carefully.',
      },
      {
        question: 'Can title issues prevent closing?',
        answer: 'Yes. Serious title defects that cannot be resolved or insured over can prevent closing. This is why adequate due diligence period is essential. If you discover a fatal title flaw, your purchase agreement contingency should allow you to terminate.',
      },
      {
        question: 'How do I handle utility easements that cross my building site?',
        answer: 'Options include: designing around the easement, negotiating relocation with the utility company (at your cost), or obtaining a vacation of the easement if the utility is willing. Always verify actual utility location matches recorded easement before planning relocation.',
      },
    ],
  },
];

export default PHASE_2_CHECKPOINTS;
