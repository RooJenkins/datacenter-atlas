# Claude Session Context - Data Center Walkthrough

## Project Overview

This is a React/TypeScript application for guiding users through the process of building a data center. The walkthrough system provides comprehensive, region-specific guidance covering all phases from site selection to operations.

## Dev Server

```bash
# Running in tmux session: datacenters-dev
# URL: http://localhost:3001
```

## Key Directories

```
/Users/roo/datacenters/
├── walkthrough/
│   ├── WalkthroughPage.tsx          # Main UI component (beige theme, collapsible sections)
│   ├── constants.ts                  # Phase/checkpoint metadata
│   ├── types/
│   │   └── index.ts                  # TypeScript interfaces
│   └── data/
│       └── checkpoints/
│           ├── index.ts              # Region checkpoint loader
│           └── usa/                  # USA-specific content
│               ├── index.ts          # Exports all USA phases
│               ├── phase1.ts         # Combines part1 + part2
│               ├── phase1_part1.ts   # Checkpoints 1.1-1.2
│               ├── phase1_part2.ts   # Checkpoints 1.3-1.5
│               └── ... (phases 2-7 follow same pattern)
```

## TypeScript Types (walkthrough/types/index.ts)

### Key Types
```typescript
export type WalkthroughRegion = 'USA' | 'EU' | 'UK' | 'APAC' | 'LATAM' | 'MEA' | 'generic';
export type USState = 'virginia' | 'texas' | 'arizona' | 'oregon' | 'nevada' | ...;
export type RiskLikelihood = 'low' | 'medium' | 'high';  // lowercase!
export type RiskImpact = 'low' | 'medium' | 'high' | 'critical';  // lowercase!
```

### WalkthroughCheckpoint Interface
Each checkpoint must have:
- `id`: string (e.g., 'usa-dc-1-1')
- `phase`: number (1-7)
- `checkpoint`: number (1-5)
- `title`: string
- `estimatedDuration`: string
- `region`: WalkthroughRegion (optional)
- `overview`: string (~200 words)
- `objectives`: string[]
- `requiredDocuments`: Array<{name, description, required: boolean}>
- `technicalStandards`: Array<{title, version, reference, summary, url?, organization?, mandatory?}>
- `risks`: Array<{title, description, likelihood, impact, mitigations[], category?, costImpact?}>
- `detailedContent`: string (markdown, ~500 words)
- `stepByStep`: Array<{step, title, description, duration?, deliverables?, tips?, responsibilities?, prerequisites?}>
- `keyContacts`: Array<{role, organization, purpose, contactType?, typicalEngagement?, contactInfo?}>
- `estimatedCosts`: {total, breakdown: [{item, cost, notes?}], notes?, currency?, lastUpdated?}
- `timeline`: {total, phases: [{phase, duration, notes?}], factors?, criticalPath?, parallelActivities?}
- `practicalTips`: string[]
- `commonMistakes`: string[]
- `faqs`: Array<{question, answer, category?, relatedCheckpoints?}>

Optional USA-specific fields:
- `regulatoryReferences`: RegulatoryReference[]
- `stateSpecificNotes`: StateSpecificNote[]
- `federalRequirements`: string[]
- `permitTypes`: Array<{name, agency, timeline, cost?, required: boolean}>

## UI Implementation (WalkthroughPage.tsx)

### Design System
- **Background**: #f5efe6 (warm beige)
- **Sidebar**: #ebe3d6 (darker beige)
- **Cards**: #fff with border #d4c4a8
- **Primary text**: #1a1a1a (near black)
- **Secondary text**: #5c5347 (brown-gray)
- **Accent colors**:
  - Success/complete: #2d7a4d (green)
  - Warning/in-progress: #b8860b (gold)
  - Error/high-risk: #8b4049 (muted red)

### CollapsibleSection Component
All content sections use collapsible accordions with +/- buttons:
```typescript
const CollapsibleSection: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}>
```

### Icons
Using Lucide React icons only (no emojis):
- FileText, Target, BookOpen, Shield, AlertTriangle
- Book, Zap, Users, DollarSign, Clock
- Lightbulb, X, HelpCircle, Plus, Minus

### Markdown Rendering in Detailed Guide
The `detailedContent` field uses regex-based markdown conversion:
- `# `, `## `, `### ` → h2, h3, h4 elements
- `- item` → styled bullet points
- `**bold**` → strong elements
- Line breaks handled

## Content Structure

### 7 Phases (37 total checkpoints)
1. **Strategic Planning & Site Selection** (5 checkpoints)
2. **Site Acquisition & Due Diligence** (5 checkpoints)
3. **Design & Engineering** (5 checkpoints)
4. **Permitting & Approvals** (5 checkpoints)
5. **Power & Connectivity Infrastructure** (5 checkpoints)
6. **Construction & Commissioning** (5 checkpoints)
7. **Operations & Go-Live** (5 checkpoints)

### USA Content Includes
- Federal regulations (FERC, EPA, OSHA, FCC, IRS, NEPA, CERCLA, etc.)
- State-specific requirements for: Virginia, Texas, Arizona, California, Oregon, Nevada, Georgia, North Carolina, Illinois, Ohio
- Regional variations (PJM, ERCOT, CAISO, SPP, MISO)
- Tax incentives (ITC, bonus depreciation, Opportunity Zones, state sales tax exemptions)
- Permit types with agencies and timelines
- Cost estimates in USD

## Region Support

Currently implemented:
- **USA**: Complete (all 37 checkpoints)

Planned (not yet implemented):
- EU, UK, APAC, LATAM, MEA

Region selection dropdown in header allows switching (other regions show "Coming Soon").

## Common Issues & Fixes

### TypeScript Errors
1. **Risk likelihood/impact must be lowercase**: 'high' not 'High'
2. **Import paths**: Use `'../../../types/index'` not `'../../../types'`
3. **Smart quotes**: Use `\'` for apostrophes in single-quoted strings

### UI Issues
- Use inline styles (not Tailwind classes) to override dark mode
- The app has a dark mode that can conflict with Tailwind classes

## Commands

```bash
# Start dev server (already running in tmux)
npm run dev

# TypeScript check
npx tsc --noEmit

# Check tmux sessions
tmux list-sessions

# View dev server logs
tmux capture-pane -t datacenters-dev -p
```

## Next Steps / Future Work

1. Add content for other regions (EU, UK, APAC, etc.)
2. Implement glossary with full terms
3. Add search functionality
4. Add progress export/import
5. Consider adding print/PDF export for checkpoints
