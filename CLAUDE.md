# Data Center Atlas - Project Context

## Overview

**Data Center Atlas** is a React/TypeScript web application that provides:
1. An interactive globe/map visualization of data centers worldwide
2. A comprehensive **Walkthrough System** guiding users through the complete lifecycle of building a data center

The app uses Vite for bundling, D3 for visualizations, and Lucide for icons.

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS + inline styles
- **Visualization**: D3.js, TopoJSON
- **Icons**: Lucide React

## Project Structure

```
datacenters/
├── App.tsx                    # Main app component
├── index.tsx                  # Entry point
├── types.ts                   # Core data center types
├── constants.ts               # App constants
├── components/                # Map visualization components
│   ├── GlobeMap.tsx
│   ├── DataCenterPanel.tsx
│   ├── FilterPanel.tsx
│   └── ...
├── data/                      # Data center datasets
│   ├── datacenters.ts
│   ├── energy_data.ts
│   ├── water_data.ts
│   └── *.json
├── walkthrough/               # Walkthrough system
│   ├── WalkthroughPage.tsx    # Main walkthrough UI (complex component)
│   ├── types.ts               # Walkthrough type definitions
│   ├── constants.ts           # Phase/checkpoint metadata
│   ├── components/            # Walkthrough UI components
│   └── data/
│       └── checkpoints/       # Content organized by region/state
│           ├── index.ts
│           ├── usa/           # General USA checkpoints (7 phases)
│           └── states/        # State-specific content (all 50 states)
│               ├── index.ts
│               ├── northeast/
│               ├── southeast/
│               ├── midwest/
│               ├── southwest/
│               ├── mountain/
│               └── pacific/
└── scripts/                   # Data enrichment scripts
```

## Walkthrough System Architecture

### 7-Phase, 36-Checkpoint Model

The walkthrough guides users through data center development in 7 phases:
1. Market Analysis & Site Selection
2. Site Control & Due Diligence
3. Design & Engineering
4. Permitting & Approvals
5. Power & Connectivity Infrastructure
6. Construction & Commissioning
7. Operations & Go-Live

### Content Structure

Each checkpoint (`WalkthroughCheckpoint` interface in `walkthrough/types.ts`) contains 15 sections:
1. Overview (500-800 words)
2. Key Objectives (6-10 items)
3. Required Documents (5-8 items)
4. Technical Standards
5. Risk Assessment
6. Detailed Content (2,000-3,000 words markdown)
7. Step-by-Step Process (6-10 steps)
8. Key Contacts
9. Estimated Costs
10. Timeline
11. Practical Tips (8-12 items)
12. Common Mistakes (6-10 items)
13. FAQs (5-8 items)
14. Templates (optional)
15. Related Resources (optional)

### State-Specific Content

All 50 US states have dedicated walkthrough files covering:
- State regulations and permitting requirements
- Utility landscape and power availability
- Incentive programs and tax benefits
- Environmental considerations
- Political climate
- Key contacts and agencies

Files are organized by region:
- `states/northeast/` - ME, NH, VT, MA, RI, CT, NY, NJ, PA
- `states/southeast/` - DE, MD, VA, WV, NC, SC, GA, FL, KY, TN, AL, MS, LA, AR
- `states/midwest/` - OH, IN, IL, MI, WI, MN, IA, MO, ND, SD, NE, KS
- `states/southwest/` - TX, OK, NM, AZ
- `states/mountain/` - CO, UT, NV, WY, MT, ID
- `states/pacific/` - WA, OR, CA, AK, HI

## Key Files for Development

### WalkthroughPage.tsx

The main walkthrough UI component (`walkthrough/WalkthroughPage.tsx`) is the most complex file. Key features:

- **Smart Markdown Rendering**: Content is parsed into structured blocks (paragraphs, bullet lists, definition lists, numbered steps, callouts) and rendered with appropriate visual styling
- **Nested Collapsible Sections**: The Detailed Guide uses collapsible sections based on markdown headers (##, ###, ####)
- **State Selector**: Dropdown to select a specific US state for state-specific content
- **Progress Tracking**: localStorage-based progress tracking

Key components within:
- `parseContentBlocks()` - Parses markdown into typed content blocks
- `parseMarkdownSections()` - Extracts sections from markdown headers
- `ContentBlockRenderer` - Renders different block types with appropriate styling
- `NestedSection` - Recursive collapsible section component
- `CollapsibleSection` - Main section wrapper component

### Type Definitions

- `walkthrough/types.ts` - Comprehensive types for the walkthrough system including `WalkthroughCheckpoint`, `USState`, `USRegion`, etc.
- `types.ts` - Core data center types for the map visualization

## Common Tasks

### Adding a New State Walkthrough

1. Create file in appropriate region folder: `walkthrough/data/checkpoints/states/{region}/{state}.ts`
2. Export `{STATE}_CHECKPOINTS` array with `WalkthroughCheckpoint` objects
3. Add import/export to `walkthrough/data/checkpoints/states/index.ts`

### Modifying Markdown Rendering

The markdown parsing lives in `WalkthroughPage.tsx`:
- `parseContentBlocks()` for content block detection
- `ContentBlockRenderer` for rendering blocks
- `parseMarkdownSections()` for header-based sections

### Content Patterns Recognized

The smart parser recognizes:
- `1. **Bold Title**: description` → numbered steps with cards
- `- **Term**: definition` → definition list with grid layout
- `- item` → bullet list
- `1. item` → simple numbered list
- `**Label**: text` → callout box with gold border
- Regular text → paragraphs

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # TypeScript check + Vite build
npm run preview  # Preview production build
```

## Code Style Notes

- Uses inline styles extensively (not Tailwind classes in most places)
- Color palette: cream/beige tones (#f5efe6, #ebe3d6, #d4c4a8, #5c5347)
- Collapsible sections use ChevronDown icon with rotation animation
- Content uses 13-14px font sizes with #3d3832 text color

## State Profiles System (NEW - Prototype)

### Background

The original state walkthrough files (`walkthrough/data/checkpoints/states/`) use the full 15-section `WalkthroughCheckpoint` format (800-1600+ lines per state). Analysis revealed:

1. **Much content is duplicated** - Generic data center info (ASHRAE standards, TIA-942, common mistakes) repeated across all 50 states
2. **Not organized by stakeholder** - Engineers, lawyers, and finance teams all have to dig through the same massive file
3. **State-specific content buried** - The actually useful state-specific info (permits, incentives, grid operators) is mixed with generic filler

### New Discipline-Based Format

A prototype was created to reorganize state content by **stakeholder role**:

```
walkthrough/
├── types/
│   └── stateProfile.ts          # NEW: StateProfile type definitions
├── data/
│   └── stateProfiles/           # NEW: Discipline-based state profiles
│       ├── index.ts
│       ├── texas.ts             # ~540 lines (vs 878 in old format)
│       └── iowa.ts              # ~514 lines (vs 1656 in old format)
└── StateProfileViewer.tsx       # NEW: UI component for viewing profiles
```

### StateProfile Structure

Each `StateProfile` has 6 discipline-specific sections:

| Section | Audience | Contains |
|---------|----------|----------|
| `summary` | Executives | Strengths, challenges, bottom line, overall rating |
| `engineering` | Engineers | Grid info, climate, water, technical codes, key considerations |
| `legal` | Legal/Compliance | Permits, agencies, recent legislation, compliance notes |
| `finance` | CFO/Tax | Tax incentives with $ values, cost differentials, example calculations |
| `siteSelection` | Real Estate | Metro areas (pros/cons/land costs), key contacts, tips |
| `operations` | Facilities | Climate advantages, disaster risks, workforce, training programs |

### Accessing the Prototype

1. Run `npm run dev`
2. Click the green **"State Profiles"** button in the header (next to Project Builder)
3. Use dropdown to switch between Texas and Iowa
4. Click section tabs to navigate by discipline

### Continuing This Work

**To convert more states to the new format:**

1. Read the old state file (e.g., `walkthrough/data/checkpoints/states/southwest/texas.ts`)
2. Extract only state-specific content into the `StateProfile` structure
3. Create new file in `walkthrough/data/stateProfiles/{state}.ts`
4. Add to `walkthrough/data/stateProfiles/index.ts`
5. Add option to the `<select>` in `StateProfileViewer.tsx`

**Key decisions made:**
- Removed generic content (national standards, universal tips) - belongs in main walkthrough
- Focused on actionable state-specific info (permits, incentives, grid operators)
- Added estimated $ values where possible (incentives, costs)
- Highlighted recent legislation prominently (Iowa HF 976, Texas Chapter 313)

**Files reduced:**
- Texas: 878 → 540 lines (38% smaller)
- Iowa: 1656 → 514 lines (69% smaller)

### Type Definition Location

The `StateProfile` interface is in `walkthrough/types/stateProfile.ts`. Key sub-interfaces:
- `EngineeringSection`, `LegalSection`, `FinanceSection`, `SiteSelectionSection`, `OperationsSection`
- `GridInfo`, `ClimateProfile`, `WaterInfo`, `Permit`, `TaxIncentive`, `Metro`, etc.

## Known Issues / Areas for Improvement

- Some state files may have unescaped apostrophes in template literals (use backticks instead of single quotes)
- The markdown parser handles most common patterns but may need extension for edge cases
- **State Profiles**: Only Texas and Iowa converted to new format - remaining 48 states still use old `WalkthroughCheckpoint` format
- **State Profiles**: Consider migrating fully or keeping both systems (old for detailed walkthrough, new for quick reference)
