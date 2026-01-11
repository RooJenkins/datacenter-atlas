/**
 * State Profile Types - Discipline-Based Organization
 *
 * Organizes state-specific data center information by stakeholder role:
 * - Engineering: Grid, power, climate, water, technical requirements
 * - Legal: Permits, agencies, legislation, compliance
 * - Finance: Incentives, tax exemptions, cost differentials
 * - Site Selection: Metros, land costs, connectivity, contacts
 * - Operations: Climate advantages, disaster risk, workforce
 */

import { USState, USRegion } from './index';
import { KeyContact } from '../types';

// ============================================================================
// ENGINEERING SECTION
// ============================================================================

export interface ClimateProfile {
  /** Average summer high temperature */
  summerHigh: string;
  /** Average winter low temperature */
  winterLow: string;
  /** Humidity level description */
  humidity: string;
  /** Free cooling potential (hours/year or months) */
  freeCoolingPotential: string;
  /** Design day temperature for cooling systems */
  designDayTemp: string;
}

export interface GridInfo {
  /** Grid operator name (ERCOT, MISO, PJM, etc.) */
  operator: string;
  /** Key characteristics of this grid */
  characteristics: string[];
  /** Typical interconnection timeline */
  interconnectionTimeline: string;
  /** Typical interconnection cost range */
  interconnectionCostRange: string;
  /** Any reliability concerns or notes */
  reliabilityNotes?: string;
}

export interface WaterInfo {
  /** Overall water availability assessment */
  availability: 'abundant' | 'moderate' | 'limited' | 'scarce';
  /** Key water sources */
  sources: string[];
  /** Regulatory bodies controlling water access */
  regulatoryBodies?: string[];
  /** Specific constraints or requirements */
  constraints?: string[];
  /** Cost notes */
  costNotes?: string;
}

export interface StateTechnicalCode {
  /** Code or standard name */
  name: string;
  /** Citation or reference */
  citation: string;
  /** Brief description of what it covers */
  description: string;
  /** URL to official source */
  url?: string;
}

export interface EngineeringSection {
  /** Grid operator and interconnection info */
  grid: GridInfo;
  /** Power availability and constraints */
  powerAvailability: string;
  /** Climate data for facility design */
  climate: ClimateProfile;
  /** Water availability for cooling */
  water: WaterInfo;
  /** Seismic zone classification */
  seismicZone: string;
  /** Natural disaster considerations */
  naturalDisasters: string[];
  /** State-specific technical codes (not national standards) */
  stateSpecificCodes: StateTechnicalCode[];
  /** Key engineering considerations unique to this state */
  keyConsiderations: string[];
}

// ============================================================================
// LEGAL / REGULATORY SECTION
// ============================================================================

export interface Permit {
  /** Permit name */
  name: string;
  /** Issuing agency */
  agency: string;
  /** What triggers this requirement */
  trigger: string;
  /** Typical timeline to obtain */
  timeline: string;
  /** Estimated cost */
  cost?: string;
  /** Is this required for all data centers? */
  required: boolean;
}

export interface RegulatoryAgency {
  /** Agency name */
  name: string;
  /** Abbreviation */
  abbreviation?: string;
  /** What they regulate */
  jurisdiction: string;
  /** Website */
  website?: string;
  /** Phone */
  phone?: string;
}

export interface Legislation {
  /** Bill or law name */
  name: string;
  /** Citation */
  citation: string;
  /** Date enacted or effective */
  effectiveDate: string;
  /** Summary of impact on data centers */
  impact: string;
  /** Key provisions */
  keyProvisions: string[];
  /** Is this a recent change? */
  isRecent: boolean;
}

export interface LegalSection {
  /** Required permits for data center development */
  permits: Permit[];
  /** Key regulatory agencies */
  agencies: RegulatoryAgency[];
  /** Recent or notable legislation affecting data centers */
  legislation: Legislation[];
  /** Environmental compliance requirements */
  environmentalRequirements: string[];
  /** Overall permitting timeline estimate */
  overallPermitTimeline: string;
  /** Key compliance notes */
  complianceNotes: string[];
}

// ============================================================================
// FINANCE / INCENTIVES SECTION
// ============================================================================

export interface TaxIncentive {
  /** Incentive program name */
  name: string;
  /** Type of incentive */
  type: 'sales_tax' | 'property_tax' | 'income_tax' | 'grant' | 'rebate' | 'other';
  /** Description of the benefit */
  benefit: string;
  /** Qualification requirements */
  requirements: string[];
  /** Duration or sunset provision */
  duration?: string;
  /** Estimated value (example calculation) */
  estimatedValue?: string;
  /** Is this currently active? */
  active: boolean;
  /** Any recent changes */
  recentChanges?: string;
}

export interface CostDifferential {
  /** Cost category */
  category: string;
  /** This state's typical cost/range */
  stateCost: string;
  /** National average or comparison */
  comparison?: string;
  /** Notes on variability */
  notes?: string;
}

export interface FinanceSection {
  /** Available tax incentives */
  taxIncentives: TaxIncentive[];
  /** Property tax treatment */
  propertyTaxNotes: string;
  /** State-variable cost differentials (not generic equipment costs) */
  costDifferentials: CostDifferential[];
  /** Key financial considerations */
  financialConsiderations: string[];
  /** Example NPV or savings calculation */
  exampleCalculation?: string;
}

// ============================================================================
// SITE SELECTION SECTION
// ============================================================================

export interface Metro {
  /** Metro area name */
  name: string;
  /** Key advantages */
  pros: string[];
  /** Key disadvantages */
  cons: string[];
  /** Land cost range per acre */
  landCostPerAcre: string;
  /** Fiber connectivity rating */
  fiberConnectivity: 'excellent' | 'good' | 'moderate' | 'limited';
  /** Notable existing operators */
  existingOperators?: string[];
}

export interface SiteSelectionSection {
  /** Major metro areas for data centers */
  majorMetros: Metro[];
  /** Fiber and connectivity notes */
  connectivityOverview: string;
  /** Labor market summary */
  laborMarket: string;
  /** Key contacts for site selection */
  keyContacts: KeyContact[];
  /** Site selection tips specific to this state */
  tips: string[];
}

// ============================================================================
// OPERATIONS SECTION
// ============================================================================

export interface DisasterRisk {
  /** Type of disaster */
  type: string;
  /** Risk level */
  level: 'low' | 'moderate' | 'high';
  /** Mitigation notes */
  mitigation?: string;
}

export interface WorkforceInfo {
  /** Role */
  role: string;
  /** Typical salary range */
  salaryRange: string;
  /** Availability assessment */
  availability: 'abundant' | 'adequate' | 'limited' | 'scarce';
}

export interface OperationsSection {
  /** Climate-based operational advantages */
  climateAdvantages: string[];
  /** Disaster risk profile */
  disasterRisks: DisasterRisk[];
  /** Workforce availability by role */
  workforce: WorkforceInfo[];
  /** Training programs and partnerships */
  trainingPrograms: string[];
  /** Labor law notes (right-to-work, unions, etc.) */
  laborLawNotes: string;
  /** Operational considerations unique to this state */
  operationalConsiderations: string[];
}

// ============================================================================
// EXECUTIVE SUMMARY
// ============================================================================

export interface StateSummary {
  /** Key strengths (4-6 bullets) */
  strengths: string[];
  /** Key challenges (4-6 bullets) */
  challenges: string[];
  /** One-line verdict */
  bottomLine: string;
  /** Overall rating for data center development */
  overallRating: 'excellent' | 'good' | 'moderate' | 'challenging';
}

// ============================================================================
// MAIN STATE PROFILE INTERFACE
// ============================================================================

export interface StateProfile {
  /** State identifier */
  stateId: USState;
  /** Display name */
  displayName: string;
  /** Region */
  region: USRegion;
  /** Last updated date */
  lastUpdated: string;

  /** Executive summary for quick reference */
  summary: StateSummary;

  /** Engineering and technical information */
  engineering: EngineeringSection;

  /** Legal and regulatory information */
  legal: LegalSection;

  /** Finance and incentives information */
  finance: FinanceSection;

  /** Site selection information */
  siteSelection: SiteSelectionSection;

  /** Operations information */
  operations: OperationsSection;
}

// ============================================================================
// COLLECTION TYPE
// ============================================================================

export type StateProfiles = Record<USState, StateProfile>;
