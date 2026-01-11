# Data Center Walkthrough Components

This directory contains the walkthrough system for guiding users through the complete lifecycle of building a data center.

## Overview

The walkthrough system is inspired by the ftd-claude solar energy project walkthrough, adapted for data center development. It provides a comprehensive, step-by-step guide through 7 phases and 36 checkpoints covering everything from initial site selection through operations and go-live.

## Components

### CheckpointContent

The main component for displaying detailed checkpoint information with a 5-tab interface.

**Location:** `/Users/roo/datacenters/walkthrough/components/CheckpointContent.tsx`

**Props:**
- `checkpoint: WalkthroughCheckpoint` - The checkpoint data to display
- `onStatusChange: (status: CheckpointStatus) => void` - Callback when status changes
- `isDarkMode: boolean` - Theme toggle

**Features:**

#### 1. Guide Tab
- **Overview**: 500-800 word introduction to the checkpoint
- **Key Objectives**: 6-10 actionable goals presented as a checklist
- **Detailed Content**: 2,000-3,000 word markdown guide with technical details

#### 2. Steps Tab
- **Visual Timeline**: Step-by-step process with timeline visualization
- **Step Details**: Each step includes:
  - Title and description
  - Estimated duration
  - Deliverables list
  - Practical tips
  - Responsible parties
- **Progress Indicator**: Visual timeline connecting all steps

#### 3. Standards Tab
- **Technical Standards**: Industry standards and references (ASHRAE, Uptime Institute, etc.)
- **Practical Tips**: 8-12 expert insights in highlighted boxes
- **Common Mistakes**: 6-10 pitfalls to avoid

#### 4. Risks Tab
- **Risk Cards**: Each risk shows:
  - Title and description
  - Likelihood and impact ratings (low/medium/high)
  - Color-coded severity (red/yellow/green)
  - Mitigation strategies with shield icons
- **Risk Matrix Legend**: Visual guide to severity levels

#### 5. Resources Tab
- **Key Contacts**: Organizations and roles with purpose descriptions
- **Required Documents**: Checklist with required vs optional indicators
- **Estimated Costs**: Total estimate with detailed breakdown
- **Timeline**: Phase-by-phase duration with affecting factors
- **FAQs**: Expandable accordion with common questions

### Status Tracking

Each checkpoint can have one of four statuses:
- `not_started` - Default state
- `in_progress` - Currently working on this checkpoint
- `complete` - Checkpoint finished
- `blocked` - Cannot proceed due to blockers

## Types

**Location:** `/Users/roo/datacenters/walkthrough/types/index.ts`

Key interfaces:
- `WalkthroughCheckpoint` - Complete checkpoint data structure
- `CheckpointStatus` - Status enumeration
- `RiskLikelihood` / `RiskImpact` - Risk assessment types

## Example Usage

See `/Users/roo/datacenters/walkthrough/components/CheckpointContent.example.tsx` for a complete example with sample data.

```tsx
import CheckpointContent from './components/CheckpointContent';
import type { WalkthroughCheckpoint, CheckpointStatus } from './types';

const MyComponent = () => {
  const handleStatusChange = (status: CheckpointStatus) => {
    // Save status to database or state management
    console.log('Status changed to:', status);
  };

  return (
    <CheckpointContent
      checkpoint={myCheckpointData}
      onStatusChange={handleStatusChange}
      isDarkMode={true}
    />
  );
};
```

## Data Structure

Each checkpoint follows a 15-section content framework:

1. Overview (text)
2. Key Objectives (array of strings)
3. Required Documents (array of objects)
4. Technical Standards (array of objects with links)
5. Risk Assessment (array of risk objects)
6. Detailed Content (markdown string)
7. Step-by-Step Process (array of step objects)
8. Key Contacts (array of contact objects)
9. Estimated Costs (object with breakdown)
10. Timeline (object with phases)
11. Practical Tips (array of strings)
12. Common Mistakes (array of strings)
13. FAQs (array of Q&A objects)

## Styling

The component uses:
- **Tailwind CSS** for styling
- **lucide-react** for icons
- **react-markdown** for rendering detailed content
- Responsive dark/light mode support

## Integration Points

The walkthrough system integrates with the main Data Center Atlas:

1. **Site Selection**: Atlas "Ideal Sites" overlay links to Phase 1 checkpoints
2. **Market Intelligence**: Atlas data informs Phase 1 market analysis
3. **Competitive Analysis**: Atlas facility data supports strategic planning
4. **Facility Details**: "How was this built?" links from facility detail panels

## Future Enhancements

- User progress persistence (database integration)
- Document templates and downloads
- Interactive glossary with 100+ terms
- AI chat integration for Q&A
- Regional content variations (EU, APAC)
- Facility type customization (hyperscale, colocation, edge)
- Case studies and expert interviews
