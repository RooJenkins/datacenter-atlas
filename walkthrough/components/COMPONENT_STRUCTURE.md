# WalkthroughNav Component Structure

## Visual Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ DESKTOP VIEW (lg+)                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐                                               │
│  │ NAV SIDEBAR  │  Main Content Area                            │
│  │  (320px)     │                                               │
│  │              │                                               │
│  │ [Header]     │                                               │
│  │              │                                               │
│  │ Phase 1 ▼    │                                               │
│  │  ✓ 1.1       │                                               │
│  │  ✓ 1.2       │                                               │
│  │  ⏱ 1.3       │                                               │
│  │  ○ 1.4       │                                               │
│  │  ○ 1.5       │                                               │
│  │              │                                               │
│  │ Phase 2 ▶    │                                               │
│  │              │                                               │
│  │ Phase 3 ▶    │                                               │
│  │              │                                               │
│  └──────────────┘                                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ MOBILE VIEW (<lg)                                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  [☰] Menu Button                                                │
│                                                                 │
│  Main Content Area                                              │
│                                                                 │
│                                                                 │
│  When menu opened:                                              │
│  ┌──────────────────┐                                           │
│  │ [Backdrop Dark]  │                                           │
│  │  ┌─────────────┐ │                                           │
│  │  │ NAV DRAWER  │ │                                           │
│  │  │   [X]       │ │                                           │
│  │  │             │ │                                           │
│  │  │  Phase 1 ▼  │ │                                           │
│  │  │   ✓ 1.1     │ │                                           │
│  │  │   ✓ 1.2     │ │                                           │
│  │  │   ...       │ │                                           │
│  │  └─────────────┘ │                                           │
│  └──────────────────┘                                           │
└─────────────────────────────────────────────────────────────────┘
```

## Component Tree

```
WalkthroughNav
├── Mobile Toggle Button (lg:hidden)
│   └── Menu icon
│
├── Desktop Sidebar (hidden lg:block)
│   └── navContent
│
└── Mobile Drawer (lg:hidden, when isMobileOpen)
    ├── Backdrop (onClick closes drawer)
    └── Drawer Panel
        └── navContent

navContent
├── Header
│   ├── Title: "Project Walkthrough"
│   ├── Subtitle: "7 Phases • 36 Checkpoints"
│   └── Close Button (mobile only)
│
└── Phases List (scrollable)
    └── For each Phase:
        ├── Phase Header Button
        │   ├── Icon (colored)
        │   ├── Phase Info
        │   │   ├── "PHASE N • duration"
        │   │   ├── Phase Title
        │   │   └── Progress Bar
        │   │       ├── "X of Y complete"
        │   │       └── Percentage bar
        │   └── Chevron (right/down)
        │
        └── Checkpoints List (when expanded)
            └── For each Checkpoint:
                └── Checkpoint Button
                    ├── Status Icon
                    │   ├── ✓ Complete (green)
                    │   ├── ⏱ In Progress (blue)
                    │   ├── ⚠ Blocked (red)
                    │   └── ○ Not Started (gray)
                    └── Checkpoint Info
                        ├── "N.M" number
                        └── Checkpoint title
```

## State Management

```typescript
// Internal state
const [expandedPhases, setExpandedPhases] = useState<Set<number>>();
const [isMobileOpen, setIsMobileOpen] = useState(false);

// Computed state
const phaseProgress = useMemo(() => {
  // Calculates completion percentage for each phase
  // Returns: { phaseId: { complete, total, percentage } }
}, [progress]);

// Helper functions
const togglePhase(phaseId) // Expand/collapse phase
const getStatusIcon(status) // Returns appropriate icon
const getCheckpointStatus(phaseId, checkpointId) // Get status from props
```

## Data Flow

```
Parent Component
    │
    ├─── currentPhase ───────────────┐
    ├─── currentCheckpoint ──────────┤
    ├─── progress ───────────────────┼──> WalkthroughNav
    ├─── isDarkMode ─────────────────┤       │
    └─── onSelectCheckpoint ─────────┘       │
                                              │
                                              ├─> Calculates phaseProgress
                                              ├─> Renders phases
                                              └─> Handles clicks
                                                      │
                                                      └──> onSelectCheckpoint(phaseId, checkpointId)
                                                              │
                                                              v
                                                      Parent updates state
```

## CSS Classes Used

### Glass Panel
- Light: `bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-2xl`
- Dark: `bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl`

### Status Colors
- Complete: `bg-green-50 dark:bg-green-900/20` + `text-green-700 dark:text-green-300`
- In Progress: `bg-blue-50 dark:bg-blue-900/20` + `text-blue-700 dark:text-blue-300`
- Blocked: `bg-red-50 dark:bg-red-900/20` + `text-red-700 dark:text-red-300`
- Current: `bg-blue-500 text-white shadow-lg shadow-blue-500/20`

### Animations
- Expand: `animate-in slide-in-from-top duration-200`
- Mobile drawer: `animate-in slide-in-from-left duration-300`
- Backdrop: `animate-in fade-in duration-200`
- Progress bar: `transition-all duration-500`

## Icon Mapping

| Phase | Icon | lucide-react Component |
|-------|------|------------------------|
| 1 | 🏢 | Building2 |
| 2 | 🔍 | FileSearch |
| 3 | ✏️ | Pencil |
| 4 | ✅ | FileCheck |
| 5 | ⚡ | Zap |
| 6 | 👷 | HardHat |
| 7 | ⚙️ | Settings |

| Status | Icon | Component |
|--------|------|-----------|
| Complete | ✓ | CheckCircle2 |
| In Progress | ⏱ | Clock |
| Blocked | ⚠ | AlertCircle |
| Not Started | ○ | Circle |

## Responsive Breakpoints

```css
/* Mobile: Default styles */
- Hamburger menu visible
- Sidebar hidden

/* Desktop: lg (1024px+) */
- Hamburger menu hidden
- Sidebar visible and fixed
- Drawer never shows
```

## Z-Index Layers

```
60: Modals (DataCenterPanel)
50: Mobile drawer
40: Mobile drawer backdrop
30: Desktop sidebar (WalkthroughNav)
20: Overlays
10: Base UI elements
```

## Performance Optimizations

1. **useMemo for phase progress**: Only recalculates when `progress` prop changes
2. **Proper React keys**: Uses phase.id and checkpoint.id for efficient list rendering
3. **Conditional rendering**: Mobile drawer only mounts when open
4. **CSS transitions**: Hardware-accelerated transforms
5. **Minimal re-renders**: Status checks use simple object lookups

## Accessibility Features

- Semantic `<button>` elements for all clickable items
- Keyboard navigation supported
- Color + icon redundancy for status
- Sufficient touch targets (44px minimum)
- Logical tab order
- ARIA-friendly structure

## Integration Points

### With CheckpointContent component
```typescript
// When checkpoint selected
onSelectCheckpoint(phaseId, checkpointId)
  └─> Parent updates currentPhase/currentCheckpoint
      └─> CheckpointContent loads new content
```

### With ProgressTracker component
```typescript
// Progress updates
ProgressTracker updates status
  └─> Parent updates progress state
      └─> WalkthroughNav re-renders with new colors/icons
```

### With backend/localStorage
```typescript
// Persistence
progress: Record<string, CheckpointStatus>
  └─> Load from localStorage on mount
  └─> Save to localStorage on change
  └─> Sync with backend API
```
