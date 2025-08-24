import React, { useState } from 'react';
import { Search, FileText, ExternalLink, Filter, Calendar, User, Download, Bookmark, TrendingUp, Clock } from 'lucide-react';

const ResearchHub = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'cardiology', label: 'Cardiology' },
    { id: 'neurology', label: 'Neurology' },
    { id: 'oncology', label: 'Oncology' },
    { id: 'infectious', label: 'Infectious Disease' },
    { id: 'pediatrics', label: 'Pediatrics' },
    { id: 'psychiatry', label: 'Psychiatry' },
  ];

  const recentPapers = [
    {
      id: 1,
      title: 'Machine Learning Applications in Early Disease Detection',
      authors: 'Dr. Sarah Johnson, Dr. Michael Chen, Dr. Lisa Rodriguez',
      journal: 'Nature Medicine',
      year: 2024,
      citations: 342,
      category: 'AI/ML',
      abstract: 'This comprehensive study explores the implementation of machine learning algorithms in early disease detection across multiple medical specialties...',
      impact: 'High',
      openAccess: true
    },
    {
      id: 2,
      title: 'Novel Biomarkers for Cardiovascular Risk Assessment',
      authors: 'Dr. Robert Kim, Dr. Emily Davis, Dr. James Wilson',
      journal: 'Circulation',
      year: 2024,
      citations: 198,
      category: 'Cardiology',
      abstract: 'Investigation of newly identified biomarkers that show promise in predicting cardiovascular events with higher accuracy than traditional methods...',
      impact: 'Medium',
      openAccess: false
    },
    {
      id: 3,
      title: 'Immunotherapy Advances in Metastatic Cancer Treatment',
      authors: 'Dr. Amanda Garcia, Dr. Thomas Brown, Dr. Jennifer Lee',
      journal: 'The Lancet Oncology',
      year: 2024,
      citations: 523,
      category: 'Oncology',
      abstract: 'Breakthrough research demonstrating significant improvements in patient outcomes using combination immunotherapy approaches...',
      impact: 'High',
      openAccess: true
    },
    {
      id: 4,
      title: 'Neuroplasticity in Post-Stroke Recovery',
      authors: 'Dr. Michael Torres, Dr. Ana Vasquez',
      journal: 'Brain',
      year: 2024,
      citations: 156,
      category: 'Neurology',
      abstract: 'Novel insights into brain plasticity mechanisms that could revolutionize post-stroke rehabilitation protocols...',
      impact: 'Medium',
      openAccess: true
    }
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // Simulate search
    setTimeout(() => {
      const mockResults = [
        {
          id: 5,
          title: `Clinical Applications of ${searchQuery} in Modern Medicine`,
          authors: 'Dr. Research Team, Dr. Medical Expert',
          journal: 'Medical AI Journal',
          year: 2024,
          citations: 89,
          category: 'Research',
          abstract: `Comprehensive analysis of ${searchQuery} and its applications in clinical practice, showing promising results for patient outcomes...`,
          impact: 'Medium',
          openAccess: true
        }
      ];
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 1500);
  };

  const papersToShow = searchResults.length > 0 ? searchResults : recentPapers;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Search Interface */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search medical research papers, conditions, treatments..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex space-x-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
            <button
              onClick={handleSearch}
              disabled={!searchQuery.trim() || isSearching}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                !searchQuery.trim() || isSearching
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
              }`}
            >
              {isSearching ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  <span>Searching...</span>
                </div>
              ) : (
                'Search'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Research Results */}
      <div className="grid grid-cols-1 gap-6">
        {papersToShow.map((paper) => (
          <div key={paper.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                    {paper.title}
                  </h3>
                  {paper.openAccess && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      Open Access
                    </span>
                  )}
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    paper.impact === 'High' ? 'bg-red-100 text-red-800' :
                    paper.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {paper.impact} Impact
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{paper.authors}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center">
                    <FileText className="h-4 w-4 mr-1" />
                    {paper.journal}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {paper.year}
                  </span>
                  <span className="flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    {paper.citations} citations
                  </span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{paper.abstract}</p>
              </div>
              <div className="flex flex-col space-y-2 ml-4">
                <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
                  <Bookmark className="h-4 w-4 text-gray-500" />
                </button>
                <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
                  <Download className="h-4 w-4 text-gray-500" />
                </button>
                <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
                  <ExternalLink className="h-4 w-4 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                  {paper.category}
                </span>
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View Full Paper
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Research Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Research Database Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">2.1M+</div>
            <div className="text-sm text-gray-600">Research Papers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">450K+</div>
            <div className="text-sm text-gray-600">Clinical Trials</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">89K+</div>
            <div className="text-sm text-gray-600">Medical Journals</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600">24/7</div>
            <div className="text-sm text-gray-600">Database Updates</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchHub;