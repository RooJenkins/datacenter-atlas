export type CheckpointStatus = 'not_started' | 'in_progress' | 'complete' | 'blocked';

export type RiskLikelihood = 'low' | 'medium' | 'high';
export type RiskImpact = 'low' | 'medium' | 'high' | 'critical';

// Supported regions for regulatory content
export type WalkthroughRegion = 'USA' | 'EU' | 'UK' | 'APAC' | 'LATAM' | 'MEA' | 'generic';

// All 50 US States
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

// State display names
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

// State regions for grouping
export type USRegion = 'northeast' | 'southeast' | 'midwest' | 'southwest' | 'mountain' | 'pacific';

export const US_STATES_BY_REGION: Record<USRegion, USState[]> = {
  northeast: ['maine', 'new_hampshire', 'vermont', 'massachusetts', 'rhode_island', 'connecticut', 'new_york', 'new_jersey', 'pennsylvania'],
  southeast: ['delaware', 'maryland', 'virginia', 'west_virginia', 'north_carolina', 'south_carolina', 'georgia', 'florida', 'kentucky', 'tennessee', 'alabama', 'mississippi', 'louisiana', 'arkansas'],
  midwest: ['ohio', 'indiana', 'illinois', 'michigan', 'wisconsin', 'minnesota', 'iowa', 'missouri', 'north_dakota', 'south_dakota', 'nebraska', 'kansas'],
  southwest: ['texas', 'oklahoma', 'new_mexico', 'arizona'],
  mountain: ['colorado', 'utah', 'nevada', 'wyoming', 'montana', 'idaho'],
  pacific: ['washington', 'oregon', 'california', 'alaska', 'hawaii'],
};

export interface RegulatoryReference {
  name: string;
  type: 'federal' | 'state' | 'local' | 'industry';
  citation?: string;  // e.g., "42 USC § 7401" or "Virginia Code § 58.1-609.3(18)"
  agency?: string;
  url?: string;
  description: string;
}

export interface StateSpecificNote {
  state: USState;
  requirements: string[];
  incentives?: string[];
  agencies?: string[];
  notes?: string;
}

export interface WalkthroughCheckpoint {
  id: string;
  phase: number;
  checkpoint: number;
  title: string;
  estimatedDuration: string;

  // Region support
  region?: WalkthroughRegion;

  // Overview
  overview: string;

  // Key Objectives
  objectives: string[];

  // Required Documents
  requiredDocuments: Array<{
    name: string;
    description: string;
    required: boolean;
  }>;

  // Technical Standards & References
  technicalStandards: Array<{
    title: string;
    version: string;
    reference: string;
    summary: string;
    url?: string;
    organization?: string;
    mandatory?: boolean;
  }>;

  // Risk Assessment
  risks: Array<{
    title: string;
    description: string;
    likelihood: RiskLikelihood;
    impact: RiskImpact;
    mitigations: string[];
    category?: 'technical' | 'financial' | 'regulatory' | 'operational' | 'market';
    costImpact?: string;
  }>;

  // Detailed Content (markdown)
  detailedContent: string;

  // Step-by-Step Process
  stepByStep: Array<{
    step: number;
    title: string;
    description: string;
    duration?: string;
    deliverables?: string[];
    tips?: string[];
    responsibilities?: string[];
    prerequisites?: string[];
  }>;

  // Key Contacts
  keyContacts: Array<{
    role: string;
    organization: string;
    purpose: string;
    contactType?: 'vendor' | 'consultant' | 'authority' | 'utility' | 'other';
    typicalEngagement?: string;
    contactInfo?: {
      website?: string;
      phone?: string;
      email?: string;
    };
  }>;

  // Estimated Costs
  estimatedCosts: {
    total: string;
    breakdown: Array<{
      item: string;
      cost: string;
      notes?: string;
    }>;
    notes?: string;
    currency?: string;
    lastUpdated?: string;
  };

  // Timeline
  timeline: {
    total: string;
    phases: Array<{
      phase: string;
      duration: string;
      notes?: string;
    }>;
    factors?: string[];
    criticalPath?: string[];
    parallelActivities?: string[];
  };

  // Practical Tips
  practicalTips: string[];

  // Common Mistakes
  commonMistakes: string[];

  // FAQs
  faqs: Array<{
    question: string;
    answer: string;
    category?: string;
    relatedCheckpoints?: string[];
  }>;

  // Region-specific regulatory content (optional - for country-specific versions)
  regulatoryReferences?: RegulatoryReference[];
  stateSpecificNotes?: StateSpecificNote[];
  federalRequirements?: string[];
  permitTypes?: Array<{
    name: string;
    agency: string;
    timeline: string;
    cost?: string;
    required: boolean;
  }>;

  // Checkpoint prerequisites (optional)
  prerequisites?: string[];

  // Tags for filtering/searching
  tags?: string[];

  // Last updated timestamp
  lastUpdated?: string;

  // Content contributors
  contributors?: string[];
}

/**
 * User progress tracking for walkthrough
 */
export interface UserProgress {
  projectId: string;
  projectName: string;
  createdAt: string;
  updatedAt: string;
  checkpointStatuses: Record<string, CheckpointStatus>;
  notes: Record<string, string>;
}

/**
 * Glossary term definition
 */
export interface GlossaryTerm {
  term: string;
  definition: string;
  category: 'infrastructure' | 'cooling' | 'power' | 'certification' | 'commercial' | 'network';
  relatedTerms?: string[];
}

/**
 * Glossary category metadata
 */
export interface GlossaryCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

/**
 * Tab types for checkpoint content display
 */
export type CheckpointTab = 'guide' | 'steps' | 'standards' | 'risks' | 'resources';

/**
 * Phase summary for navigation
 */
export interface PhaseSummary {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: string;
  checkpointCount: number;
  completedCount: number;
  currentCheckpoint?: string;
}
