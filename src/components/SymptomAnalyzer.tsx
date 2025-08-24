import React, { useState } from 'react';
import { Search, Plus, X, AlertCircle, Clock, Brain, Heart, Thermometer } from 'lucide-react';

const SymptomAnalyzer = () => {
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [currentSymptom, setCurrentSymptom] = useState('');
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const commonSymptoms = [
    'Headache', 'Fever', 'Cough', 'Fatigue', 'Nausea', 'Chest pain',
    'Shortness of breath', 'Dizziness', 'Muscle aches', 'Sore throat'
  ];

  const addSymptom = (symptom: string) => {
    if (symptom && !symptoms.includes(symptom)) {
      setSymptoms([...symptoms, symptom]);
      setCurrentSymptom('');
    }
  };

  const removeSymptom = (symptom: string) => {
    setSymptoms(symptoms.filter(s => s !== symptom));
  };

  const analyzeSymptoms = async () => {
    if (symptoms.length === 0) return;

    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResults({
        primaryDiagnosis: {
          condition: 'Upper Respiratory Infection',
          confidence: 85,
          severity: 'Mild to Moderate'
        },
        alternativeDiagnoses: [
          { condition: 'Common Cold', confidence: 72 },
          { condition: 'Allergic Rhinitis', confidence: 68 },
          { condition: 'Viral Pharyngitis', confidence: 61 }
        ],
        recommendations: [
          'Rest and hydration',
          'Over-the-counter pain relievers if needed',
          'Monitor symptoms for 3-5 days',
          'Seek medical attention if symptoms worsen'
        ],
        urgency: 'Low',
        followUp: 'Schedule appointment if no improvement in 7 days'
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Symptom Input */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Describe Your Symptoms</h2>
        
        {/* Input Field */}
        <div className="flex space-x-3 mb-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={currentSymptom}
              onChange={(e) => setCurrentSymptom(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addSymptom(currentSymptom)}
              placeholder="Enter a symptom (e.g., headache, fever, cough)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => addSymptom(currentSymptom)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>

        {/* Common Symptoms */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">Common symptoms:</p>
          <div className="flex flex-wrap gap-2">
            {commonSymptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => addSymptom(symptom)}
                disabled={symptoms.includes(symptom)}
                className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                  symptoms.includes(symptom)
                    ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                {symptom}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Symptoms */}
        {symptoms.length > 0 && (
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Selected symptoms:</p>
            <div className="flex flex-wrap gap-2">
              {symptoms.map((symptom) => (
                <div
                  key={symptom}
                  className="flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm"
                >
                  <span>{symptom}</span>
                  <button
                    onClick={() => removeSymptom(symptom)}
                    className="hover:text-blue-900 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analyze Button */}
        <button
          onClick={analyzeSymptoms}
          disabled={symptoms.length === 0 || isAnalyzing}
          className={`w-full py-3 rounded-lg font-medium transition-all duration-200 ${
            symptoms.length === 0 || isAnalyzing
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg'
          }`}
        >
          {isAnalyzing ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              <span>Analyzing symptoms...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <Brain className="h-4 w-4" />
              <span>Analyze Symptoms</span>
            </div>
          )}
        </button>
      </div>

      {/* Analysis Results */}
      {analysisResults && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Brain className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Analysis Complete</h3>
              <p className="text-gray-600">AI-powered diagnostic analysis</p>
            </div>
          </div>

          {/* Primary Diagnosis */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-blue-900">Primary Diagnosis</h4>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                analysisResults.urgency === 'Low' ? 'bg-green-100 text-green-800' :
                analysisResults.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {analysisResults.urgency} Urgency
              </div>
            </div>
            <p className="text-lg font-medium text-blue-800 mb-1">{analysisResults.primaryDiagnosis.condition}</p>
            <div className="flex items-center space-x-4 text-sm text-blue-700">
              <span>Confidence: {analysisResults.primaryDiagnosis.confidence}%</span>
              <span>Severity: {analysisResults.primaryDiagnosis.severity}</span>
            </div>
          </div>

          {/* Alternative Diagnoses */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Alternative Diagnoses</h4>
            <div className="space-y-2">
              {analysisResults.alternativeDiagnoses.map((diagnosis: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">{diagnosis.condition}</span>
                  <span className="text-sm text-gray-500">{diagnosis.confidence}% confidence</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Recommendations</h4>
            <ul className="space-y-2">
              {analysisResults.recommendations.map((recommendation: string, index: number) => (
                <li key={index} className="flex items-start space-x-2 text-gray-700">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow-up */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-medium text-yellow-800 mb-1">Follow-up Required</h5>
                <p className="text-yellow-700 text-sm">{analysisResults.followUp}</p>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-medium text-red-800 mb-1">Medical Disclaimer</h5>
                <p className="text-red-700 text-sm">
                  This analysis is for informational purposes only and should not replace professional medical advice. 
                  Please consult with a healthcare provider for proper diagnosis and treatment.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomAnalyzer;