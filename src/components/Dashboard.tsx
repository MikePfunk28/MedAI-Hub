import React from 'react';
import { Heart, Brain, Search, MessageCircle, TrendingUp, Clock, Users, FileText } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Active Patients', value: '1,247', icon: Users, trend: '+12%', color: 'blue' },
    { label: 'Diagnoses Today', value: '89', icon: Heart, trend: '+8%', color: 'green' },
    { label: 'Research Papers', value: '45,231', icon: FileText, trend: '+156', color: 'purple' },
    { label: 'AI Consultations', value: '302', trend: '+23%', icon: Brain, color: 'indigo' },
  ];

  const recentActivity = [
    { id: 1, type: 'diagnosis', patient: 'John D.', condition: 'Hypertension', time: '5 min ago' },
    { id: 2, type: 'research', query: 'COVID-19 variants', papers: 15, time: '12 min ago' },
    { id: 3, type: 'consultation', patient: 'Sarah M.', topic: 'Chest pain analysis', time: '18 min ago' },
    { id: 4, type: 'diagnosis', patient: 'Robert K.', condition: 'Diabetes Type 2', time: '25 min ago' },
  ];

  const quickActions = [
    { label: 'New Symptom Analysis', icon: Heart, action: 'symptoms' },
    { label: 'Research Papers', icon: Search, action: 'research' },
    { label: 'AI Consultation', icon: MessageCircle, action: 'chat' },
    { label: 'Patient Records', icon: FileText, action: 'profile' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome to MedAI Hub</h1>
            <p className="text-blue-100 text-lg">
              Your comprehensive AI-powered medical research and diagnostic platform
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Brain className="h-10 w-10 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-50 border-blue-200 text-blue-700',
            green: 'bg-green-50 border-green-200 text-green-700',
            purple: 'bg-purple-50 border-purple-200 text-purple-700',
            indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700',
          };

          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex items-center text-green-600 text-sm font-medium">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {stat.trend}
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left group"
                >
                  <div className="p-2 bg-gray-100 rounded-md group-hover:bg-blue-100 transition-colors">
                    <Icon className="h-4 w-4 text-gray-600 group-hover:text-blue-600" />
                  </div>
                  <span className="text-gray-700 group-hover:text-gray-900">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex-shrink-0">
                  {activity.type === 'diagnosis' && (
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Heart className="h-5 w-5 text-green-600" />
                    </div>
                  )}
                  {activity.type === 'research' && (
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Search className="h-5 w-5 text-purple-600" />
                    </div>
                  )}
                  {activity.type === 'consultation' && (
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-5 w-5 text-blue-600" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div>
                      {activity.type === 'diagnosis' && (
                        <p className="text-sm font-medium text-gray-900">
                          Diagnosis completed for {activity.patient}
                        </p>
                      )}
                      {activity.type === 'research' && (
                        <p className="text-sm font-medium text-gray-900">
                          Research query: {activity.query}
                        </p>
                      )}
                      {activity.type === 'consultation' && (
                        <p className="text-sm font-medium text-gray-900">
                          AI consultation with {activity.patient}
                        </p>
                      )}
                      <p className="text-sm text-gray-500">
                        {activity.condition || activity.topic || `${activity.papers} papers found`}
                      </p>
                    </div>
                    <div className="flex items-center text-xs text-gray-400">
                      <Clock className="h-3 w-3 mr-1" />
                      {activity.time}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Agent Status */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">AI Agent Status</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-600 font-medium">Online</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">99.8%</div>
            <div className="text-sm text-gray-600">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">1.2s</div>
            <div className="text-sm text-gray-600">Avg Response</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">24/7</div>
            <div className="text-sm text-gray-600">Availability</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;