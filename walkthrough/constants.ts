/**
 * Data Center Walkthrough System - Constants
 *
 * Defines the 7-phase, 36-checkpoint structure for the complete
 * data center development lifecycle from market analysis to go-live.
 */

export interface WalkthroughPhase {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: string;
  checkpoints: string[]; // Array of checkpoint IDs
}

export interface CheckpointMetadata {
  id: string;
  phaseId: string;
  number: number;
  title: string;
  shortDescription: string;
}

/**
 * 7 Development Phases
 */
export const WALKTHROUGH_PHASES: WalkthroughPhase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Market Analysis & Site Selection',
    description: 'Identify optimal markets, evaluate site options, and establish preliminary feasibility for data center development.',
    duration: '3-6 months',
    checkpoints: [
      'us-dc-1-1',
      'us-dc-1-2',
      'us-dc-1-3',
      'us-dc-1-4',
      'us-dc-1-5',
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Site Control & Due Diligence',
    description: 'Secure site rights, conduct comprehensive environmental and technical assessments, and finalize site selection.',
    duration: '4-8 months',
    checkpoints: [
      'us-dc-2-1',
      'us-dc-2-2',
      'us-dc-2-3',
      'us-dc-2-4',
      'us-dc-2-5',
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Design & Engineering',
    description: 'Develop detailed architectural, electrical, mechanical, and network designs for the data center facility.',
    duration: '6-12 months',
    checkpoints: [
      'us-dc-3-1',
      'us-dc-3-2',
      'us-dc-3-3',
      'us-dc-3-4',
      'us-dc-3-5',
      'us-dc-3-6',
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Permitting & Approvals',
    description: 'Obtain all necessary governmental permits, zoning approvals, and regulatory clearances for construction and operation.',
    duration: '6-18 months',
    checkpoints: [
      'us-dc-4-1',
      'us-dc-4-2',
      'us-dc-4-3',
      'us-dc-4-4',
      'us-dc-4-5',
    ],
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Power & Connectivity Infrastructure',
    description: 'Secure utility power delivery, establish network connectivity, and finalize infrastructure agreements.',
    duration: '12-24 months',
    checkpoints: [
      'us-dc-5-1',
      'us-dc-5-2',
      'us-dc-5-3',
      'us-dc-5-4',
      'us-dc-5-5',
    ],
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Construction & Commissioning',
    description: 'Execute construction, install critical systems, perform testing, and commission the facility for operations.',
    duration: '18-36 months',
    checkpoints: [
      'us-dc-6-1',
      'us-dc-6-2',
      'us-dc-6-3',
      'us-dc-6-4',
      'us-dc-6-5',
      'us-dc-6-6',
    ],
  },
  {
    id: 'phase-7',
    number: 7,
    title: 'Operations & Go-Live',
    description: 'Transition to operational status, onboard customers, and establish ongoing facility management.',
    duration: '3-6 months',
    checkpoints: [
      'us-dc-7-1',
      'us-dc-7-2',
      'us-dc-7-3',
      'us-dc-7-4',
    ],
  },
];

/**
 * 36 Checkpoint Metadata
 */
export const CHECKPOINT_METADATA: CheckpointMetadata[] = [
  // Phase 1: Market Analysis & Site Selection (5 checkpoints)
  {
    id: 'us-dc-1-1',
    phaseId: 'phase-1',
    number: 1,
    title: 'Market Demand Assessment',
    shortDescription: 'Analyze market demand, customer segments, and competitive landscape in target regions.',
  },
  {
    id: 'us-dc-1-2',
    phaseId: 'phase-1',
    number: 2,
    title: 'Site Identification & Screening',
    shortDescription: 'Identify and evaluate potential site locations based on strategic criteria and constraints.',
  },
  {
    id: 'us-dc-1-3',
    phaseId: 'phase-1',
    number: 3,
    title: 'Power Availability Analysis',
    shortDescription: 'Assess power grid capacity, reliability, and utility infrastructure at candidate sites.',
  },
  {
    id: 'us-dc-1-4',
    phaseId: 'phase-1',
    number: 4,
    title: 'Network Connectivity Assessment',
    shortDescription: 'Evaluate fiber connectivity, carrier presence, and network infrastructure availability.',
  },
  {
    id: 'us-dc-1-5',
    phaseId: 'phase-1',
    number: 5,
    title: 'Preliminary Financial Modeling',
    shortDescription: 'Develop initial financial models, cost estimates, and investment return projections.',
  },

  // Phase 2: Site Control & Due Diligence (5 checkpoints)
  {
    id: 'us-dc-2-1',
    phaseId: 'phase-2',
    number: 1,
    title: 'Site Acquisition Strategy',
    shortDescription: 'Define approach for securing site control through purchase, lease, or option agreements.',
  },
  {
    id: 'us-dc-2-2',
    phaseId: 'phase-2',
    number: 2,
    title: 'Environmental Site Assessment',
    shortDescription: 'Conduct Phase I/II environmental studies to identify contamination and compliance issues.',
  },
  {
    id: 'us-dc-2-3',
    phaseId: 'phase-2',
    number: 3,
    title: 'Geotechnical Investigation',
    shortDescription: 'Perform soil testing, foundation analysis, and seismic evaluation for construction planning.',
  },
  {
    id: 'us-dc-2-4',
    phaseId: 'phase-2',
    number: 4,
    title: 'Zoning & Land Use Verification',
    shortDescription: 'Verify zoning compliance, land use restrictions, and required variances or approvals.',
  },
  {
    id: 'us-dc-2-5',
    phaseId: 'phase-2',
    number: 5,
    title: 'Title & Legal Due Diligence',
    shortDescription: 'Review property title, easements, encumbrances, and legal documentation for acquisition.',
  },

  // Phase 3: Design & Engineering (6 checkpoints)
  {
    id: 'us-dc-3-1',
    phaseId: 'phase-3',
    number: 1,
    title: 'Conceptual Design Development',
    shortDescription: 'Create high-level facility design including layout, capacity, and architectural concepts.',
  },
  {
    id: 'us-dc-3-2',
    phaseId: 'phase-3',
    number: 2,
    title: 'Electrical System Design',
    shortDescription: 'Design power distribution, UPS systems, generators, and electrical infrastructure.',
  },
  {
    id: 'us-dc-3-3',
    phaseId: 'phase-3',
    number: 3,
    title: 'Mechanical & Cooling Design',
    shortDescription: 'Engineer HVAC, cooling systems, water infrastructure, and thermal management solutions.',
  },
  {
    id: 'us-dc-3-4',
    phaseId: 'phase-3',
    number: 4,
    title: 'Network Architecture Design',
    shortDescription: 'Design fiber infrastructure, meet-me rooms, cross-connects, and network topology.',
  },
  {
    id: 'us-dc-3-5',
    phaseId: 'phase-3',
    number: 5,
    title: 'Security & Safety Systems',
    shortDescription: 'Design physical security, fire suppression, access control, and monitoring systems.',
  },
  {
    id: 'us-dc-3-6',
    phaseId: 'phase-3',
    number: 6,
    title: 'Construction Documentation',
    shortDescription: 'Finalize construction drawings, specifications, and bid packages for procurement.',
  },

  // Phase 4: Permitting & Approvals (5 checkpoints)
  {
    id: 'us-dc-4-1',
    phaseId: 'phase-4',
    number: 1,
    title: 'Building Permit Application',
    shortDescription: 'Submit construction plans and obtain building permits from local authorities.',
  },
  {
    id: 'us-dc-4-2',
    phaseId: 'phase-4',
    number: 2,
    title: 'Environmental Permits',
    shortDescription: 'Secure air quality, water discharge, stormwater, and environmental compliance permits.',
  },
  {
    id: 'us-dc-4-3',
    phaseId: 'phase-4',
    number: 3,
    title: 'Electrical & Utility Permits',
    shortDescription: 'Obtain permits for electrical service, generators, fuel storage, and utility connections.',
  },
  {
    id: 'us-dc-4-4',
    phaseId: 'phase-4',
    number: 4,
    title: 'Fire & Life Safety Approvals',
    shortDescription: 'Secure fire marshal approvals, life safety certifications, and emergency response plans.',
  },
  {
    id: 'us-dc-4-5',
    phaseId: 'phase-4',
    number: 5,
    title: 'Zoning & Special Use Approvals',
    shortDescription: 'Obtain zoning variances, conditional use permits, and special approvals as required.',
  },

  // Phase 5: Power & Connectivity Infrastructure (5 checkpoints)
  {
    id: 'us-dc-5-1',
    phaseId: 'phase-5',
    number: 1,
    title: 'Utility Power Interconnection',
    shortDescription: 'Coordinate with utility for substation upgrades, transmission lines, and power delivery.',
  },
  {
    id: 'us-dc-5-2',
    phaseId: 'phase-5',
    number: 2,
    title: 'Backup Power Infrastructure',
    shortDescription: 'Install generators, fuel systems, UPS equipment, and emergency power infrastructure.',
  },
  {
    id: 'us-dc-5-3',
    phaseId: 'phase-5',
    number: 3,
    title: 'Network Carrier Agreements',
    shortDescription: 'Execute agreements with fiber carriers, ISPs, and network service providers.',
  },
  {
    id: 'us-dc-5-4',
    phaseId: 'phase-5',
    number: 4,
    title: 'Fiber Infrastructure Installation',
    shortDescription: 'Install fiber conduit, meet-me room infrastructure, and carrier diversity pathways.',
  },
  {
    id: 'us-dc-5-5',
    phaseId: 'phase-5',
    number: 5,
    title: 'Infrastructure Testing & Validation',
    shortDescription: 'Test power systems, network connectivity, and infrastructure performance before go-live.',
  },

  // Phase 6: Construction & Commissioning (6 checkpoints)
  {
    id: 'us-dc-6-1',
    phaseId: 'phase-6',
    number: 1,
    title: 'Site Preparation & Foundation',
    shortDescription: 'Execute site clearing, grading, foundation work, and base building construction.',
  },
  {
    id: 'us-dc-6-2',
    phaseId: 'phase-6',
    number: 2,
    title: 'Structural Construction',
    shortDescription: 'Complete building shell, raised floors, walls, roof, and structural components.',
  },
  {
    id: 'us-dc-6-3',
    phaseId: 'phase-6',
    number: 3,
    title: 'MEP Systems Installation',
    shortDescription: 'Install mechanical, electrical, plumbing, cooling, and critical infrastructure systems.',
  },
  {
    id: 'us-dc-6-4',
    phaseId: 'phase-6',
    number: 4,
    title: 'IT Infrastructure Deployment',
    shortDescription: 'Deploy racks, cable management, network equipment, and data hall infrastructure.',
  },
  {
    id: 'us-dc-6-5',
    phaseId: 'phase-6',
    number: 5,
    title: 'System Testing & Commissioning',
    shortDescription: 'Conduct integrated systems testing, load testing, and commissioning of all systems.',
  },
  {
    id: 'us-dc-6-6',
    phaseId: 'phase-6',
    number: 6,
    title: 'Certification & Final Inspections',
    shortDescription: 'Complete final inspections, obtain occupancy permits, and achieve tier certifications.',
  },

  // Phase 7: Operations & Go-Live (4 checkpoints)
  {
    id: 'us-dc-7-1',
    phaseId: 'phase-7',
    number: 1,
    title: 'Operational Readiness',
    shortDescription: 'Establish operations team, procedures, training, and facility management systems.',
  },
  {
    id: 'us-dc-7-2',
    phaseId: 'phase-7',
    number: 2,
    title: 'Customer Onboarding',
    shortDescription: 'Onboard initial customers, execute service agreements, and provision infrastructure.',
  },
  {
    id: 'us-dc-7-3',
    phaseId: 'phase-7',
    number: 3,
    title: 'Monitoring & Management Systems',
    shortDescription: 'Deploy DCIM, monitoring, security, and operational management platforms.',
  },
  {
    id: 'us-dc-7-4',
    phaseId: 'phase-7',
    number: 4,
    title: 'Go-Live & Handoff',
    shortDescription: 'Transition from construction to operations, complete handoff, and begin revenue operations.',
  },
];

/**
 * Helper function to get phase by ID
 */
export function getPhaseById(phaseId: string): WalkthroughPhase | undefined {
  return WALKTHROUGH_PHASES.find(phase => phase.id === phaseId);
}

/**
 * Helper function to get checkpoint by ID
 */
export function getCheckpointById(checkpointId: string): CheckpointMetadata | undefined {
  return CHECKPOINT_METADATA.find(checkpoint => checkpoint.id === checkpointId);
}

/**
 * Helper function to get all checkpoints for a phase
 */
export function getCheckpointsByPhase(phaseId: string): CheckpointMetadata[] {
  return CHECKPOINT_METADATA.filter(checkpoint => checkpoint.phaseId === phaseId);
}

/**
 * Helper function to get phase number from checkpoint ID
 */
export function getPhaseNumberFromCheckpointId(checkpointId: string): number {
  const checkpoint = getCheckpointById(checkpointId);
  if (!checkpoint) return 0;
  const phase = getPhaseById(checkpoint.phaseId);
  return phase?.number || 0;
}
