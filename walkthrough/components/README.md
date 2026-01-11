# WalkthroughNav Component

A hierarchical navigation component for the Data Center Development Walkthrough system. Provides navigation through 7 phases and 36 checkpoints with visual progress tracking.

## Features

- **Hierarchical Structure**: 7 phases with expandable checkpoint lists
- **Visual Progress Indicators**:
  - Not Started (gray circle)
  - In Progress (blue clock)
  - Complete (green checkmark)
  - Blocked (red alert)
- **Phase Progress Bars**: Shows percentage completion per phase
- **Current State Highlighting**: Clear indication of active phase and checkpoint
- **Responsive Design**:
  - Desktop: Fixed left sidebar (320px wide)
  - Mobile: Drawer that slides in from left
- **Dark Mode Support**: Adapts to isDarkMode prop
- **Smooth Animations**: Using Tailwind CSS animations

## Usage

```tsx
import WalkthroughNav from './components/WalkthroughNav';
import { CheckpointStatus } from './types';

function App() {
  const [currentPhase, setCurrentPhase] = useState(1);
  const [currentCheckpoint, setCurrentCheckpoint] = useState(1);
  const [progress, setProgress] = useState<Record<string, CheckpointStatus>>({
    '1-1': 'complete',
    '1-2': 'in_progress',
    '2-1': 'not_started',
    // ... more checkpoints
  });
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleSelectCheckpoint = (phaseId: number, checkpointId: number) => {
    setCurrentPhase(phaseId);
    setCurrentCheckpoint(checkpointId);
  };

  return (
    <div>
      <WalkthroughNav
        currentPhase={currentPhase}
        currentCheckpoint={currentCheckpoint}
        onSelectCheckpoint={handleSelectCheckpoint}
        progress={progress}
        isDarkMode={isDarkMode}
      />
      {/* Main content area */}
    </div>
  );
}
```

## Props

### `currentPhase: number`
The currently active phase (1-7).

### `currentCheckpoint: number`
The currently active checkpoint within the current phase.

### `onSelectCheckpoint: (phaseId: number, checkpointId: number) => void`
Callback function called when a checkpoint is selected. Receives the phase ID and checkpoint ID.

### `progress: Record<string, CheckpointStatus>`
An object mapping checkpoint keys (format: `"phaseId-checkpointId"`) to their status:
- `'not_started'`: Gray circle icon
- `'in_progress'`: Blue clock icon
- `'complete'`: Green checkmark icon
- `'blocked'`: Red alert icon

Example:
```typescript
{
  '1-1': 'complete',
  '1-2': 'in_progress',
  '1-3': 'not_started',
  '2-1': 'blocked'
}
```

### `isDarkMode: boolean`
Toggle between light and dark mode styling.

## Phase Structure

The component displays 7 phases based on the WALKTHROUGH_PLAN.md:

1. **Market Analysis & Site Selection** (3-6 months) - 5 checkpoints
2. **Site Control & Due Diligence** (3-6 months) - 5 checkpoints
3. **Design & Engineering** (6-12 months) - 6 checkpoints
4. **Permitting & Approvals** (6-18 months) - 5 checkpoints
5. **Power & Connectivity Infrastructure** (6-24 months) - 5 checkpoints
6. **Construction & Commissioning** (12-24 months) - 6 checkpoints
7. **Operations & Go-Live** (3-6 months) - 5 checkpoints

**Total: 36 checkpoints**

## Styling

The component uses:
- **Glass morphism effect**: `backdrop-blur-xl` with semi-transparent backgrounds
- **Responsive spacing**: Adapts to mobile/desktop
- **Color system**:
  - Blue: Current/active states
  - Green: Completed items
  - Red: Blocked items
  - Slate: Not started/neutral states

## Mobile Behavior

- Desktop (lg+): Fixed sidebar on left side
- Mobile (<lg):
  - Hamburger menu button in top-left
  - Full-screen drawer slides in from left
  - Backdrop closes drawer on click
  - Close button in header

## Accessibility

- Keyboard navigable
- Clear visual hierarchy
- Status indicated by both color and icons
- Semantic button elements

## Customization

To modify the phase/checkpoint structure, edit the `PHASES` constant in the component. Each phase includes:

```typescript
{
  id: number,
  title: string,
  duration: string,
  icon: LucideIcon,
  checkpoints: Array<{
    id: number,
    title: string
  }>
}
```

## Dependencies

- React
- lucide-react (for icons)
- Tailwind CSS (for styling)
- Types from `../types`
