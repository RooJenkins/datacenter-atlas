import React, { useState } from 'react';
import {
  ArrowLeft,
  Cpu,
  Scale,
  DollarSign,
  MapPin,
  Settings,
  ChevronDown,
  Zap,
  Droplets,
  Building2,
  FileText,
  AlertTriangle,
  Users,
  Phone,
  ExternalLink,
  CheckCircle2,
  Clock,
  TrendingUp,
  Shield,
  Plus,
  Minus,
  Circle,
} from 'lucide-react';
import { StateProfile } from './types/stateProfile';
import { TEXAS_PROFILE } from './data/stateProfiles/texas';
import { IOWA_PROFILE } from './data/stateProfiles/iowa';

interface StateProfileViewerProps {
  onBack: () => void;
  isDarkMode: boolean;
}

type Section = 'summary' | 'engineering' | 'legal' | 'finance' | 'siteSelection' | 'operations';

const AVAILABLE_PROFILES: Record<string, StateProfile> = {
  texas: TEXAS_PROFILE,
  iowa: IOWA_PROFILE,
};

// Collapsible Section Component matching original style
const CollapsibleCard: React.FC<{
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}> = ({ title, icon, children, defaultOpen = false }) => {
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
          {icon && <span style={{ color: '#5c5347' }}>{icon}</span>}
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

const StateProfileViewer: React.FC<StateProfileViewerProps> = ({ onBack }) => {
  const [selectedState, setSelectedState] = useState<string>('texas');
  const [activeSection, setActiveSection] = useState<Section>('summary');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const profile = AVAILABLE_PROFILES[selectedState];

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const sectionConfig = [
    { id: 'summary' as Section, label: 'Summary', icon: TrendingUp },
    { id: 'engineering' as Section, label: 'Engineering', icon: Cpu },
    { id: 'legal' as Section, label: 'Legal', icon: Scale },
    { id: 'finance' as Section, label: 'Finance', icon: DollarSign },
    { id: 'siteSelection' as Section, label: 'Site Selection', icon: MapPin },
    { id: 'operations' as Section, label: 'Operations', icon: Settings },
  ];

  const getRatingStyle = (rating: string) => {
    switch (rating) {
      case 'excellent': return { color: '#2d7a4d', backgroundColor: '#e8f5e9' };
      case 'good': return { color: '#1565c0', backgroundColor: '#e3f2fd' };
      case 'moderate': return { color: '#b8860b', backgroundColor: '#fff8e1' };
      case 'challenging': return { color: '#c62828', backgroundColor: '#ffebee' };
      default: return { color: '#5c5347', backgroundColor: '#f5f0e8' };
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'abundant': return '#2d7a4d';
      case 'adequate': return '#1565c0';
      case 'moderate': return '#b8860b';
      case 'limited': return '#e65100';
      case 'scarce': return '#c62828';
      default: return '#5c5347';
    }
  };

  const getRiskStyle = (level: string) => {
    switch (level) {
      case 'low': return { color: '#2d7a4d', backgroundColor: '#e8f5e9' };
      case 'moderate': return { color: '#b8860b', backgroundColor: '#fff8e1' };
      case 'high': return { color: '#c62828', backgroundColor: '#ffebee' };
      default: return { color: '#5c5347', backgroundColor: '#f5f0e8' };
    }
  };

  const renderSummary = () => (
    <div>
      {/* Rating Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <span style={{
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'capitalize',
          ...getRatingStyle(profile.summary.overallRating)
        }}>
          {profile.summary.overallRating} for Data Centers
        </span>
        <span style={{ fontSize: '13px', color: '#5c5347' }}>Last updated: {profile.lastUpdated}</span>
      </div>

      {/* Bottom Line */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '20px',
        border: '1px solid #d4c4a8',
        marginBottom: '20px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1a1a1a', marginBottom: '12px' }}>Bottom Line</h3>
        <p style={{ fontSize: '14px', color: '#3d3832', lineHeight: 1.7 }}>{profile.summary.bottomLine}</p>
      </div>

      {/* Strengths & Challenges */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          padding: '20px',
          border: '1px solid #d4c4a8'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1a1a1a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} style={{ color: '#2d7a4d' }} />
            Strengths
          </h3>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {profile.summary.strengths.map((strength, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
                <span style={{ color: '#2d7a4d', fontWeight: 600, flexShrink: 0 }}>+</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          padding: '20px',
          border: '1px solid #d4c4a8'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1a1a1a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={18} style={{ color: '#b8860b' }} />
            Challenges
          </h3>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {profile.summary.challenges.map((challenge, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
                <span style={{ color: '#b8860b', fontWeight: 600, flexShrink: 0 }}>−</span>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const renderEngineering = () => (
    <div>
      {/* Grid Info */}
      <CollapsibleCard title="Grid & Power" icon={<Zap size={18} />} defaultOpen={true}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
          <div>
            <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '4px' }}>Grid Operator</p>
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#1a1a1a' }}>{profile.engineering.grid.operator}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '4px' }}>Interconnection Timeline</p>
            <p style={{ fontSize: '14px', color: '#1a1a1a' }}>{profile.engineering.grid.interconnectionTimeline}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '4px' }}>Interconnection Cost</p>
            <p style={{ fontSize: '14px', color: '#1a1a1a' }}>{profile.engineering.grid.interconnectionCostRange}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '4px' }}>Power Availability</p>
            <p style={{ fontSize: '14px', color: '#1a1a1a' }}>{profile.engineering.powerAvailability}</p>
          </div>
        </div>

        {profile.engineering.grid.reliabilityNotes && (
          <div style={{
            padding: '12px 16px',
            backgroundColor: '#fff8e1',
            borderRadius: '6px',
            borderLeft: '3px solid #b8860b',
            marginBottom: '16px'
          }}>
            <p style={{ fontSize: '13px', color: '#5c5347', margin: 0 }}>
              <strong style={{ color: '#1a1a1a' }}>Reliability Note:</strong> {profile.engineering.grid.reliabilityNotes}
            </p>
          </div>
        )}

        <div>
          <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '8px' }}>Grid Characteristics</p>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {profile.engineering.grid.characteristics.map((char, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px', fontSize: '13px', color: '#3d3832' }}>
                <span style={{ color: '#5c5347', fontSize: '8px', marginTop: '5px' }}>●</span>
                {char}
              </li>
            ))}
          </ul>
        </div>
      </CollapsibleCard>

      {/* Climate */}
      <CollapsibleCard title="Climate Profile" defaultOpen={true}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#ffebee', borderRadius: '8px' }}>
            <p style={{ fontSize: '11px', color: '#5c5347', marginBottom: '4px' }}>Summer High</p>
            <p style={{ fontSize: '16px', fontWeight: 700, color: '#c62828' }}>{profile.engineering.climate.summerHigh}</p>
          </div>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#e3f2fd', borderRadius: '8px' }}>
            <p style={{ fontSize: '11px', color: '#5c5347', marginBottom: '4px' }}>Winter Low</p>
            <p style={{ fontSize: '16px', fontWeight: 700, color: '#1565c0' }}>{profile.engineering.climate.winterLow}</p>
          </div>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#e0f7fa', borderRadius: '8px' }}>
            <p style={{ fontSize: '11px', color: '#5c5347', marginBottom: '4px' }}>Humidity</p>
            <p style={{ fontSize: '13px', fontWeight: 600, color: '#00838f' }}>{profile.engineering.climate.humidity}</p>
          </div>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#e8f5e9', borderRadius: '8px' }}>
            <p style={{ fontSize: '11px', color: '#5c5347', marginBottom: '4px' }}>Free Cooling</p>
            <p style={{ fontSize: '13px', fontWeight: 600, color: '#2d7a4d' }}>{profile.engineering.climate.freeCoolingPotential}</p>
          </div>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#fff3e0', borderRadius: '8px' }}>
            <p style={{ fontSize: '11px', color: '#5c5347', marginBottom: '4px' }}>Design Day</p>
            <p style={{ fontSize: '16px', fontWeight: 700, color: '#e65100' }}>{profile.engineering.climate.designDayTemp}</p>
          </div>
        </div>
      </CollapsibleCard>

      {/* Water */}
      <CollapsibleCard title="Water Availability" icon={<Droplets size={18} />}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <span style={{
            padding: '6px 14px',
            borderRadius: '16px',
            fontSize: '13px',
            fontWeight: 600,
            textTransform: 'capitalize',
            color: getAvailabilityColor(profile.engineering.water.availability),
            backgroundColor: '#f5f0e8'
          }}>
            {profile.engineering.water.availability}
          </span>
        </div>
        {profile.engineering.water.constraints && profile.engineering.water.constraints.length > 0 && (
          <div style={{ marginBottom: '12px' }}>
            <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '8px' }}>Constraints</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {profile.engineering.water.constraints.map((constraint, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px', fontSize: '13px', color: '#3d3832' }}>
                  <AlertTriangle size={14} style={{ color: '#b8860b', marginTop: '2px', flexShrink: 0 }} />
                  {constraint}
                </li>
              ))}
            </ul>
          </div>
        )}
        {profile.engineering.water.costNotes && (
          <p style={{ fontSize: '13px', color: '#5c5347' }}>
            <strong style={{ color: '#1a1a1a' }}>Cost:</strong> {profile.engineering.water.costNotes}
          </p>
        )}
      </CollapsibleCard>

      {/* Key Considerations */}
      <CollapsibleCard title="Key Engineering Considerations">
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {profile.engineering.keyConsiderations.map((consideration, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
              <CheckCircle2 size={14} style={{ color: '#2d7a4d', marginTop: '2px', flexShrink: 0 }} />
              {consideration}
            </li>
          ))}
        </ul>
      </CollapsibleCard>

      {/* Natural Disasters */}
      <CollapsibleCard title="Natural Disaster Risk">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {profile.engineering.naturalDisasters.map((disaster, i) => (
            <span key={i} style={{
              padding: '6px 12px',
              borderRadius: '16px',
              fontSize: '12px',
              backgroundColor: '#f5f0e8',
              color: '#5c5347'
            }}>
              {disaster}
            </span>
          ))}
        </div>
      </CollapsibleCard>
    </div>
  );

  const renderLegal = () => (
    <div>
      {/* Overall Timeline */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '20px',
        border: '1px solid #d4c4a8',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        <Clock size={28} style={{ color: '#1565c0' }} />
        <div>
          <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '2px' }}>Overall Permit Timeline</p>
          <p style={{ fontSize: '18px', fontWeight: 700, color: '#1a1a1a' }}>{profile.legal.overallPermitTimeline}</p>
        </div>
      </div>

      {/* Recent Legislation */}
      {profile.legal.legislation.filter(l => l.isRecent).length > 0 && (
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          padding: '20px',
          border: '2px solid #b8860b',
          marginBottom: '16px'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1a1a1a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={18} style={{ color: '#b8860b' }} />
            Recent Legislative Changes
          </h3>
          {profile.legal.legislation.filter(l => l.isRecent).map((leg, i) => (
            <div key={i} style={{ marginBottom: i < profile.legal.legislation.filter(l => l.isRecent).length - 1 ? '16px' : 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '14px' }}>{leg.name}</span>
                <span style={{
                  fontSize: '11px',
                  padding: '3px 8px',
                  borderRadius: '10px',
                  backgroundColor: '#fff8e1',
                  color: '#b8860b'
                }}>
                  Effective: {leg.effectiveDate}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: '#3d3832', marginBottom: '10px', lineHeight: 1.6 }}>{leg.impact}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {leg.keyProvisions.map((provision, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px', fontSize: '13px', color: '#5c5347' }}>
                    <span style={{ color: '#b8860b' }}>•</span>
                    {provision}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Permits */}
      <CollapsibleCard title="Required Permits" icon={<FileText size={18} />} defaultOpen={true}>
        {profile.legal.permits.map((permit, i) => (
          <div
            key={i}
            style={{
              padding: '14px',
              borderRadius: '6px',
              backgroundColor: '#faf8f5',
              marginBottom: '10px',
              cursor: 'pointer',
              border: '1px solid #e8dcc8'
            }}
            onClick={() => toggleExpanded(`permit-${i}`)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{
                  padding: '3px 8px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  fontWeight: 500,
                  backgroundColor: permit.required ? '#ffebee' : '#f5f0e8',
                  color: permit.required ? '#c62828' : '#5c5347'
                }}>
                  {permit.required ? 'Required' : 'Optional'}
                </span>
                <span style={{ fontWeight: 500, color: '#1a1a1a', fontSize: '14px' }}>{permit.name}</span>
              </div>
              <ChevronDown size={16} style={{ color: '#5c5347', transform: expandedItems.has(`permit-${i}`) ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </div>
            {expandedItems.has(`permit-${i}`) && (
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e8dcc8' }}>
                <p style={{ fontSize: '13px', color: '#5c5347', marginBottom: '6px' }}><strong style={{ color: '#1a1a1a' }}>Agency:</strong> {permit.agency}</p>
                <p style={{ fontSize: '13px', color: '#5c5347', marginBottom: '6px' }}><strong style={{ color: '#1a1a1a' }}>Trigger:</strong> {permit.trigger}</p>
                <p style={{ fontSize: '13px', color: '#5c5347', marginBottom: '6px' }}><strong style={{ color: '#1a1a1a' }}>Timeline:</strong> {permit.timeline}</p>
                {permit.cost && <p style={{ fontSize: '13px', color: '#5c5347' }}><strong style={{ color: '#1a1a1a' }}>Cost:</strong> {permit.cost}</p>}
              </div>
            )}
          </div>
        ))}
      </CollapsibleCard>

      {/* Agencies */}
      <CollapsibleCard title="Key Regulatory Agencies" icon={<Building2 size={18} />}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {profile.legal.agencies.map((agency, i) => (
            <div key={i} style={{ padding: '14px', borderRadius: '6px', backgroundColor: '#faf8f5', border: '1px solid #e8dcc8' }}>
              <p style={{ fontWeight: 500, color: '#1a1a1a', fontSize: '14px', marginBottom: '4px' }}>
                {agency.name} {agency.abbreviation && <span style={{ color: '#5c5347' }}>({agency.abbreviation})</span>}
              </p>
              <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '8px' }}>{agency.jurisdiction}</p>
              {agency.website && (
                <a
                  href={agency.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: '#1565c0', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  Website <ExternalLink size={10} />
                </a>
              )}
            </div>
          ))}
        </div>
      </CollapsibleCard>

      {/* Compliance Notes */}
      <CollapsibleCard title="Compliance Notes" icon={<Shield size={18} />}>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {profile.legal.complianceNotes.map((note, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
              <Shield size={14} style={{ color: '#1565c0', marginTop: '2px', flexShrink: 0 }} />
              {note}
            </li>
          ))}
        </ul>
      </CollapsibleCard>
    </div>
  );

  const renderFinance = () => (
    <div>
      {/* Tax Incentives */}
      <CollapsibleCard title="Tax Incentives" icon={<DollarSign size={18} />} defaultOpen={true}>
        {profile.finance.taxIncentives.map((incentive, i) => (
          <div
            key={i}
            style={{
              padding: '16px',
              borderRadius: '6px',
              border: incentive.active ? '1px solid #a5d6a7' : '1px solid #e8dcc8',
              backgroundColor: incentive.active ? '#f1f8f1' : '#faf8f5',
              marginBottom: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div>
                <span style={{ fontWeight: 500, color: '#1a1a1a', fontSize: '14px' }}>{incentive.name}</span>
                <span style={{
                  marginLeft: '10px',
                  padding: '3px 8px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  backgroundColor: incentive.active ? '#e8f5e9' : '#f5f0e8',
                  color: incentive.active ? '#2d7a4d' : '#5c5347'
                }}>
                  {incentive.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <span style={{
                padding: '3px 8px',
                borderRadius: '10px',
                fontSize: '11px',
                backgroundColor: '#f5f0e8',
                color: '#5c5347',
                textTransform: 'capitalize'
              }}>
                {incentive.type.replace('_', ' ')}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: '#3d3832', marginBottom: '8px', lineHeight: 1.6 }}>{incentive.benefit}</p>
            {incentive.estimatedValue && (
              <p style={{ fontSize: '13px', color: '#2d7a4d', fontWeight: 600, marginBottom: '6px' }}>
                Est. Value: {incentive.estimatedValue}
              </p>
            )}
            {incentive.duration && (
              <p style={{ fontSize: '12px', color: '#5c5347' }}>Duration: {incentive.duration}</p>
            )}
            {incentive.recentChanges && (
              <p style={{ fontSize: '12px', color: '#b8860b', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={12} />
                {incentive.recentChanges}
              </p>
            )}
          </div>
        ))}
      </CollapsibleCard>

      {/* Cost Differentials */}
      <CollapsibleCard title="Cost Differentials vs. Other Markets">
        {profile.finance.costDifferentials.map((cost, i) => (
          <div key={i} style={{ padding: '14px', borderRadius: '6px', backgroundColor: '#faf8f5', marginBottom: '10px', border: '1px solid #e8dcc8' }}>
            <p style={{ fontWeight: 500, color: '#1a1a1a', fontSize: '14px', marginBottom: '6px' }}>{cost.category}</p>
            <p style={{ fontSize: '15px', fontWeight: 600, color: '#2d7a4d', marginBottom: '4px' }}>{cost.stateCost}</p>
            {cost.comparison && (
              <p style={{ fontSize: '12px', color: '#5c5347' }}>Compare: {cost.comparison}</p>
            )}
            {cost.notes && (
              <p style={{ fontSize: '12px', color: '#5c5347', fontStyle: 'italic', marginTop: '4px' }}>{cost.notes}</p>
            )}
          </div>
        ))}
      </CollapsibleCard>

      {/* Example Calculation */}
      {profile.finance.exampleCalculation && (
        <CollapsibleCard title="Example Calculation">
          <pre style={{
            fontSize: '12px',
            color: '#3d3832',
            whiteSpace: 'pre-wrap',
            fontFamily: 'ui-monospace, monospace',
            backgroundColor: '#f5f0e8',
            padding: '16px',
            borderRadius: '6px',
            margin: 0,
            lineHeight: 1.6
          }}>
            {profile.finance.exampleCalculation}
          </pre>
        </CollapsibleCard>
      )}

      {/* Financial Considerations */}
      <CollapsibleCard title="Key Financial Considerations">
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {profile.finance.financialConsiderations.map((consideration, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
              <DollarSign size={14} style={{ color: '#2d7a4d', marginTop: '2px', flexShrink: 0 }} />
              {consideration}
            </li>
          ))}
        </ul>
      </CollapsibleCard>
    </div>
  );

  const renderSiteSelection = () => (
    <div>
      {/* Metros */}
      <CollapsibleCard title="Major Metro Areas" icon={<MapPin size={18} />} defaultOpen={true}>
        {profile.siteSelection.majorMetros.map((metro, i) => (
          <div
            key={i}
            style={{
              padding: '14px',
              borderRadius: '6px',
              backgroundColor: '#faf8f5',
              marginBottom: '10px',
              cursor: 'pointer',
              border: '1px solid #e8dcc8'
            }}
            onClick={() => toggleExpanded(`metro-${i}`)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '15px' }}>{metro.name}</span>
                <span style={{
                  padding: '3px 8px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  textTransform: 'capitalize',
                  backgroundColor: metro.fiberConnectivity === 'excellent' ? '#e8f5e9' : metro.fiberConnectivity === 'good' ? '#e3f2fd' : '#fff8e1',
                  color: metro.fiberConnectivity === 'excellent' ? '#2d7a4d' : metro.fiberConnectivity === 'good' ? '#1565c0' : '#b8860b'
                }}>
                  {metro.fiberConnectivity} fiber
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#2d7a4d' }}>{metro.landCostPerAcre}/acre</span>
                <ChevronDown size={16} style={{ color: '#5c5347', transform: expandedItems.has(`metro-${i}`) ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </div>
            </div>
            {expandedItems.has(`metro-${i}`) && (
              <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #e8dcc8', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: '#1a1a1a', marginBottom: '8px' }}>Pros</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                    {metro.pros.map((pro, j) => (
                      <li key={j} style={{ fontSize: '12px', color: '#2d7a4d', marginBottom: '4px', display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                        <span>+</span>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: '#1a1a1a', marginBottom: '8px' }}>Cons</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                    {metro.cons.map((con, j) => (
                      <li key={j} style={{ fontSize: '12px', color: '#b8860b', marginBottom: '4px', display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                        <span>−</span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
                {metro.existingOperators && metro.existingOperators.length > 0 && (
                  <div style={{ gridColumn: '1 / -1' }}>
                    <p style={{ fontSize: '13px', fontWeight: 500, color: '#1a1a1a', marginBottom: '8px' }}>Existing Operators</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {metro.existingOperators.map((op, j) => (
                        <span key={j} style={{ fontSize: '11px', padding: '4px 10px', borderRadius: '12px', backgroundColor: '#f5f0e8', color: '#5c5347' }}>
                          {op}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </CollapsibleCard>

      {/* Key Contacts */}
      <CollapsibleCard title="Key Contacts" icon={<Phone size={18} />}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {profile.siteSelection.keyContacts.map((contact, i) => (
            <div key={i} style={{ padding: '14px', borderRadius: '6px', backgroundColor: '#faf8f5', border: '1px solid #e8dcc8' }}>
              <p style={{ fontWeight: 500, color: '#1a1a1a', fontSize: '14px', marginBottom: '2px' }}>{contact.role}</p>
              <p style={{ fontSize: '13px', color: '#5c5347', marginBottom: '4px' }}>{contact.organization}</p>
              <p style={{ fontSize: '12px', color: '#5c5347', marginBottom: '8px' }}>{contact.purpose}</p>
              {contact.contactInfo?.website && (
                <a
                  href={contact.contactInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: '#1565c0', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  Website <ExternalLink size={10} />
                </a>
              )}
            </div>
          ))}
        </div>
      </CollapsibleCard>

      {/* Tips */}
      <CollapsibleCard title="Site Selection Tips">
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {profile.siteSelection.tips.map((tip, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
              <CheckCircle2 size={14} style={{ color: '#2d7a4d', marginTop: '2px', flexShrink: 0 }} />
              {tip}
            </li>
          ))}
        </ul>
      </CollapsibleCard>
    </div>
  );

  const renderOperations = () => (
    <div>
      {/* Climate Advantages */}
      <CollapsibleCard title="Climate Advantages" defaultOpen={true}>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {profile.operations.climateAdvantages.map((adv, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
              <CheckCircle2 size={14} style={{ color: '#2d7a4d', marginTop: '2px', flexShrink: 0 }} />
              {adv}
            </li>
          ))}
        </ul>
      </CollapsibleCard>

      {/* Disaster Risks */}
      <CollapsibleCard title="Disaster Risk Profile" icon={<AlertTriangle size={18} />}>
        {profile.operations.disasterRisks.map((risk, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px',
            borderRadius: '6px',
            backgroundColor: '#faf8f5',
            marginBottom: '8px',
            border: '1px solid #e8dcc8'
          }}>
            <span style={{ color: '#1a1a1a', fontSize: '14px' }}>{risk.type}</span>
            <span style={{
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 500,
              textTransform: 'capitalize',
              ...getRiskStyle(risk.level)
            }}>
              {risk.level}
            </span>
          </div>
        ))}
      </CollapsibleCard>

      {/* Workforce */}
      <CollapsibleCard title="Workforce" icon={<Users size={18} />}>
        <p style={{ fontSize: '13px', color: '#3d3832', marginBottom: '16px', lineHeight: 1.6 }}>{profile.operations.laborLawNotes}</p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #d4c4a8' }}>
              <th style={{ textAlign: 'left', padding: '10px 0', color: '#5c5347', fontWeight: 500 }}>Role</th>
              <th style={{ textAlign: 'left', padding: '10px 0', color: '#5c5347', fontWeight: 500 }}>Salary Range</th>
              <th style={{ textAlign: 'left', padding: '10px 0', color: '#5c5347', fontWeight: 500 }}>Availability</th>
            </tr>
          </thead>
          <tbody>
            {profile.operations.workforce.map((w, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #e8dcc8' }}>
                <td style={{ padding: '10px 0', color: '#1a1a1a' }}>{w.role}</td>
                <td style={{ padding: '10px 0', color: '#2d7a4d', fontWeight: 500 }}>{w.salaryRange}</td>
                <td style={{ padding: '10px 0', color: getAvailabilityColor(w.availability), textTransform: 'capitalize' }}>{w.availability}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CollapsibleCard>

      {/* Training Programs */}
      <CollapsibleCard title="Training Programs">
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {profile.operations.trainingPrograms.map((program, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px', fontSize: '13px', color: '#3d3832' }}>
              <span style={{ color: '#5c5347', fontSize: '8px', marginTop: '5px' }}>●</span>
              {program}
            </li>
          ))}
        </ul>
      </CollapsibleCard>

      {/* Operational Considerations */}
      <CollapsibleCard title="Operational Considerations" icon={<Settings size={18} />}>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {profile.operations.operationalConsiderations.map((consideration, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: '#3d3832', lineHeight: 1.6 }}>
              <Settings size={14} style={{ color: '#5c5347', marginTop: '2px', flexShrink: 0 }} />
              {consideration}
            </li>
          ))}
        </ul>
      </CollapsibleCard>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'summary': return renderSummary();
      case 'engineering': return renderEngineering();
      case 'legal': return renderLegal();
      case 'finance': return renderFinance();
      case 'siteSelection': return renderSiteSelection();
      case 'operations': return renderOperations();
      default: return renderSummary();
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: '#f5efe6',
      overflowY: 'auto',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: '#ebe3d6',
        borderBottom: '1px solid #d4c4a8'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={onBack}
                style={{
                  padding: '8px',
                  borderRadius: '6px',
                  border: '1px solid #d4c4a8',
                  backgroundColor: '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ArrowLeft size={18} style={{ color: '#5c5347' }} />
              </button>
              <div>
                <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1a1a1a', margin: 0 }}>State Profile Viewer</h1>
                <p style={{ fontSize: '12px', color: '#5c5347', margin: '2px 0 0 0' }}>Discipline-based format (prototype)</p>
              </div>
            </div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              style={{
                padding: '10px 16px',
                borderRadius: '6px',
                border: '1px solid #d4c4a8',
                backgroundColor: '#fff',
                color: '#1a1a1a',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer'
              }}
            >
              <option value="texas">Texas</option>
              <option value="iowa">Iowa</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div style={{
        position: 'sticky',
        top: '73px',
        zIndex: 40,
        backgroundColor: '#ebe3d6',
        borderBottom: '1px solid #d4c4a8'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', padding: '10px 0' }}>
            {sectionConfig.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 16px',
                    borderRadius: '6px',
                    border: isActive ? '1px solid #b8860b' : '1px solid transparent',
                    backgroundColor: isActive ? '#fff' : 'transparent',
                    color: isActive ? '#b8860b' : '#5c5347',
                    fontSize: '13px',
                    fontWeight: isActive ? 600 : 500,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s'
                  }}
                >
                  <Icon size={16} />
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#1a1a1a', margin: '0 0 4px 0' }}>{profile.displayName}</h2>
          <p style={{ fontSize: '14px', color: '#5c5347', margin: 0, textTransform: 'capitalize' }}>{profile.region} Region</p>
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default StateProfileViewer;
