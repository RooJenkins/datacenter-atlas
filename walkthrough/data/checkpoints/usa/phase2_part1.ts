/**
 * USA Phase 2: Site Control & Due Diligence - Part 1 (Checkpoints 2.1-2.2)
 * Contains USA-specific regulatory content including CFIUS, CERCLA, RCRA, ESA, CWA
 */

import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_2_CHECKPOINTS_PART1: WalkthroughCheckpoint[] = [
  // ============================================================================
  // Checkpoint 2.1: Land Acquisition Strategy (USA-Specific)
  // ============================================================================
  {
    id: 'usa-dc-2-1',
    phase: 2,
    checkpoint: 1,
    title: 'Land Acquisition Strategy',
    region: 'USA',
    estimatedDuration: '2-4 months',

    overview: `Site acquisition for data centers in the United States requires navigating federal regulations, state laws, and local ordinances that govern property transactions, foreign ownership, environmental compliance, and historic preservation. This checkpoint covers evaluating acquisition structures while ensuring compliance with CFIUS/FIRRMA foreign ownership restrictions, understanding eminent domain risks, and satisfying federal historic preservation requirements under Section 106 of the National Historic Preservation Act (NHPA) and the Native American Graves Protection and Repatriation Act (NAGPRA).

The optimal acquisition strategy must balance capital efficiency with regulatory compliance and risk mitigation. Foreign investors must navigate Committee on Foreign Investment in the United States (CFIUS) review processes under the Foreign Investment Risk Review Modernization Act (FIRRMA), which designates data centers near sensitive government and military installations as critical infrastructure requiring mandatory declarations. Sites with archaeological or historic significance trigger Section 106 consultation processes that can extend timelines by 6-18 months.

Key considerations include structuring transactions to minimize CFIUS risk, conducting Phase I Cultural Resources Assessments to identify NHPA and NAGPRA issues early, securing adequate contingency periods for federal and state regulatory approvals, and understanding state-specific eminent domain protections that vary significantly across jurisdictions. Working with experienced land use attorneys and environmental consultants familiar with federal compliance requirements is essential for data center acquisitions in the United States.`,

    objectives: [
      'Evaluate acquisition structure while ensuring CFIUS/FIRRMA compliance for foreign investors',
      'Conduct preliminary NHPA Section 106 and NAGPRA screening to identify cultural resources',
      'Assess eminent domain risk under federal and state constitutional protections',
      'Negotiate purchase agreement with federal regulatory contingencies and extended due diligence',
      'Structure financing that accommodates CFIUS mandatory declarations and federal approval timelines',
      'Identify tribal consultation requirements under NAGPRA and state historic preservation laws',
    ],

    requiredDocuments: [
      {
        name: 'Letter of Intent (LOI)',
        description: 'Non-binding term sheet with CFIUS and Section 106 contingency provisions',
        required: true,
      },
      {
        name: 'Purchase and Sale Agreement (PSA)',
        description: 'Contract with contingencies for CFIUS approval, NHPA compliance, and environmental clearances',
        required: true,
      },
      {
        name: 'Title Commitment with Federal Lien Search',
        description: 'Title report including federal tax liens, CERCLA liens, and environmental use restrictions',
        required: true,
      },
      {
        name: 'ALTA Survey',
        description: 'Boundary survey meeting ALTA/NSPS 2021 standards showing federal easements and rights-of-way',
        required: true,
      },
      {
        name: 'CFIUS Voluntary Notice or Mandatory Declaration',
        description: 'Filing with Committee on Foreign Investment if foreign ownership involvement',
        required: false,
      },
      {
        name: 'Phase I Cultural Resources Assessment',
        description: 'Archaeological survey for NHPA Section 106 and NAGPRA compliance',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'CFIUS Foreign Investment Risk Review Modernization Act (FIRRMA)',
        version: '2018',
        reference: '50 U.S.C. § 4565',
        summary: 'Expanded CFIUS jurisdiction over foreign investments in critical infrastructure including data centers near sensitive sites. Requires mandatory declarations for covered transactions.',
        url: 'https://home.treasury.gov/policy-issues/international/the-committee-on-foreign-investment-in-the-united-states-cfius',
      },
      {
        title: 'National Historic Preservation Act Section 106',
        version: '54 U.S.C. § 306108',
        reference: '36 CFR Part 800',
        summary: 'Requires federal agencies to consider effects of undertakings on historic properties. Applies to data centers requiring federal permits, licenses, or funding.',
        url: 'https://www.achp.gov/digital-library-section-106-landing/section-106-regulations-36-cfr-part-800',
      },
      {
        title: 'Native American Graves Protection and Repatriation Act (NAGPRA)',
        version: '25 U.S.C. § 3001-3013',
        reference: '43 CFR Part 10',
        summary: 'Protects Native American cultural items and burial sites. Requires consultation with tribes if cultural resources discovered on federal or tribal lands.',
        url: 'https://www.nps.gov/subjects/nagpra/index.htm',
      },
    ],

    risks: [
      {
        title: 'CFIUS Review and Rejection',
        description: 'Foreign investment in data centers near military bases, intelligence facilities, or critical infrastructure may face CFIUS review, mitigation requirements, or outright prohibition under FIRRMA',
        likelihood: 'high',
        impact: 'critical',
        mitigations: [
          'Conduct preliminary CFIUS risk assessment before LOI for sites within 100 miles of military installations',
          'Structure investment through domestic entities or minority positions to avoid covered transaction thresholds',
          'Prepare voluntary notice to CFIUS early in due diligence to obtain safe harbor approval',
          'Engage CFIUS specialized counsel with data center infrastructure experience',
          'Allow 75-90 day timeline for CFIUS mandatory declaration review in transaction schedule',
        ],
      },
      {
        title: 'Section 106 Historic Preservation Delays',
        description: 'Discovery of archaeological sites or historic structures triggers Section 106 consultation process requiring State Historic Preservation Officer (SHPO) and tribal consultation, potentially delaying project 6-18 months',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Order Phase I Cultural Resources Assessment during due diligence period',
          'Review National Register of Historic Places and state archaeological databases early',
          'Engage consulting parties (SHPO, tribes, preservation groups) proactively if resources identified',
          'Design site layout to avoid impacts to identified historic properties where possible',
          'Budget for archaeological data recovery or mitigation if avoidance not feasible',
        ],
      },
      {
        title: 'Eminent Domain and Condemnation Risk',
        description: 'State or local government may exercise eminent domain for public use, though data centers increasingly recognized as economic development qualifying for protections under state statutes',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Verify state constitutional and statutory protections against eminent domain for private economic development',
          'Negotiate development agreements with cities providing anti-condemnation covenants',
          'Obtain political commitments from local officials supporting project as economic priority',
          'Structure investment incentives (tax abatements, job creation) creating stakeholder support',
          'Consider title insurance endorsements for eminent domain coverage where available',
        ],
      },
    ],

    regulatoryReferences: [
      {
        name: 'Committee on Foreign Investment in the United States (CFIUS)',
        type: 'federal',
        citation: '50 U.S.C. § 4565',
        agency: 'U.S. Department of Treasury',
        url: 'https://home.treasury.gov/policy-issues/international/the-committee-on-foreign-investment-in-the-united-states-cfius',
        description: 'Reviews foreign investments in U.S. businesses for national security implications. FIRRMA expanded jurisdiction to TID U.S. businesses (critical infrastructure, critical technologies, sensitive personal data) including data centers near ports, military bases, and government facilities.',
      },
      {
        name: 'National Historic Preservation Act (NHPA)',
        type: 'federal',
        citation: '54 U.S.C. § 300101 et seq.',
        agency: 'National Park Service, Advisory Council on Historic Preservation',
        url: 'https://www.nps.gov/subjects/historicpreservation/national-historic-preservation-act.htm',
        description: 'Establishes national historic preservation policy. Section 106 requires federal agencies to consider effects on historic properties. Section 110 mandates inventory and protection of federal properties.',
      },
      {
        name: 'Native American Graves Protection and Repatriation Act (NAGPRA)',
        type: 'federal',
        citation: '25 U.S.C. § 3001-3013',
        agency: 'National Park Service',
        url: 'https://www.nps.gov/subjects/nagpra/index.htm',
        description: 'Protects Native American cultural items and burial sites on federal and tribal lands. Requires consultation with affiliated tribes if inadvertent discovery occurs during construction.',
      },
      {
        name: 'Federal Eminent Domain (Fifth Amendment Takings)',
        type: 'federal',
        citation: 'U.S. Constitution, Fifth Amendment',
        agency: 'Various federal agencies',
        description: 'Prohibits taking of private property for public use without just compensation. Kelo v. City of New London expanded public use to include economic development, though many states enacted reforms limiting this.',
      },
    ],

    stateSpecificNotes: [
      {
        state: 'virginia',
        requirements: [
          'Virginia Code § 25.1-100 et seq. governs eminent domain with restrictions on economic development takings after 2007 reforms',
          'Virginia Department of Historic Resources (DHR) serves as SHPO for Section 106 consultations',
          'Archaeological survey required for projects on state-owned land or receiving state funding',
        ],
        incentives: [
          'Data center sales tax exemption (Virginia Code § 58.1-609.3(18)) for qualifying facilities making $150M+ investment',
          'Negotiated power rates through Dominion Energy economic development programs',
        ],
        agencies: [
          'Virginia Department of Historic Resources',
          'Virginia Economic Development Partnership',
        ],
      },
      {
        state: 'texas',
        requirements: [
          'Texas Government Code Chapter 2206 limits eminent domain for economic development absent blight findings',
          'Texas Historical Commission serves as SHPO; consultation required for state or federal undertakings',
          'Texas Antiquities Code (Natural Resources Code Chapter 191) protects archaeological sites on state lands',
        ],
        incentives: [
          'Sales tax exemption on electricity and equipment for qualifying data centers (Tax Code § 151.359)',
          'Property tax abatements through enterprise zones and reinvestment zones',
        ],
        agencies: [
          'Texas Historical Commission',
          'Texas Economic Development Corporation',
        ],
      },
      {
        state: 'california',
        requirements: [
          'California Eminent Domain Law (Code of Civil Procedure § 1230.010 et seq.) requires strict necessity findings',
          'California Environmental Quality Act (CEQA) review required for discretionary approvals, includes cultural resources',
          'Assembly Bill 52 (AB 52) mandates tribal consultation for projects with California Native American tribes',
        ],
        incentives: [
          'Manufacturing and Research & Development Equipment Exemption (Revenue and Taxation Code § 6377.1)',
          'New Employment Credit for hiring in designated areas',
        ],
        agencies: [
          'California Office of Historic Preservation',
          'California Governor\'s Office of Business and Economic Development (GO-Biz)',
        ],
      },
      {
        state: 'arizona',
        requirements: [
          'Arizona Revised Statutes § 12-1111 to 12-1133 govern eminent domain with 2006 reforms restricting economic development takings',
          'Arizona State Historic Preservation Office within Arizona State Parks administers Section 106',
          'Tribal consultation required for projects affecting lands with tribal cultural significance',
        ],
        incentives: [
          'Transaction Privilege Tax (TPT) exemption for data center equipment (A.R.S. § 42-5061)',
          'Quality Jobs Tax Credit for job creation (A.R.S. § 41-1525)',
        ],
        agencies: [
          'Arizona State Historic Preservation Office',
          'Arizona Commerce Authority',
        ],
      },
    ],

    federalRequirements: [
      'CFIUS mandatory declaration required for foreign investments in TID U.S. businesses within critical infrastructure sector, including data centers within 100 miles of military installations or certain ports (31 CFR § 800.401)',
      'Section 106 consultation with State Historic Preservation Officer (SHPO) and Tribal Historic Preservation Officers (THPOs) if federal permits, licenses, or funding involved (36 CFR Part 800)',
      'NAGPRA consultation with affiliated Indian tribes if Native American cultural items or human remains discovered (43 CFR Part 10)',
      'Federal Aviation Administration (FAA) Form 7460-1 filing required for structures exceeding 200 feet or near airports (14 CFR Part 77)',
    ],

    detailedContent: `## CFIUS and Foreign Investment Considerations

### FIRRMA Expanded Jurisdiction

The Foreign Investment Risk Review Modernization Act of 2018 (FIRRMA) significantly expanded CFIUS authority over foreign investments in U.S. critical infrastructure, including data centers. Key provisions affecting data center acquisitions:

**TID U.S. Business Definition:**
- Critical infrastructure (including data centers supporting government operations)
- Critical technologies (including certain cybersecurity and data processing technologies)
- Sensitive personal data (data centers storing identifiable data on U.S. persons)

**Mandatory Declaration Requirements:**
- Foreign government-controlled investments of any size in TID U.S. businesses
- Investments resulting in foreign person control of U.S. business within or servicing covered ports
- Investments within 100 miles of military installations identified in Appendix A to Part 802
- Investments within one mile of sensitive government facilities

**Data Center Specific Triggers:**
- Facilities within 100 miles of military bases, intelligence facilities, or missile fields
- Colocation facilities hosting government or defense contractor systems
- Edge data centers supporting critical telecommunications infrastructure
- Facilities processing sensitive personal data (financial, health, biometric)

### CFIUS Review Process and Timeline

**Short-Form Declaration (Mandatory or Voluntary):**
- 30-day review period from acceptance
- CFIUS may clear, request full notice, or take no action (results in clearance after 30 days)
- Recommended approach for lower-risk transactions to obtain safe harbor

**Full Notice (Voluntary or Required):**
- 45-day review period from acceptance
- Additional 15-day assessment period to determine jurisdiction
- Optional 45-day investigation period if national security concerns identified
- Presidential decision within 15 days if investigation concludes with concerns
- Total timeline up to 120 days (3+ months)

**Structuring to Minimize CFIUS Risk:**
- Domestic entity acquisition with minority foreign investment (<10% voting rights)
- Passive investment with no board seats, access to material non-public technical information, or involvement in substantive decision-making
- Site selection avoiding proximity to military installations and sensitive facilities
- Voluntary notice filed proactively to obtain CFIUS clearance before closing

## Historic Preservation and Cultural Resources

### National Historic Preservation Act Section 106

Section 106 requires federal agencies to take into account the effects of their undertakings on historic properties. For data centers, Section 106 applies when:

**Federal Nexus Triggers:**
- Federal permits required (Army Corps 404, FAA obstruction evaluation)
- Federal funding or loan guarantees (USDA, SBA, HUD programs)
- Federal land lease or easement
- Federal historic tax credits

**Section 106 Consultation Process:**

1. **Initiate Consultation** - Notify SHPO and identify consulting parties (tribes, local governments, preservation organizations)

2. **Identify Historic Properties** - Define area of potential effects (APE), conduct archaeological survey and historic structures inventory

3. **Assess Adverse Effects** - Determine if undertaking will alter characteristics qualifying properties for National Register

4. **Resolve Adverse Effects** - Develop mitigation measures through consultation, execute Memorandum of Agreement (MOA)

**Timeline Considerations:**
- SHPO has 30 days to respond at each consultation stage
- Archaeological Phase I survey: 2-4 weeks
- Phase II evaluation (if sites found): 4-8 weeks
- Phase III data recovery (if adverse effects): 3-6 months
- Total Section 106 process: 4-12 months depending on complexity

**Common Data Center Section 106 Issues:**
- Sites located on former agricultural land with buried prehistoric artifacts
- Adaptive reuse of historic industrial buildings (warehouses, manufacturing plants)
- Visual impacts to National Register-listed historic districts
- Ground disturbance in areas with Civil War or colonial-era archaeology

### NAGPRA and Tribal Consultation

The Native American Graves Protection and Repatriation Act establishes protections for Native American cultural items and burial sites:

**NAGPRA Applicability:**
- Federal or tribal lands (automatic application)
- Private lands if inadvertent discovery occurs during construction
- State laws often impose similar requirements for private land

**Consultation Requirements:**
- Contact State Historic Preservation Office for list of affiliated tribes
- Provide written notice to tribes of proposed ground disturbance
- Allow reasonable time for tribal response and requests for monitoring
- Stop work immediately if human remains or cultural items discovered
- Notify affiliated tribes and medical examiner within 3 days of discovery

**State Tribal Consultation Laws:**
- California AB 52 requires consultation with California Native American tribes
- Oregon SB 447 mandates consultation for projects on state lands
- Washington HB 2595 requires archaeological predictive models and tribal notification

**Best Practices:**
- Engage tribes early in planning process before site commitments
- Offer tribal monitoring during ground-disturbing activities if requested
- Develop inadvertent discovery plans with tribal input before construction
- Budget for archaeological monitors and data recovery if sites found

## Eminent Domain and Condemnation

### Constitutional Framework

The Fifth Amendment Takings Clause provides: "nor shall private property be taken for public use, without just compensation."

**Public Use Requirement:**
- Traditional: roads, schools, government buildings, utilities
- Economic development: Kelo v. City of New London (2005) upheld taking for economic redevelopment
- State reforms: Many states enacted post-Kelo legislation restricting economic development takings

**Federal Eminent Domain:**
- Used primarily for federal highways, military bases, public lands
- Rarely used for private economic development
- Higher standard of necessity than state/local governments

### State Eminent Domain Laws

States vary significantly in eminent domain authority and protections:

**Restrictive States (Strong Private Property Protections):**
- Florida, Georgia, South Carolina: Constitutional amendments prohibiting takings for private economic development
- Arizona, Michigan, Nevada: Statutory reforms requiring blight findings
- Texas: Strict necessity requirements and landowner protections

**Moderate States:**
- Virginia, North Carolina: Reforms limiting but not eliminating economic development takings
- Ohio, Illinois: Enhanced compensation and procedural protections
- Colorado, Oregon: Stricter public use definitions

**Permissive States:**
- California, New York: Broad economic development authority remains
- New Jersey, Connecticut: Limited post-Kelo reforms

### Protecting Against Eminent Domain Risk

**Due Diligence:**
- Review city/county comprehensive plans for proposed road expansions or public projects
- Search for notices of intent to acquire or condemnation proceedings
- Interview planning staff about future public infrastructure needs
- Review state eminent domain statutes for protections and procedures

**Contractual Protections:**
- Negotiate development agreements including anti-condemnation covenants
- Require city council resolution supporting project and opposing condemnation
- Include economic development incentives creating political support
- Obtain long-term property tax abatements vesting property interests

**Political Strategy:**
- Build relationships with elected officials emphasizing job creation and tax revenue
- Engage economic development agencies as project advocates
- Publicize capital investment and economic impact
- Create community benefits agreements generating grassroots support

## Purchase Agreement Provisions for USA Regulatory Compliance

### Federal Regulatory Contingencies

**CFIUS Approval Contingency:**
- "Buyer's obligation to close is contingent upon Buyer obtaining clearance from CFIUS or expiration of applicable waiting periods under FIRRMA without CFIUS objection"
- Timeline: 90-120 days for mandatory declaration or voluntary notice process
- Seller cooperation: Provide information reasonably required for CFIUS filing
- Termination rights: Either party may terminate if CFIUS prohibits or imposes unacceptable mitigation

**Section 106 Compliance Contingency:**
- "Buyer's obligation to close is contingent upon completion of Section 106 consultation or determination that no historic properties affected"
- Timeline: 6-12 months if Section 106 process required
- Cost allocation: Buyer responsible for survey costs, parties negotiate mitigation costs
- Discovery rights: Buyer may terminate if significant archaeological sites requiring data recovery

**Environmental Review Contingencies:**
- Phase I and Phase II ESA contingencies (covered in Checkpoint 2.2)
- Federal endangered species consultation if ESA Section 7 triggered
- Clean Water Act Section 404 wetlands permit if jurisdictional wetlands present
- National Environmental Policy Act (NEPA) compliance if federal action involved

### Extended Due Diligence Periods

Given federal regulatory timelines, PSA should provide:
- Minimum 120-180 day due diligence period for complex sites
- Extension options for federal approval processes beyond Buyer control
- Milestone checkpoints: 60 days (initial assessments), 120 days (federal submissions), 180 days (approval receipt)
- Mutual agreement required for extensions beyond maximum period

### Seller Representations and Warranties

**Federal Compliance Representations:**
- No outstanding federal liens, tax obligations, or environmental orders
- No pending or threatened federal enforcement actions
- No CERCLA liability notices or EPA information requests
- Compliance with all applicable federal environmental laws
- No Native American cultural items or human remains discovered to Seller's knowledge
- No federal permits, licenses, or funding involved in current property use`,

    stepByStep: [
      {
        step: 1,
        title: 'Conduct CFIUS Risk Assessment',
        description: 'If foreign investment involved, evaluate CFIUS jurisdiction and filing requirements under FIRRMA',
        duration: '1-2 weeks',
        deliverables: ['CFIUS risk assessment memo', 'Preliminary filing strategy'],
        tips: [
          'Engage CFIUS counsel early for site within 100 miles of military base',
          'Review CFIUS Appendix A list of sensitive military installations',
          'Consider domestic entity structure to minimize foreign ownership percentage',
        ],
      },
      {
        step: 2,
        title: 'Screen for Historic and Cultural Resources',
        description: 'Review National Register, state databases, and tribal territories for potential Section 106 and NAGPRA issues',
        duration: '1 week',
        deliverables: ['Cultural resources screening report', 'Tribal contact list'],
        tips: [
          'Search National Register of Historic Places within 1-mile radius',
          'Contact State Historic Preservation Office for archaeological site database access',
          'Identify federally recognized tribes with ancestral territories in project area',
        ],
      },
      {
        step: 3,
        title: 'Execute Letter of Intent with Regulatory Contingencies',
        description: 'Negotiate LOI including CFIUS, Section 106, and environmental contingency provisions',
        duration: '1-2 weeks',
        deliverables: ['Signed LOI with extended due diligence timeline'],
        tips: [
          'Include 180-day outside closing date to accommodate federal approval timelines',
          'Negotiate extension options for CFIUS review or Section 106 consultation beyond Buyer control',
        ],
      },
      {
        step: 4,
        title: 'Order Title Commitment with Federal Lien Search',
        description: 'Request title commitment including federal tax liens, CERCLA liens, and environmental use restrictions',
        duration: '2-3 weeks',
        deliverables: ['Title commitment', 'Federal lien search results', 'Environmental lien search'],
      },
      {
        step: 5,
        title: 'Commission Phase I Cultural Resources Assessment',
        description: 'If federal nexus exists, conduct Phase I archaeological survey and historic structures inventory',
        duration: '3-4 weeks',
        deliverables: ['Phase I Cultural Resources Assessment report', 'SHPO consultation letter if needed'],
        tips: [
          'Use archaeologist meeting Secretary of Interior Professional Qualification Standards',
          'Coordinate with Phase I ESA fieldwork to reduce site mobilization costs',
        ],
      },
      {
        step: 6,
        title: 'Negotiate Purchase Agreement with Federal Contingencies',
        description: 'Draft PSA including CFIUS approval, Section 106 compliance, and extended regulatory timeline contingencies',
        duration: '2-4 weeks',
        deliverables: ['Executed Purchase and Sale Agreement with federal regulatory contingencies'],
      },
      {
        step: 7,
        title: 'File CFIUS Declaration or Notice (if applicable)',
        description: 'Submit mandatory declaration or voluntary notice to CFIUS with required transaction information',
        duration: '30-120 days',
        deliverables: ['CFIUS filing', 'CFIUS clearance or no-objection letter'],
        responsibilities: ['CFIUS specialized legal counsel leads filing', 'Buyer provides ownership structure documentation'],
      },
      {
        step: 8,
        title: 'Complete Section 106 Consultation (if triggered)',
        description: 'Engage SHPO and tribes in consultation process to resolve adverse effects to historic properties',
        duration: '4-12 months (if required)',
        deliverables: ['Section 106 compliance documentation or no adverse effect determination'],
      },
    ],

    keyContacts: [
      {
        role: 'CFIUS Legal Counsel',
        organization: 'Arnold & Porter, Covington & Burling, Freshfields, Skadden',
        purpose: 'CFIUS filing strategy, mandatory declaration or voluntary notice preparation, national security risk assessment',
      },
      {
        role: 'State Historic Preservation Office (SHPO)',
        organization: 'State-specific (e.g., Virginia DHR, Texas Historical Commission, California OHP)',
        purpose: 'Section 106 consultation, National Register determinations, archaeological survey review',
      },
      {
        role: 'Cultural Resources Consultant',
        organization: 'AECOM, SWCA, Stantec, Environmental Science Associates',
        purpose: 'Phase I/II/III archaeological surveys, historic structures surveys, Section 106 compliance',
      },
      {
        role: 'Tribal Historic Preservation Officer (THPO)',
        organization: 'Federally recognized tribes with ancestral territories in project area',
        purpose: 'Tribal consultation for NAGPRA compliance, traditional cultural property identification',
      },
    ],

    estimatedCosts: {
      total: '$125,000 - $750,000+ (excluding land cost)',
      breakdown: [
        { item: 'Legal fees (transaction + CFIUS counsel)', cost: '$75,000 - $300,000' },
        { item: 'CFIUS filing and advisory', cost: '$50,000 - $250,000 (if foreign investment)' },
        { item: 'Phase I Cultural Resources Assessment', cost: '$8,000 - $25,000' },
        { item: 'Phase II archaeological evaluation (if sites found)', cost: '$20,000 - $100,000' },
        { item: 'Phase III data recovery (if adverse effects)', cost: '$100,000 - $500,000+' },
        { item: 'ALTA survey with federal easement research', cost: '$18,000 - $60,000' },
        { item: 'Title insurance with ALTA extended coverage', cost: '$15,000 - $150,000' },
      ],
      notes: 'CFIUS costs apply only if foreign investment involved. Cultural resources costs highly variable depending on site sensitivity and discovery of significant resources requiring mitigation.',
    },

    timeline: {
      total: '2-4 months (domestic acquisition) to 6-12 months (foreign investment or Section 106)',
      phases: [
        { phase: 'CFIUS risk assessment and LOI negotiation', duration: '2-3 weeks' },
        { phase: 'Cultural resources screening and PSA negotiation', duration: '3-4 weeks' },
        { phase: 'CFIUS mandatory declaration review', duration: '30-45 days' },
        { phase: 'CFIUS voluntary notice investigation (if required)', duration: '45-90 days' },
        { phase: 'Section 106 consultation (if triggered)', duration: '4-12 months' },
        { phase: 'Due diligence completion and closing', duration: '30-60 days' },
      ],
      factors: [
        'CFIUS jurisdiction and whether mandatory declaration or voluntary notice required',
        'Complexity of ownership structure and national security concerns',
        'Federal nexus triggering Section 106 (permits, funding, federal land)',
        'Discovery of significant archaeological sites or historic structures',
        'Number of consulting parties (tribes, preservation groups) in Section 106 process',
      ],
    },

    practicalTips: [
      'For foreign investors: Engage CFIUS counsel before site selection to identify geographic areas minimizing national security concerns',
      'Order cultural resources screening early - archaeological survey can only be done during non-frozen ground season in northern states',
      'Build relationship with State Historic Preservation Office staff who can provide informal guidance before formal Section 106 consultation',
      'If tribal consultation required, approach tribes respectfully and allow adequate time for internal review processes',
      'Consider sites outside 100-mile radius of military installations to avoid CFIUS mandatory declaration',
      'Document all cultural resources clearances before construction - inadvertent discovery is far more costly than proactive survey',
      'Budget 6-12 month timeline if any federal permits, licenses, or funding involved triggering Section 106',
      'Review state eminent domain statutes and negotiate development agreements providing anti-condemnation protections',
      'Obtain title insurance endorsements for CERCLA liens and environmental use restrictions',
      'For sites near airports, file FAA Form 7460-1 early to identify height restrictions',
    ],

    commonMistakes: [
      'Assuming CFIUS only applies to majority foreign ownership - minority investments can trigger jurisdiction',
      'Failing to identify CFIUS mandatory declaration requirements until late in due diligence',
      'Not conducting cultural resources screening before signing PSA in areas with archaeological sensitivity',
      'Underestimating Section 106 timeline when federal permits (Army Corps 404, FAA) required',
      'Beginning archaeological survey in winter when ground frozen and survey impossible',
      'Failing to consult tribes proactively, resulting in tribal opposition and project delays',
      'Assuming greenfield agricultural sites have no archaeological significance - these often have prehistoric artifacts',
      'Not allocating responsibility for mitigation costs if significant cultural resources found',
      'Ignoring state-specific tribal consultation laws (California AB 52, Oregon SB 447)',
      'Proceeding with ground disturbance before receiving SHPO concurrence on no adverse effect determination',
    ],

    faqs: [
      {
        question: 'Does CFIUS review apply to my data center acquisition if I have foreign investors?',
        answer: 'Potentially yes. CFIUS has jurisdiction over transactions resulting in foreign person control of a U.S. business or certain non-controlling investments in TID U.S. businesses (critical infrastructure, critical technologies, sensitive data). Data centers qualify as critical infrastructure if they support government operations or are within specified distances of sensitive facilities. Foreign government-controlled investors, or investments within 100 miles of military installations, trigger mandatory declarations. Consult CFIUS counsel to assess jurisdiction and filing requirements.',
      },
      {
        question: 'What triggers Section 106 historic preservation review for a data center project?',
        answer: 'Section 106 applies when a federal agency issues permits, provides funding, or has decision-making authority over the project (federal undertaking). Common triggers include Army Corps 404 wetlands permits, FAA obstruction evaluations for tall structures, SBA or USDA loan guarantees, and federal historic tax credits. If no federal involvement, Section 106 does not apply, though state and local historic preservation laws may still require review.',
      },
      {
        question: 'How long does CFIUS review take and can it delay my closing?',
        answer: 'Mandatory declaration review takes 30 days from acceptance. Voluntary notices have 45-day review period, with possible 45-day investigation extension and 15-day presidential decision (total up to 120 days). CFIUS can also require parties to submit full notice after short-form declaration. Plan for 3-6 month timeline from filing to clearance and include CFIUS approval contingency in purchase agreement with adequate outside closing date.',
      },
      {
        question: 'What happens if archaeological sites are found during my cultural resources survey?',
        answer: 'If Phase I survey identifies archaeological sites, Phase II evaluation determines if they are eligible for National Register of Historic Places. If eligible and your project will adversely affect them, you must either avoid impacts through site redesign or conduct Phase III data recovery (excavation and analysis) as mitigation. Phase III can cost $100,000-$500,000+ and take 3-6 months. If sites are extremely significant, regulatory agencies may require preservation in place, potentially making site infeasible.',
      },
    ],
  },

  // ============================================================================
  // Checkpoint 2.2: Environmental Due Diligence (Phase I/II ESA) (USA-Specific)
  // ============================================================================
  {
    id: 'usa-dc-2-2',
    phase: 2,
    checkpoint: 2,
    title: 'Environmental Due Diligence (Phase I/II ESA)',
    region: 'USA',
    estimatedDuration: '4-10 weeks',

    overview: `Environmental due diligence for data center sites in the United States requires compliance with federal statutes including the Comprehensive Environmental Response, Compensation, and Liability Act (CERCLA/Superfund), Resource Conservation and Recovery Act (RCRA), Clean Water Act (CWA), and Endangered Species Act (ESA). This checkpoint covers conducting Phase I Environmental Site Assessments (ESAs) meeting ASTM E1527-21 and EPA All Appropriate Inquiries standards to establish CERCLA liability protection, completing Phase II subsurface investigations per ASTM E1903-19 when contamination is identified, and navigating federal and state environmental programs.

Under CERCLA strict liability provisions, current property owners can be held liable for cleanup costs regardless of fault unless they qualify for innocent landowner, contiguous property owner, or bona fide prospective purchaser defenses. Properly conducted Phase I ESAs satisfying EPA's All Appropriate Inquiries Rule (40 CFR Part 312) are essential to establishing these defenses. Beyond contamination liability, due diligence must identify Clean Water Act Section 404 jurisdictional wetlands requiring Army Corps permits, Endangered Species Act Section 7 consultation triggers, and state-specific programs such as California DTSC, Texas TCEQ, and Virginia DEQ brownfields and voluntary cleanup frameworks.

Key considerations include selecting environmental professionals meeting EPA and state qualifications, timing Phase I completion within CERCLA's 180-day validity window, understanding state Superfund analogs and voluntary cleanup programs that can provide liability releases, and budgeting for Phase II investigations and potential remediation costs. Early environmental due diligence integrated with site selection decisions prevents costly surprises and ensures federal and state regulatory compliance.`,

    objectives: [
      'Conduct ASTM E1527-21 compliant Phase I ESA meeting EPA All Appropriate Inquiries requirements',
      'Establish CERCLA innocent landowner or bona fide prospective purchaser defense against pre-existing contamination',
      'Complete Phase II subsurface investigation per ASTM E1903-19 if Recognized Environmental Conditions (RECs) identified',
      'Identify Clean Water Act Section 404 jurisdictional wetlands and endangered species habitat triggering ESA Section 7',
      'Evaluate state environmental programs (CA DTSC, TX TCEQ, VA DEQ) and voluntary cleanup program eligibility',
      'Assess RCRA hazardous waste generator status and compliance requirements for backup generator fuels and batteries',
    ],

    requiredDocuments: [
      {
        name: 'Phase I Environmental Site Assessment (ASTM E1527-21)',
        description: 'All Appropriate Inquiries-compliant assessment identifying Recognized Environmental Conditions (RECs)',
        required: true,
      },
      {
        name: 'Phase II Environmental Site Assessment (ASTM E1903-19)',
        description: 'Subsurface investigation with soil and groundwater sampling to evaluate RECs identified in Phase I',
        required: false,
      },
      {
        name: 'Wetland Delineation Report',
        description: 'Survey of Clean Water Act Section 404 jurisdictional wetlands and ordinary high water mark determination',
        required: false,
      },
      {
        name: 'Endangered Species Act Section 7 Consultation',
        description: 'Biological assessment and formal consultation with U.S. Fish & Wildlife Service if listed species present',
        required: false,
      },
      {
        name: 'State Voluntary Cleanup Program Application',
        description: 'Enrollment in state brownfields or VCP program for liability protection and cleanup oversight',
        required: false,
      },
      {
        name: 'EPA Brownfields Grant Application',
        description: 'Application for EPA assessment or cleanup grant funding for contaminated properties',
        required: false,
      },
    ],

    technicalStandards: [
      {
        title: 'ASTM E1527-21 Standard Practice for Environmental Site Assessments',
        version: '2021',
        reference: 'Phase I ESA Process',
        summary: 'Defines requirements for Phase I ESAs to identify recognized environmental conditions. Compliance required for CERCLA All Appropriate Inquiries defense. Supersedes E1527-13.',
        url: 'https://www.astm.org/e1527-21.html',
      },
      {
        title: 'ASTM E1903-19 Standard Practice for Phase II Environmental Site Assessment',
        version: '2019',
        reference: 'Phase II ESA Process',
        summary: 'Guidance for environmental site characterization including subsurface investigation, sampling protocols, and data quality objectives. Used to evaluate RECs identified in Phase I.',
        url: 'https://www.astm.org/e1903-19.html',
      },
      {
        title: 'EPA All Appropriate Inquiries Rule (AAI)',
        version: '40 CFR Part 312',
        reference: 'CERCLA Liability Defenses',
        summary: 'Establishes requirements for conducting all appropriate inquiries to qualify for CERCLA innocent landowner, contiguous property owner, or bona fide prospective purchaser defenses. Phase I ESA per ASTM E1527-21 satisfies AAI.',
        url: 'https://www.epa.gov/brownfields/all-appropriate-inquiries',
      },
    ],

    risks: [
      {
        title: 'CERCLA Strict Liability for Contamination',
        description: 'Property owners liable for cleanup costs under CERCLA regardless of fault unless All Appropriate Inquiries conducted and BFPP continuing obligations met. Cleanup costs can exceed property value.',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Conduct Phase I ESA by EPA-qualified environmental professional within 180 days of acquisition',
          'Complete Phase II subsurface investigation if any RECs identified in Phase I',
          'Obtain CERCLA liability insurance (cost cap and pollution legal liability) if residual risk',
          'Enroll in state voluntary cleanup program providing liability protection and regulatory oversight',
          'Negotiate indemnification from seller for pre-existing contamination with escrow holdback',
        ],
      },
      {
        title: 'Clean Water Act Section 404 Wetlands Permitting',
        description: 'Jurisdictional wetlands require Army Corps permit before fill or disturbance. Mitigation ratios 1:1 to 3:1 add cost and 6-18 month permitting timeline.',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Order wetland delineation during due diligence period before PSA becomes non-contingent',
          'Submit preliminary jurisdictional determination to Army Corps for wetland confirmation',
          'Design site layout to avoid and minimize wetland impacts where possible',
          'Budget for wetland mitigation banking credits at $50,000-$300,000 per acre if impacts unavoidable',
          'Allow 6-18 months for Individual Permit if impacts exceed 0.5 acre',
        ],
      },
      {
        title: 'Endangered Species Act Section 7 Consultation',
        description: 'Federal nexus (permits, funding) and presence of ESA-listed species triggers formal consultation requiring reasonable and prudent alternatives or mitigation. Can delay project 6-12 months.',
        likelihood: 'low',
        impact: 'high',
        mitigations: [
          'Screen USFWS Information for Planning and Consultation (IPaC) database during site selection',
          'Conduct habitat assessment and species surveys during due diligence if listed species potentially present',
          'Coordinate Section 7 consultation early with federal action agency (Army Corps, FAA)',
          'Design project to avoid critical habitat and minimize take of listed species',
          'Budget for conservation mitigation (habitat restoration, species credits) if adverse effects unavoidable',
        ],
      },
    ],

    regulatoryReferences: [
      {
        name: 'Comprehensive Environmental Response, Compensation, and Liability Act (CERCLA/Superfund)',
        type: 'federal',
        citation: '42 U.S.C. § 9601 et seq.',
        agency: 'U.S. Environmental Protection Agency',
        url: 'https://www.epa.gov/superfund/superfund-cercla-overview',
        description: 'Establishes strict, joint and several liability for hazardous substance releases. Current owners and operators liable for cleanup costs regardless of fault. Innocent landowner, contiguous property owner, and bona fide prospective purchaser defenses available if All Appropriate Inquiries conducted per 40 CFR 312.',
      },
      {
        name: 'Resource Conservation and Recovery Act (RCRA)',
        type: 'federal',
        citation: '42 U.S.C. § 6901 et seq.',
        agency: 'U.S. Environmental Protection Agency',
        url: 'https://www.epa.gov/rcra',
        description: 'Regulates hazardous waste generation, transportation, treatment, storage, and disposal. Data centers are typically small quantity generators (SQG) or very small quantity generators (VSQG) for waste batteries, e-waste, and contaminated oils. Subtitle I regulates underground storage tanks (USTs) for backup generator fuel.',
      },
      {
        name: 'Clean Water Act Section 404',
        type: 'federal',
        citation: '33 U.S.C. § 1344',
        agency: 'U.S. Army Corps of Engineers, EPA',
        url: 'https://www.epa.gov/cwa-404',
        description: 'Requires permits for discharge of dredged or fill material into waters of the United States (WOTUS) including wetlands. Army Corps issues Nationwide Permits (NWPs) for minor impacts or Individual Permits for larger impacts. EPA has oversight and veto authority.',
      },
      {
        name: 'Endangered Species Act Section 7',
        type: 'federal',
        citation: '16 U.S.C. § 1536',
        agency: 'U.S. Fish & Wildlife Service, National Marine Fisheries Service',
        url: 'https://www.fws.gov/service/esa-section-7-consultation',
        description: 'Requires federal agencies to ensure actions do not jeopardize listed species or adversely modify critical habitat. Applies to data centers requiring federal permits (Army Corps 404, FAA) or funding. Formal consultation required if may affect listed species.',
      },
      {
        name: 'EPA All Appropriate Inquiries Rule',
        type: 'federal',
        citation: '40 CFR Part 312',
        agency: 'U.S. Environmental Protection Agency',
        url: 'https://www.epa.gov/brownfields/all-appropriate-inquiries',
        description: 'Defines standards and practices for conducting all appropriate inquiries required for CERCLA landowner liability protections. Phase I ESA per ASTM E1527-21 satisfies AAI rule. Environmental professional must meet qualifications in 40 CFR 312.10.',
      },
    ],

    stateSpecificNotes: [
      {
        state: 'california',
        requirements: [
          'California Department of Toxic Substances Control (DTSC) oversees hazardous waste cleanups and voluntary cleanup program',
          'Cortese List (Government Code § 65962.5) disclosure of hazardous materials sites required in real estate transactions',
          'California Environmental Quality Act (CEQA) environmental review for discretionary approvals may require contamination assessment',
          'Regional Water Quality Control Boards regulate underground storage tanks and groundwater cleanup under Porter-Cologne Act',
        ],
        incentives: [
          'California Land Reuse and Revitalization Act provides liability relief for brownfield purchasers conducting oversight',
          'Voluntary Cleanup Agreement Program provides DTSC oversight and no further action letters',
        ],
        agencies: [
          'California DTSC Site Mitigation and Brownfields Reuse Program',
          'Regional Water Quality Control Boards (9 regions)',
          'California Office of Environmental Health Hazard Assessment (OEHHA)',
        ],
      },
      {
        state: 'texas',
        requirements: [
          'Texas Commission on Environmental Quality (TCEQ) administers state Superfund (CERCLA-equivalent) program',
          'Dry Cleaner Remediation Program and Petroleum Storage Tank Remediation Program for specific contamination sources',
          'Texas Risk Reduction Program (TRRP) establishes cleanup standards based on risk assessment (30 TAC Chapter 350)',
          'Innocent Owner/Operator status requires environmental assessment meeting ASTM standards',
        ],
        incentives: [
          'Voluntary Cleanup Program provides TCEQ oversight and Certificate of Completion with liability protection',
          'Brownfields Redevelopment Financing available through Texas Department of Agriculture',
        ],
        agencies: [
          'Texas Commission on Environmental Quality (TCEQ)',
          'Texas Department of Agriculture Brownfields Program',
        ],
      },
      {
        state: 'virginia',
        requirements: [
          'Virginia Department of Environmental Quality (DEQ) implements state cleanup programs under Voluntary Remediation Program (VRP)',
          'Brownfields restoration and reuse require enrollment in VRP or Brownfields program for liability protection',
          'Underground storage tank (UST) regulations administered by DEQ under Virginia Petroleum Storage Tank Fund',
          'Site characterization and remediation must meet Virginia Risk-Based Corrective Action standards',
        ],
        incentives: [
          'Voluntary Remediation Program provides liability release and Certificate of Completion upon cleanup',
          'Brownfields Restoration and Economic Revitalization Assistance Fund grants up to $200,000 per site',
          'Property tax abatements available for certified brownfield sites in enterprise zones',
        ],
        agencies: [
          'Virginia Department of Environmental Quality (DEQ) Land Protection and Revitalization Program',
          'Virginia Economic Development Partnership',
        ],
      },
      {
        state: 'arizona',
        requirements: [
          'Arizona Department of Environmental Quality (ADEQ) Water Quality Assurance Revolving Fund (WQARF) program for contaminated sites',
          'Aquifer Protection Permit (APP) required for discharge to groundwater including stormwater infiltration',
          'Voluntary Remediation Program provides oversight and no further action determinations for non-WQARF sites',
        ],
        incentives: [
          'WQARF Bona Fide Prospective Purchaser status provides liability protection if contamination disclosure and cooperation',
          'Brownfields Voluntary Remediation Program Certificate of Completion provides liability release',
        ],
        agencies: [
          'Arizona Department of Environmental Quality (ADEQ)',
        ],
      },
    ],

    federalRequirements: [
      'Phase I ESA must be conducted by Environmental Professional meeting 40 CFR 312.10 qualifications within 180 days of property acquisition to satisfy All Appropriate Inquiries (EPA AAI Rule)',
      'Bona Fide Prospective Purchaser must exercise appropriate care including continuing environmental compliance, preventing releases, and cooperating with response actions (CERCLA § 101(40))',
      'Clean Water Act Section 404 permit required from Army Corps before fill or discharge to jurisdictional wetlands or waters of United States (33 U.S.C. § 1344)',
      'Endangered Species Act Section 7 consultation required if federal action (permits, funding) and may affect listed species or critical habitat (16 U.S.C. § 1536)',
      'RCRA hazardous waste generator registration required if generating >100 kg/month hazardous waste (small quantity generator) or >1,000 kg/month (large quantity generator) per 40 CFR 262',
      'RCRA Subtitle I Underground Storage Tank notification and registration required for fuel storage tanks ≥110 gallons at backup generator facilities (40 CFR 280)',
      'EPA Brownfields grants available for environmental assessment ($300,000) and cleanup ($500,000) of contaminated properties (CERCLA § 104(k))',
    ],

    detailedContent: `## Phase I Environmental Site Assessment (ASTM E1527-21)

### All Appropriate Inquiries and CERCLA Defenses

CERCLA imposes strict, joint and several liability on current owners and operators for hazardous substance releases, even if they did not cause contamination. Three landowner liability defenses exist:

**Innocent Landowner Defense (CERCLA § 101(35)(A)):**
- Acquired property without knowledge of contamination
- Conducted all appropriate inquiries before acquisition
- Exercised appropriate care with respect to hazardous substances

**Contiguous Property Owner Defense (CERCLA § 107(q)):**
- Property contaminated by migrating contamination from adjacent property
- Did not cause or contribute to contamination
- Conducted all appropriate inquiries before acquisition
- Provides safeguards against further migration

**Bona Fide Prospective Purchaser Defense (CERCLA § 101(40)):**
- Acquired property after January 11, 2002
- Conducted all appropriate inquiries before acquisition
- Exercises appropriate care (continuing obligation)
- Takes precautions against exposure to hazardous substances
- Cooperates with response actions
- Complies with institutional controls and requests for information

### EPA All Appropriate Inquiries Rule Requirements

EPA's AAI Rule (40 CFR Part 312) establishes specific requirements for conducting all appropriate inquiries:

**Environmental Professional Qualifications (40 CFR 312.10):**
- Professional Engineer or Professional Geologist license
- OR federal/state program certification
- OR academic degree + 5 years environmental experience + 3 hours continuing education annually

**Phase I ESA Components (40 CFR 312.20-312.30):**
- Review of historical sources (aerial photos, fire insurance maps, databases, records)
- Site reconnaissance and visual inspection
- Interviews with owners, occupants, neighbors, government officials
- Review of environmental cleanup liens
- Specialized knowledge or experience of environmental professional
- Relationship of purchase price to fair market value (red flag)
- Commonly known or reasonably ascertainable information
- Additional inquiries for properties with obvious contamination indicators

**Timing Requirements (40 CFR 312.30):**
- Environmental database search within 180 days of acquisition
- Site inspection and interviews within 1 year of acquisition
- Update required if components older than these timeframes

### ASTM E1527-21 Phase I ESA Process

**Scope of Services:**
Phase I ESA identifies Recognized Environmental Conditions (RECs), Controlled RECs (CRECs), and Historical RECs (HRECs):

- **REC**: Presence or likely presence of hazardous substances or petroleum due to release
- **CREC**: Past release addressed with institutional or engineering controls in place
- **HREC**: Past release addressed to applicable standards with no controls required

**Records Review:**
- Environmental database search (federal, state, tribal, local):
  - CERCLA National Priorities List (NPL/Superfund sites)
  - RCRA Treatment, Storage, Disposal Facilities (TSDFs) and Corrective Action
  - Emergency Response Notification System (ERNS)
  - National Pollutant Discharge Elimination System (NPDES)
  - Underground Storage Tanks (UST/LUST)
  - State and tribal environmental databases
  - Brownfields, voluntary cleanup, and institutional control registries

- Historical sources:
  - Historical aerial photographs (1930s-present if available)
  - Fire insurance (Sanborn) maps
  - Historical topographic maps (USGS)
  - City directories and building permits
  - Historical chain of title

- Regulatory agency files:
  - Federal, state, tribal environmental agency records
  - Building and fire department inspection records
  - Health department records

**Site Reconnaissance:**
- Systematic visual inspection of entire property
- Observation of:
  - Current and past uses of buildings and structures
  - Storage of hazardous substances or petroleum products
  - Evidence of releases (staining, stressed vegetation, odors)
  - Wells, septic systems, underground storage tanks
  - Solid waste disposal areas
  - Wastewater discharge points
  - Polychlorinated biphenyls (PCBs) in transformers
  - Asbestos-containing materials, lead-based paint (outside E1527-21 scope but commonly included)

- Adjoining property reconnaissance:
  - Visual inspection from property boundary or public right-of-way
  - Identification of potential sources of migrating contamination

**Interviews:**
- Current owner and occupants regarding environmental conditions
- Past owners if available and willing
- Neighbors regarding property history
- Local government officials (planning, building, environmental)
- State environmental agency staff for regulated sites

**User Questionnaire:**
Purchaser completes questionnaire providing:
- Known environmental liens or activity use limitations
- Specialized knowledge of contamination
- Commonly known or reasonably ascertainable information
- Basis for actual knowledge of contamination
- Purchase price relative to fair market value

### Phase I ESA Deliverable

**Report Format (per ASTM E1527-21):**
- Executive Summary
- Introduction (purpose, scope, assumptions, limitations, special terms)
- Site Description (location, current use, descriptions of structures)
- User-Provided Information
- Records Review (methodology, findings, database report)
- Site Reconnaissance (methodology, findings, photographs)
- Interviews
- Findings (RECs, CRECs, HRECs identified)
- Opinion (environmental professional's conclusions)
- Qualifications of Environmental Professional
- Appendices (site maps, historical materials, database report, photographs)

**Limitations:**
ASTM E1527-21 specifically excludes certain non-scope issues:
- Asbestos-containing materials (see ASTM E2356)
- Radon (see ASTM E2121)
- Lead-based paint (see ASTM E2550)
- Lead in drinking water
- Wetlands and endangered species
- Mold
- Indoor air quality
- Industrial hygiene
- Health and safety
- Regulatory compliance

These may be assessed separately if required by user.

## Phase II Environmental Site Assessment (ASTM E1903-19)

### When Phase II Investigation Required

Phase II subsurface investigation is warranted when:
- Phase I ESA identifies RECs requiring further evaluation
- Historical uses (gas stations, dry cleaners, industrial) suggest contamination potential
- Visible evidence of releases observed during site reconnaissance
- Adjacent properties have known contamination that may have migrated
- Lender requires additional assurance beyond Phase I
- Purchaser needs contamination extent data for remediation cost estimation

### Phase II Investigation Methodology

**Planning and Work Plan:**
- Define data quality objectives (screening vs. remedial investigation)
- Identify chemicals of concern based on Phase I findings
- Establish investigation areas and boring/well locations
- Select sampling and analysis methods
- Develop health and safety plan (OSHA HAZWOPER if contamination suspected)
- Obtain site access and utility clearances

**Field Investigation Techniques:**

*Soil Investigation:*
- Direct-push technology (Geoprobe, limited depth ~50 feet)
- Hollow-stem auger borings (deeper investigations, soil sampling)
- Continuous soil sampling or discrete interval sampling
- Field screening (photoionization detector for VOCs, X-ray fluorescence for metals)
- Laboratory analysis (EPA methods for specific contaminants)

*Groundwater Investigation:*
- Monitoring well installation (2-inch PVC, filter pack, bentonite seal)
- Well development to remove drilling fluids
- Groundwater sampling after stabilization (minimum 3 well volumes purged)
- Water level measurement and flow direction determination
- Laboratory analysis for dissolved contaminants

*Soil Vapor Investigation:*
- Soil gas surveys for vapor intrusion evaluation
- Passive or active soil gas probes
- Analysis for volatile organic compounds (VOCs)
- Building pressure differentials if structures present

**Laboratory Analysis:**

Common analytical methods:
- **Petroleum hydrocarbons**: EPA Method 8015 (total petroleum hydrocarbons)
- **Volatile organic compounds**: EPA Method 8260 (gasoline, solvents)
- **Semivolatile organic compounds**: EPA Method 8270 (diesel, oils, PAHs)
- **Metals**: EPA Method 6010/6020 (lead, arsenic, chromium, etc.)
- **Pesticides/herbicides**: EPA Method 8081/8151 (agricultural chemicals)

**Screening Levels:**

Compare results to:
- EPA Regional Screening Levels (RSLs) for industrial and residential land use
- State risk-based screening levels (e.g., Texas TCEQ Tier 1, Virginia DEQ VRCS)
- Background concentrations (metals naturally present in soils)
- Groundwater standards (MCLs, state groundwater protection standards)

### Phase II Report and Risk Evaluation

**Findings:**
- Analytical results in tables and figures
- Exceedances of screening levels highlighted
- Conceptual site model (sources, pathways, receptors)
- Conclusions regarding nature and extent of contamination

**Recommendations:**
- Additional investigation if extent not defined
- Remedial alternatives evaluation
- Risk-based closure demonstration if low-level contamination
- No further action recommendation if no exceedances

**Cost Considerations:**
- Number of borings/wells: $1,500-$4,000 per boring
- Laboratory analysis: $200-$800 per sample depending on parameters
- Typical Phase II budget: $15,000-$100,000 depending on scope
- Remedial investigation if extensive contamination: $50,000-$500,000+

## Clean Water Act Section 404 Wetlands

### Jurisdictional Wetlands Determination

**Waters of the United States (WOTUS) Definition:**
Post-Sackett v. EPA (2023), WOTUS includes:
- Traditional navigable waters
- Territorial seas
- Interstate waters
- Relatively permanent tributaries to traditional navigable waters
- Wetlands with continuous surface connection to jurisdictional waters

**Wetland Criteria (Three-Parameter Approach):**
1. **Hydrophytic Vegetation**: Plants adapted to saturated soil conditions (indicator status lists)
2. **Hydric Soils**: Soils saturated long enough to develop anaerobic conditions (gleying, mottling)
3. **Wetland Hydrology**: Inundation or saturation during growing season (indicators include drift lines, drainage patterns)

All three criteria must be met for wetland jurisdiction.

**Wetland Delineation Process:**
- Desktop review: National Wetlands Inventory (NWI) maps, USDA soil surveys (hydric soils)
- Field investigation: Systematic transect sampling, soil pits, vegetation plots
- Wetland boundary flagging: Marking transition between wetland and upland
- Delineation report: Maps, data forms, wetland acreage calculation
- Approved Jurisdictional Determination: Army Corps review and confirmation of wetland boundaries

### Section 404 Permit Requirements

**Nationwide Permits (NWPs):**
Pre-authorized for specific activities with minimal impacts:
- **NWP 39** (Commercial and Institutional Development): ≤0.5 acre impact
- **NWP 29** (Residential Development): ≤0.5 acre impact
- Pre-construction notification required for impacts ≥0.1 acre
- Regional conditions may impose additional restrictions

**Individual Permits:**
Required for impacts exceeding NWP thresholds or not covered by NWPs:
- Public notice and comment period (30 days minimum)
- Section 404(b)(1) alternatives analysis (avoid, minimize, mitigate sequence)
- Mitigation plan (compensatory mitigation for unavoidable impacts)
- Timeline: 6-18 months from application to permit issuance
- Appeal rights if permit denied

**Mitigation Requirements:**
- Avoidance preferred (site design to avoid wetland impacts)
- Minimization required (reduce impact footprint through design modifications)
- Compensatory mitigation for unavoidable impacts:
  - **Mitigation banking**: Purchase credits from approved bank (preferred by Corps)
  - **In-lieu fee programs**: Pay fees to third-party sponsor
  - **Permittee-responsible mitigation**: On-site or off-site restoration
  - Ratios: 1:1 to 3:1 (mitigation:impact) depending on wetland type and mitigation method

**Costs:**
- Wetland delineation: $5,000-$15,000
- Nationwide Permit application: $2,000-$5,000 (consultant fees)
- Individual Permit application: $15,000-$75,000 (consultant + application fees)
- Mitigation banking credits: $50,000-$300,000 per acre depending on region

## Endangered Species Act Section 7 Consultation

### Federal Nexus Requirement

ESA Section 7 applies when federal action involved:
- Federal permits (Army Corps 404, FAA Form 7460-1)
- Federal funding or loan guarantees
- Federal land lease or easement
- Federal agency as project proponent

### Consultation Process

**Step 1: Species and Critical Habitat Screening**
- U.S. Fish & Wildlife Service IPaC (Information for Planning and Consultation) database
- Identifies federally listed threatened/endangered species
- Identifies designated critical habitat

**Step 2: Determination of Effect**
Federal action agency determines:
- **No effect**: No listed species/critical habitat in action area → No consultation required
- **May affect, not likely to adversely affect**: Informal consultation
- **May affect, likely to adversely affect**: Formal consultation required

**Step 3: Informal Consultation (if NLAA)**
- Concurrence request to USFWS
- USFWS has 30 days to concur or require formal consultation
- If concurrence, consultation complete

**Step 4: Formal Consultation (if LAA)**
- Biological assessment submitted by federal agency
- USFWS has 135 days to complete Biological Opinion
- Biological Opinion determines jeopardy/no jeopardy and issues Incidental Take Statement
- Reasonable and prudent measures required to minimize take
- Reasonable and prudent alternatives if jeopardy determination

**Timeline:**
- Species screening: 1-2 weeks
- Biological assessment: 4-8 weeks
- Informal consultation: 30-60 days
- Formal consultation: 135 days (up to 180 days)
- Total: 6-12 months if formal consultation required

**Common Data Center ESA Issues:**
- Wetland-dependent species (vernal pool invertebrates in California)
- Migratory birds (eagles, raptors) affected by tall structures
- Desert tortoise (Mojave and Sonoran deserts)
- Indiana bat, northern long-eared bat (forested eastern US)
- Florida panther, red-cockaded woodpecker (Southeast)

## State Environmental Programs

### California Department of Toxic Substances Control (DTSC)

**Site Mitigation and Brownfields Reuse Program:**
- Oversight of hazardous substance cleanup at non-NPL sites
- Remedial Action Plan (RAP) approval for cleanup
- Covenant and Environmental Restriction on Property recorded after cleanup

**Voluntary Cleanup Agreement (VCA) Program:**
- DTSC oversight agreement for voluntary cleanup
- No Further Action letter upon completion
- Liability protection for prospective purchasers

### Texas Commission on Environmental Quality (TCEQ)

**Voluntary Cleanup Program (VCP):**
- Certificate of Completion provides liability protection
- Person certifies cleanup meets Texas Risk Reduction Program (TRRP) standards
- TCEQ reviews supporting documentation
- Expedited Certificate (30 days) or Standard Certificate (180 days)

**Texas Risk Reduction Program (TRRP - 30 TAC Chapter 350):**
- Risk-based cleanup standards
- Tier 1: Protective concentration levels (lookup tables)
- Tier 2: Site-specific target levels (fate and transport modeling)
- Tier 3: Institutional controls and engineering controls

### Virginia Department of Environmental Quality (DEQ)

**Voluntary Remediation Program (VRP):**
- Site enrollment and VRP agreement with DEQ
- Risk assessment and corrective action plan submitted
- DEQ issues Certificate of Satisfactory Completion upon cleanup
- Liability protection for prospective purchasers and contiguous property owners

**Land Protection and Revitalization Division:**
- Brownfields program providing grants and oversight
- Virginia Brownfield Restoration and Economic Revitalization Assistance Fund`,

    stepByStep: [
      {
        step: 1,
        title: 'Select EPA-Qualified Environmental Professional',
        description: 'Engage environmental consultant with professional meeting 40 CFR 312.10 qualifications for Phase I ESA',
        duration: '1 week',
        deliverables: ['Consultant proposal', 'Environmental professional qualifications documentation'],
        tips: [
          'Verify consultant has data center project experience',
          'Confirm environmental professional meets EPA AAI Rule qualifications (PE, PG, or degree + 5 years)',
          'Request errors and omissions insurance certificate ($2M minimum)',
        ],
      },
      {
        step: 2,
        title: 'Initiate Phase I Environmental Site Assessment',
        description: 'Authorize ASTM E1527-21 Phase I ESA including records review, site reconnaissance, and interviews',
        duration: '3-4 weeks',
        deliverables: ['Phase I Environmental Site Assessment report per ASTM E1527-21'],
        tips: [
          'Complete user questionnaire thoroughly and disclose all known environmental information',
          'Provide historical property information to consultant to expedite records review',
          'Ensure Phase I completion within 180 days of planned acquisition for CERCLA compliance',
        ],
      },
      {
        step: 3,
        title: 'Review Phase I Findings and RECs',
        description: 'Evaluate Recognized Environmental Conditions (RECs) identified and determine need for Phase II investigation',
        duration: '1 week',
        deliverables: ['REC evaluation memo', 'Phase II scope of work if RECs present'],
        tips: [
          'Engage legal counsel to assess CERCLA liability risk from RECs',
          'Do not waive Phase II even for minor RECs - subsurface contamination often exceeds surface indicators',
          'Negotiate seller responsibility for Phase II costs or purchase price reduction',
        ],
      },
      {
        step: 4,
        title: 'Conduct Phase II Subsurface Investigation',
        description: 'If RECs identified, complete Phase II ESA per ASTM E1903-19 with soil borings, monitoring wells, and laboratory analysis',
        duration: '4-6 weeks',
        deliverables: ['Phase II Environmental Site Assessment report', 'Analytical laboratory data'],
        responsibilities: [
          'Environmental consultant develops sampling and analysis plan',
          'Purchaser obtains site access permission for drilling',
          'Consultant coordinates utility clearances before subsurface work',
        ],
      },
      {
        step: 5,
        title: 'Complete Wetland Delineation (if applicable)',
        description: 'Survey jurisdictional wetlands per Army Corps methodology if NWI maps or site inspection suggest wetland presence',
        duration: '2-4 weeks',
        deliverables: ['Wetland delineation report', 'Preliminary Jurisdictional Determination request'],
        tips: [
          'Conduct delineation during growing season (April-October) when vegetation indicators present',
          'Submit Preliminary JD to Army Corps for written confirmation of wetland boundaries',
          'Allow 60-90 days for Corps Preliminary JD response',
        ],
      },
      {
        step: 6,
        title: 'Screen for Endangered Species',
        description: 'Use USFWS IPaC database to identify federally listed species and critical habitat in project area',
        duration: '1 week',
        deliverables: ['IPaC species list', 'Critical habitat maps'],
        tips: [
          'Generate IPaC report using exact project boundary shapefile for accurate results',
          'If listed species present, conduct habitat assessment to determine presence/absence',
          'Coordinate with federal action agency (Army Corps, FAA) on ESA consultation if required',
        ],
      },
      {
        step: 7,
        title: 'Evaluate State Voluntary Cleanup Program Enrollment',
        description: 'If contamination identified, assess benefits of enrolling in state VCP for liability protection and cleanup oversight',
        duration: '2-4 weeks',
        deliverables: ['State VCP application (if enrolled)', 'Liability protection agreement'],
        tips: [
          'VCP enrollment provides liability release and regulatory closure documentation',
          'State programs typically faster and less costly than federal CERCLA process',
          'Many states offer brownfields grants for assessment and cleanup funding',
        ],
      },
    ],

    keyContacts: [
      {
        role: 'Environmental Consultant (Phase I/II ESA)',
        organization: 'AECOM, Arcadis, ERM, Ramboll, Tetra Tech, Terracon, GHD',
        purpose: 'ASTM E1527-21 Phase I ESA, ASTM E1903-19 Phase II investigation, wetland delineation, ESA biological assessments',
      },
      {
        role: 'U.S. Army Corps of Engineers District Office',
        organization: 'District office for project location (e.g., Norfolk District, Fort Worth District)',
        purpose: 'Clean Water Act Section 404 wetlands jurisdiction, Nationwide and Individual Permit applications',
      },
      {
        role: 'U.S. Fish & Wildlife Service Field Office',
        organization: 'Ecological Services field office for project region',
        purpose: 'Endangered Species Act Section 7 consultation, species surveys, Biological Opinions',
      },
      {
        role: 'State Environmental Agency',
        organization: 'State-specific: California DTSC, Texas TCEQ, Virginia DEQ, Arizona ADEQ',
        purpose: 'Voluntary cleanup program enrollment, remediation oversight, brownfields grants, regulatory compliance',
      },
    ],

    estimatedCosts: {
      total: '$15,000 - $500,000+ (highly variable based on contamination and wetlands)',
      breakdown: [
        { item: 'Phase I Environmental Site Assessment (ASTM E1527-21)', cost: '$3,500 - $7,500' },
        { item: 'Phase II subsurface investigation (if RECs identified)', cost: '$15,000 - $150,000+' },
        { item: 'Wetland delineation and Corps Preliminary JD', cost: '$5,000 - $18,000' },
        { item: 'Endangered species habitat assessment and surveys', cost: '$8,000 - $40,000' },
        { item: 'Clean Water Act Section 404 Individual Permit application', cost: '$15,000 - $75,000' },
        { item: 'Wetland mitigation banking credits (if impacts unavoidable)', cost: '$50,000 - $300,000 per acre' },
        { item: 'State VCP enrollment and remediation oversight', cost: '$10,000 - $100,000+' },
        { item: 'Environmental insurance (pollution legal liability)', cost: '$15,000 - $75,000 annual premium' },
      ],
      notes: 'Phase II costs vary dramatically with number of borings, analytical parameters, and contamination extent. Wetland mitigation costs depend on impact acreage and mitigation banking credit availability in region. Remediation costs not included - can range $50,000 to $5M+ for significant contamination.',
    },

    timeline: {
      total: '4-10 weeks (Phase I only) to 6-18 months (with Phase II, wetlands, ESA)',
      phases: [
        { phase: 'Phase I ESA completion', duration: '3-4 weeks' },
        { phase: 'Phase I review and Phase II scoping', duration: '1 week' },
        { phase: 'Phase II subsurface investigation (if needed)', duration: '4-6 weeks' },
        { phase: 'Wetland delineation and Preliminary JD', duration: '2-4 weeks (delineation) + 60-90 days (Corps review)' },
        { phase: 'ESA Section 7 informal consultation', duration: '30-60 days (if NLAA)' },
        { phase: 'ESA Section 7 formal consultation', duration: '135-180 days (if LAA)' },
        { phase: 'State VCP enrollment and approval', duration: '60-120 days' },
      ],
      factors: [
        'Whether Phase I identifies RECs requiring Phase II investigation',
        'Extent of contamination and number of borings/wells required',
        'Presence of jurisdictional wetlands requiring Corps permit',
        'ESA-listed species presence and federal consultation requirements',
        'State VCP program enrollment and review timelines',
        'Seasonal limitations (wetland delineation, species surveys)',
      ],
    },

    practicalTips: [
      'Order Phase I ESA immediately upon PSA execution - 180-day CERCLA validity clock starts ticking',
      'Use environmental consultant with data center experience who understands RCRA battery waste and UST requirements',
      'Always conduct Phase II if any RECs identified - subsurface contamination liability far exceeds Phase II cost',
      'Review EPA Envirofacts and state environmental databases yourself before Phase I to understand site history',
      'Negotiate environmental insurance (pollution legal liability, cost cap) for sites with residual contamination risk',
      'Complete wetland delineation during growing season (April-October) when vegetation indicators most visible',
      'Submit Army Corps Preliminary JD request early - 60-90 day timeline for written confirmation',
      'Use USFWS IPaC database during site selection to avoid critical habitat and minimize ESA consultation',
      'Enroll in state voluntary cleanup program for contaminated sites - provides liability protection and closure documentation',
      'Budget 12-18 month timeline if Clean Water Act Individual Permit or ESA formal consultation required',
    ],

    commonMistakes: [
      'Using cheapest environmental consultant without verifying EPA AAI Rule professional qualifications',
      'Skipping Phase II investigation when RECs identified to save money and time - false economy',
      'Not completing Phase I within 180 days before acquisition, losing CERCLA innocent landowner defense',
      'Assuming greenfield agricultural sites have no contamination - pesticides and underground fuel tanks common',
      'Failing to update Phase I if closing delayed beyond 180 days from database search date',
      'Ignoring adjoining property contamination that may migrate onto site via groundwater',
      'Not requesting Preliminary Jurisdictional Determination from Army Corps to confirm wetland boundaries',
      'Conducting wetland delineation in winter when hydrophytic vegetation dormant and snow/ice cover soils',
      'Beginning construction before receiving Army Corps Section 404 permit - enforcement actions and stop work orders',
      'Not consulting federally recognized tribes early if archaeological or ESA consultation triggered',
    ],

    faqs: [
      {
        question: 'What is the difference between Phase I and Phase II Environmental Site Assessments?',
        answer: 'Phase I ESA (ASTM E1527-21) is a non-invasive records review, site inspection, and interview process identifying recognized environmental conditions (RECs) indicating potential contamination. Phase II ESA (ASTM E1903-19) involves subsurface investigation with soil borings, monitoring wells, and laboratory analysis to characterize actual contamination extent and concentrations. Phase I costs $3,500-$7,500 and takes 3-4 weeks. Phase II costs $15,000-$150,000+ and takes 4-6 weeks depending on scope.',
      },
      {
        question: 'How long is a Phase I ESA valid for CERCLA liability protection?',
        answer: 'Under EPA All Appropriate Inquiries Rule (40 CFR 312), the environmental database search must be completed within 180 days of property acquisition, and the site inspection and interviews within 1 year. If closing is delayed beyond these timeframes, the Phase I must be updated. The 180-day database search deadline is critical for maintaining CERCLA innocent landowner or bona fide prospective purchaser defenses.',
      },
      {
        question: 'Do I need a Clean Water Act Section 404 permit for my data center site?',
        answer: 'Only if you will fill or discharge into jurisdictional wetlands or waters of the United States. Order a wetland delineation if National Wetlands Inventory maps show wetlands on-site or if site inspection reveals wetland indicators (standing water, hydrophytic vegetation, hydric soils). If jurisdictional wetlands present and impacts unavoidable, you will need either a Nationwide Permit (≤0.5 acre impact, 30-90 days) or Individual Permit (>0.5 acre, 6-18 months). Mitigation required for unavoidable impacts at 1:1 to 3:1 ratios.',
      },
      {
        question: 'What happens if contamination is discovered in the Phase II investigation?',
        answer: 'Options include: (1) Renegotiate purchase price for remediation cost reduction, (2) Require seller to remediate to acceptable standards before closing, (3) Enroll in state voluntary cleanup program for liability protection and regulatory oversight, (4) Obtain environmental insurance (pollution legal liability, cost cap) to cover cleanup costs, or (5) Walk away from transaction if contamination is too extensive. Many states offer brownfields grants ($50,000-$500,000) for cleanup funding. Consult environmental attorney to assess CERCLA liability risk and optimal strategy.',
      },
    ],
  },
];
