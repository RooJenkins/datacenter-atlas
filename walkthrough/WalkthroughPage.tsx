import React, { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Book,
  Home,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Users,
  DollarSign,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  Globe,
  Target,
  Shield,
  Zap,
  BookOpen,
  Plus,
  Minus,
} from 'lucide-react';
import { CheckpointStatus, WalkthroughRegion, USState, USRegion, US_STATE_NAMES, US_STATES_BY_REGION } from './types';
import {
  WALKTHROUGH_PHASES,
  CHECKPOINT_METADATA,
  getCheckpointById,
  getPhaseById,
  getCheckpointsByPhase,
} from './constants';
import { getRegionCheckpointByNumber, SUPPORTED_REGIONS } from './data/checkpoints';
import { getStateCheckpoints, REGION_DISPLAY_NAMES } from './data/checkpoints/states';

// Region display info
const US_REGION_ORDER: USRegion[] = ['northeast', 'southeast', 'midwest', 'southwest', 'mountain', 'pacific'];

interface WalkthroughPageProps {
  onBackToAtlas: () => void;
  isDarkMode: boolean;
}

interface ProgressState {
  [checkpointId: string]: CheckpointStatus;
}

// Collapsible Section Component
interface CollapsibleSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  icon,
  children,
  defaultOpen = false
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div style={{
      border: '1px solid #d4c4a8',
      borderRadius: '8px',
      backgroundColor: '#fff',
      marginBottom: '12px'
    }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: '#5c5347' }}>{icon}</span>
          <span style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '15px' }}>{title}</span>
        </div>
        <div style={{
          width: '24px',
          height: '24px',
          borderRadius: '4px',
          border: '1px solid #d4c4a8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#5c5347'
        }}>
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>
      {isOpen && (
        <div style={{
          padding: '0 16px 16px 16px',
          borderTop: '1px solid #e8dcc8'
        }}>
          <div style={{ paddingTop: '16px' }}>{children}</div>
        </div>
      )}
    </div>
  );
};

const STORAGE_KEY = 'datacenter-walkthrough-progress';
const REGION_STORAGE_KEY = 'datacenter-walkthrough-region';
const STATE_STORAGE_KEY = 'datacenter-walkthrough-state';

// Helper function to render simple markdown (bold text, dashes to em-dashes)
const renderSimpleMarkdown = (text: string): string => {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="font-weight:600;color:#1a1a1a">$1</strong>')
    .replace(/ - /g, ' — ');
};

// Interface for parsed markdown sections
interface MarkdownSection {
  title: string;
  level: number;
  content: string;
  children: MarkdownSection[];
}

// Content block types for smart rendering
type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'callout'; label: string; text: string }
  | { type: 'bullet-list'; items: string[] }
  | { type: 'definition-list'; items: { term: string; definition: string }[] }
  | { type: 'numbered-steps'; items: { num: string; title: string; description: string }[] }
  | { type: 'simple-numbered'; items: string[] };

// Parse content into structured blocks for smart rendering
const parseContentBlocks = (content: string[]): ContentBlock[] => {
  const blocks: ContentBlock[] = [];
  let i = 0;

  const processInlineMarkdown = (text: string): string => {
    return text
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  };

  while (i < content.length) {
    const line = content[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Check for numbered list with **Bold**: pattern (definition steps)
    const numberedDefMatch = line.match(/^(\d+)\.\s+\*\*([^*]+)\*\*\s*:\s*(.+)$/);
    if (numberedDefMatch) {
      const steps: { num: string; title: string; description: string }[] = [];
      while (i < content.length) {
        const stepLine = content[i].trim();
        const stepMatch = stepLine.match(/^(\d+)\.\s+\*\*([^*]+)\*\*\s*:\s*(.+)$/);
        if (stepMatch) {
          steps.push({ num: stepMatch[1], title: stepMatch[2], description: processInlineMarkdown(stepMatch[3]) });
          i++;
        } else if (stepLine === '' || stepLine.match(/^(\d+)\./)) {
          break;
        } else {
          break;
        }
      }
      if (steps.length > 0) {
        blocks.push({ type: 'numbered-steps', items: steps });
        continue;
      }
    }

    // Check for simple numbered list
    const simpleNumMatch = line.match(/^(\d+)\.\s+(.+)$/);
    if (simpleNumMatch) {
      const items: string[] = [];
      while (i < content.length) {
        const itemLine = content[i].trim();
        const itemMatch = itemLine.match(/^(\d+)\.\s+(.+)$/);
        if (itemMatch) {
          items.push(processInlineMarkdown(itemMatch[2]));
          i++;
        } else if (itemLine === '') {
          break;
        } else {
          break;
        }
      }
      if (items.length > 0) {
        blocks.push({ type: 'simple-numbered', items });
        continue;
      }
    }

    // Check for bullet list with **Bold**: pattern (definitions)
    const bulletDefMatch = line.match(/^-\s+\*\*([^*]+)\*\*\s*:\s*(.+)$/);
    if (bulletDefMatch) {
      const items: { term: string; definition: string }[] = [];
      while (i < content.length) {
        const itemLine = content[i].trim();
        const itemMatch = itemLine.match(/^-\s+\*\*([^*]+)\*\*\s*:\s*(.+)$/);
        if (itemMatch) {
          items.push({ term: itemMatch[1], definition: processInlineMarkdown(itemMatch[2]) });
          i++;
        } else if (itemLine === '' || !itemLine.startsWith('-')) {
          break;
        } else {
          break;
        }
      }
      if (items.length > 0) {
        blocks.push({ type: 'definition-list', items });
        continue;
      }
    }

    // Check for simple bullet list
    const bulletMatch = line.match(/^-\s+(.+)$/);
    if (bulletMatch) {
      const items: string[] = [];
      while (i < content.length) {
        const itemLine = content[i].trim();
        const itemMatch = itemLine.match(/^-\s+(.+)$/);
        if (itemMatch) {
          items.push(processInlineMarkdown(itemMatch[1]));
          i++;
        } else if (itemLine === '') {
          break;
        } else {
          break;
        }
      }
      if (items.length > 0) {
        blocks.push({ type: 'bullet-list', items });
        continue;
      }
    }

    // Check for callout pattern: **Label**: longer text or **Label** (text):
    const calloutMatch = line.match(/^\*\*([^*]+)\*\*\s*[:\(]?\s*(.+)?$/);
    if (calloutMatch && calloutMatch[2]) {
      blocks.push({ type: 'callout', label: calloutMatch[1], text: processInlineMarkdown(calloutMatch[2].replace(/\)$/, '')) });
      i++;
      continue;
    }

    // Regular paragraph
    blocks.push({ type: 'paragraph', text: processInlineMarkdown(line) });
    i++;
  }

  return blocks;
};

// Parse markdown content into nested sections based on headers
const parseMarkdownSections = (markdown: string): MarkdownSection[] => {
  // Strip out h1 headers
  const cleanedMarkdown = markdown.replace(/^# [^\n]+\n*/gm, '');

  const lines = cleanedMarkdown.split('\n');
  const rootSections: MarkdownSection[] = [];
  const stack: { section: MarkdownSection; level: number }[] = [];
  let currentContent: string[] = [];
  let introContent: string[] = [];
  let hasSeenHeader = false;

  const flushContent = () => {
    if (currentContent.length > 0 && stack.length > 0) {
      stack[stack.length - 1].section.content = JSON.stringify(parseContentBlocks(currentContent));
      currentContent = [];
    }
  };

  for (const line of lines) {
    const h2Match = line.match(/^## (.+)$/);
    const h3Match = line.match(/^### (.+)$/);
    const h4Match = line.match(/^#### (.+)$/);

    if (h2Match || h3Match || h4Match) {
      hasSeenHeader = true;
      flushContent();

      const level = h2Match ? 2 : h3Match ? 3 : 4;
      const title = (h2Match || h3Match || h4Match)![1];
      const newSection: MarkdownSection = { title, level, content: '', children: [] };

      while (stack.length > 0 && stack[stack.length - 1].level >= level) {
        stack.pop();
      }

      if (stack.length === 0) {
        rootSections.push(newSection);
      } else {
        stack[stack.length - 1].section.children.push(newSection);
      }
      stack.push({ section: newSection, level });
    } else {
      if (!hasSeenHeader) {
        introContent.push(line);
      } else {
        currentContent.push(line);
      }
    }
  }
  flushContent();

  // Handle intro content
  if (introContent.length > 0) {
    const blocks = parseContentBlocks(introContent);
    if (blocks.length > 0) {
      rootSections.unshift({ title: 'Overview', level: 2, content: JSON.stringify(blocks), children: [] });
    }
  }

  return rootSections;
};

// Render a single content block with appropriate styling
const ContentBlockRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return (
        <p style={{ margin: '8px 0', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}
           dangerouslySetInnerHTML={{ __html: block.text }} />
      );

    case 'callout':
      return (
        <div style={{
          display: 'flex',
          gap: '8px',
          padding: '10px 12px',
          backgroundColor: '#f5f0e8',
          borderRadius: '6px',
          borderLeft: '3px solid #b8860b',
          margin: '10px 0'
        }}>
          <span style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '13px', whiteSpace: 'nowrap' }}>{block.label}:</span>
          <span style={{ fontSize: '13px', color: '#3d3832' }} dangerouslySetInnerHTML={{ __html: block.text }} />
        </div>
      );

    case 'bullet-list':
      return (
        <div style={{ margin: '8px 0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {block.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <span style={{ color: '#5c5347', fontSize: '8px', marginTop: '5px' }}>●</span>
              <span style={{ fontSize: '13px', color: '#3d3832', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: item }} />
            </div>
          ))}
        </div>
      );

    case 'definition-list':
      return (
        <div style={{ margin: '10px 0', display: 'grid', gap: '6px' }}>
          {block.items.map((item, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(100px, auto) 1fr',
              gap: '12px',
              padding: '8px 12px',
              backgroundColor: i % 2 === 0 ? '#faf8f5' : 'transparent',
              borderRadius: '4px'
            }}>
              <span style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '13px' }}>{item.term}</span>
              <span style={{ fontSize: '13px', color: '#5c5347', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: item.definition }} />
            </div>
          ))}
        </div>
      );

    case 'numbered-steps':
      return (
        <div style={{ margin: '10px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {block.items.map((step, i) => (
            <div key={i} style={{
              display: 'flex',
              gap: '12px',
              padding: '10px 12px',
              backgroundColor: '#faf8f5',
              borderRadius: '6px',
              border: '1px solid #e8dcc8'
            }}>
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: '#5c5347',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 600,
                flexShrink: 0
              }}>
                {step.num}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '13px', marginBottom: '2px' }}>{step.title}</div>
                <div style={{ fontSize: '13px', color: '#5c5347', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: step.description }} />
              </div>
            </div>
          ))}
        </div>
      );

    case 'simple-numbered':
      return (
        <div style={{ margin: '8px 0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {block.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <span style={{ color: '#5c5347', fontWeight: 500, fontSize: '13px', minWidth: '18px' }}>{i + 1}.</span>
              <span style={{ fontSize: '13px', color: '#3d3832', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: item }} />
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
};

// Nested collapsible section component for markdown content
interface NestedSectionProps {
  section: MarkdownSection;
  defaultOpen?: boolean;
}

const NestedSection: React.FC<NestedSectionProps> = ({ section, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const hasContent = section.content.length > 0 || section.children.length > 0;

  if (!hasContent) return null;

  // Parse content blocks from JSON
  let contentBlocks: ContentBlock[] = [];
  if (section.content) {
    try {
      contentBlocks = JSON.parse(section.content);
    } catch {
      // Fallback for legacy content
      contentBlocks = [{ type: 'paragraph', text: section.content }];
    }
  }

  return (
    <div style={{
      border: '1px solid #e8dcc8',
      borderRadius: '8px',
      backgroundColor: '#fff',
      marginBottom: '8px',
      overflow: 'hidden'
    }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: section.level === 2 ? '14px 16px' : '12px 14px',
          background: section.level === 2 ? '#f5f0e8' : '#faf8f5',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          borderBottom: isOpen ? '1px solid #e8dcc8' : 'none'
        }}
      >
        <span style={{
          fontWeight: 600,
          color: '#1a1a1a',
          fontSize: section.level === 2 ? '14px' : '13px'
        }}>
          {section.title}
        </span>
        <ChevronDown
          size={16}
          style={{
            color: '#5c5347',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s'
          }}
        />
      </button>
      {isOpen && (
        <div style={{ padding: '12px 16px' }}>
          {contentBlocks.map((block, i) => (
            <ContentBlockRenderer key={i} block={block} />
          ))}
          {section.children.length > 0 && (
            <div style={{ marginTop: contentBlocks.length > 0 ? '12px' : '0' }}>
              {section.children.map((child, i) => (
                <NestedSection key={i} section={child} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const WalkthroughPage: React.FC<WalkthroughPageProps> = ({ onBackToAtlas }) => {
  const [currentCheckpointId, setCurrentCheckpointId] = useState<string>('us-dc-1-1');
  const [progress, setProgress] = useState<ProgressState>({});
  const [showGlossary, setShowGlossary] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<WalkthroughRegion>('USA');
  const [selectedState, setSelectedState] = useState<USState | null>(null);
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set(['phase-1']));

  useEffect(() => {
    try {
      const savedRegion = localStorage.getItem(REGION_STORAGE_KEY);
      if (savedRegion && SUPPORTED_REGIONS.some(r => r.code === savedRegion && r.available)) {
        setSelectedRegion(savedRegion as WalkthroughRegion);
      }
      const savedState = localStorage.getItem(STATE_STORAGE_KEY);
      if (savedState && Object.keys(US_STATE_NAMES).includes(savedState)) {
        setSelectedState(savedState as USState);
      }
      const savedProgress = localStorage.getItem(STORAGE_KEY);
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error('Failed to load preferences:', error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(REGION_STORAGE_KEY, selectedRegion);
      if (selectedState) {
        localStorage.setItem(STATE_STORAGE_KEY, selectedState);
      } else {
        localStorage.removeItem(STATE_STORAGE_KEY);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error('Failed to save preferences:', error);
    }
  }, [selectedRegion, selectedState, progress]);

  // Get state-specific checkpoints if a state is selected
  const stateCheckpoints = selectedState ? getStateCheckpoints(selectedState) : [];
  const isStateView = selectedRegion === 'USA' && selectedState !== null && stateCheckpoints.length > 0;

  const currentCheckpoint = getCheckpointById(currentCheckpointId);
  const currentPhase = currentCheckpoint ? getPhaseById(currentCheckpoint.phaseId) : null;

  const totalCheckpoints = CHECKPOINT_METADATA.length;
  const completedCount = Object.values(progress).filter(status => status === 'complete').length;

  const navigateToCheckpoint = useCallback((checkpointId: string) => {
    setCurrentCheckpointId(checkpointId);
    // Clear state selection when navigating to a checkpoint - shows general USA content
    setSelectedState(null);
    const checkpoint = getCheckpointById(checkpointId);
    if (checkpoint) {
      setExpandedPhases(prev => new Set([...prev, checkpoint.phaseId]));
    }
  }, []);

  const currentIndex = CHECKPOINT_METADATA.findIndex(cp => cp.id === currentCheckpointId);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === CHECKPOINT_METADATA.length - 1;

  const navigateNext = useCallback(() => {
    if (currentIndex < CHECKPOINT_METADATA.length - 1) {
      navigateToCheckpoint(CHECKPOINT_METADATA[currentIndex + 1].id);
    }
  }, [currentIndex, navigateToCheckpoint]);

  const navigatePrev = useCallback(() => {
    if (currentIndex > 0) {
      navigateToCheckpoint(CHECKPOINT_METADATA[currentIndex - 1].id);
    }
  }, [currentIndex, navigateToCheckpoint]);

  const markComplete = useCallback(() => {
    setProgress(prev => ({ ...prev, [currentCheckpointId]: 'complete' }));
  }, [currentCheckpointId]);

  const markInProgress = useCallback(() => {
    setProgress(prev => ({ ...prev, [currentCheckpointId]: 'in_progress' }));
  }, [currentCheckpointId]);

  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev => {
      const next = new Set(prev);
      if (next.has(phaseId)) {
        next.delete(phaseId);
      } else {
        next.add(phaseId);
      }
      return next;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showGlossary) return;
      if (e.key === 'ArrowRight') navigateNext();
      else if (e.key === 'ArrowLeft') navigatePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateNext, navigatePrev, showGlossary]);

  const getStatusIcon = (checkpointId: string) => {
    const status = progress[checkpointId];
    if (status === 'complete') {
      return <CheckCircle2 size={14} style={{ color: '#2d7a4d' }} />;
    } else if (status === 'in_progress') {
      return <Circle size={14} style={{ color: '#b8860b', fill: '#b8860b' }} />;
    }
    return <Circle size={14} style={{ color: '#c4b89b' }} />;
  };

  // Get content - either state-specific or general region
  const content = (() => {
    if (isStateView && stateCheckpoints.length > 0) {
      // For state view, return the first (and only) state checkpoint
      return stateCheckpoints[0];
    }
    if (currentCheckpoint && currentPhase) {
      return getRegionCheckpointByNumber(selectedRegion, currentPhase.number, currentCheckpoint.number);
    }
    return null;
  })();

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: '#f5efe6',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: '#1a1a1a',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <header style={{
        height: '56px',
        backgroundColor: '#ebe3d6',
        borderBottom: '1px solid #d4c4a8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={onBackToAtlas}
            style={{
              padding: '8px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#5c5347',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Home size={18} />
          </button>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              padding: '8px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#5c5347',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Menu size={18} />
          </button>

          <div style={{ height: '20px', width: '1px', backgroundColor: '#d4c4a8' }} />

          <div>
            <div style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '15px' }}>
              Data Center Project Builder
            </div>
            <div style={{ fontSize: '12px', color: '#5c5347' }}>
              Phase {currentPhase?.number || '1'} / Checkpoint {currentPhase?.number || '1'}.{currentCheckpoint?.number || '1'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            padding: '6px 12px',
            backgroundColor: '#ddd4c4',
            borderRadius: '4px',
            fontSize: '12px',
            color: '#5c5347'
          }}>
            PROGRESS: {completedCount} OF {totalCheckpoints}
          </div>

          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowRegionDropdown(!showRegionDropdown)}
              style={{
                padding: '8px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#5c5347',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <Globe size={16} />
              <ChevronDown size={14} />
            </button>

            {showRegionDropdown && (
              <>
                <div
                  style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                  onClick={() => setShowRegionDropdown(false)}
                />
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '100%',
                  marginTop: '4px',
                  width: '180px',
                  backgroundColor: '#fff',
                  border: '1px solid #d4c4a8',
                  borderRadius: '6px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  zIndex: 50,
                  padding: '4px'
                }}>
                  {SUPPORTED_REGIONS.map(region => (
                    <button
                      key={region.code}
                      onClick={() => {
                        if (region.available) {
                          setSelectedRegion(region.code);
                          setShowRegionDropdown(false);
                          if (region.code !== 'USA') {
                            setSelectedState(null);
                          }
                        }
                      }}
                      disabled={!region.available}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        border: 'none',
                        background: region.code === selectedRegion ? '#5c5347' : 'transparent',
                        color: region.code === selectedRegion ? '#fff' : region.available ? '#1a1a1a' : '#a0a0a0',
                        borderRadius: '4px',
                        cursor: region.available ? 'pointer' : 'not-allowed',
                        textAlign: 'left',
                        fontSize: '14px',
                        display: 'flex',
                        justifyContent: 'space-between'
                      }}
                    >
                      <span>{region.name}</span>
                      {!region.available && <span style={{ fontSize: '11px' }}>Soon</span>}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* State Selector (only for USA) */}
          {selectedRegion === 'USA' && (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowStateDropdown(!showStateDropdown)}
                style={{
                  padding: '6px 12px',
                  backgroundColor: selectedState ? '#5c5347' : '#ddd4c4',
                  borderRadius: '4px',
                  fontSize: '12px',
                  color: selectedState ? '#fff' : '#5c5347',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>{selectedState ? US_STATE_NAMES[selectedState] : 'All USA'}</span>
                <ChevronDown size={14} />
              </button>

              {showStateDropdown && (
                <>
                  <div
                    style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                    onClick={() => setShowStateDropdown(false)}
                  />
                  <div style={{
                    position: 'absolute',
                    right: 0,
                    top: '100%',
                    marginTop: '4px',
                    width: '280px',
                    maxHeight: '400px',
                    overflowY: 'auto',
                    backgroundColor: '#fff',
                    border: '1px solid #d4c4a8',
                    borderRadius: '6px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    zIndex: 50,
                    padding: '4px'
                  }}>
                    {/* All USA Option */}
                    <button
                      onClick={() => {
                        setSelectedState(null);
                        setShowStateDropdown(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        border: 'none',
                        background: selectedState === null ? '#5c5347' : 'transparent',
                        color: selectedState === null ? '#fff' : '#1a1a1a',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: '14px',
                        fontWeight: 500,
                        marginBottom: '4px'
                      }}
                    >
                      All USA (General Guide)
                    </button>

                    {/* States by Region */}
                    {US_REGION_ORDER.map(region => (
                      <div key={region}>
                        <div style={{
                          padding: '8px 12px 4px 12px',
                          fontSize: '11px',
                          fontWeight: 600,
                          color: '#5c5347',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}>
                          {REGION_DISPLAY_NAMES[region]}
                        </div>
                        {US_STATES_BY_REGION[region].map(state => (
                          <button
                            key={state}
                            onClick={() => {
                              setSelectedState(state);
                              setShowStateDropdown(false);
                            }}
                            style={{
                              width: '100%',
                              padding: '8px 12px',
                              border: 'none',
                              background: state === selectedState ? '#5c5347' : 'transparent',
                              color: state === selectedState ? '#fff' : '#1a1a1a',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              textAlign: 'left',
                              fontSize: '13px'
                            }}
                          >
                            {US_STATE_NAMES[state]}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <button
            onClick={() => setShowGlossary(!showGlossary)}
            style={{
              padding: '8px',
              background: showGlossary ? '#5c5347' : 'none',
              border: 'none',
              cursor: 'pointer',
              color: showGlossary ? '#fff' : '#5c5347',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '4px'
            }}
          >
            <Book size={18} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        {sidebarOpen && (
          <aside style={{
            width: '280px',
            backgroundColor: '#ebe3d6',
            borderRight: '1px solid #d4c4a8',
            overflowY: 'auto',
            flexShrink: 0
          }}>
            <div style={{ padding: '12px' }}>
              {WALKTHROUGH_PHASES.map(phase => {
                const phaseCheckpoints = getCheckpointsByPhase(phase.id);
                const phaseCompleted = phaseCheckpoints.every(cp => progress[cp.id] === 'complete');
                const isExpanded = expandedPhases.has(phase.id);
                const isCurrentPhase = currentCheckpoint?.phaseId === phase.id;

                return (
                  <div key={phase.id} style={{ marginBottom: '4px' }}>
                    <button
                      onClick={() => togglePhase(phase.id)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px',
                        background: isCurrentPhase ? '#ddd4c4' : 'transparent',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '4px',
                        backgroundColor: phaseCompleted ? '#2d7a4d' : isCurrentPhase ? '#5c5347' : '#d4c4a8',
                        color: phaseCompleted || isCurrentPhase ? '#fff' : '#5c5347',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 700
                      }}>
                        {phaseCompleted ? <CheckCircle2 size={12} /> : phase.number}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '13px', fontWeight: 500, color: '#1a1a1a' }}>
                          {phase.title}
                        </div>
                      </div>
                      <ChevronDown
                        size={14}
                        style={{
                          color: '#5c5347',
                          transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s'
                        }}
                      />
                    </button>

                    {isExpanded && (
                      <div style={{ marginLeft: '16px', marginTop: '4px' }}>
                        {phaseCheckpoints.map(checkpoint => {
                          const isActive = checkpoint.id === currentCheckpointId;

                          return (
                            <button
                              key={checkpoint.id}
                              onClick={() => navigateToCheckpoint(checkpoint.id)}
                              style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 10px',
                                background: isActive ? '#5c5347' : 'transparent',
                                color: isActive ? '#fff' : '#5c5347',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                textAlign: 'left',
                                fontSize: '12px',
                                marginBottom: '2px'
                              }}
                            >
                              {isActive ? (
                                <Circle size={12} style={{ color: 'rgba(255,255,255,0.5)' }} />
                              ) : (
                                getStatusIcon(checkpoint.id)
                              )}
                              <span style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                              }}>
                                {phase.number}.{checkpoint.number} {checkpoint.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Main Content Area */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {currentCheckpoint && currentPhase ? (
              <>
                {/* Header Card */}
                <div style={{
                  backgroundColor: '#fff',
                  border: '1px solid #d4c4a8',
                  borderRadius: '8px',
                  padding: '20px',
                  marginBottom: '16px'
                }}>
                  {isStateView ? (
                    <>
                      <div style={{
                        display: 'inline-block',
                        padding: '4px 10px',
                        backgroundColor: '#5c5347',
                        color: '#fff',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 600,
                        marginBottom: '12px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {selectedState && US_STATE_NAMES[selectedState]} State Guide
                      </div>
                      <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#1a1a1a', margin: '0 0 8px 0' }}>
                        {content?.title || `Data Center Development in ${selectedState && US_STATE_NAMES[selectedState]}`}
                      </h1>
                      <p style={{ fontSize: '14px', color: '#5c5347', margin: '0 0 16px 0', lineHeight: 1.5 }}>
                        State-specific regulations, incentives, utilities, and requirements for building data centers in {selectedState && US_STATE_NAMES[selectedState]}.
                      </p>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: '12px', color: '#5c5347', marginBottom: '8px' }}>
                        Phase {currentPhase.number} / Checkpoint {currentPhase.number}.{currentCheckpoint.number}
                      </div>
                      <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#1a1a1a', margin: '0 0 8px 0' }}>
                        {currentCheckpoint.title}
                      </h1>
                      <p style={{ fontSize: '14px', color: '#5c5347', margin: '0 0 16px 0', lineHeight: 1.5 }}>
                        {currentCheckpoint.shortDescription}
                      </p>
                    </>
                  )}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={markInProgress}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '4px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: 500,
                        backgroundColor: progress[currentCheckpointId] === 'in_progress' ? '#b8860b' : '#f0e8dc',
                        color: progress[currentCheckpointId] === 'in_progress' ? '#fff' : '#5c5347'
                      }}
                    >
                      In Progress
                    </button>
                    <button
                      onClick={markComplete}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '4px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: 500,
                        backgroundColor: progress[currentCheckpointId] === 'complete' ? '#2d7a4d' : '#5c5347',
                        color: '#fff'
                      }}
                    >
                      {progress[currentCheckpointId] === 'complete' ? 'Completed' : 'Mark Complete'}
                    </button>
                  </div>
                </div>

                {/* Content Sections */}
                {content ? (
                  <>
                    <CollapsibleSection title="Overview" icon={<FileText size={18} />} defaultOpen={true}>
                      <p
                        style={{ fontSize: '14px', color: '#3d3832', lineHeight: 1.7, margin: 0, whiteSpace: 'pre-line' }}
                        dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(content.overview) }}
                      />
                      <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#5c5347' }}>
                        <Clock size={14} />
                        <span>Estimated: {content.estimatedDuration}</span>
                      </div>
                    </CollapsibleSection>

                    <CollapsibleSection title="Key Objectives" icon={<Target size={18} />}>
                      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                        {content.objectives.map((obj, i) => (
                          <li key={i} style={{ display: 'flex', gap: '10px', marginBottom: '10px', fontSize: '14px', color: '#3d3832' }}>
                            <CheckCircle2 size={16} style={{ color: '#2d7a4d', flexShrink: 0, marginTop: '2px' }} />
                            <span dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(obj) }} />
                          </li>
                        ))}
                      </ul>
                    </CollapsibleSection>

                    <CollapsibleSection title="Required Documents" icon={<BookOpen size={18} />}>
                      {content.requiredDocuments.map((doc, i) => (
                        <div key={i} style={{
                          padding: '12px',
                          backgroundColor: '#faf7f2',
                          border: '1px solid #e8dcc8',
                          borderRadius: '6px',
                          marginBottom: '8px'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                            <span style={{ fontWeight: 500, fontSize: '14px', color: '#1a1a1a' }}>{doc.name}</span>
                            {doc.required && (
                              <span style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: '#8b4049', color: '#fff', borderRadius: '3px' }}>
                                Required
                              </span>
                            )}
                          </div>
                          <p style={{ margin: 0, fontSize: '13px', color: '#5c5347' }} dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(doc.description) }} />
                        </div>
                      ))}
                    </CollapsibleSection>

                    <CollapsibleSection title="Technical Standards" icon={<Shield size={18} />}>
                      {content.technicalStandards.map((std, i) => (
                        <div key={i} style={{
                          padding: '12px',
                          backgroundColor: '#faf7f2',
                          border: '1px solid #e8dcc8',
                          borderRadius: '6px',
                          marginBottom: '8px'
                        }}>
                          <div style={{ fontWeight: 500, fontSize: '14px', color: '#1a1a1a' }}>{std.title}</div>
                          <div style={{ fontSize: '12px', color: '#5c5347', marginBottom: '4px' }}>{std.version} - {std.reference}</div>
                          <p style={{ margin: 0, fontSize: '13px', color: '#5c5347' }} dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(std.summary) }} />
                        </div>
                      ))}
                    </CollapsibleSection>

                    <CollapsibleSection title="Risk Assessment" icon={<AlertTriangle size={18} />}>
                      {content.risks.map((risk, i) => (
                        <div key={i} style={{
                          padding: '12px',
                          backgroundColor: '#faf7f2',
                          border: '1px solid #e8dcc8',
                          borderRadius: '6px',
                          marginBottom: '8px'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ fontWeight: 500, fontSize: '14px', color: '#1a1a1a' }}>{risk.title}</span>
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <span style={{
                                fontSize: '11px',
                                padding: '2px 6px',
                                borderRadius: '3px',
                                backgroundColor: risk.likelihood === 'high' ? '#8b4049' : risk.likelihood === 'medium' ? '#b8860b' : '#2d7a4d',
                                color: '#fff'
                              }}>
                                {risk.likelihood}
                              </span>
                              <span style={{
                                fontSize: '11px',
                                padding: '2px 6px',
                                borderRadius: '3px',
                                backgroundColor: risk.impact === 'critical' || risk.impact === 'high' ? '#8b4049' : risk.impact === 'medium' ? '#b8860b' : '#2d7a4d',
                                color: '#fff'
                              }}>
                                {risk.impact}
                              </span>
                            </div>
                          </div>
                          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#5c5347' }} dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(risk.description) }} />
                          <div style={{ fontSize: '13px' }}>
                            <span style={{ fontWeight: 500, color: '#1a1a1a' }}>Mitigations:</span>
                            <ul style={{ margin: '4px 0 0 0', padding: 0, listStyle: 'none' }}>
                              {risk.mitigations.map((m, j) => (
                                <li key={j} style={{ display: 'flex', gap: '6px', color: '#5c5347', marginTop: '4px' }}>
                                  <span style={{ color: '#2d7a4d' }}>•</span>
                                  <span dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(m) }} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </CollapsibleSection>

                    <CollapsibleSection title="Detailed Guide" icon={<Book size={18} />} defaultOpen={true}>
                      {parseMarkdownSections(content.detailedContent).map((section, i) => (
                        <NestedSection key={i} section={section} defaultOpen={i === 0} />
                      ))}
                    </CollapsibleSection>

                    <CollapsibleSection title="Step-by-Step Process" icon={<Zap size={18} />}>
                      {content.stepByStep.map((step, i) => (
                        <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                          <div style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            backgroundColor: '#5c5347',
                            color: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12px',
                            fontWeight: 700,
                            flexShrink: 0
                          }}>
                            {step.step}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 500, fontSize: '14px', color: '#1a1a1a' }}>{step.title}</div>
                            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#5c5347' }} dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(step.description) }} />
                            {step.duration && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontSize: '12px', color: '#5c5347' }}>
                                <Clock size={12} />
                                <span>{step.duration}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </CollapsibleSection>

                    <CollapsibleSection title="Key Contacts" icon={<Users size={18} />}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '8px' }}>
                        {content.keyContacts.map((contact, i) => (
                          <div key={i} style={{
                            padding: '12px',
                            backgroundColor: '#faf7f2',
                            border: '1px solid #e8dcc8',
                            borderRadius: '6px'
                          }}>
                            <div style={{ fontWeight: 500, fontSize: '14px', color: '#1a1a1a' }}>{contact.role}</div>
                            <div style={{ fontSize: '12px', color: '#5c5347' }}>{contact.organization}</div>
                            <p style={{ margin: '6px 0 0 0', fontSize: '13px', color: '#5c5347' }} dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(contact.purpose) }} />
                          </div>
                        ))}
                      </div>
                    </CollapsibleSection>

                    <CollapsibleSection title="Estimated Costs" icon={<DollarSign size={18} />}>
                      <div style={{ fontSize: '20px', fontWeight: 600, color: '#1a1a1a', marginBottom: '12px' }}>
                        {content.estimatedCosts.total}
                      </div>
                      {content.estimatedCosts.breakdown.map((item, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                          <span style={{ color: '#5c5347' }}>{item.item}</span>
                          <span style={{ fontWeight: 500, color: '#1a1a1a' }}>{item.cost}</span>
                        </div>
                      ))}
                      {content.estimatedCosts.notes && (
                        <p style={{ margin: '12px 0 0 0', fontSize: '12px', color: '#5c5347', fontStyle: 'italic' }} dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(content.estimatedCosts.notes) }} />
                      )}
                    </CollapsibleSection>

                    <CollapsibleSection title="Timeline" icon={<Clock size={18} />}>
                      <div style={{ fontSize: '20px', fontWeight: 600, color: '#1a1a1a', marginBottom: '12px' }}>
                        {content.timeline.total}
                      </div>
                      {content.timeline.phases.map((phase, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                          <span style={{ color: '#5c5347' }}>{phase.phase}</span>
                          <span style={{ fontWeight: 500, color: '#1a1a1a' }}>{phase.duration}</span>
                        </div>
                      ))}
                    </CollapsibleSection>

                    <CollapsibleSection title="Practical Tips" icon={<Lightbulb size={18} />}>
                      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                        {content.practicalTips.map((tip, i) => (
                          <li key={i} style={{ display: 'flex', gap: '10px', marginBottom: '8px', fontSize: '14px', color: '#3d3832' }}>
                            <Lightbulb size={14} style={{ color: '#b8860b', flexShrink: 0, marginTop: '3px' }} />
                            <span dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(tip) }} />
                          </li>
                        ))}
                      </ul>
                    </CollapsibleSection>

                    <CollapsibleSection title="Common Mistakes" icon={<X size={18} />}>
                      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                        {content.commonMistakes.map((mistake, i) => (
                          <li key={i} style={{ display: 'flex', gap: '10px', marginBottom: '8px', fontSize: '14px', color: '#3d3832' }}>
                            <X size={14} style={{ color: '#8b4049', flexShrink: 0, marginTop: '3px' }} />
                            <span dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(mistake) }} />
                          </li>
                        ))}
                      </ul>
                    </CollapsibleSection>

                    <CollapsibleSection title="Frequently Asked Questions" icon={<HelpCircle size={18} />}>
                      {content.faqs.map((faq, i) => (
                        <div key={i} style={{
                          padding: '12px',
                          backgroundColor: '#faf7f2',
                          border: '1px solid #e8dcc8',
                          borderRadius: '6px',
                          marginBottom: '8px'
                        }}>
                          <div style={{ fontWeight: 500, fontSize: '14px', color: '#1a1a1a', marginBottom: '8px' }}>
                            Q: {faq.question}
                          </div>
                          <div
                            style={{ fontSize: '13px', color: '#5c5347', lineHeight: 1.6 }}
                            dangerouslySetInnerHTML={{
                              __html: 'A: ' + renderSimpleMarkdown(faq.answer)
                                .replace(/\((\d+)\)/g, '<span style="font-weight:500">($1)</span>')
                            }}
                          />
                        </div>
                      ))}
                    </CollapsibleSection>
                  </>
                ) : (
                  <div style={{
                    backgroundColor: '#fff',
                    border: '1px solid #d4c4a8',
                    borderRadius: '8px',
                    padding: '40px',
                    textAlign: 'center'
                  }}>
                    <FileText size={32} style={{ color: '#a0a0a0', marginBottom: '12px' }} />
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 500, color: '#1a1a1a' }}>
                      Content Coming Soon
                    </h3>
                    <p style={{ margin: 0, fontSize: '14px', color: '#5c5347' }}>
                      Detailed content for this checkpoint is being developed.
                    </p>
                  </div>
                )}

                {/* Navigation Footer */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: '24px',
                  paddingTop: '16px',
                  borderTop: '1px solid #d4c4a8'
                }}>
                  <button
                    onClick={navigatePrev}
                    disabled={isFirst}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 16px',
                      borderRadius: '6px',
                      border: 'none',
                      cursor: isFirst ? 'not-allowed' : 'pointer',
                      fontSize: '14px',
                      fontWeight: 500,
                      backgroundColor: '#e8dcc8',
                      color: isFirst ? '#a0a0a0' : '#5c5347',
                      opacity: isFirst ? 0.5 : 1
                    }}
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>
                  <button
                    onClick={navigateNext}
                    disabled={isLast}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 16px',
                      borderRadius: '6px',
                      border: 'none',
                      cursor: isLast ? 'not-allowed' : 'pointer',
                      fontSize: '14px',
                      fontWeight: 500,
                      backgroundColor: isLast ? '#d4c4a8' : '#5c5347',
                      color: '#fff',
                      opacity: isLast ? 0.5 : 1
                    }}
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </>
            ) : (
              <div style={{
                backgroundColor: '#fff',
                border: '1px solid #d4c4a8',
                borderRadius: '8px',
                padding: '40px',
                textAlign: 'center'
              }}>
                <AlertTriangle size={32} style={{ color: '#8b4049', marginBottom: '12px' }} />
                <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 500, color: '#1a1a1a' }}>
                  Content Not Found
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#5c5347' }}>
                  Unable to load checkpoint content.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Glossary Panel */}
      {showGlossary && (
        <>
          <div
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.2)', zIndex: 40 }}
            onClick={() => setShowGlossary(false)}
          />
          <div style={{
            position: 'fixed',
            right: 0,
            top: 0,
            bottom: 0,
            width: '320px',
            backgroundColor: '#ebe3d6',
            borderLeft: '1px solid #d4c4a8',
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px',
              borderBottom: '1px solid #d4c4a8'
            }}>
              <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1a1a1a' }}>Glossary</h2>
              <button
                onClick={() => setShowGlossary(false)}
                style={{
                  padding: '6px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#5c5347'
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
              {[
                { term: 'Power Density', def: 'The amount of power consumed per unit of floor space, typically measured in kW per rack or W per square foot.' },
                { term: 'PUE', def: 'Power Usage Effectiveness - ratio of total facility power to IT equipment power. Lower is better (1.0 is ideal).' },
                { term: 'Tier Rating', def: 'Uptime Institute classification (I-IV) indicating data center redundancy and uptime capability.' },
                { term: 'MEP Systems', def: 'Mechanical, Electrical, and Plumbing systems that support data center infrastructure.' },
                { term: 'DCIM', def: 'Data Center Infrastructure Management - software tools for monitoring and managing data center resources.' },
                { term: 'N+1 Redundancy', def: 'Configuration where one additional component exists beyond minimum required for operation.' },
              ].map(item => (
                <div key={item.term} style={{
                  padding: '12px',
                  backgroundColor: '#fff',
                  border: '1px solid #d4c4a8',
                  borderRadius: '6px',
                  marginBottom: '8px'
                }}>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: 500, color: '#1a1a1a' }}>
                    {item.term}
                  </h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#5c5347' }}>{item.def}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WalkthroughPage;
