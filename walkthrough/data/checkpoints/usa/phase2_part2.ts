import { WalkthroughCheckpoint } from '../../../types/index';

export const USA_PHASE_2_CHECKPOINTS_PART2: WalkthroughCheckpoint[] = [
  {
    id: 'usa-dc-2-3',
    phase: 2,
    checkpoint: 3,
    title: 'Geotechnical & Civil Studies',
    estimatedDuration: '8-12 weeks',
    overview: 'Comprehensive geotechnical and civil engineering investigations are essential for data center site development in the USA. This checkpoint involves detailed subsurface exploration, soil analysis, seismic hazard assessment, and civil infrastructure planning to ensure safe, code-compliant construction. Projects must comply with International Building Code (IBC) seismic design categories, FEMA flood zone designations, and state-specific dam safety regulations. The geotechnical study informs foundation design, site grading, and stormwater management systems. Civil engineering work addresses site access, utilities routing, drainage infrastructure, and compliance with National Pollutant Discharge Elimination System (NPDES) stormwater permits. Understanding soil bearing capacity, liquefaction potential, expansive soil conditions, and groundwater levels is critical for structural design and cost estimation. This phase coordinates closely with environmental assessments and structural engineering teams to develop integrated site development plans that minimize risk and optimize construction schedules.',
    objectives: [
      'Complete subsurface investigation with borings to foundation depth plus 20 feet minimum per IBC requirements',
      'Classify site seismic design category (A through F) per ASCE 7 and IBC Chapter 16 provisions',
      'Evaluate FEMA flood zone designation and determine required flood protection measures if applicable',
      'Design stormwater management system compliant with EPA NPDES Construction General Permit requirements',
      'Assess geotechnical hazards including liquefaction, settlement, expansive soils, and slope stability',
      'Develop civil site plan with grading, drainage, access roads, and utility corridors meeting ADA and fire code requirements'
    ],
    requiredDocuments: [
      {
        name: 'Geotechnical Investigation Report',
        description: 'Comprehensive report per ASTM D420 standards including boring logs, laboratory test results, soil classifications (USCS), bearing capacity recommendations, foundation design parameters, and seismic site class determination',
        required: true
      },
      {
        name: 'Civil Site Plan',
        description: 'Engineered drawings showing site grading, stormwater management facilities, access roads, utility routing, erosion control measures, and compliance with local development standards and ADA requirements',
        required: true
      },
      {
        name: 'NPDES Stormwater Pollution Prevention Plan (SWPPP)',
        description: 'Required for construction sites disturbing 1+ acres, documenting erosion and sediment controls, construction sequencing, inspection protocols, and best management practices per EPA CGP requirements',
        required: true
      },
      {
        name: 'Flood Hazard Evaluation',
        description: 'FEMA Flood Insurance Rate Map (FIRM) review, flood zone determination, hydraulic analysis if in Special Flood Hazard Area (SFHA), and documentation of required flood protection measures per NFIP standards',
        required: false
      }
    ],
    technicalStandards: [
      {
        title: 'ASCE 7: Minimum Design Loads and Associated Criteria for Buildings and Other Structures',
        version: '2022',
        reference: 'Chapter 11 (Seismic) and Chapter 20 (Site Classification)',
        summary: 'Establishes seismic design parameters including site class determination (A-F based on soil properties), seismic design category assignment, mapped spectral accelerations, and design response spectrum. Critical for determining structural design requirements and foundation systems for data centers in seismic zones.'
      },
      {
        title: 'ASTM D1586: Standard Test Method for Standard Penetration Test (SPT) and Split-Barrel Sampling',
        version: '2018',
        reference: 'Complete standard for subsurface investigation',
        summary: 'Defines procedures for performing SPT borings to measure soil resistance and collect samples for classification and testing. SPT N-values inform bearing capacity, liquefaction potential assessment, and seismic site class determination required for IBC compliance.'
      },
      {
        title: 'EPA NPDES Construction General Permit (CGP)',
        version: '2022',
        reference: 'Federal stormwater discharge permit requirements',
        summary: 'Requires coverage for construction activities disturbing 1+ acres, mandating development and implementation of SWPPP with erosion and sediment controls, inspection and monitoring protocols, and discharge quality standards to prevent pollutant discharge to waters of the US.'
      }
    ],
    risks: [
      {
        title: 'Unforeseen Subsurface Conditions',
        description: 'Discovery of poor soil conditions, high groundwater, contaminated soils, underground obstructions, or bedrock shallower/deeper than expected can necessitate foundation redesign and increase costs significantly.',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Conduct comprehensive boring program with minimum 4-6 borings for typical campus sites, extending to foundation depth plus 20 feet',
          'Include geophysical survey (seismic refraction or resistivity) to map subsurface conditions between borings',
          'Review historical aerial photos, topographic maps, and prior site uses to identify potential fill areas or disturbance',
          'Include contingency allowance of 10-15% in foundation budget for unknown conditions',
          'Consider differing site conditions clause in construction contracts with clear procedures for addressing discoveries'
        ]
      },
      {
        title: 'Seismic Liquefaction Potential',
        description: 'Sites with saturated loose sandy soils in moderate to high seismic zones face liquefaction risk, potentially requiring deep foundations, ground improvement (vibro-compaction, stone columns), or site abandonment in severe cases.',
        likelihood: 'low',
        impact: 'critical',
        mitigations: [
          'Perform liquefaction screening per ASCE 7 Chapter 11 and detailed analysis if site class E or F in seismic design categories C-F',
          'Evaluate groundwater depth and soil density (SPT N-values) in upper 50 feet of subsurface profile',
          'Consider ground improvement options early including dynamic compaction, deep soil mixing, or stone columns if liquefaction identified',
          'Evaluate alternative foundation systems such as deep foundations (piles or drilled piers) extending below liquefiable layers',
          'Assess site abandonment vs. mitigation costs during feasibility phase before significant investment'
        ]
      },
      {
        title: 'NPDES Permit Non-Compliance',
        description: 'Inadequate erosion controls, missed inspections, or discharge violations during construction can result in EPA enforcement actions, stop-work orders, fines up to $55,000/day per violation, and project delays.',
        likelihood: 'medium',
        impact: 'medium',
        mitigations: [
          'File NPDES Notice of Intent (NOI) minimum 14 days before construction and implement SWPPP before ground disturbance',
          'Engage qualified SWPPP administrator and inspector with CPESC or CESSWI certification for large projects',
          'Conduct weekly inspections (minimum) and within 24 hours of 0.5-inch+ rainfall events, documenting in inspection reports',
          'Install perimeter controls (silt fence, wattles, inlet protection) before grading and maintain throughout construction',
          'Establish clear chain of command for corrective actions and include NPDES compliance requirements in contractor agreements'
        ]
      }
    ],
    detailedContent: `
## Geotechnical Investigation Program

The geotechnical investigation forms the foundation for data center structural design and site development. A comprehensive boring program should include:

**Boring Layout**: Minimum 4-6 borings for typical 5-10 acre sites, with at least one boring per major building and additional borings in utility corridors and stormwater facilities. Boring spacing typically 100-200 feet on centers, with closer spacing in areas of anticipated variable conditions.

**Boring Depth**: Extend to minimum depth equal to 1.5 times building width below lowest foundation level, or to competent bearing stratum, or minimum 50 feet, whichever is greater. Include minimum one deep boring to 100+ feet to characterize full seismic site profile per ASCE 7 requirements.

**Field Testing**: Standard Penetration Test (SPT) at 5-foot intervals per ASTM D1586, with continuous sampling in upper 20 feet and at significant stratum changes. Consider Cone Penetration Test (CPT) for sites with soft clays or loose sands for continuous profiling.

**Laboratory Testing**: Moisture content and Atterberg limits on all fine-grained samples, grain size analysis on granular soils, consolidation testing for compressible soils, and direct shear or triaxial strength testing for foundation design. Corrosion testing (pH, resistivity, sulfates, chlorides) on representative samples for concrete foundation design.

**Seismic Characterization**: Determine seismic site class per ASCE 7 Chapter 20 based on average shear wave velocity (Vs) in upper 100 feet, SPT N-values, or undrained shear strength. Most data center sites classify as Site Class D (stiff soil) or C (dense soil/soft rock), with implications for seismic design forces.

## IBC Seismic Design Requirements

Data centers must comply with International Building Code (IBC) Chapter 16 seismic provisions, referenced to ASCE 7:

**Seismic Design Category (SDC)**: Determined based on Risk Category (data centers typically III or IV for essential facilities), seismic site class, and mapped spectral accelerations from USGS seismic hazard maps. SDC ranges from A (lowest) to F (highest), with significantly different design requirements.

**Design Implications**: SDC A-B have minimal seismic requirements; SDC C adds specific detailing; SDC D-F require special moment frames, rigorous detailing, peer review, and potentially seismic isolation for critical equipment. West Coast sites typically SDC D-F; Central/Eastern US may be SDC A-C.

**Foundation Design**: Seismic forces influence foundation sizing, reinforcement, and tie-beam requirements. Higher SDC requires tighter development lengths, confinement reinforcement, and capacity design principles. Geotechnical report must provide site-specific ground motion parameters and foundation recommendations compatible with structural seismic design.

## FEMA Flood Zone Compliance

Data centers in Special Flood Hazard Areas (SFHA) face significant regulatory and insurance requirements:

**Flood Zone Determination**: Review FEMA Flood Insurance Rate Maps (FIRMs) to determine if site in SFHA (zones A, AE, AH, AO, V, VE). Zones X (shaded and unshaded) have lower flood risk. Confirm effective FIRM date and check for Letter of Map Amendment (LOMA) or Letter of Map Revision (LOMR) applications.

**NFIP Requirements**: Structures in SFHA must elevate lowest floor (including basement) to or above Base Flood Elevation (BFE) per National Flood Insurance Program regulations, unless LOMR obtained. Non-residential buildings may use dry or wet floodproofing to BFE+1 foot with registered design professional certification.

**Local Ordinances**: Many jurisdictions have freeboard requirements (typically 1-3 feet above BFE) exceeding NFIP minimums. Critical facilities may require 500-year flood protection. Verify local floodplain ordinance requirements.

**Mitigation Options**: Fill and grade site above BFE, elevate building on structural fill or raised foundations, implement floodwalls or levees (requires FEMA approval and LOMR), or avoid SFHA sites for mission-critical data centers given flood risk and insurance costs.

## NPDES Stormwater Management

Construction stormwater management is federally regulated under EPA's NPDES Construction General Permit:

**Permit Coverage**: Required for construction disturbing 1+ acres. Operators must submit Notice of Intent (NOI) electronically minimum 14 days before construction, develop SWPPP before ground disturbance, and implement erosion/sediment controls before grading.

**SWPPP Requirements**: Identify potential pollutant sources, design erosion and sediment controls (perimeter silt fence, stabilized construction entrance, inlet protection, sediment basins), establish inspection and maintenance schedules, and designate responsible parties. SWPPP must be available on-site and updated as conditions change.

**Best Management Practices**: Phased grading to minimize exposed soil area, rapid stabilization of disturbed areas (seeding/mulching within 14 days), perimeter controls installed before grading, inlet protection at all storm drain inlets, and sediment removal from paved areas before runoff.

**Inspection Requirements**: Minimum weekly inspections and within 24 hours of 0.5-inch+ rainfall. Qualified inspector documents conditions, BMP effectiveness, and required corrective actions. Non-compliance findings must be corrected within 7 days (or 3 days for imminent hazards).

## State-Specific Requirements

Several states impose additional geotechnical and civil requirements:

**California**: CEQA requires geologic/seismic hazards analysis. Alquist-Priolo Earthquake Fault Zoning Act prohibits structures across active faults. Dam Safety regulations apply to stormwater detention basins exceeding height/capacity thresholds.

**Washington**: State dam safety applies to detention facilities >6 feet high and >50 acre-feet. SEPA environmental review includes geologic hazards. Ecology stormwater manual requires Low Impact Development (LID) techniques.

**Texas**: Edwards Aquifer regulations in Central Texas require specialized karst feature investigation and protection. TCEQ stormwater permits have additional quality monitoring requirements beyond EPA CGP.

**North Carolina**: Sedimentation and Pollution Control Act requires state permit separate from NPDES, with stricter turbidity limits and buffer requirements near surface waters.
`,
    stepByStep: [
      {
        step: 1,
        title: 'Engage Geotechnical and Civil Engineering Consultants',
        description: 'Issue RFP to qualified firms with data center experience and local knowledge of soil conditions, seismic hazards, and regulatory requirements. Select consultants based on qualifications, schedule, and fee. Ensure scope includes IBC seismic site classification, flood hazard evaluation, and NPDES SWPPP preparation. Typical fees: $15,000-$40,000 for geotechnical study; $25,000-$75,000 for civil design depending on site complexity.'
      },
      {
        step: 2,
        title: 'Complete Subsurface Investigation and Laboratory Testing',
        description: 'Coordinate site access for drilling equipment. Oversee boring program with field inspection by engineer. Typical program: 4-8 borings to 50-100 feet depth with SPT sampling at 5-foot intervals. Collect samples for laboratory testing (classification, strength, consolidation, corrosivity). Schedule: 1-2 weeks field work, 2-3 weeks laboratory testing. Include geophysical survey (seismic refraction) for seismic site class determination if required.'
      },
      {
        step: 3,
        title: 'Review Geotechnical Report and Determine Seismic Design Category',
        description: 'Review draft geotechnical report with structural engineer and project team. Verify seismic site class determination per ASCE 7 Chapter 20 (typically site class C or D). Coordinate with structural engineer to establish Seismic Design Category based on site class, Risk Category, and USGS mapped spectral accelerations. Confirm foundation recommendations (shallow spread footings, mat, or deep foundations) and bearing capacity values. Address any concerns or request additional testing if needed.'
      },
      {
        step: 4,
        title: 'Evaluate FEMA Flood Zone and Design Civil Infrastructure',
        description: 'Obtain FEMA FIRM for site and determine flood zone designation. If in SFHA, engage civil/hydraulic engineer to evaluate flood protection options (site grading above BFE, floodproofing, LOMR application). Develop civil site plan with grading, stormwater management (detention/retention basins, bioswales, permeable pavement), access roads, utility corridors, and erosion control. Ensure compliance with local development standards, ADA, and fire access requirements. Typical deliverable: 30% civil design drawings.'
      },
      {
        step: 5,
        title: 'Prepare NPDES SWPPP and Obtain Permit Coverage',
        description: 'Develop Stormwater Pollution Prevention Plan identifying pollutant sources, erosion/sediment control BMPs, inspection/maintenance procedures, and responsible parties. Submit electronic Notice of Intent (NOI) to EPA minimum 14 days before construction start. Receive permit authorization confirmation and maintain SWPPP on-site. Budget $5,000-$15,000 for SWPPP preparation. Designate qualified SWPPP administrator and inspector (CPESC/CESSWI preferred). Establish NPDES compliance tracking system for inspections and corrective actions.'
      }
    ],
    keyContacts: [
      {
        role: 'Geotechnical Engineer',
        organization: 'Licensed consulting firm with data center and seismic design experience',
        purpose: 'Conducts subsurface investigation, laboratory testing, seismic site classification, foundation design recommendations, and geotechnical engineering report preparation per ASTM D420 and ASCE 7 standards'
      },
      {
        role: 'Civil Engineer',
        organization: 'Licensed PE with expertise in site development, grading, and stormwater management',
        purpose: 'Prepares civil site plans including grading, drainage, stormwater management facilities, access roads, utility routing, erosion control, and ensures compliance with local development codes and ADA requirements'
      },
      {
        role: 'NPDES Compliance Specialist / SWPPP Administrator',
        organization: 'Certified Erosion and Sediment Control Professional (CPESC) or equivalent',
        purpose: 'Prepares NPDES SWPPP, submits NOI, conducts construction phase inspections, documents BMP effectiveness, identifies corrective actions, and ensures ongoing permit compliance to avoid EPA enforcement'
      },
      {
        role: 'Structural Engineer',
        organization: 'Licensed SE coordinating with geotechnical for foundation design',
        purpose: 'Reviews geotechnical recommendations, establishes foundation design loads, coordinates seismic design category determination, and ensures foundation design compatible with geotechnical parameters and IBC/ASCE 7 seismic requirements'
      }
    ],
    estimatedCosts: {
      total: '$75,000 - $200,000',
      breakdown: [
        { item: 'Geotechnical investigation (borings, testing, report)', cost: '$15,000 - $40,000' },
        { item: 'Geophysical survey for seismic site characterization', cost: '$5,000 - $12,000' },
        { item: 'Civil engineering design (grading, drainage, stormwater)', cost: '$25,000 - $75,000' },
        { item: 'NPDES SWPPP preparation and NOI filing', cost: '$5,000 - $15,000' },
        { item: 'Flood hazard evaluation and hydraulic analysis (if SFHA)', cost: '$8,000 - $25,000' },
        { item: 'Topographic survey for civil design (if not completed)', cost: '$10,000 - $25,000' },
        { item: 'Dam safety analysis (if detention basin exceeds thresholds)', cost: '$7,000 - $18,000' }
      ],
      notes: 'Costs scale with site size, subsurface complexity, number of borings, and regulatory requirements. Sites with poor soils, high seismic risk, or flood hazards incur higher investigation and design costs. Additional borings or specialized testing (CPT, liquefaction analysis, rock coring) increase geotechnical costs. LOMR applications for flood zone changes add $15,000-$50,000+ and 6-12 month timeline.'
    },
    timeline: {
      total: '8-12 weeks',
      phases: [
        { phase: 'Consultant selection and contracting', duration: '1-2 weeks' },
        { phase: 'Subsurface investigation field work and laboratory testing', duration: '3-4 weeks' },
        { phase: 'Geotechnical report preparation and review', duration: '2-3 weeks' },
        { phase: 'Civil site plan development (30% design)', duration: '2-3 weeks' },
        { phase: 'NPDES SWPPP preparation and NOI submission', duration: '1-2 weeks concurrent' },
        { phase: 'Flood hazard evaluation and coordination (if applicable)', duration: '2-4 weeks concurrent' }
      ]
    },
    practicalTips: [
      'Schedule geotechnical investigation early in due diligence to identify fatal flaws (bedrock, contamination, poor soils, high groundwater) before significant investment. Build 2-week contingency for weather delays or equipment breakdowns.',
      'Require geotechnical engineer to attend foundation design meetings with structural engineer to ensure seamless coordination. Misunderstandings about bearing capacity, settlement limits, or seismic site class can cause costly foundation redesign.',
      'For seismically active regions (California, Pacific Northwest, Alaska), engage geotechnical and structural engineers with demonstrated seismic design experience. Generic foundation recommendations may not address liquefaction, fault rupture, or SDC D-F special requirements.',
      'If FEMA FIRM shows site in or near SFHA, obtain flood elevation certificate early and evaluate mitigation costs. Raising site 2-3 feet above BFE may cost $200,000-$500,000 in fill and grading but avoids flood insurance and operational risk.',
      'Designate experienced SWPPP administrator before construction and include NPDES compliance as key performance indicator in contractor agreements. EPA inspections and violations are increasingly common; proactive compliance prevents costly stop-work orders and fines.'
    ],
    commonMistakes: [
      'Insufficient boring depth or spacing results in incomplete subsurface characterization. Encountering unexpected conditions during construction necessitates foundation redesign, change orders, and schedule delays. Follow ASTM D420 guidelines and extend borings to 1.5x building width below foundation.',
      'Misclassifying seismic site class or SDC leads to non-compliant structural design and potential building official rejection. Ensure geotechnical engineer determines site class per ASCE 7 Chapter 20 using measured Vs30, SPT N-values, or shear strength, not generic soil descriptions.',
      'Inadequate erosion controls or missed NPDES inspections trigger EPA enforcement actions. Contractors often underestimate stormwater compliance; owner must ensure SWPPP implementation, weekly inspections, and rapid corrective actions. Budget for qualified inspector (CPESC/CESSWI) on large projects.',
      'Building in SFHA without elevating to BFE or obtaining LOMR violates NFIP regulations, prevents flood insurance, and creates operational risk. Banks may refuse financing. Always verify flood zone during due diligence and evaluate mitigation costs before site acquisition.'
    ],
    faqs: [
      {
        question: 'How many geotechnical borings are required for a typical data center site?',
        answer: 'Minimum 4-6 borings for sites under 10 acres, with at least one boring per major building and additional borings in critical areas (utility corridors, stormwater facilities, access roads). Increase density for variable subsurface conditions, large campuses, or high seismic risk. Include one deep boring (100+ feet) for seismic site classification per ASCE 7. Boring spacing typically 100-200 feet on centers; closer spacing (50-100 feet) if soil conditions variable. Budget $2,000-$4,000 per boring including mobilization, drilling, sampling, and laboratory testing.'
      },
      {
        question: 'What is Seismic Design Category and how does it affect data center design?',
        answer: 'Seismic Design Category (SDC) per IBC/ASCE 7 ranges from A (lowest seismic risk) to F (highest), based on site location, seismic site class, and building Risk Category (data centers typically III or IV). SDC A-B have minimal seismic detailing; SDC C requires moderate provisions; SDC D-F mandate special moment frames, rigorous connection detailing, peer review, and potentially seismic isolation for critical equipment. West Coast sites typically SDC D-F, significantly increasing structural costs (10-25% premium) and complexity. SDC also influences foundation design, backup generator anchorage, electrical/mechanical equipment bracing, and raised floor seismic separation.'
      },
      {
        question: 'Can we build a data center in a FEMA Special Flood Hazard Area (SFHA)?',
        answer: 'Technically yes, but highly discouraged for mission-critical facilities. Building in SFHA (zones A, AE, V) requires elevating lowest floor including basement to Base Flood Elevation (BFE) plus local freeboard (typically 1-3 feet), significantly increasing foundation costs. Flood insurance is mandatory and expensive. Equipment, generators, and cooling infrastructure at grade face flood damage risk. Alternative: apply for Letter of Map Revision (LOMR) by raising site above BFE with engineered fill, but process takes 6-12 months and costs $15,000-$50,000+. Preferred approach: avoid SFHA sites during site selection given operational risk and insurance costs.'
      },
      {
        question: 'What are the consequences of NPDES permit violations during construction?',
        answer: 'EPA can issue Notice of Violation (NOV), administrative compliance orders, or civil penalties up to $55,000 per day per violation. State agencies often have concurrent enforcement authority. Common violations: failure to install erosion controls before grading, missed inspections, sediment discharge to waterways, incomplete SWPPP. Consequences include stop-work orders halting construction, mandatory corrective actions, third-party monitoring requirements, and reputational damage. Recent trend: citizen suits under Clean Water Act allowing environmental groups to sue for violations. Prevention: file NOI before construction, implement SWPPP controls before ground disturbance, conduct weekly inspections, document compliance, and address deficiencies within 7 days.'
      }
    ]
  },
  {
    id: 'usa-dc-2-4',
    phase: 2,
    checkpoint: 4,
    title: 'Title, Survey & Easements',
    estimatedDuration: '6-10 weeks',
    overview: 'Securing clear title, accurate boundary surveys, and necessary easements is fundamental to data center site control and development rights. This checkpoint involves obtaining ALTA/NSPS land title surveys meeting lender and insurance requirements, conducting comprehensive title examination to identify liens or encumbrances, negotiating utility easements for power, telecommunications, water, and sewer, and securing access rights across adjacent properties if needed. Data centers require extensive utility infrastructure often crossing multiple parcels, necessitating permanent easements from utilities and neighboring property owners. Survey work must identify boundary monuments, topography, existing improvements, easements, encroachments, and FEMA flood zones. Special considerations include railroad crossings (Surface Transportation Board approval), pipeline easements (PHMSA coordination), and aviation obstruction analysis (FAA Form 7460-1 for structures near airports). Title insurance protects against undiscovered defects, survey errors, and access disputes. Proactive easement negotiation during due diligence prevents project delays and ensures long-term operational rights for maintenance and expansion.',
    objectives: [
      'Obtain ALTA/NSPS Land Title Survey meeting Table A Optional Items per lender requirements and identifying all easements, encroachments, and boundary conditions',
      'Complete title examination and obtain title insurance commitment identifying exceptions, liens, and required curative actions',
      'Negotiate and record utility easements for electric transmission, telecommunications fiber, water, sewer, and gas across subject and adjacent properties',
      'Secure railroad crossing agreements and Surface Transportation Board approval if utilities cross railroad rights-of-way',
      'Coordinate Pipeline and Hazardous Materials Safety Administration (PHMSA) requirements if site near or crossing pipeline easements',
      'File FAA Form 7460-1 Notice of Proposed Construction if structures exceed obstruction standards near airports or heliports'
    ],
    requiredDocuments: [
      {
        name: 'ALTA/NSPS Land Title Survey',
        description: 'Survey prepared by licensed surveyor meeting 2021 ALTA/NSPS standards, including boundary, topography, improvements, easements, encroachments, FEMA flood zones, and Table A Optional Items (zoning, utilities, monumentation) per lender requirements',
        required: true
      },
      {
        name: 'Title Insurance Commitment and Policy',
        description: 'Preliminary title commitment identifying ownership, legal description, exceptions (easements, liens, restrictions), and required Schedule B curative items; final owner\'s and lender\'s title insurance policies issued at closing',
        required: true
      },
      {
        name: 'Utility Easement Agreements',
        description: 'Recorded easement documents granting perpetual rights for electric transmission lines, telecommunications conduits, water/sewer lines, gas pipelines, and access roads across subject property and adjacent parcels with maintenance provisions',
        required: true
      },
      {
        name: 'Railroad Crossing Agreement and STB Authorization',
        description: 'If utilities cross railroad right-of-way: negotiated crossing agreement with railroad company, engineering plans meeting railroad standards, and Surface Transportation Board authorization under 49 USC 10501 (required for jurisdictional crossings)',
        required: false
      }
    ],
    technicalStandards: [
      {
        title: 'ALTA/NSPS Land Title Survey Standards',
        version: '2021',
        reference: 'Minimum Standard Detail Requirements for ALTA/NSPS Land Title Surveys',
        summary: 'National standards jointly published by American Land Title Association and National Society of Professional Surveyors defining minimum survey requirements for commercial transactions. Establishes boundary accuracy, monumentation, title exception location, easement depiction, and Table A optional items (zoning compliance, contours, utilities, parking, etc.). Data center surveys typically require Table A Items 1-4, 6-8, 11, 13, 16, 17, 19 for comprehensive site documentation.'
      },
      {
        title: 'Surface Transportation Board Regulations for Railroad Crossings',
        version: '49 CFR Part 1180',
        reference: 'Regulations governing construction, acquisition, and operation across railroad rights-of-way',
        summary: 'STB regulates construction of utilities and facilities crossing interstate railroad rights-of-way under statutory authority of 49 USC 10501. Requires filing application, railroad consent, engineering plans meeting railroad specifications (typically AREMA standards), and payment of crossing fees. Non-jurisdictional crossings (local railroads, abandoned lines) still require railroad company agreement but not STB authorization.'
      },
      {
        title: 'FAA Obstruction Evaluation / Airport Airspace Analysis (FAA Form 7460-1)',
        version: '14 CFR Part 77',
        reference: 'Objects Affecting Navigable Airspace',
        summary: 'Requires notice to FAA for structures exceeding 200 feet AGL, within airport imaginary surfaces, or meeting other obstruction standards. Data center cooling towers, generators, or antenna support structures may trigger filing. FAA reviews for air navigation hazards and may require marking/lighting. Filing required minimum 45 days before construction; FAA determination typically within 30 days but can extend 75+ days for complex cases.'
      }
    ],
    risks: [
      {
        title: 'Title Defects or Encumbrances',
        description: 'Discovery of senior liens, unrecorded easements, boundary disputes, defective legal descriptions, or missing ownership chain can delay closing, require curative actions, or prevent clear title insurance issuance.',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Order title commitment early in due diligence (within 15 days of contract execution) to identify exceptions and required curative work',
          'Engage experienced real estate attorney to review title commitment and negotiate exception deletions or endorsements',
          'Require seller to cure material title defects (liens, judgments, breaks in chain) as closing condition with sufficient time for resolution',
          'Obtain extended coverage title insurance (ALTA Loan Policy with endorsements) protecting against survey matters, access, zoning',
          'Review recorded easements for conflicts with development plans; negotiate easement relocations or modifications if necessary before closing'
        ]
      },
      {
        title: 'Utility Easement Negotiation Delays',
        description: 'Utility companies, adjacent property owners, or railroads may delay easement negotiations, demand excessive fees, or refuse to grant easements critical for power, fiber, or water service to data center.',
        likelihood: 'high',
        impact: 'critical',
        mitigations: [
          'Initiate utility coordination and easement applications immediately upon site selection; utility design and permitting often 6-12 months',
          'Engage utility companies\' key account managers and economic development representatives to prioritize project and streamline approvals',
          'Identify alternative routing options for critical utilities to avoid dependency on single landowner or railroad crossing approval',
          'Include easement contingency in purchase agreement allowing termination if critical easements not secured within defined period',
          'Budget for easement acquisition costs including landowner payments ($5-25/linear foot common), appraisals, legal fees, and potential condemnation if public utility status allows'
        ]
      },
      {
        title: 'Railroad Crossing Permit Delays',
        description: 'Class I railroads (Union Pacific, BNSF, Norfolk Southern, CSX) have lengthy review processes, expensive fees ($50,000-$500,000+), stringent engineering requirements, and may refuse crossings, delaying or blocking utility installation.',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Identify railroad crossings early during site selection; evaluate alternative sites or routing to avoid crossings if possible',
          'Engage railroad\'s utility crossing coordinator immediately; submit preliminary crossing application and fee deposit to initiate review',
          'Budget 9-12 months minimum for railroad crossing approval including engineering plan development, railroad review, STB filing (if jurisdictional), and construction authorization',
          'Engage railroad crossing consultant or engineer experienced with specific railroad\'s standards (AREMA, railroad-specific specifications)',
          'Consider directional boring under railroad tracks to minimize track disturbance and expedite approval compared to trenching methods'
        ]
      }
    ],
    detailedContent: `
## ALTA/NSPS Land Title Survey Requirements

Data center lenders and institutional owners typically require ALTA/NSPS Land Title Surveys meeting the 2021 Minimum Standard Detail Requirements. These surveys provide comprehensive site documentation exceeding standard boundary surveys:

**Mandatory Elements**: Boundary based on record research and field survey with monuments set at corners, measured improvements (buildings, pavement, utilities), surface water bodies, vegetation in building areas, measured distances to nearest recorded rights-of-way, surveyor certifications to owner and lender.

**Title Exception Location**: Survey must plot all recorded easements, covenants, and restrictions identified in title commitment, showing location, width, and recorded instrument reference. Surveyor certifies whether exceptions conflict with improvements or proposed development.

**Table A Optional Items**: Lenders typically require Items 1-4 (monuments, contours, utilities, parking), 6 (height/floor area), 7 (exterior dimensions), 8 (assessor parcel/zoning), 11 (utilities serving property), 13 (locate wetlands), 16 (substantial features in easements), 17 (no encroachments), 19 (utilities observed but not on record). Confirm required items with lender before survey order.

**FEMA Flood Zone**: Survey must depict flood zone designation, panel number, and BFE if in SFHA. If structures within Zone AE, surveyor provides finished floor elevation and BFE comparison for NFIP compliance documentation.

**Survey Accuracy**: ALTA surveys require positional accuracy within 2cm + 50ppm (approximately 0.07 feet for typical sites). Substantially exceeds standard boundary survey accuracy, providing precise construction layout control.

## Title Examination and Insurance

Title examination identifies ownership chain and encumbrances; title insurance protects against defects:

**Preliminary Title Commitment**: Issued by title company within 5-10 days of order, identifying current owner, legal description, Schedule B exceptions (easements, liens, covenants, restrictions, exceptions to coverage). Review carefully for fatal flaws before significant due diligence expenditure.

**Title Curative**: Work with seller and title company to eliminate or modify unacceptable exceptions. Common issues: outdated easements to defunct utilities, liens from previous owner, breaks in chain of title, defective legal descriptions. Some defects require court action (quiet title); others resolved through affidavits or corrective deeds.

**Title Insurance Policy**: Issued at closing, insuring owner and lender against losses from title defects, forgery, undisclosed heirs, survey errors (with survey coverage endorsement), and access issues. Policy amount equals purchase price (owner's policy) or loan amount (lender's policy). Premium is one-time fee at closing, typically 0.5-1.0% of insured amount depending on state.

**Endorsements**: Lenders require additional coverage through endorsements: ALTA 9 (Restrictions, Covenants, Conditions), ALTA 3.1 (Zoning), ALTA 8.1 (Environmental Protection Lien), ALTA 22 (Location), ALTA 28 (Encroachments, Easements). Owner should also obtain endorsements for comprehensive protection.

**Survey Exception**: Standard policies except survey matters from coverage. Deletion of survey exception requires ALTA survey and Survey Coverage Endorsement, transferring survey-related risks to title insurer. Essential for institutional ownership.

## Utility Easement Planning and Negotiation

Data centers require multiple utility easements, often crossing neighboring properties:

**Electric Transmission**: Primary and redundant feeders from different substations require overhead or underground easements. Easements typically 20-60 feet wide depending on voltage and burial depth. Negotiate with electric utility (which may have eminent domain authority) and affected landowners. Include maintenance access provisions and vegetation management rights.

**Telecommunications**: Fiber optic cables from multiple carriers require conduit easements to meet diversity requirements. Easements typically 10-20 feet wide, often paralleling road rights-of-way. Coordinate with incumbent local exchange carriers (ILECs), competitive carriers, and dark fiber providers. Include provisions for future cable additions and maintenance.

**Water and Sewer**: Potable water and sanitary sewer (or water for evaporative cooling) may require off-site extensions with easements across intervening properties. Easements typically 15-30 feet wide for gravity sewer; narrower for water. Negotiate with municipal utility and landowners. Coordinate depth and alignment with other utilities to avoid conflicts.

**Natural Gas**: If gas-fired generators, gas easement required from interstate or local gas pipeline. Coordinate with pipeline company regarding easement width, setbacks, and PHMSA safety requirements (below).

**Access Easements**: Ingress/egress easement required if property lacks direct public road frontage, or if utility/maintenance access crosses neighboring parcels. Minimum 20-30 feet wide for emergency vehicle access; wider for construction. Include reciprocal provisions if providing access to neighbor's rear land.

**Easement Documentation**: Easements must be in writing, signed by grantor, with legal description prepared by surveyor, and recorded in county land records to bind future owners. Include express provisions for maintenance responsibilities, insurance, indemnification, and termination conditions.

## Railroad Crossing Coordination

Utility installations crossing railroad rights-of-way face complex regulatory and engineering requirements:

**Jurisdictional Determination**: Surface Transportation Board (STB) regulates crossings of interstate common carrier railroads under 49 USC 10501. File STB application if: (1) crossing interstate railroad, (2) railroad refuses consent or demands unreasonable terms, or (3) to establish federal jurisdiction over terms. Local/abandoned railroads require company consent only.

**Railroad Application Process**: Contact railroad's utility crossing coordinator and submit preliminary application with site plan, utility type/size, crossing method, and construction schedule. Railroad reviews for operational safety and impacts. Prepare detailed engineering plans meeting railroad specifications (typically AREMA Manual for Railway Engineering standards specific to railroad).

**Crossing Fees**: Railroads charge fees covering review, engineering, flagging, and future maintenance. Fees vary widely: $50,000-$150,000 typical for simple utility crossing; $200,000-$500,000+ for complex crossings or multiple tracks. Negotiate fees and include in project budget.

**Construction Requirements**: Railroad typically requires boring/jacking under tracks (no open trenching), minimum depth below rail base (often 6-10 feet), steel casing pipe, non-destructive testing (NDT) of welds, and railroad flagging during construction. Some railroads require contractor pre-qualification and insurance ($25M+ limits common).

**Timeline**: Railroad crossing approval process typically 6-12 months from initial application to construction authorization. Include in critical path schedule and initiate early. STB filing adds 2-4 months for jurisdictional crossings.

## Pipeline Safety Coordination (PHMSA)

Sites near or requiring crossings of interstate natural gas or hazardous liquid pipelines must comply with Pipeline and Hazardous Materials Safety Administration (PHMSA) regulations:

**Pipeline Location**: Use National Pipeline Mapping System (NPMS) to identify pipeline locations during site selection. Confirm with pipeline operators during due diligence. Pipelines have permanent easements typically 25-100 feet wide with building setback requirements.

**Excavation Safety**: Federal law (49 CFR Part 196) and state laws require calling 811 (national One Call system) minimum 2-3 business days before excavation to mark underground utilities including pipelines. Failure to call before digging can result in pipeline strikes, explosions, civil penalties, and criminal liability.

**Encroachment Agreements**: Construction within pipeline easement or setback area requires pipeline operator consent and encroachment agreement. Operator reviews for compatibility with pipeline safety, imposes restrictions (e.g., no heavy equipment, minimum depths, fire protection), and may charge fees. Agreements required for buildings, roads, drainage structures, or landscaping in easement.

**Pipeline Crossing**: Crossing pipeline with other utilities requires operator approval, detailed engineering plans, minimum crossing depth (typically 24+ inches below pipe, more for HVL pipelines), casing pipe, bore/jack installation (no open cut), and operator inspection. Crossing fees similar to railroad crossings.

**Facility Siting**: If constructing occupied structures (office building, NOC) near transmission pipelines, review pipeline operator's facility siting guidelines and consider third-party risk assessment per PHMSA recommendations. Coordinate building location to maximize separation from pipeline and minimize occupancy near pipeline.

## FAA Airspace Analysis and Obstruction Marking

Data center structures near airports may require FAA notification and coordination:

**Notice Criteria (14 CFR Part 77)**: File FAA Form 7460-1 Notice of Proposed Construction if structure: (1) exceeds 200 feet above ground level; (2) within airport imaginary surfaces (approach, transitional, horizontal) regardless of height; (3) within glide slope or instrument approach areas; or (4) meets other obstruction criteria. Cooling towers, generators on rooftops, or antenna towers commonly trigger filing.

**Filing Process**: Submit Form 7460-1 electronically via FAA Obstruction Evaluation / Airport Airspace Analysis (OE/AAA) system minimum 45 days before construction (120 days recommended). Include site coordinates (NAD 83), structure height above ground, elevation MSL, and construction completion date. No filing fee.

**FAA Determination**: FAA reviews for air navigation hazards and issues Determination of No Hazard (preferred), Determination of Hazard, or Conditional Determination. Review typically 30 days but can extend 75+ days for complex cases requiring aeronautical study. Hazard determination may require structure redesign/relocation or lighting/marking.

**Marking and Lighting**: If determination requires, structure must be painted (aviation orange/white pattern) and/or lighted (red obstruction lights) per FAA Advisory Circular 70/7460-1. Lighting requirements depend on structure height and proximity to airports. Compliance mandatory; FAA monitors via satellite imagery and imposes civil penalties for violations.

**Airport Zoning**: Some airports impose local zoning overlays restricting building heights in approach zones. Verify local airport zoning ordinances during due diligence to ensure data center height compatible with airport height limits.
`,
    stepByStep: [
      {
        step: 1,
        title: 'Order ALTA/NSPS Survey and Title Commitment',
        description: 'Within 15 days of site control, order ALTA/NSPS Land Title Survey from licensed surveyor and title insurance commitment from title company. Provide surveyor with legal description, title commitment (when available), and Table A optional items required by lender (typically Items 1-4, 6-8, 11, 13, 16, 17, 19). Survey cost: $8,000-$25,000 depending on site size and complexity. Survey timeline: 3-5 weeks. Order preliminary title commitment simultaneously; delivery 5-10 days. Review both for fatal flaws (boundary disputes, access issues, utility conflicts, title defects).'
      },
      {
        step: 2,
        title: 'Review Title Commitment and Initiate Curative Actions',
        description: 'Engage real estate attorney to review preliminary title commitment Schedule B exceptions. Identify unacceptable exceptions: unpaid liens, easements conflicting with development, deed restrictions prohibiting data center use, breaks in chain of title. Coordinate with seller and title company to cure defects: obtain lien releases, quiet title actions for old easements, corrective deeds for legal description errors. Negotiate deletion of standard exceptions (mechanic\'s liens, parties in possession, survey matters) through extended coverage endorsements. Timeline: 2-4 weeks for straightforward curative; 2-6 months for title litigation.'
      },
      {
        step: 3,
        title: 'Identify Utility Easement Requirements and Initiate Applications',
        description: 'Based on utility preliminary engineering, identify required easements for electric transmission, telecommunications fiber, water, sewer, gas. Engage surveyor to prepare easement legal descriptions and exhibits showing easement location, width, and purpose. Initiate easement applications with utility companies for on-site easements; negotiate with adjacent landowners for off-site easements across their property. Budget easement acquisition costs: utility company easements often no cost but may have ongoing access requirements; private landowner easements typically $5-$25/linear foot plus legal fees. Initiate negotiations immediately; easement recordation often on critical path.'
      },
      {
        step: 4,
        title: 'Coordinate Railroad and Pipeline Crossings (if applicable)',
        description: 'If utilities cross railroad right-of-way, contact railroad utility crossing coordinator and submit preliminary application with site plan and utility details. Engage railroad crossing consultant to prepare engineering plans meeting railroad standards (AREMA specifications). Budget crossing fees ($50,000-$500,000+) and 6-12 month timeline. If near pipelines, identify operators via NPMS, contact for coordination, and submit encroachment or crossing applications if construction within pipeline easement. Review pipeline operator facility siting guidelines. Coordinate with utility engineers to optimize routing minimizing crossings.'
      },
      {
        step: 5,
        title: 'File FAA Form 7460-1 and Finalize Title Insurance',
        description: 'If data center structures (cooling towers, generators, antennas) exceed 200 feet or within airport imaginary surfaces, file FAA Form 7460-1 via OE/AAA system minimum 45 days before construction. Coordinate with structural engineer and architect on filing. Receive FAA determination (typically 30-75 days) and incorporate marking/lighting requirements into design if required. Simultaneously, finalize Schedule B exceptions with title company, obtain required endorsements (ALTA 9, 3.1, 8.1, 22, 28, Survey Coverage), and prepare for title policy issuance at closing. Record easements before or concurrent with closing to ensure insurable access to utilities and public roads.'
      }
    ],
    keyContacts: [
      {
        role: 'Land Surveyor (Licensed Professional Surveyor)',
        organization: 'Survey firm with ALTA/NSPS survey experience and local knowledge',
        purpose: 'Prepares ALTA/NSPS Land Title Survey meeting 2021 standards and Table A optional items, researches recorded easements and plats, establishes boundary monumentation, provides topographic survey for civil design, prepares easement legal descriptions and exhibits'
      },
      {
        role: 'Title Insurance Company / Title Attorney',
        organization: 'National title insurer (First American, Fidelity, Stewart, Chicago Title) and affiliated attorney',
        purpose: 'Conducts title examination, issues preliminary title commitment, coordinates curative actions for title defects, underwrites title insurance policies and endorsements, ensures clear title at closing, defends against covered title claims post-closing'
      },
      {
        role: 'Real Estate Attorney',
        organization: 'Law firm with commercial real estate and utility easement experience',
        purpose: 'Reviews title commitment and survey for issues, negotiates easement agreements with utilities and landowners, prepares or reviews railroad crossing agreements and STB applications, coordinates closing and document recording, ensures compliance with zoning and land use restrictions'
      },
      {
        role: 'Railroad Crossing Coordinator / Consultant',
        organization: 'Railroad utility department or specialized railroad crossing engineering firm',
        purpose: 'Coordinates utility crossing applications with Class I railroads (Union Pacific, BNSF, Norfolk Southern, CSX), prepares engineering plans meeting AREMA and railroad-specific standards, negotiates crossing fees and agreements, manages STB filing for jurisdictional crossings, coordinates flagging and construction requirements'
      }
    ],
    estimatedCosts: {
      total: '$75,000 - $400,000+',
      breakdown: [
        { item: 'ALTA/NSPS Land Title Survey with Table A items', cost: '$8,000 - $25,000' },
        { item: 'Title insurance (owner\'s and lender\'s policies with endorsements)', cost: '$15,000 - $75,000' },
        { item: 'Title curative actions (lien releases, quiet title, corrective deeds)', cost: '$5,000 - $50,000' },
        { item: 'Real estate attorney fees (title review, easement negotiation, closing)', cost: '$15,000 - $50,000' },
        { item: 'Utility easement acquisition (landowner payments, appraisals, legal)', cost: '$20,000 - $150,000' },
        { item: 'Railroad crossing fees, engineering, and permits (if applicable)', cost: '$50,000 - $500,000+' },
        { item: 'Pipeline crossing/encroachment fees and engineering (if applicable)', cost: '$10,000 - $75,000' },
        { item: 'FAA Form 7460-1 aeronautical survey and filing (if required)', cost: '$2,000 - $8,000' },
        { item: 'Survey monumentation, easement descriptions, and exhibit preparation', cost: '$5,000 - $15,000' }
      ],
      notes: 'Costs highly variable based on title complexity, easement requirements, and railroad/pipeline involvement. Simple sites with clean title and on-site utilities at low end; complex sites requiring extensive off-site easements, railroad crossings, and title curative at high end. Railroad crossing fees alone can reach $500,000+ for major crossings. Budget contingency 20-30% for unforeseen title issues or easement acquisition challenges. Condemnation proceedings if necessary add $50,000-$200,000+ in legal fees and appraisals.'
    },
    timeline: {
      total: '6-10 weeks (without railroad crossings); 9-15 months (with railroad crossings)',
      phases: [
        { phase: 'Survey and title commitment order and delivery', duration: '3-5 weeks' },
        { phase: 'Title review and curative actions', duration: '2-4 weeks (simple) to 2-6 months (complex)' },
        { phase: 'Easement negotiation and legal description preparation', duration: '4-8 weeks concurrent' },
        { phase: 'Easement recording and title policy issuance', duration: '1-2 weeks at closing' },
        { phase: 'Railroad crossing application and approval (if applicable)', duration: '6-12 months' },
        { phase: 'FAA Form 7460-1 filing and determination (if required)', duration: '30-75 days' }
      ]
    },
    practicalTips: [
      'Order ALTA survey and title commitment within 15 days of site control to identify fatal flaws early. Discovery of access issues, easement conflicts, or title defects after significant due diligence expenditure can necessitate site abandonment or expensive fixes.',
      'Require seller to provide copies of all recorded easements, covenants, and restrictions with title commitment. Review carefully with development team and attorney to identify conflicts with data center layout, utility routing, or operational restrictions before closing.',
      'Initiate utility easement coordination immediately upon site selection. Utility design and permitting often 6-12 months; easement recordation is frequently on critical path. Engage utility key account managers and economic development staff to prioritize project and streamline approvals.',
      'For railroad crossings, engage experienced railroad crossing consultant early and budget substantial fees ($50,000-$500,000+) and time (6-12 months). Class I railroads have stringent requirements and lengthy approval processes. Consider alternative routing to avoid crossings if possible during site selection.',
      'If FAA filing required, coordinate early with structural and MEP engineers to minimize structure heights. Minor design modifications may eliminate FAA lighting/marking requirements, reducing capital and operating costs. File minimum 120 days before construction (45 days required) to allow time for redesign if hazard determination issued.'
    ],
    commonMistakes: [
      'Ordering standard boundary survey instead of ALTA/NSPS survey meeting lender requirements. Lender rejects inadequate survey at closing, necessitating re-survey and delaying project 3-5 weeks. Confirm required Table A items with lender before ordering survey.',
      'Failing to record easements before or concurrent with closing. Unrecorded easements don\'t run with the land and may not bind future owners. Utilities may refuse service without recorded easements. Ensure all critical easements recorded and insured before closing or in escrow with closing.',
      'Underestimating railroad crossing timeline and costs. Applicants often assume 60-90 day approval; reality 6-12+ months with fees exceeding $100,000-$500,000. Identify crossings during site selection and initiate applications during due diligence to avoid critical path delays.',
      'Building within pipeline easement or setback without operator consent. Pipeline operators can demand removal of non-compliant structures, refuse occupancy, or impose significant retrofits. Review pipeline easements during due diligence and coordinate encroachment agreements before construction.'
      ],
    faqs: [
      {
        question: 'What is an ALTA survey and why do lenders require it?',
        answer: 'ALTA/NSPS Land Title Survey is a comprehensive boundary survey meeting national standards jointly published by American Land Title Association and National Society of Professional Surveyors. ALTA surveys include boundary, topography, improvements, easements, encroachments, FEMA flood zones, zoning, and optional Table A items (contours, utilities, parking, etc.). Lenders require ALTA surveys because they provide detailed site documentation supporting title insurance, revealing potential issues (encroachments, easement conflicts, access problems) that could affect property value or loan security. Survey accuracy (2cm + 50ppm) exceeds standard boundary surveys, providing precise construction layout control. Cost: $8,000-$25,000 depending on site size; timeline: 3-5 weeks.'
      },
      {
        question: 'How long does railroad crossing approval take and what does it cost?',
        answer: 'Railroad crossing approval typically requires 6-12 months from initial application to construction authorization, though complex crossings can extend to 18+ months. Process includes: preliminary application (1-2 months), engineering plan preparation meeting railroad standards (2-3 months), railroad review and comments (3-6 months), STB filing if jurisdictional (2-4 months concurrent), and final construction authorization. Costs vary widely: $50,000-$150,000 for simple utility crossings; $200,000-$500,000+ for complex crossings or multiple tracks. Fees cover railroad engineering review, flagging, insurance, future maintenance, and overhead. Class I railroads (Union Pacific, BNSF, Norfolk Southern, CSX) have most stringent requirements and highest fees. Budget substantial time and cost; engage experienced crossing consultant early.'
      },
      {
        question: 'What utility easements are typically required for data centers?',
        answer: 'Data centers require multiple utility easements: (1) Electric transmission easements (20-60 feet wide) for primary and redundant feeders from different substations, often crossing neighboring parcels; (2) Telecommunications easements (10-20 feet wide) for fiber optic cables from multiple carriers to meet diversity requirements; (3) Water/sewer easements (15-30 feet wide) for potable water supply and sanitary sewer or cooling water; (4) Natural gas easements (varies) if gas-fired generators; (5) Access easements (20-30+ feet wide) for ingress/egress if no direct road frontage or for utility maintenance. Easements must be in writing, with legal description, signed by grantor, and recorded. Include maintenance, insurance, and indemnification provisions. Negotiate during due diligence; easement recordation often on critical path.'
      },
      {
        question: 'When is FAA Form 7460-1 filing required for data center structures?',
        answer: 'FAA Form 7460-1 Notice of Proposed Construction required per 14 CFR Part 77 if structure: (1) exceeds 200 feet above ground level; (2) within airport imaginary surfaces (approach, transitional, horizontal surfaces) regardless of height; (3) within instrument approach or departure areas; or (4) meets other obstruction criteria. Data center cooling towers, generators on rooftops, exhaust stacks, or antenna towers commonly trigger filing even if under 200 feet due to proximity to airports. File electronically via FAA OE/AAA system minimum 45 days before construction (120 days recommended). FAA reviews for air navigation hazards and issues determination (typically 30-75 days). Hazard determination may require structure redesign, relocation, or lighting/marking. No filing fee. Check airport proximity early in site selection; verify local airport zoning height restrictions.'
      }
    ]
  },
  {
    id: 'usa-dc-2-5',
    phase: 2,
    checkpoint: 5,
    title: 'Zoning & Land Use Entitlements',
    estimatedDuration: '3-9 months',
    overview: 'Securing zoning approvals and land use entitlements is often the most complex and time-consuming aspect of data center site development in the USA. This checkpoint involves verifying permitted use under local zoning ordinances, obtaining conditional/special use permits if required, navigating federal and state environmental review processes (NEPA, CEQA, SEPA), and negotiating community benefit agreements. Data centers are energy-intensive facilities that may require rezoning, variances, or special permits even in industrial zones due to power demand, water consumption, noise, and traffic impacts. Federal projects or those involving federal permits/funding trigger National Environmental Policy Act (NEPA) review ranging from Categorical Exclusion to Environmental Assessment to full Environmental Impact Statement. California projects over specified thresholds require California Environmental Quality Act (CEQA) review; Washington requires State Environmental Policy Act (SEPA) compliance. Local opposition related to energy consumption, water use, or community impacts can delay or block projects, making early community engagement and benefit negotiations critical. This phase requires coordination with planning departments, environmental agencies, community stakeholders, and elected officials to secure discretionary approvals.',
    objectives: [
      'Verify data center use permitted by-right or conditionally under existing zoning, or identify rezoning/variance requirements',
      'Prepare and submit special use permit, conditional use permit, or site plan approval application per local zoning ordinance procedures',
      'Determine NEPA applicability and coordinate federal environmental review (CE, EA, or EIS) if federal nexus exists',
      'Conduct CEQA environmental review (Negative Declaration, Mitigated Negative Declaration, or EIR) for California projects',
      'Complete SEPA environmental review and threshold determination for Washington projects over exempt thresholds',
      'Negotiate community benefit agreements addressing local concerns (jobs, tax revenue, infrastructure, environmental mitigation) and secure public support'
    ],
    requiredDocuments: [
      {
        name: 'Zoning Verification Letter or Determination',
        description: 'Official written confirmation from local planning/zoning department that data center use is permitted under current zoning classification, or identification of required rezoning, variance, conditional use permit, or special exception',
        required: true
      },
      {
        name: 'Special Use Permit / Conditional Use Permit Application',
        description: 'Complete application per local ordinance including site plan, architectural renderings, traffic study, environmental assessment, utility demand analysis, noise study, and justification for approval standards (compatibility, public benefit, mitigation measures)',
        required: true
      },
      {
        name: 'NEPA Documentation (Categorical Exclusion, EA, or EIS)',
        description: 'If federal nexus exists (federal land, permits, or funding): Categorical Exclusion documentation, Environmental Assessment with FONSI (Finding of No Significant Impact), or full Environmental Impact Statement with Record of Decision per 40 CFR 1500-1508',
        required: false
      },
      {
        name: 'CEQA Initial Study and Environmental Document (California)',
        description: 'For California projects: Initial Study evaluating environmental impacts, leading to Negative Declaration (no significant impacts), Mitigated Negative Declaration (impacts mitigated), or full Environmental Impact Report for significant unavoidable impacts, with public review and findings',
        required: false
      }
    ],
    technicalStandards: [
      {
        title: 'National Environmental Policy Act (NEPA)',
        version: '42 USC 4321-4347, 40 CFR Parts 1500-1508',
        reference: 'NEPA regulations updated 2020, effective September 2020',
        summary: 'Requires federal agencies to assess environmental effects of proposed major federal actions before decisions. Three levels: (1) Categorical Exclusion (CE) for actions with no significant impacts; (2) Environmental Assessment (EA) to determine significance, resulting in Finding of No Significant Impact (FONSI) or requirement for EIS; (3) Environmental Impact Statement (EIS) for actions with significant impacts, requiring alternatives analysis, public comment, and Record of Decision. Data centers trigger NEPA if on federal land, require Corps of Engineers 404 permit, involve federal funding, or other federal nexus.'
      },
      {
        title: 'California Environmental Quality Act (CEQA)',
        version: 'Cal. Pub. Res. Code §21000-21189, 14 CCR §15000-15387',
        reference: 'CEQA Guidelines as amended 2023',
        summary: 'Requires state and local agencies to identify significant environmental impacts of proposed projects and mitigate impacts where feasible. Process: (1) determine if project subject to CEQA or exempt; (2) conduct Initial Study; (3) prepare Negative Declaration (no significant impacts), Mitigated Negative Declaration (impacts fully mitigated), or Environmental Impact Report (significant unavoidable impacts); (4) public review (30-45 days); (5) certification and findings; (6) mitigation monitoring. Data centers trigger CEQA as discretionary projects requiring permits; exemptions rare. Timeline: 6-18+ months depending on document type.'
      },
      {
        title: 'Washington State Environmental Policy Act (SEPA)',
        version: 'RCW 43.21C, WAC 197-11',
        reference: 'SEPA Rules as amended 2023',
        summary: 'Requires state and local agencies to identify and evaluate probable environmental impacts before approving projects. Process: (1) threshold determination (categorical exemption, Determination of Non-Significance DNS, or Determination of Significance DS requiring EIS); (2) environmental checklist submitted by applicant; (3) agency issues threshold determination; (4) if DS, prepare EIS with alternatives, mitigation, and public comment; (5) final decision. Data centers often categorically exempt if under thresholds for land disturbance, building size, water/sewer capacity. If not exempt, typically DNS with mitigation. Timeline: 2-8 months.'
      }
    ],
    risks: [
      {
        title: 'Local Opposition and Project Delays',
        description: 'Community concerns about energy consumption, water use, noise, traffic, or lack of local employment can mobilize opposition, resulting in public hearing delays, additional conditions, restrictive permit terms, or project denial by elected officials.',
        likelihood: 'high',
        impact: 'critical',
        mitigations: [
          'Initiate early community outreach before formal application, engaging neighborhood associations, chambers of commerce, and local officials to explain project benefits',
          'Emphasize economic benefits in presentations: construction jobs, permanent employment, property tax revenue, infrastructure investments, and community contributions',
          'Negotiate community benefit agreements addressing specific concerns: local hiring commitments, educational partnerships, infrastructure improvements, environmental offsets',
          'Retain local public relations or government affairs consultant with relationships to elected officials, planning commissioners, and community leaders',
          'Prepare for public hearings with professional presentations, technical expert testimony, and community supporters organized to testify in favor of project'
        ]
      },
      {
        title: 'NEPA/CEQA/SEPA Environmental Review Delays',
        description: 'Federal or state environmental review processes (NEPA, CEQA, SEPA) can extend timelines 6-24+ months, require costly environmental studies, mandate project modifications, or result in litigation delaying or blocking project approval.',
        likelihood: 'medium',
        impact: 'critical',
        mitigations: [
          'Determine NEPA/CEQA/SEPA applicability early during site selection; avoid sites with federal nexus or requiring EIS-level review if schedule-constrained',
          'Engage environmental consultants with NEPA/CEQA/SEPA experience to prepare high-quality Initial Studies/EAs minimizing likelihood of agency requests for full EIS/EIR',
          'Front-load environmental studies (biological surveys, cultural resources, traffic, noise, air quality) to support expedited review and reduce agency comments',
          'Coordinate closely with lead agency staff to understand concerns, incorporate feedback, and build consensus before public draft release',
          'Budget for CEQA/NEPA litigation contingency; challenges common in California. Ensure CEQA compliance meticulous to withstand judicial review under substantial evidence standard'
        ]
      },
      {
        title: 'Conditional Use Permit Denial or Restrictive Conditions',
        description: 'Planning commissions or elected officials may deny special use permits based on compatibility concerns, or impose conditions (operational restrictions, bonding, additional setbacks, screening) that increase costs or limit operational flexibility.',
        likelihood: 'medium',
        impact: 'high',
        mitigations: [
          'Retain experienced land use attorney and local zoning consultant to navigate local approval process and build relationships with planning staff and commissioners',
          'Demonstrate compliance with conditional use permit approval standards (compatibility, no adverse impacts, public benefit) through comprehensive application with traffic, noise, visual impact studies',
          'Proactively offer mitigation measures (landscaping, screening, noise barriers, traffic improvements) addressing anticipated concerns before agency imposes more onerous conditions',
          'Engage with planning commissioners individually before public hearing to explain project, address concerns, and gauge support level',
          'If permit denied or unacceptable conditions imposed, evaluate appeal to city council/county commissioners or, as last resort, litigation challenging denial as arbitrary and capricious'
        ]
      }
    ],
    detailedContent: `
## Zoning Classification and Permitted Use Determination

The first step in land use entitlements is determining whether data centers are permitted under existing zoning:

**Zoning Classification**: Obtain zoning map and ordinance from local planning department identifying site's zoning district (e.g., I-2 Heavy Industrial, M-1 Light Industrial, BP Business Park). Verify zoning designation on ALTA survey matches official zoning map.

**Permitted Use Analysis**: Review zoning ordinance use table to determine if "data center" is listed as permitted use. If not explicitly listed, determine if data centers fit within broader use categories like "industrial use," "communications facility," "essential services," or "utility." Some ordinances permit data centers by-right in industrial zones; others require conditional/special use permits even in industrial zones due to high power demand and operational characteristics.

**Conditional vs. Permitted Use**: Permitted (by-right) uses can proceed with administrative site plan approval. Conditional/special uses require public hearing before planning commission or elected body with discretionary approval based on findings (compatibility, no adverse impacts, public benefit). Conditional use process adds 3-6 months and introduces political risk.

**Rezoning**: If data center use not permitted under existing zoning, rezoning (zoning map amendment) required. Rezoning is legislative act by city council/county commission, requires comprehensive plan consistency, and faces significant political scrutiny. Timeline: 6-12 months. Success depends on comprehensive plan land use designation, surrounding uses, and political support. Avoid rezoning if possible during site selection.

**Variances**: Variances provide relief from dimensional requirements (setbacks, height, lot coverage) when strict application creates undue hardship. Variance approval requires showing: (1) practical difficulty or unnecessary hardship from unique property conditions; (2) not self-created; (3) maintains intent of ordinance. Use variances (changing permitted uses) are generally unavailable; property must be rezoned.

**Development Standards**: Even if data center permitted, must comply with zoning ordinance development standards: setbacks, height limits, lot coverage, parking, landscaping, screening, lighting, and architectural requirements. Review carefully with site planner and architect to ensure conceptual layout complies or identify necessary variances/waivers.

## Special Use Permit / Conditional Use Permit Process

Most jurisdictions require special/conditional use permits (SUP/CUP) for data centers, even in industrial zones:

**Application Requirements**: Comprehensive application packages typically include: site plan showing buildings, parking, utilities, stormwater, landscaping; architectural renderings/elevations; traffic impact study; environmental assessment; utility demand analysis (power, water, sewer); noise study; lighting plan; and narrative addressing approval standards.

**Approval Standards**: SUP/CUP ordinances establish approval findings required for permit issuance. Common standards: (1) compatibility with surrounding uses; (2) adequate public facilities (roads, utilities, emergency services); (3) no adverse impacts (traffic, noise, lighting, environmental); (4) consistency with comprehensive plan; (5) public benefit. Application must demonstrate satisfaction of each standard through technical studies and mitigation commitments.

**Public Hearing Process**: SUP/CUP requires public hearing before planning commission (sometimes elected body). Process: (1) application submittal and completeness review; (2) staff review and report to commission (30-60 days); (3) public notice (property posting, adjacent property owner mail notice, newspaper publication 10-30 days before hearing); (4) planning commission hearing with public comment; (5) commission decision (approval, conditional approval, denial); (6) appeal period (10-30 days to city council/county commission).

**Conditions of Approval**: Planning commissions impose conditions addressing impacts and ensuring compliance: enhanced landscaping/screening, noise barriers, lighting restrictions, traffic mitigation (turn lanes, signals, road improvements), operational limitations (hours, truck traffic), performance bonds, annual reporting. Some conditions reasonable; others may significantly increase costs or limit operational flexibility. Negotiate conditions through pre-hearing staff coordination and hearing testimony.

**Timeline**: SUP/CUP process typically 3-6 months from application to final decision, assuming no appeals. Complex projects or significant opposition can extend to 9-12 months.

## National Environmental Policy Act (NEPA) Compliance

NEPA requires federal agencies to assess environmental impacts before approving major federal actions:

**Federal Nexus Determination**: NEPA applies if project: (1) on federal land; (2) requires federal permit (e.g., Corps of Engineers 404 wetland permit, endangered species consultation); (3) receives federal funding; or (4) federal agency decision/approval required. Most private data centers on private land avoid NEPA unless wetlands or threatened/endangered species trigger federal permits.

**Categorical Exclusion (CE)**: Actions with no significant environmental impacts may qualify for CE, documented in brief memo without public process. CEs cover routine actions like administrative approvals. Data centers rarely qualify for CE due to scale and potential impacts.

**Environmental Assessment (EA)**: If not categorically excluded, agency prepares EA (or applicant prepares under agency supervision) evaluating potential environmental impacts: land use, air quality, water resources, biological resources, cultural resources, traffic, noise, cumulative impacts. EA concludes with Finding of No Significant Impact (FONSI) if impacts not significant, or determination that EIS required. Public comment opportunity (30 days). Timeline: 6-12 months.

**Environmental Impact Statement (EIS)**: Required for major federal actions significantly affecting environment. EIS is comprehensive analysis of impacts, alternatives (including no-action), and mitigation measures. Process: Notice of Intent, scoping (public input on scope), draft EIS, public comment (45 days), final EIS addressing comments, Record of Decision. Timeline: 18-36+ months. Expensive ($500K-$2M+) and subject to litigation. Avoid projects requiring EIS if possible.

**Mitigation and Monitoring**: NEPA requires consideration of mitigation measures and may impose monitoring requirements. Mitigation may include design changes, operational restrictions, offsets (habitat restoration, conservation easements), or compensation. Agencies may require mitigation monitoring and reporting.

## California Environmental Quality Act (CEQA) Compliance

CEQA applies to discretionary projects by state/local agencies in California:

**Applicability**: CEQA triggered by discretionary agency approvals (conditional use permits, rezoning, design review) for private projects or direct agency projects. Ministerial approvals (building permits for by-right uses) exempt. Data centers typically require discretionary permits, triggering CEQA.

**Exemptions**: Statutory and categorical exemptions available for certain project types. Common exemptions: existing facilities, minor additions, infill development meeting criteria. Data centers rarely exempt due to size and potential impacts. Environmental leadership exemption available for qualified projects meeting job creation, LEED certification, and other criteria, with expedited EIR and litigation timelines.

**Initial Study**: Lead agency (city/county) prepares Initial Study (or reviews applicant-prepared study) using environmental checklist evaluating 18 impact categories: aesthetics, agriculture, air quality, biological resources, cultural resources, energy, geology, GHG emissions, hazards, hydrology, land use, mineral resources, noise, population, public services, recreation, transportation, utilities, wildfire. Each category assessed for no impact, less than significant, less than significant with mitigation, or potentially significant.

**Environmental Documents**: Based on Initial Study, lead agency prepares: (1) Negative Declaration (ND) if no significant impacts; (2) Mitigated Negative Declaration (MND) if impacts reduced to less than significant through mitigation; or (3) Environmental Impact Report (EIR) if significant unavoidable impacts remain. MNDs and EIRs require public review (30-45 days), responses to comments, and findings.

**EIR Process**: EIR is detailed analysis of significant impacts, alternatives, and mitigation. Process: Notice of Preparation, scoping, draft EIR, public review (45 days), final EIR with responses to comments, certification hearing, findings of fact, statement of overriding considerations (if significant unavoidable impacts), mitigation monitoring program. Timeline: 12-24 months. Cost: $150K-$1M+ depending on complexity.

**Litigation Risk**: CEQA challenges common. Petitioners have 30 days from Notice of Determination to file writ of mandate challenging EIR adequacy. Courts review under substantial evidence standard. Inadequate impact analysis, alternatives consideration, or mitigation can result in EIR overturned and project approvals vacated. Meticulous CEQA compliance essential.

## State Environmental Policy Act (SEPA) - Washington

SEPA requires Washington state and local agencies to identify environmental impacts:

**Threshold Determination**: Project proponents submit environmental checklist. Lead agency conducts threshold determination: (1) Categorical Exemption if under exempt thresholds (varies by jurisdiction; typically small projects); (2) Determination of Non-Significance (DNS) if no probable significant adverse impacts; (3) Determination of Significance (DS) requiring full EIS.

**Environmental Checklist**: Applicant completes SEPA checklist documenting project details and potential environmental impacts: earth, air, water, plants, animals, energy, environmental health, land use, housing, aesthetics, light/glare, recreation, historic/cultural, transportation, public services, utilities. Agency reviews for completeness and accuracy.

**Determination of Non-Significance (DNS)**: If agency determines no significant impacts, issues DNS. Optional 14-21 day comment period (required for some project types). DNS may include conditions/mitigation. Project may proceed after DNS issued and comment period expires (if applicable). Timeline: 2-4 months from checklist submission.

**Determination of Significance (DS) and EIS**: If significant impacts identified, agency issues DS and requires EIS. EIS process similar to NEPA: scoping, draft EIS, public comment, final EIS. Timeline: 9-18 months. Large data centers in Washington have received DS requiring EIS due to energy demand, water consumption, and land use impacts. EIS adds substantial cost ($200K-$800K) and delay.

**SEPA/GMA Integration**: SEPA integrated with Washington Growth Management Act (GMA) comprehensive planning. Projects must comply with local comprehensive plans and development regulations adopted under GMA. Inconsistency with comprehensive plan can result in permit denial or SEPA appeal.

## Community Benefit Agreements and Public Engagement

Data center projects often face local opposition requiring proactive community engagement:

**Common Concerns**: Local opposition typically focuses on: (1) high energy consumption and grid impacts; (2) water use for cooling in water-scarce regions; (3) limited job creation (data centers highly automated); (4) noise from generators and HVAC equipment; (5) truck traffic during construction; (6) lack of community benefit from industrial tax revenue.

**Early Outreach**: Engage community stakeholders before formal application: meetings with neighborhood associations, chambers of commerce, environmental groups, elected officials. Explain project, solicit input, identify concerns, and discuss potential benefits and mitigation.

**Community Benefit Agreements (CBAs)**: Formalized agreements between developer and community groups or local government addressing community priorities in exchange for project support. Common CBA provisions: local hiring commitments (construction and operations), educational partnerships (tech training programs, STEM funding), infrastructure investments (road improvements, broadband), environmental commitments (renewable energy, water conservation), community grants/donations.

**Economic Impact Analysis**: Prepare and publicize economic impact study quantifying project benefits: construction jobs (e.g., 800 FTE during 18-month construction), permanent jobs (e.g., 30-50 operations staff), property tax revenue ($2-5M annually), sales tax from equipment purchases, indirect/induced economic activity. Emphasize tax revenue supporting schools, fire/police, infrastructure.

**Public Hearing Testimony**: Organize supportive testimony for planning commission hearings: union representatives (construction jobs), chambers of commerce (economic development), utility companies (infrastructure investment), local businesses (spending during construction). Developer presents professional case with renderings, economic data, traffic/environmental studies, and mitigation commitments.

**Opposition Management**: Expect opposition from environmental groups (energy/water use), residential neighbors (noise, traffic), or skeptics of economic benefits. Respond with factual information, mitigation commitments, and community benefit agreements addressing concerns. Avoid overpromising or defensive postures; acknowledge concerns and demonstrate responsiveness.
`,
    stepByStep: [
      {
        step: 1,
        title: 'Verify Zoning and Determine Entitlement Requirements',
        description: 'Obtain zoning map and ordinance from local planning department. Verify site zoning classification and determine if data center use permitted by-right or conditionally. Review development standards (setbacks, height, parking, landscaping). If not permitted, evaluate rezoning feasibility and timeline. If conditional use permit required, obtain SUP/CUP application forms and approval standards. Consult with planning staff on process, timeline, and anticipated issues. Engage local land use attorney and zoning consultant. Document findings in entitlement strategy memo. Timeline: 1-2 weeks.'
      },
      {
        step: 2,
        title: 'Determine NEPA/CEQA/SEPA Applicability and Level of Review',
        description: 'Assess federal nexus (federal land, permits, funding) to determine NEPA applicability. If applicable, coordinate with federal agency to establish review level (CE, EA, or EIS). For California projects, identify discretionary approvals triggering CEQA and evaluate exemption eligibility (unlikely for data centers). For Washington projects, review SEPA thresholds and determine if categorically exempt (unlikely) or requiring threshold determination. Engage environmental consultants experienced in NEPA/CEQA/SEPA to prepare documentation. Determine if environmental leadership or programmatic exemptions available. Timeline: 2-3 weeks for determination.'
      },
      {
        step: 3,
        title: 'Prepare and Submit Entitlement Applications with Supporting Studies',
        description: 'Prepare comprehensive SUP/CUP application package including: site plan, architectural renderings, traffic impact study, noise analysis, lighting plan, utility demand documentation, and narrative addressing approval standards. For CEQA projects, prepare Initial Study or environmental checklist. For SEPA, complete environmental checklist. Retain technical consultants for specialized studies: traffic engineer, acoustic consultant, environmental planner. Coordinate with planning staff on application completeness requirements. Submit applications with applicable fees (typically $5,000-$25,000 for SUP/CUP plus review fees based on project cost). Timeline: 4-8 weeks for application preparation; 2-4 weeks for completeness review.'
      },
      {
        step: 4,
        title: 'Navigate Environmental Review Process (NEPA/CEQA/SEPA)',
        description: 'Coordinate with lead agency on environmental review. For NEPA EA: prepare draft EA, coordinate with agency, respond to comments, finalize EA and FONSI. For CEQA: lead agency prepares Initial Study and determines ND, MND, or EIR; if MND/EIR, participate in public review process, respond to comments, attend certification hearings. For SEPA: agency reviews checklist and issues threshold determination (DNS or DS); if DNS, respond to comments during comment period if applicable; if DS, prepare EIS. Budget substantial consultant costs: EA $75K-$200K; CEQA MND $75K-$250K; CEQA EIR $150K-$1M+; SEPA EIS $200K-$800K. Timeline: EA 6-12 months; CEQA MND 6-12 months; CEQA EIR 12-24 months; SEPA DNS 2-4 months; SEPA EIS 9-18 months.'
      },
      {
        step: 5,
        title: 'Conduct Community Engagement and Secure Approvals',
        description: 'Initiate community outreach: presentations to neighborhood associations, business groups, elected officials. Develop community benefit agreement addressing local priorities (jobs, infrastructure, education). Prepare for planning commission public hearing: professional presentation, technical expert witnesses (traffic, noise, environmental consultants), economic impact data, organized supportive testimony from unions, chambers, utilities. Attend hearing and respond to public comments and commissioner questions. If approved with conditions, evaluate acceptability and negotiate modifications if necessary. If denied, evaluate appeal to elected body or litigation. Secure final approval and execute community benefit agreement. Timeline: 3-6 months from application to final approval (assuming no appeals); add 2-4 months if appeals to elected body.'
      }
    ],
    keyContacts: [
      {
        role: 'Local Planning / Zoning Staff',
        organization: 'City or county planning department',
        purpose: 'Provides zoning verification, application forms/procedures, interprets approval standards, conducts staff review of applications, prepares staff reports to planning commission, coordinates environmental review, and processes approvals'
      },
      {
        role: 'Land Use Attorney',
        organization: 'Law firm with local zoning and entitlement experience',
        purpose: 'Advises on entitlement strategy, prepares SUP/CUP applications and legal briefs, negotiates conditions with planning staff and commissioners, represents applicant at public hearings, handles appeals and litigation if necessary'
      },
      {
        role: 'Environmental Consultant (NEPA/CEQA/SEPA)',
        organization: 'Environmental consulting firm with NEPA/CEQA/SEPA expertise',
        purpose: 'Prepares environmental documentation (EAs, Initial Studies, EIRs, EISs), conducts technical environmental studies (biological, cultural, air quality, GHG), coordinates with lead agencies, responds to public comments, ensures regulatory compliance'
      },
      {
        role: 'Public Affairs / Government Relations Consultant',
        organization: 'Local PR or lobbying firm with elected official relationships',
        purpose: 'Develops community engagement strategy, coordinates outreach to stakeholders and elected officials, negotiates community benefit agreements, organizes supportive testimony, manages media relations, and builds political support for project approval'
      }
    ],
    estimatedCosts: {
      total: '$150,000 - $2,000,000+',
      breakdown: [
        { item: 'Land use attorney (entitlement strategy, applications, hearings)', cost: '$50,000 - $200,000' },
        { item: 'Zoning and planning consultant (local expert)', cost: '$25,000 - $75,000' },
        { item: 'SUP/CUP application fees and plan review fees', cost: '$10,000 - $100,000' },
        { item: 'Traffic impact study', cost: '$15,000 - $50,000' },
        { item: 'Noise analysis and acoustic study', cost: '$8,000 - $25,000' },
        { item: 'Lighting and visual impact analysis', cost: '$5,000 - $15,000' },
        { item: 'NEPA Environmental Assessment (EA) and FONSI', cost: '$75,000 - $200,000' },
        { item: 'CEQA Mitigated Negative Declaration (MND)', cost: '$75,000 - $250,000' },
        { item: 'CEQA Environmental Impact Report (EIR)', cost: '$150,000 - $1,000,000+' },
        { item: 'SEPA Environmental Impact Statement (EIS)', cost: '$200,000 - $800,000' },
        { item: 'Biological surveys, cultural resources, air quality, GHG studies', cost: '$50,000 - $250,000' },
        { item: 'Public affairs / government relations consultant', cost: '$25,000 - $150,000' },
        { item: 'Community benefit agreement commitments (varies widely)', cost: '$100,000 - $5,000,000+' },
        { item: 'Litigation defense (if entitlement or CEQA challenge)', cost: '$100,000 - $1,000,000+' }
      ],
      notes: 'Costs vary dramatically based on project complexity, community opposition, and environmental review requirements. Simple projects with by-right zoning and no environmental review at low end ($150K-$300K); complex projects requiring rezoning, CEQA EIR, significant community benefits, and litigation at high end ($1M-$2M+). California CEQA projects typically most expensive due to comprehensive EIR requirements and litigation risk. Community benefit agreements can range from modest ($100K for donations/programs) to substantial ($1M-$5M+ for infrastructure, local hiring guarantees, or environmental offsets).'
    },
    timeline: {
      total: '3-9 months (simple); 12-36+ months (complex with EIR/EIS)',
      phases: [
        { phase: 'Zoning verification and entitlement strategy', duration: '2-4 weeks' },
        { phase: 'NEPA/CEQA/SEPA applicability determination', duration: '2-3 weeks concurrent' },
        { phase: 'SUP/CUP application and supporting studies preparation', duration: '6-10 weeks' },
        { phase: 'Application completeness review and staff analysis', duration: '4-8 weeks' },
        { phase: 'Environmental review: SEPA DNS', duration: '2-4 months concurrent' },
        { phase: 'Environmental review: NEPA EA', duration: '6-12 months concurrent' },
        { phase: 'Environmental review: CEQA MND', duration: '6-12 months concurrent' },
        { phase: 'Environmental review: CEQA EIR or SEPA/NEPA EIS', duration: '12-24 months' },
        { phase: 'Community engagement and CBA negotiation', duration: '3-6 months concurrent' },
        { phase: 'Planning commission hearing and decision', duration: '1-2 months' },
        { phase: 'Appeal period and elected body hearing (if appealed)', duration: '2-4 months' },
        { phase: 'CEQA litigation (if challenged)', duration: '12-24+ months' }
      ]
    },
    practicalTips: [
      'Front-load environmental studies (biological surveys, wetland delineations, cultural resources) before application to support rapid CEQA/SEPA review. Spring/summer field season for biological surveys; winter delays can add 6-12 months to CEQA timeline waiting for next survey window.',
      'Engage local elected officials early and individually (before formal hearings) to explain project, understand priorities, and address concerns. Planning commission and city council votes are political decisions; relationships and constituent support matter as much as technical compliance.',
      'For California projects, retain CEQA attorney and consultant with proven track record of successful EIRs in jurisdiction. CEQA litigation risk is high; meticulous compliance with procedural and substantive requirements essential. Budget for potential litigation defense ($100K-$1M+).',
      'Negotiate community benefit agreements proactively based on community outreach. Credible commitments to local hiring, infrastructure investments, or environmental programs can convert opponents to supporters. Document CBAs in enforceable agreements with clear metrics and timelines.',
      'If project faces significant opposition or complex environmental review (EIS/EIR), seriously consider alternative sites with simpler entitlements. Entitlement costs and delays can exceed $2M and 24+ months, potentially making challenging sites economically unviable compared to more straightforward alternatives.'
    ],
    commonMistakes: [
      'Assuming data center use permitted by-right in industrial zones without verifying zoning ordinance language. Many jurisdictions classify data centers as conditional uses due to power demand and operational characteristics. Discovering SUP/CUP requirement late adds 3-6 months to schedule.',
      'Underestimating CEQA compliance requirements and timeline in California. Generic or incomplete Initial Studies lead to EIR requirement, adding 12-18 months and $150K-$1M+ in costs. Inadequate EIR analysis invites litigation risk. Engage experienced CEQA consultant early and budget realistically.',
      'Ignoring community engagement until formal public hearings. Late outreach prevents trust-building and allows opposition to mobilize unchallenged. Initiate outreach during due diligence, form relationships with stakeholders, and negotiate community benefit agreements before hearings.',
      'Filing applications without pre-application meetings with planning staff. Staff input on application requirements, approval standards interpretation, anticipated issues, and process can prevent costly application deficiencies and delays. Most jurisdictions offer pre-application conferences; use them.'
    ],
    faqs: [
      {
        question: 'Are data centers typically permitted uses in industrial zones?',
        answer: 'Not always. While data centers are industrial facilities logically suited to industrial zones, many zoning ordinances classify them as conditional/special uses requiring discretionary permits even in industrial districts due to high energy consumption, limited employment, and operational characteristics. Some progressive jurisdictions added "data center" as permitted use in recent ordinance updates; others subsume under "utility," "communications facility," or "industrial use." Always verify specific ordinance language; generic assumptions about industrial zoning can lead to costly surprises. If conditional use permit required, add 3-6 months and political approval risk to timeline.'
      },
      {
        question: 'When does NEPA apply to private data center projects?',
        answer: 'NEPA applies when federal agency takes "major federal action" significantly affecting environment. For private data centers, federal nexus typically arises from: (1) project on federal land (rare for commercial data centers); (2) federal permit required, most commonly Army Corps of Engineers Clean Water Act Section 404 permit for wetland fill or Section 10 permit for navigable waters work; (3) federal funding or loan guarantees; (4) Endangered Species Act Section 7 consultation if federally-listed species affected; or (5) other federal approval/license. Most private data centers on private land avoid NEPA unless wetlands present. If NEPA applies, coordinate early with federal agency; EA process typically 6-12 months, EIS 18-36+ months.'
      },
      {
        question: 'How long does CEQA environmental review take in California?',
        answer: 'CEQA timeline varies by document type: Negative Declaration (ND) for projects with no significant impacts: 4-8 months. Mitigated Negative Declaration (MND) for projects with impacts fully mitigated: 6-12 months. Environmental Impact Report (EIR) for projects with significant unavoidable impacts: 12-24 months (sometimes 30+ months for complex projects). Timeline includes Initial Study, document preparation, public review (30-45 days), response to comments, certification hearings, and findings. Data centers typically require MND or EIR due to energy consumption, GHG emissions, traffic, and other impacts. CEQA litigation adds 12-24+ months if challenged. Budget realistically: MND $75K-$250K; EIR $150K-$1M+. Engage experienced CEQA consultant and allocate sufficient timeline.'
      },
      {
        question: 'What are community benefit agreements and are they required?',
        answer: 'Community Benefit Agreements (CBAs) are negotiated agreements between developers and community groups or local governments addressing community priorities in exchange for project support. CBAs are not legally required but increasingly expected for large industrial projects, especially data centers facing criticism for limited local employment and high resource consumption. Common CBA provisions: local hiring commitments (construction and operations), workforce development programs (tech training partnerships), infrastructure investments (road improvements, broadband expansion), environmental commitments (renewable energy procurement, water conservation measures), community grants/scholarships, and ongoing community advisory committees. CBAs can convert opponents to supporters and demonstrate project benefits beyond tax revenue. Negotiate early during community outreach; budget $100K-$5M+ depending on commitments.'
      }
    ]
  }
];
