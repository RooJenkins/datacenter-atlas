/**
 * State Profiles - Discipline-Based Organization
 *
 * New format organizing state-specific information by stakeholder role:
 * - Engineering: Grid, power, climate, water, technical requirements
 * - Legal: Permits, agencies, legislation, compliance
 * - Finance: Incentives, tax exemptions, cost differentials
 * - Site Selection: Metros, land costs, connectivity, contacts
 * - Operations: Climate advantages, disaster risk, workforce
 */

export { TEXAS_PROFILE } from './texas';
export { IOWA_PROFILE } from './iowa';

// Re-export types
export type {
  StateProfile,
  EngineeringSection,
  LegalSection,
  FinanceSection,
  SiteSelectionSection,
  OperationsSection,
  StateSummary,
  GridInfo,
  ClimateProfile,
  WaterInfo,
  Permit,
  RegulatoryAgency,
  Legislation,
  TaxIncentive,
  CostDifferential,
  Metro,
  DisasterRisk,
  WorkforceInfo,
} from '../../types/stateProfile';
