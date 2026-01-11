import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  X,
  Search,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  BookOpen,
  Filter,
} from 'lucide-react';
import { glossaryTerms, glossaryCategories, GlossaryTerm } from '../data/glossary';

interface GlossaryProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  highlightTerm?: string;
}

export const Glossary: React.FC<GlossaryProps> = ({
  isOpen,
  onClose,
  isDarkMode,
  highlightTerm,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedTerms, setExpandedTerms] = useState<Set<string>>(new Set());
  const [sortAlphabetically, setSortAlphabetically] = useState(true);
  const glossaryRef = useRef<HTMLDivElement>(null);
  const termRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Filter and sort terms
  const filteredTerms = useMemo(() => {
    let terms = glossaryTerms;

    // Filter by category
    if (selectedCategory !== 'All') {
      terms = terms.filter((term) => term.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      terms = terms.filter(
        (term) =>
          term.term.toLowerCase().includes(query) ||
          term.definition.toLowerCase().includes(query) ||
          term.category.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortAlphabetically) {
      terms = [...terms].sort((a, b) => a.term.localeCompare(b.term));
    }

    return terms;
  }, [searchQuery, selectedCategory, sortAlphabetically]);

  // Handle highlight term
  useEffect(() => {
    if (isOpen && highlightTerm) {
      // Expand the highlighted term
      setExpandedTerms((prev) => new Set([...prev, highlightTerm]));

      // Scroll to the term after a short delay to ensure rendering
      setTimeout(() => {
        const termRef = termRefs.current[highlightTerm];
        if (termRef) {
          termRef.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }, [isOpen, highlightTerm]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const toggleTerm = (term: string) => {
    setExpandedTerms((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(term)) {
        newSet.delete(term);
      } else {
        newSet.add(term);
      }
      return newSet;
    });
  };

  const handleRelatedTermClick = (term: string) => {
    // Find the term in the list
    const foundTerm = glossaryTerms.find((t) => t.term === term);
    if (foundTerm) {
      // Set category filter if needed
      if (selectedCategory !== 'All' && foundTerm.category !== selectedCategory) {
        setSelectedCategory('All');
      }
      // Clear search
      setSearchQuery('');
      // Expand the term
      setExpandedTerms((prev) => new Set([...prev, term]));
      // Scroll to it
      setTimeout(() => {
        const termRef = termRefs.current[term];
        if (termRef) {
          termRef.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-full md:w-2/3 lg:w-1/2 xl:w-2/5 z-50 transform transition-transform duration-300 ${
          isDarkMode ? 'bg-gray-900' : 'bg-white'
        }`}
        style={{
          boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.2)',
        }}
      >
        {/* Header */}
        <div
          className={`sticky top-0 z-10 border-b ${
            isDarkMode
              ? 'bg-gray-900/95 border-gray-700'
              : 'bg-white/95 border-gray-200'
          } backdrop-blur-sm`}
        >
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg ${
                  isDarkMode ? 'bg-blue-500/20' : 'bg-blue-50'
                }`}
              >
                <BookOpen
                  className={`w-6 h-6 ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  }`}
                />
              </div>
              <div>
                <h2
                  className={`text-2xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  Data Center Glossary
                </h2>
                <p
                  className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {filteredTerms.length} term{filteredTerms.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-white'
                  : 'hover:bg-gray-100 text-gray-500 hover:text-gray-900'
              }`}
              aria-label="Close glossary"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Search */}
          <div className="px-6 pb-4">
            <div className="relative">
              <Search
                className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
                  isDarkMode ? 'text-gray-500' : 'text-gray-400'
                }`}
              />
              <input
                type="text"
                placeholder="Search terms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-lg border ${
                  isDarkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all`}
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="px-6 pb-4 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {glossaryCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    selectedCategory === category
                      ? isDarkMode
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                        : 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : isDarkMode
                      ? 'bg-gray-800 text-gray-400 hover:bg-gray-750 hover:text-gray-300'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Toggle */}
          <div className="px-6 pb-4 flex items-center justify-between">
            <button
              onClick={() => setSortAlphabetically(!sortAlphabetically)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'bg-gray-800 text-gray-400 hover:bg-gray-750 hover:text-gray-300'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
              }`}
            >
              <ArrowUpDown className="w-4 h-4" />
              {sortAlphabetically ? 'A-Z' : 'Category'}
            </button>

            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`text-sm ${
                  isDarkMode
                    ? 'text-gray-500 hover:text-gray-400'
                    : 'text-gray-500 hover:text-gray-600'
                }`}
              >
                Clear search
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div
          ref={glossaryRef}
          className="overflow-y-auto h-[calc(100%-280px)] px-6 py-4"
        >
          {filteredTerms.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Filter
                className={`w-16 h-16 mb-4 ${
                  isDarkMode ? 'text-gray-700' : 'text-gray-300'
                }`}
              />
              <p
                className={`text-lg font-medium mb-2 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                No terms found
              </p>
              <p
                className={`text-sm ${
                  isDarkMode ? 'text-gray-500' : 'text-gray-400'
                }`}
              >
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTerms.map((term) => {
                const isExpanded = expandedTerms.has(term.term);
                const isHighlighted = highlightTerm === term.term;

                return (
                  <div
                    key={term.term}
                    ref={(el) => {
                      termRefs.current[term.term] = el;
                    }}
                    className={`rounded-lg border transition-all ${
                      isHighlighted
                        ? isDarkMode
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-blue-400 bg-blue-50'
                        : isDarkMode
                        ? 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <button
                      onClick={() => toggleTerm(term.term)}
                      className="w-full px-4 py-3 flex items-start justify-between gap-3 text-left"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3
                            className={`font-semibold text-lg ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}
                          >
                            {term.term}
                          </h3>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              isDarkMode
                                ? 'bg-gray-700 text-gray-400'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {term.category}
                          </span>
                        </div>
                        {!isExpanded && (
                          <p
                            className={`text-sm line-clamp-1 ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}
                          >
                            {term.definition}
                          </p>
                        )}
                      </div>
                      <div className="flex-shrink-0 mt-1">
                        {isExpanded ? (
                          <ChevronUp
                            className={`w-5 h-5 ${
                              isDarkMode ? 'text-gray-500' : 'text-gray-400'
                            }`}
                          />
                        ) : (
                          <ChevronDown
                            className={`w-5 h-5 ${
                              isDarkMode ? 'text-gray-500' : 'text-gray-400'
                            }`}
                          />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-4 space-y-3">
                        <p
                          className={`text-sm leading-relaxed ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          }`}
                        >
                          {term.definition}
                        </p>

                        {term.relatedTerms && term.relatedTerms.length > 0 && (
                          <div>
                            <p
                              className={`text-xs font-medium mb-2 ${
                                isDarkMode ? 'text-gray-500' : 'text-gray-500'
                              }`}
                            >
                              Related Terms:
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {term.relatedTerms.map((relatedTerm) => (
                                <button
                                  key={relatedTerm}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRelatedTermClick(relatedTerm);
                                  }}
                                  className={`text-xs px-3 py-1.5 rounded-full transition-all ${
                                    isDarkMode
                                      ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                  }`}
                                >
                                  {relatedTerm}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
