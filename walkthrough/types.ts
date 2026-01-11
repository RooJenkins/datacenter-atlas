/**
 * Data Center Walkthrough System - TypeScript Type Definitions
 *
 * This file contains comprehensive types and interfaces for guiding users
 * through the complete lifecycle of building a data center—from initial
 * site selection through operations and go-live.
 *
 * Based on the 7-phase, 36-checkpoint model covering:
 * - Market Analysis & Site Selection
 * - Site Control & Due Diligence
 * - Design & Engineering
 * - Permitting & Approvals
 * - Power & Connectivity Infrastructure
 * - Construction & Commissioning
 * - Operations & Go-Live
 */

// ============================================================================
// ENUMS & LITERAL TYPES
// ============================================================================

/**
 * Status tracking for individual checkpoints
 * - not_started: User hasn't begun this checkpoint
 * - in_progress: Currently working on this checkpoint
 * - complete: All requirements and deliverables finished
 * - blocked: Unable to proceed due to dependencies or issues
 */
export type CheckpointStatus = 'not_started' | 'in_progress' | 'complete' | 'blocked';

/**
 * Supported regions for regulatory content
 * Different countries have different laws, permits, and requirements
 */
export type WalkthroughRegion = 'USA' | 'EU' | 'UK' | 'APAC' | 'LATAM' | 'MEA' | 'generic';

/**
 * All 50 US States
 */
export type USState =
  // Northeast
  | 'maine' | 'new_hampshire' | 'vermont' | 'massachusetts' | 'rhode_island'
  | 'connecticut' | 'new_york' | 'new_jersey' | 'pennsylvania'
  // Southeast
  | 'delaware' | 'maryland' | 'virginia' | 'west_virginia' | 'north_carolina'
  | 'south_carolina' | 'georgia' | 'florida' | 'kentucky' | 'tennessee'
  | 'alabama' | 'mississippi' | 'louisiana' | 'arkansas'
  // Midwest
  | 'ohio' | 'indiana' | 'illinois' | 'michigan' | 'wisconsin' | 'minnesota'
  | 'iowa' | 'missouri' | 'north_dakota' | 'south_dakota' | 'nebraska' | 'kansas'
  // Southwest
  | 'texas' | 'oklahoma' | 'new_mexico' | 'arizona'
  // Mountain
  | 'colorado' | 'utah' | 'nevada' | 'wyoming' | 'montana' | 'idaho'
  // Pacific
  | 'washington' | 'oregon' | 'california' | 'alaska' | 'hawaii';

/**
 * US State regions for grouping
 */
export type USRegion = 'northeast' | 'southeast' | 'midwest' | 'southwest' | 'mountain' | 'pacific';

/**
 * State display names
 */
export const US_STATE_NAMES: Record<USState, string> = {
  maine: 'Maine', new_hampshire: 'New Hampshire', vermont: 'Vermont',
  massachusetts: 'Massachusetts', rhode_island: 'Rhode Island', connecticut: 'Connecticut',
  new_york: 'New York', new_jersey: 'New Jersey', pennsylvania: 'Pennsylvania',
  delaware: 'Delaware', maryland: 'Maryland', virginia: 'Virginia',
  west_virginia: 'West Virginia', north_carolina: 'North Carolina', south_carolina: 'South Carolina',
  georgia: 'Georgia', florida: 'Florida', kentucky: 'Kentucky', tennessee: 'Tennessee',
  alabama: 'Alabama', mississippi: 'Mississippi', louisiana: 'Louisiana', arkansas: 'Arkansas',
  ohio: 'Ohio', indiana: 'Indiana', illinois: 'Illinois', michigan: 'Michigan',
  wisconsin: 'Wisconsin', minnesota: 'Minnesota', iowa: 'Iowa', missouri: 'Missouri',
  north_dakota: 'North Dakota', south_dakota: 'South Dakota', nebraska: 'Nebraska', kansas: 'Kansas',
  texas: 'Texas', oklahoma: 'Oklahoma', new_mexico: 'New Mexico', arizona: 'Arizona',
  colorado: 'Colorado', utah: 'Utah', nevada: 'Nevada', wyoming: 'Wyoming',
  montana: 'Montana', idaho: 'Idaho', washington: 'Washington', oregon: 'Oregon',
  california: 'California', alaska: 'Alaska', hawaii: 'Hawaii',
};

/**
 * States grouped by region
 */
export const US_STATES_BY_REGION: Record<USRegion, USState[]> = {
  northeast: ['maine', 'new_hampshire', 'vermont', 'massachusetts', 'rhode_island', 'connecticut', 'new_york', 'new_jersey', 'pennsylvania'],
  southeast: ['delaware', 'maryland', 'virginia', 'west_virginia', 'north_carolina', 'south_carolina', 'georgia', 'florida', 'kentucky', 'tennessee', 'alabama', 'mississippi', 'louisiana', 'arkansas'],
  midwest: ['ohio', 'indiana', 'illinois', 'michigan', 'wisconsin', 'minnesota', 'iowa', 'missouri', 'north_dakota', 'south_dakota', 'nebraska', 'kansas'],
  southwest: ['texas', 'oklahoma', 'new_mexico', 'arizona'],
  mountain: ['colorado', 'utah', 'nevada', 'wyoming', 'montana', 'idaho'],
  pacific: ['washington', 'oregon', 'california', 'alaska', 'hawaii'],
};

/**
 * Risk likelihood levels for risk assessment
 */
export type RiskLikelihood = 'low' | 'medium' | 'high';

/**
 * Risk impact severity for risk assessment
 */
export type RiskImpact = 'low' | 'medium' | 'high' | 'critical';

/**
 * Facility types for customizing walkthrough content
 */
export type FacilityType = 'hyperscale' | 'colocation' | 'enterprise' | 'edge';

/**
 * Geographic regions for regional considerations
 */
export type Region = 'us' | 'eu' | 'apac' | 'other';

/**
 * Glossary term categories for organization
 */
export type GlossaryCategory =
  | 'infrastructure'
  | 'cooling'
  | 'power'
  | 'certification'
  | 'commercial'
  | 'networking'
  | 'security'
  | 'general';

// ============================================================================
// WALKTHROUGH PHASES
// ============================================================================

/**
 * The 7 major phases of data center development
 * Each phase contains multiple checkpoints guiding users through specific activities
 *
 * @example
 * const phase: WalkthroughPhase = {
 *   id: 'phase-1',
 *   phaseNumber: 1,
 *   title: 'Market Analysis & Site Selection',
 *   description: 'Evaluate market demand and identify optimal sites',
 *   duration: { min: 3, typical: 4.5, max: 6, unit: 'months' },
 *   checkpoints: ['1.1', '1.2', '1.3', '1.4', '1.5']
 * };
 */
export interface WalkthroughPhase {
  /** Unique identifier for the phase */
  id: string;

  /** Phase number (1-7) */
  phaseNumber: number;

  /** Phase title */
  title: string;

  /** Brief description of the phase (1-2 sentences) */
  description: string;

  /** Expected duration for this phase */
  duration: {
    /** Minimum duration in specified unit */
    min: number;
    /** Typical/expected duration in specified unit */
    typical: number;
    /** Maximum duration in specified unit */
    max: number;
    /** Time unit for measurements */
    unit: 'weeks' | 'months';
  };

  /** Array of checkpoint IDs in this phase (e.g., ['1.1', '1.2', '1.3']) */
  checkpoints: string[];

  /** Order of this phase in the sequence */
  order: number;
}

// ============================================================================
// DOCUMENTS & DELIVERABLES
// ============================================================================

/**
 * Required documents and deliverables for each checkpoint
 * Tracks what documentation must be produced or obtained
 *
 * @example
 * const doc: RequiredDocument = {
 *   name: 'Cooling System Design Basis Document',
 *   description: 'Defines design criteria, redundancy, climate data, load assumptions',
 *   required: true,
 *   templateUrl: 'https://example.com/template.pdf'
 * };
 */
export interface RequiredDocument {
  /** Document name/title */
  name: string;

  /** Detailed description of what the document should contain */
  description: string;

  /** Whether this document is mandatory for checkpoint completion */
  required: boolean;

  /** URL to template or example document (optional) */
  templateUrl?: string;

  /** Typical page count or size guideline (optional) */
  typicalSize?: string;
}

// ============================================================================
// TECHNICAL STANDARDS & REFERENCES
// ============================================================================

/**
 * Technical standards and industry references
 * Replaces "Legal References" from solar walkthrough with engineering standards
 *
 * @example
 * const standard: TechnicalStandard = {
 *   title: 'ASHRAE TC 9.9 Thermal Guidelines',
 *   version: '5th Edition (2021)',
 *   reference: 'Recommended envelope: 18-27°C, 8-60% RH',
 *   summary: 'Defines allowable environmental ranges for IT equipment',
 *   url: 'https://tc0909.ashraetcs.org/documents.php',
 *   organization: 'ASHRAE',
 *   mandatory: true
 * };
 */
export interface TechnicalStandard {
  /** Standard or specification title */
  title: string;

  /** Version number or year */
  version: string;

  /** Key reference number or citation */
  reference: string;

  /** Brief summary of what the standard covers */
  summary: string;

  /** URL to official documentation (optional) */
  url?: string;

  /** Issuing organization (optional) */
  organization?: string;

  /** Whether compliance is mandatory for this checkpoint */
  mandatory?: boolean;
}

// ============================================================================
// RISK ASSESSMENT
// ============================================================================

/**
 * Individual risk item with likelihood, impact, and mitigations
 * Helps users anticipate and plan for potential issues
 *
 * @example
 * const risk: Risk = {
 *   title: 'Undersized Cooling Capacity',
 *   description: 'AI workloads may exceed design assumptions (40-80kW/rack)',
 *   likelihood: 'medium',
 *   impact: 'high',
 *   mitigations: [
 *     'Design for 1.5x current density projections',
 *     'Include stub-outs for future cooling expansion',
 *     'Consider modular/scalable cooling solutions'
 *   ],
 *   category: 'technical'
 * };
 */
export interface Risk {
  /** Risk title/name */
  title: string;

  /** Detailed description of the risk */
  description: string;

  /** Probability this risk will occur */
  likelihood: RiskLikelihood;

  /** Severity if the risk materializes */
  impact: RiskImpact;

  /** Array of mitigation strategies */
  mitigations: string[];

  /** Risk category for filtering/organization (optional) */
  category?: 'technical' | 'financial' | 'regulatory' | 'operational' | 'market';

  /** Estimated cost impact if risk occurs (optional) */
  costImpact?: string;
}

// ============================================================================
// STEP-BY-STEP PROCESS
// ============================================================================

/**
 * Individual step in the step-by-step process
 * Provides granular guidance on executing the checkpoint
 *
 * @example
 * const step: ProcessStep = {
 *   step: 1,
 *   title: 'Define Cooling Design Basis',
 *   description: 'Establish IT load projections, density targets, redundancy tier, climate data',
 *   duration: '2-3 weeks',
 *   deliverables: ['Design Basis Document'],
 *   tips: ['Engage with IT teams early', 'Review similar facility designs'],
 *   responsibilities: ['MEP Engineer', 'Facility Manager']
 * };
 */
export interface ProcessStep {
  /** Step number in sequence */
  step: number;

  /** Step title/name */
  title: string;

  /** Detailed description of what to do in this step */
  description: string;

  /** Expected duration for this step */
  duration: string;

  /** Documents or outputs produced in this step (optional) */
  deliverables?: string[];

  /** Practical tips for executing this step (optional) */
  tips?: string[];

  /** Roles responsible for this step (optional) */
  responsibilities?: string[];

  /** Prerequisites that must be complete first (optional) */
  prerequisites?: string[];
}

// ============================================================================
// KEY CONTACTS
// ============================================================================

/**
 * Important contacts and organizations for each checkpoint
 * Helps users know who to engage and when
 *
 * @example
 * const contact: KeyContact = {
 *   role: 'MEP Engineering Firm',
 *   organization: 'HDR, Jacobs, Affiliated Engineers',
 *   purpose: 'Cooling system design and engineering',
 *   contactType: 'vendor',
 *   typicalEngagement: 'RFP during design phase'
 * };
 */
export interface KeyContact {
  /** Role or function */
  role: string;

  /** Organization name(s) or examples */
  organization: string;

  /** Why you need to contact them */
  purpose: string;

  /** Type of contact (optional) */
  contactType?: 'vendor' | 'consultant' | 'authority' | 'utility' | 'other';

  /** When and how to engage (optional) */
  typicalEngagement?: string;

  /** Contact information if available (optional) */
  contactInfo?: {
    website?: string;
    phone?: string;
    email?: string;
  };
}

// ============================================================================
// COST ESTIMATES
// ============================================================================

/**
 * Individual cost line item
 */
export interface CostItem {
  /** Description of the cost item */
  item: string;

  /** Cost estimate or range */
  cost: string;

  /** Additional notes about this cost (optional) */
  notes?: string;
}

/**
 * Estimated costs for checkpoint activities
 * Provides budget planning guidance
 *
 * @example
 * const costs: EstimatedCosts = {
 *   total: '$15-50M for 10MW facility',
 *   breakdown: [
 *     { item: 'Chillers (N+1)', cost: '$4-8M' },
 *     { item: 'Cooling Towers', cost: '$2-4M' }
 *   ],
 *   notes: 'Costs vary by climate zone and cooling technology',
 *   currency: 'USD'
 * };
 */
export interface EstimatedCosts {
  /** Total cost estimate or range */
  total: string;

  /** Breakdown of major cost components */
  breakdown: CostItem[];

  /** Additional context or assumptions */
  notes?: string;

  /** Currency for cost estimates (default: USD) */
  currency?: string;

  /** Last updated date for cost data (optional) */
  lastUpdated?: string;
}

// ============================================================================
// TIMELINE
// ============================================================================

/**
 * Phase within a timeline
 */
export interface TimelinePhase {
  /** Phase name */
  phase: string;

  /** Duration estimate */
  duration: string;

  /** Additional notes (optional) */
  notes?: string;
}

/**
 * Timeline estimates for checkpoint activities
 * Helps with project scheduling
 *
 * @example
 * const timeline: Timeline = {
 *   total: '4-6 months',
 *   phases: [
 *     { phase: 'Design Basis', duration: '2-3 weeks' },
 *     { phase: 'Schematic Design', duration: '4-6 weeks' }
 *   ],
 *   factors: [
 *     'Complexity of liquid cooling requirements',
 *     'Number of design iterations for CFD optimization'
 *   ]
 * };
 */
export interface Timeline {
  /** Total duration estimate */
  total: string;

  /** Breakdown of timeline into sub-phases */
  phases: TimelinePhase[];

  /** Factors that affect timeline duration */
  factors?: string[];

  /** Critical path items (optional) */
  criticalPath?: string[];

  /** Parallel activities that can overlap (optional) */
  parallelActivities?: string[];
}

// ============================================================================
// FAQ
// ============================================================================

/**
 * Frequently Asked Question with answer
 *
 * @example
 * const faq: FAQ = {
 *   question: 'What PUE should I target for a new data center?',
 *   answer: 'For new builds, target 1.2-1.3 in temperate climates...',
 *   category: 'design',
 *   relatedCheckpoints: ['3.3', '3.6']
 * };
 */
export interface FAQ {
  /** The question */
  question: string;

  /** The answer (can include markdown) */
  answer: string;

  /** Category for filtering (optional) */
  category?: string;

  /** Related checkpoint IDs (optional) */
  relatedCheckpoints?: string[];
}

// ============================================================================
// WALKTHROUGH CHECKPOINT (MAIN CONTENT STRUCTURE)
// ============================================================================

/**
 * Complete checkpoint with all 15 content sections
 * This is the core content unit of the walkthrough system
 *
 * Each checkpoint represents a specific activity or milestone in the
 * data center development process, with comprehensive guidance across
 * 15 different dimensions.
 *
 * @example
 * const checkpoint: WalkthroughCheckpoint = {
 *   id: 'us-hyperscale-3-3',
 *   phaseId: 'phase-3',
 *   checkpointNumber: '3.3',
 *   title: 'Mechanical/Cooling System Design',
 *   overview: 'Cooling system design is one of the most critical...',
 *   objectives: [
 *     'Determine optimal cooling architecture based on IT load density',
 *     'Evaluate air vs liquid cooling strategies'
 *   ],
 *   // ... other fields
 * };
 */
export interface WalkthroughCheckpoint {
  // ---- Basic Identification ----

  /** Unique identifier (e.g., 'us-hyperscale-3-3') */
  id: string;

  /** ID of the parent phase */
  phaseId: string;

  /** Checkpoint number within the overall system (e.g., '3.3' for Phase 3, Checkpoint 3) */
  checkpointNumber: string;

  /** Checkpoint title */
  title: string;

  // ---- Section 1: Overview (500-800 words) ----

  /**
   * Comprehensive overview of the checkpoint
   * Should be 500-800 words explaining:
   * - Why this checkpoint matters
   * - What will be accomplished
   * - How it fits into the larger project
   * - Key considerations and context
   */
  overview: string;

  // ---- Section 2: Key Objectives (6-10 items) ----

  /**
   * 6-10 actionable objectives for this checkpoint
   * Each should be specific and measurable
   * @minItems 6
   * @maxItems 10
   */
  objectives: string[];

  // ---- Section 3: Required Documents (5-8 items) ----

  /**
   * Documents and deliverables needed for this checkpoint
   * Includes both required and optional documents
   * @minItems 5
   * @maxItems 8
   */
  requiredDocuments: RequiredDocument[];

  // ---- Section 4: Technical Standards & References ----

  /**
   * Relevant technical standards, specifications, and industry references
   * Replaces "Legal References" from solar walkthrough
   * Typical items: ASHRAE, Uptime Institute, TIA-942, NFPA, IEEE
   */
  technicalStandards: TechnicalStandard[];

  // ---- Section 5: Risk Assessment ----

  /**
   * Key risks for this checkpoint with mitigation strategies
   * Helps users anticipate and plan for potential issues
   */
  risks: Risk[];

  // ---- Section 6: Detailed Content (2,000-3,000 words) ----

  /**
   * In-depth markdown content providing comprehensive guidance
   * Should be 2,000-3,000 words covering:
   * - Technical details
   * - Best practices
   * - Design considerations
   * - Options and trade-offs
   * - Examples and case studies
   *
   * Can include:
   * - Headers (##, ###)
   * - Lists (bullets, numbered)
   * - Tables
   * - Code blocks
   * - Images (markdown links)
   */
  detailedContent: string;

  // ---- Section 7: Step-by-Step Process (6-10 steps) ----

  /**
   * Numbered steps for executing this checkpoint
   * Provides clear action sequence
   * @minItems 6
   * @maxItems 10
   */
  stepByStep: ProcessStep[];

  // ---- Section 8: Key Contacts ----

  /**
   * Important organizations and roles to engage
   * Helps users know who to contact and when
   */
  keyContacts: KeyContact[];

  // ---- Section 9: Estimated Costs ----

  /**
   * Cost estimates and budget guidance
   * Helps with financial planning
   */
  estimatedCosts: EstimatedCosts;

  // ---- Section 10: Timeline ----

  /**
   * Duration and scheduling guidance
   * Helps with project planning
   */
  timeline: Timeline;

  // ---- Section 11: Practical Tips (8-12 items) ----

  /**
   * Expert insights and practical advice
   * "Things I wish I knew before starting"
   * @minItems 8
   * @maxItems 12
   */
  practicalTips: string[];

  // ---- Section 12: Common Mistakes (6-10 items) ----

  /**
   * Pitfalls to avoid
   * Lessons learned from failed or troubled projects
   * @minItems 6
   * @maxItems 10
   */
  commonMistakes: string[];

  // ---- Section 13: FAQs (5-8 items) ----

  /**
   * Frequently asked questions with detailed answers
   * @minItems 5
   * @maxItems 8
   */
  faqs: FAQ[];

  // ---- Section 14: Templates (optional) ----

  /**
   * Downloadable templates and tools
   * References to templates mentioned in requiredDocuments
   */
  templates?: {
    /** Template name */
    name: string;
    /** Description of what it's for */
    description: string;
    /** URL to download */
    url: string;
    /** File format (pdf, docx, xlsx, etc.) */
    format: string;
  }[];

  // ---- Section 15: Related Resources (optional) ----

  /**
   * Additional resources and references
   * - Industry reports
   * - Case studies
   * - Video tutorials
   * - Expert interviews
   */
  relatedResources?: {
    /** Resource title */
    title: string;
    /** Resource type */
    type: 'article' | 'video' | 'report' | 'case-study' | 'tool' | 'other';
    /** Brief description */
    description: string;
    /** URL to resource */
    url: string;
    /** Publishing organization (optional) */
    source?: string;
  }[];

  // ---- Metadata & Context ----

  /**
   * Order within the phase
   * Used for navigation and sequencing
   */
  order: number;

  /**
   * Prerequisites - which checkpoints should be complete first
   * Array of checkpoint IDs (e.g., ['3.1', '3.2'])
   */
  prerequisites?: string[];

  /**
   * Facility types this checkpoint applies to
   * If not specified, applies to all types
   */
  applicableFacilityTypes?: FacilityType[];

  /**
   * Regional variations or considerations
   * If not specified, applies to all regions
   */
  regionalConsiderations?: {
    region: Region;
    notes: string;
  }[];

  /**
   * Tags for search and filtering
   */
  tags?: string[];

  /**
   * When this content was last updated
   */
  lastUpdated?: string;

  /**
   * Who contributed or reviewed this content
   */
  contributors?: string[];
}

// ============================================================================
// USER PROGRESS TRACKING
// ============================================================================

/**
 * Note or annotation on a checkpoint
 */
export interface CheckpointNote {
  /** Note ID */
  id: string;

  /** Note content */
  content: string;

  /** When created */
  createdAt: string;

  /** Last updated */
  updatedAt?: string;
}

/**
 * Uploaded document for a checkpoint
 */
export interface UploadedDocument {
  /** Document ID */
  id: string;

  /** Original filename */
  filename: string;

  /** Document type/category */
  type: string;

  /** Upload timestamp */
  uploadedAt: string;

  /** File size in bytes */
  fileSize: number;

  /** URL to access the document */
  url: string;
}

/**
 * User's progress on an individual checkpoint
 * Tracks status, notes, and completion data
 *
 * @example
 * const progress: CheckpointProgress = {
 *   checkpointId: 'us-hyperscale-3-3',
 *   status: 'in_progress',
 *   startedAt: '2024-01-15T10:00:00Z',
 *   completedAt: null,
 *   notes: [
 *     {
 *       id: 'note-1',
 *       content: 'Need to follow up with CFD consultant',
 *       createdAt: '2024-01-16T14:30:00Z'
 *     }
 *   ],
 *   completionPercentage: 60
 * };
 */
export interface CheckpointProgress {
  /** Reference to checkpoint ID */
  checkpointId: string;

  /** Current status */
  status: CheckpointStatus;

  /** When user started this checkpoint */
  startedAt?: string;

  /** When user completed this checkpoint */
  completedAt?: string;

  /** User notes and annotations */
  notes?: CheckpointNote[];

  /** Uploaded documents for this checkpoint */
  uploadedDocuments?: UploadedDocument[];

  /** Percentage complete (0-100) */
  completionPercentage?: number;

  /** If blocked, reason why */
  blockedReason?: string;

  /** Last activity timestamp */
  lastUpdated?: string;

  /** Custom fields for user-specific data */
  customFields?: Record<string, any>;
}

/**
 * User's overall progress through the walkthrough
 * Tracks progress across all phases and checkpoints
 *
 * @example
 * const userProgress: UserProgress = {
 *   userId: 'user-123',
 *   projectId: 'project-456',
 *   projectName: 'Northern Virginia Hyperscale',
 *   facilityType: 'hyperscale',
 *   region: 'us',
 *   createdAt: '2024-01-15T10:00:00Z',
 *   checkpoints: [
 *     { checkpointId: '1.1', status: 'complete', completedAt: '2024-02-01' },
 *     { checkpointId: '1.2', status: 'in_progress', startedAt: '2024-02-02' }
 *   ],
 *   currentPhase: 1,
 *   overallProgress: 15
 * };
 */
export interface UserProgress {
  /** User identifier */
  userId: string;

  /** Project identifier */
  projectId: string;

  /** User-defined project name */
  projectName: string;

  /** Type of facility being built */
  facilityType: FacilityType;

  /** Geographic region */
  region: Region;

  /** When project was created */
  createdAt: string;

  /** Last activity on this project */
  lastUpdated?: string;

  /** Progress on individual checkpoints */
  checkpoints: CheckpointProgress[];

  /** Current phase number (1-7) */
  currentPhase: number;

  /** Overall progress percentage (0-100) */
  overallProgress: number;

  /** Project metadata */
  metadata?: {
    /** Planned capacity */
    capacity?: string;
    /** Target location */
    location?: string;
    /** Expected completion date */
    targetCompletion?: string;
    /** Budget range */
    budget?: string;
    /** Project team members */
    team?: string[];
    /** Any other custom fields */
    [key: string]: any;
  };
}

// ============================================================================
// GLOSSARY
// ============================================================================

/**
 * Glossary term definition
 * Helps users understand technical terminology
 *
 * @example
 * const term: GlossaryTerm = {
 *   term: 'PUE',
 *   fullName: 'Power Usage Effectiveness',
 *   definition: 'A metric that represents the ratio of total facility power...',
 *   category: 'infrastructure',
 *   relatedTerms: ['WUE', 'DCiE', 'Energy Efficiency'],
 *   formula: 'PUE = Total Facility Power / IT Equipment Power',
 *   examples: ['A PUE of 1.2 means 20% overhead power usage']
 * };
 */
export interface GlossaryTerm {
  /** The term or acronym */
  term: string;

  /** Full name/expansion if it's an acronym */
  fullName?: string;

  /** Clear, concise definition (2-4 sentences) */
  definition: string;

  /** Category for organization and filtering */
  category: GlossaryCategory;

  /** Related terms that users might want to explore */
  relatedTerms?: string[];

  /** Checkpoint IDs where this term is relevant */
  relevantCheckpoints?: string[];

  /** Formula or calculation if applicable */
  formula?: string;

  /** Example usage or typical values */
  examples?: string[];

  /** URL to external resource for more info */
  externalUrl?: string;

  /** Alternative names or synonyms */
  synonyms?: string[];

  /** Visual diagram or image URL */
  imageUrl?: string;
}

// ============================================================================
// SEARCH & FILTERING
// ============================================================================

/**
 * Search filters for finding checkpoints
 */
export interface CheckpointSearchFilters {
  /** Filter by phase number */
  phase?: number;

  /** Filter by facility type */
  facilityType?: FacilityType;

  /** Filter by region */
  region?: Region;

  /** Filter by status (for user progress) */
  status?: CheckpointStatus;

  /** Search term for full-text search */
  searchTerm?: string;

  /** Filter by tags */
  tags?: string[];
}

/**
 * Search result for checkpoint search
 */
export interface CheckpointSearchResult {
  /** The checkpoint */
  checkpoint: WalkthroughCheckpoint;

  /** Relevance score (0-1) */
  score: number;

  /** Matched text snippets for highlighting */
  matches?: {
    field: string;
    snippet: string;
  }[];
}

// ============================================================================
// CONFIGURATION & SETTINGS
// ============================================================================

/**
 * System-wide configuration for the walkthrough
 */
export interface WalkthroughConfig {
  /** Total number of phases */
  totalPhases: 7;

  /** Total number of checkpoints across all phases */
  totalCheckpoints: 36;

  /** Available facility types */
  facilityTypes: FacilityType[];

  /** Available regions */
  regions: Region[];

  /** Default currency for cost estimates */
  defaultCurrency: string;

  /** Whether to show estimated costs */
  showCosts: boolean;

  /** Whether to enable progress tracking */
  enableProgressTracking: boolean;

  /** Whether to enable AI chat integration */
  enableAIChat: boolean;

  /** Content version for cache invalidation */
  contentVersion: string;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

/**
 * API response wrapper with success/error handling
 */
export interface ApiResponse<T> {
  /** Whether the request was successful */
  success: boolean;

  /** Response data */
  data?: T;

  /** Error message if failed */
  error?: string;

  /** HTTP status code */
  statusCode?: number;

  /** Additional metadata */
  metadata?: Record<string, any>;
}

/**
 * Paginated response for lists
 */
export interface PaginatedResponse<T> {
  /** Array of items */
  items: T[];

  /** Total number of items */
  total: number;

  /** Current page number */
  page: number;

  /** Items per page */
  pageSize: number;

  /** Total number of pages */
  totalPages: number;

  /** Whether there are more pages */
  hasMore: boolean;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * Partial checkpoint for updates (all fields optional except id)
 */
export type PartialCheckpoint = Partial<WalkthroughCheckpoint> & { id: string };

/**
 * Checkpoint summary for lists (minimal data)
 */
export type CheckpointSummary = Pick<
  WalkthroughCheckpoint,
  'id' | 'phaseId' | 'checkpointNumber' | 'title' | 'order'
> & {
  /** Brief description (first 200 chars of overview) */
  shortDescription: string;
  /** Number of objectives */
  objectiveCount: number;
  /** Estimated timeline */
  estimatedDuration: string;
};

/**
 * Phase summary for navigation
 */
export type PhaseSummary = Pick<
  WalkthroughPhase,
  'id' | 'phaseNumber' | 'title' | 'description' | 'order'
> & {
  /** Number of checkpoints in this phase */
  checkpointCount: number;
  /** IDs of checkpoints in this phase */
  checkpointIds: string[];
};

// ============================================================================
// NOTE: All types are exported inline with their definitions above.
// ============================================================================
