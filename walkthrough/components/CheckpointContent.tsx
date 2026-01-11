import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  BookOpen,
  ClipboardList,
  Shield,
  AlertTriangle,
  FolderOpen,
  CheckCircle2,
  Circle,
  Clock,
  DollarSign,
  Users,
  FileText,
  HelpCircle,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import type { WalkthroughCheckpoint, CheckpointStatus, RiskLikelihood, RiskImpact } from '../types';

interface CheckpointContentProps {
  checkpoint: WalkthroughCheckpoint;
  onStatusChange: (status: CheckpointStatus) => void;
  isDarkMode: boolean;
}

type TabType = 'guide' | 'steps' | 'standards' | 'risks' | 'resources';

const CheckpointContent: React.FC<CheckpointContentProps> = ({
  checkpoint,
  onStatusChange,
  isDarkMode,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('guide');
  const [checkpointStatus, setCheckpointStatus] = useState<CheckpointStatus>('not_started');
  const [expandedFAQs, setExpandedFAQs] = useState<Set<number>>(new Set());

  const handleStatusChange = (status: CheckpointStatus) => {
    setCheckpointStatus(status);
    onStatusChange(status);
  };

  const toggleFAQ = (index: number) => {
    const newExpanded = new Set(expandedFAQs);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedFAQs(newExpanded);
  };

  const getRiskColor = (likelihood: RiskLikelihood, impact: RiskImpact): string => {
    const severity = (likelihood === 'high' || impact === 'high') ? 'high' :
                    (likelihood === 'low' && impact === 'low') ? 'low' : 'medium';

    if (severity === 'high') return isDarkMode ? 'bg-red-900/30 border-red-500' : 'bg-red-50 border-red-300';
    if (severity === 'medium') return isDarkMode ? 'bg-yellow-900/30 border-yellow-500' : 'bg-yellow-50 border-yellow-300';
    return isDarkMode ? 'bg-green-900/30 border-green-500' : 'bg-green-50 border-green-300';
  };

  const getStatusColor = (status: CheckpointStatus): string => {
    switch (status) {
      case 'complete': return 'bg-green-600';
      case 'in_progress': return 'bg-blue-600';
      case 'blocked': return 'bg-red-600';
      default: return isDarkMode ? 'bg-gray-600' : 'bg-gray-400';
    }
  };

  const tabs = [
    { id: 'guide' as TabType, label: 'Guide', icon: BookOpen },
    { id: 'steps' as TabType, label: 'Steps', icon: ClipboardList },
    { id: 'standards' as TabType, label: 'Standards', icon: Shield },
    { id: 'risks' as TabType, label: 'Risks', icon: AlertTriangle },
    { id: 'resources' as TabType, label: 'Resources', icon: FolderOpen },
  ];

  return (
    <div className={`flex flex-col h-full ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900'}`}>
      {/* Header */}
      <div className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} p-6`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Checkpoint {checkpoint.checkpointNumber}
              </span>
            </div>
            <h1 className="text-2xl font-bold mb-2">{checkpoint.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {checkpoint.timeline.total}
                </span>
              </div>
            </div>
          </div>

          {/* Status Dropdown */}
          <div className="ml-4">
            <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Status
            </label>
            <select
              value={checkpointStatus}
              onChange={(e) => handleStatusChange(e.target.value as CheckpointStatus)}
              className={`px-4 py-2 rounded-lg border ${
                isDarkMode
                  ? 'bg-gray-800 border-gray-600 text-gray-100'
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            >
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="complete">Complete</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex gap-1 px-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-500'
                    : isDarkMode
                    ? 'border-transparent text-gray-400 hover:text-gray-300'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Guide Tab */}
        {activeTab === 'guide' && (
          <div className="space-y-8">
            {/* Overview */}
            <section>
              <h2 className="text-xl font-bold mb-4">Overview</h2>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                {checkpoint.overview}
              </p>
            </section>

            {/* Key Objectives */}
            <section>
              <h2 className="text-xl font-bold mb-4">Key Objectives</h2>
              <div className="space-y-2">
                {checkpoint.objectives.map((objective, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>{objective}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Detailed Content */}
            <section>
              <h2 className="text-xl font-bold mb-4">Detailed Content</h2>
              <div className={`prose ${isDarkMode ? 'prose-invert' : ''} max-w-none`}>
                <ReactMarkdown>{checkpoint.detailedContent}</ReactMarkdown>
              </div>
            </section>
          </div>
        )}

        {/* Steps Tab */}
        {activeTab === 'steps' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold mb-4">Step-by-Step Process</h2>

            {/* Timeline Visualization */}
            <div className="relative pl-8 space-y-8">
              {checkpoint.stepByStep.map((step, index) => (
                <div key={index} className="relative">
                  {/* Timeline connector */}
                  {index < checkpoint.stepByStep.length - 1 && (
                    <div
                      className={`absolute left-[-1.5rem] top-8 w-0.5 h-full ${
                        isDarkMode ? 'bg-gray-700' : 'bg-gray-300'
                      }`}
                    />
                  )}

                  {/* Step number circle */}
                  <div
                    className={`absolute left-[-2.25rem] top-1 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
                    }`}
                  >
                    {step.step}
                  </div>

                  {/* Step content */}
                  <div className={`p-4 rounded-lg border ${
                    isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className={`mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {step.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm">
                      {step.duration && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-500" />
                          <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                            {step.duration}
                          </span>
                        </div>
                      )}
                    </div>

                    {step.deliverables && step.deliverables.length > 0 && (
                      <div className="mt-3">
                        <h4 className="font-semibold mb-2 text-sm">Deliverables:</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {step.deliverables.map((deliverable, i) => (
                            <li key={i} className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {step.tips && step.tips.length > 0 && (
                      <div className="mt-3">
                        <h4 className="font-semibold mb-2 text-sm">Tips:</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {step.tips.map((tip, i) => (
                            <li key={i} className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {step.responsibilities && step.responsibilities.length > 0 && (
                      <div className="mt-3">
                        <h4 className="font-semibold mb-2 text-sm">Responsibilities:</h4>
                        <div className="flex flex-wrap gap-2">
                          {step.responsibilities.map((role, i) => (
                            <span
                              key={i}
                              className={`px-2 py-1 rounded text-xs ${
                                isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                              }`}
                            >
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Standards Tab */}
        {activeTab === 'standards' && (
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4">Technical Standards & References</h2>
              <div className="space-y-4">
                {checkpoint.technicalStandards.map((standard, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${
                      isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold">{standard.title}</h3>
                      <span className={`text-sm px-2 py-1 rounded ${
                        isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                      }`}>
                        {standard.version}
                      </span>
                    </div>
                    <p className={`text-sm mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {standard.reference}
                    </p>
                    <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                      {standard.summary}
                    </p>
                    {standard.url && (
                      <a
                        href={standard.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline text-sm mt-2 inline-block"
                      >
                        View Standard →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Practical Tips */}
            <section>
              <h2 className="text-xl font-bold mb-4">Practical Tips</h2>
              <div className="grid gap-3">
                {checkpoint.practicalTips.map((tip, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border-l-4 border-blue-500 ${
                      isDarkMode ? 'bg-gray-800' : 'bg-blue-50'
                    }`}
                  >
                    {tip}
                  </div>
                ))}
              </div>
            </section>

            {/* Common Mistakes */}
            <section>
              <h2 className="text-xl font-bold mb-4">Common Mistakes</h2>
              <div className="grid gap-3">
                {checkpoint.commonMistakes.map((mistake, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border-l-4 border-red-500 ${
                      isDarkMode ? 'bg-gray-800' : 'bg-red-50'
                    }`}
                  >
                    {mistake}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Risks Tab */}
        {activeTab === 'risks' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold mb-4">Risk Assessment</h2>

            {/* Risk Matrix Legend */}
            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <h3 className="font-semibold mb-3">Risk Severity Matrix</h3>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-500" />
                  <span>High Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-yellow-500" />
                  <span>Medium Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-500" />
                  <span>Low Risk</span>
                </div>
              </div>
            </div>

            {/* Risk Cards */}
            <div className="space-y-4">
              {checkpoint.risks.map((risk, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${getRiskColor(risk.likelihood, risk.impact)}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-lg">{risk.title}</h3>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        isDarkMode ? 'bg-gray-700' : 'bg-white'
                      }`}>
                        L: {risk.likelihood.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        isDarkMode ? 'bg-gray-700' : 'bg-white'
                      }`}>
                        I: {risk.impact.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <p className={`mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {risk.description}
                  </p>

                  <div>
                    <h4 className="font-semibold mb-2">Mitigations:</h4>
                    <ul className="space-y-2">
                      {risk.mitigations.map((mitigation, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Shield className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                            {mitigation}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div className="space-y-8">
            {/* Key Contacts */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5" />
                <h2 className="text-xl font-bold">Key Contacts</h2>
              </div>
              <div className="grid gap-3">
                {checkpoint.keyContacts.map((contact, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg ${
                      isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
                    }`}
                  >
                    <h3 className="font-bold mb-1">{contact.role}</h3>
                    <p className={`text-sm mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {contact.organization}
                    </p>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {contact.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Required Documents */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5" />
                <h2 className="text-xl font-bold">Required Documents</h2>
              </div>
              <div className="space-y-2">
                {checkpoint.requiredDocuments.map((doc, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
                    }`}
                  >
                    {doc.required ? (
                      <CheckCircle2 className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <h3 className="font-semibold mb-1">{doc.name}</h3>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {doc.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Estimated Costs */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-5 h-5" />
                <h2 className="text-xl font-bold">Estimated Costs</h2>
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="mb-4">
                  <span className="text-sm font-semibold">Total Estimate:</span>
                  <p className="text-2xl font-bold text-blue-500">{checkpoint.estimatedCosts.total}</p>
                </div>
                <div className="space-y-2">
                  {checkpoint.estimatedCosts.breakdown.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-gray-600 last:border-0"
                    >
                      <span>{item.item}</span>
                      <span className="font-semibold">{item.cost}</span>
                    </div>
                  ))}
                </div>
                {checkpoint.estimatedCosts.notes && (
                  <p className={`text-sm mt-4 italic ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {checkpoint.estimatedCosts.notes}
                  </p>
                )}
              </div>
            </section>

            {/* Timeline */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5" />
                <h2 className="text-xl font-bold">Timeline</h2>
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="mb-4">
                  <span className="text-sm font-semibold">Total Duration:</span>
                  <p className="text-2xl font-bold text-blue-500">{checkpoint.timeline.total}</p>
                </div>
                <div className="space-y-3">
                  {checkpoint.timeline.phases.map((phase, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium">{phase.phase}</span>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                        {phase.duration}
                      </span>
                    </div>
                  ))}
                </div>
                {checkpoint.timeline.factors && checkpoint.timeline.factors.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-600">
                    <h4 className="font-semibold mb-2 text-sm">Factors Affecting Timeline:</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {checkpoint.timeline.factors.map((factor, i) => (
                        <li key={i} className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* FAQs */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle className="w-5 h-5" />
                <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-2">
                {checkpoint.faqs.map((faq, index) => {
                  const isExpanded = expandedFAQs.has(index);
                  return (
                    <div
                      key={index}
                      className={`rounded-lg border ${
                        isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full flex items-center justify-between p-4 text-left"
                      >
                        <span className="font-semibold pr-4">{faq.question}</span>
                        {isExpanded ? (
                          <ChevronDown className="w-5 h-5 flex-shrink-0" />
                        ) : (
                          <ChevronRight className="w-5 h-5 flex-shrink-0" />
                        )}
                      </button>
                      {isExpanded && (
                        <div className={`px-4 pb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckpointContent;
