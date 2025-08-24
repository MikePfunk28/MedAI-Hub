import React, { useState } from 'react';
import { User, Calendar, Heart, Activity, Pill, FileText, Plus, Edit3, Save, X } from 'lucide-react';

const PatientProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'John Smith',
    age: 45,
    gender: 'Male',
    bloodType: 'O+',
    height: '5\'10"',
    weight: '175 lbs',
    allergies: 'Penicillin, Shellfish',
    chronicConditions: 'Hypertension, Type 2 Diabetes',
    emergencyContact: 'Jane Smith - (555) 123-4567'
  });

  const vitalSigns = [
    { label: 'Blood Pressure', value: '128/82 mmHg', status: 'normal', timestamp: '2 hours ago' },
    { label: 'Heart Rate', value: '72 BPM', status: 'normal', timestamp: '2 hours ago' },
    { label: 'Temperature', value: '98.6°F', status: 'normal', timestamp: '2 hours ago' },
    { label: 'Blood Glucose', value: '110 mg/dL', status: 'normal', timestamp: '4 hours ago' },
  ];

  const medications = [
    { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', prescriber: 'Dr. Johnson' },
    { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', prescriber: 'Dr. Johnson' },
    { name: 'Aspirin', dosage: '81mg', frequency: 'Once daily', prescriber: 'Dr. Johnson' },
  ];

  const recentVisits = [
    { date: '2024-01-15', type: 'Annual Physical', provider: 'Dr. Johnson', notes: 'Routine checkup - all vitals normal' },
    { date: '2024-01-10', type: 'Lab Results', provider: 'Medical Lab', notes: 'HbA1c: 6.8%, cholesterol levels improved' },
    { date: '2023-12-20', type: 'Follow-up', provider: 'Dr. Johnson', notes: 'Diabetes management review' },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save logic would go here
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-600 bg-green-100';
      case 'elevated': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Patient Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              {isEditing ? (
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  className="text-2xl font-bold text-gray-900 border-b-2 border-blue-500 bg-transparent focus:outline-none"
                />
              ) : (
                <h1 className="text-2xl font-bold text-gray-900">{profileData.name}</h1>
              )}
              <p className="text-gray-600">Patient ID: #PAT-2024-001</p>
            </div>
          </div>
          <div className="flex space-x-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
                >
                  <X className="h-4 w-4" />
                  <span>Cancel</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Edit3 className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>

        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-600">Age</label>
            {isEditing ? (
              <input
                type="number"
                value={profileData.age}
                onChange={(e) => setProfileData(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                className="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            ) : (
              <p className="text-lg font-semibold text-gray-900">{profileData.age} years</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Gender</label>
            {isEditing ? (
              <select
                value={profileData.gender}
                onChange={(e) => setProfileData(prev => ({ ...prev, gender: e.target.value }))}
                className="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : (
              <p className="text-lg font-semibold text-gray-900">{profileData.gender}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Blood Type</label>
            {isEditing ? (
              <input
                type="text"
                value={profileData.bloodType}
                onChange={(e) => setProfileData(prev => ({ ...prev, bloodType: e.target.value }))}
                className="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            ) : (
              <p className="text-lg font-semibold text-gray-900">{profileData.bloodType}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Height / Weight</label>
            <p className="text-lg font-semibold text-gray-900">{profileData.height} / {profileData.weight}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vital Signs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Current Vital Signs</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Update</button>
          </div>
          <div className="space-y-4">
            {vitalSigns.map((vital, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{vital.label}</p>
                  <p className="text-sm text-gray-600">{vital.timestamp}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{vital.value}</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(vital.status)}`}>
                    {vital.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medical History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Medical History</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Allergies</label>
              {isEditing ? (
                <textarea
                  value={profileData.allergies}
                  onChange={(e) => setProfileData(prev => ({ ...prev, allergies: e.target.value }))}
                  className="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                />
              ) : (
                <p className="text-gray-900 mt-1">{profileData.allergies}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Chronic Conditions</label>
              {isEditing ? (
                <textarea
                  value={profileData.chronicConditions}
                  onChange={(e) => setProfileData(prev => ({ ...prev, chronicConditions: e.target.value }))}
                  className="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                />
              ) : (
                <p className="text-gray-900 mt-1">{profileData.chronicConditions}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Emergency Contact</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profileData.emergencyContact}
                  onChange={(e) => setProfileData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                  className="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900 mt-1">{profileData.emergencyContact}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Medications & Recent Visits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Medications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Current Medications</h3>
            <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
              <Plus className="h-4 w-4 text-gray-500" />
            </button>
          </div>
          <div className="space-y-3">
            {medications.map((med, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{med.name}</h4>
                  <Pill className="h-4 w-4 text-blue-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">{med.dosage} - {med.frequency}</p>
                <p className="text-xs text-gray-500">Prescribed by {med.prescriber}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Visits */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Visits</h3>
            <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
              <Plus className="h-4 w-4 text-gray-500" />
            </button>
          </div>
          <div className="space-y-4">
            {recentVisits.map((visit, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{visit.type}</h4>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    {visit.date}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-1">{visit.provider}</p>
                <p className="text-sm text-gray-700">{visit.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Health Trends Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Health Trends</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Activity className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Blood Pressure</h4>
            <p className="text-2xl font-bold text-blue-600">Stable</p>
            <p className="text-sm text-gray-600">Last 30 days</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Heart className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Heart Rate</h4>
            <p className="text-2xl font-bold text-green-600">Normal</p>
            <p className="text-sm text-gray-600">Average 72 BPM</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Glucose Levels</h4>
            <p className="text-2xl font-bold text-purple-600">Improving</p>
            <p className="text-sm text-gray-600">Target range</p>
          </div>
        </div>
      </div>

      {/* AI Health Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">AI Health Insights</h4>
            <div className="space-y-2 text-blue-800">
              <p>• Blood pressure trending downward - medication adjustments working well</p>
              <p>• Glucose control improved by 12% over the last month</p>
              <p>• Consider scheduling annual eye exam due to diabetes management</p>
              <p>• Overall health score: 85/100 (Excellent progress)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;