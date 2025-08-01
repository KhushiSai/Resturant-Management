import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Download, Calendar, Filter, TrendingUp, Users, Droplets, Heart, Activity } from 'lucide-react';

const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('donations');
  const [dateRange, setDateRange] = useState('month');

  const donationData = [
    { month: 'Jan', donations: 180, donors: 165 },
    { month: 'Feb', donations: 220, donors: 198 },
    { month: 'Mar', donations: 195, donors: 178 },
    { month: 'Apr', donations: 267, donors: 245 },
    { month: 'May', donations: 289, donors: 267 },
    { month: 'Jun', donations: 312, donors: 289 },
  ];

  const bloodTypeData = [
    { type: 'O+', donated: 120, used: 98, available: 22 },
    { type: 'A+', donated: 89, used: 76, available: 13 },
    { type: 'B+', donated: 67, used: 54, available: 13 },
    { type: 'AB+', donated: 34, used: 28, available: 6 },
    { type: 'O-', donated: 45, used: 41, available: 4 },
    { type: 'A-', donated: 32, used: 29, available: 3 },
    { type: 'B-', donated: 23, used: 21, available: 2 },
    { type: 'AB-', donated: 12, used: 11, available: 1 },
  ];

  const campaignEffectiveness = [
    { name: 'University Drives', donations: 45, color: '#EF4444' },
    { name: 'Corporate Events', donations: 32, color: '#F97316' },
    { name: 'Community Centers', donations: 28, color: '#EAB308' },
    { name: 'Hospital Drives', donations: 18, color: '#22C55E' },
    { name: 'Mobile Units', donations: 15, color: '#3B82F6' },
    { name: 'Others', donations: 12, color: '#8B5CF6' },
  ];

  const utilizationTrends = [
    { month: 'Jan', emergency: 45, surgery: 67, treatment: 23 },
    { month: 'Feb', emergency: 52, surgery: 78, treatment: 28 },
    { month: 'Mar', emergency: 38, surgery: 89, treatment: 31 },
    { month: 'Apr', emergency: 61, surgery: 95, treatment: 34 },
    { month: 'May', emergency: 48, surgery: 102, treatment: 29 },
    { month: 'Jun', emergency: 55, surgery: 87, treatment: 36 },
  ];

  const reportTypes = [
    { id: 'donations', name: 'Donation Analytics', description: 'Track donation trends and donor statistics' },
    { id: 'inventory', name: 'Inventory Analysis', description: 'Blood type availability and usage patterns' },
    { id: 'campaigns', name: 'Campaign Performance', description: 'Effectiveness of donation campaigns' },
    { id: 'utilization', name: 'Blood Utilization', description: 'How blood is being used across different needs' },
  ];

  const renderChart = () => {
    switch (selectedReport) {
      case 'donations':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Donation Trends</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={donationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="donations" stroke="#EF4444" strokeWidth={3} name="Donations" />
                <Line type="monotone" dataKey="donors" stroke="#3B82F6" strokeWidth={3} name="Unique Donors" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        );

      case 'inventory':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Blood Type Inventory Analysis</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={bloodTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="donated" fill="#EF4444" name="Donated" />
                <Bar dataKey="used" fill="#F97316" name="Used" />
                <Bar dataKey="available" fill="#22C55E" name="Available" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );

      case 'campaigns':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Effectiveness</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={campaignEffectiveness}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="donations"
                  >
                    {campaignEffectiveness.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Campaign Performance</h4>
                {campaignEffectiveness.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full mr-3`} style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{item.donations} donations</div>
                      <div className="text-sm text-gray-500">
                        {Math.round((item.donations / campaignEffectiveness.reduce((sum, c) => sum + c.donations, 0)) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'utilization':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Blood Utilization Trends</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={utilizationTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="emergency" fill="#EF4444" name="Emergency" />
                <Bar dataKey="surgery" fill="#3B82F6" name="Surgery" />
                <Bar dataKey="treatment" fill="#22C55E" name="Treatment" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );

      default:
        return null;
    }
  };

  const getReportStats = () => {
    switch (selectedReport) {
      case 'donations':
        return [
          { label: 'Total Donations', value: '1,463', icon: Droplets, color: 'text-red-600' },
          { label: 'Unique Donors', value: '1,342', icon: Users, color: 'text-blue-600' },
          { label: 'Avg per Month', value: '244', icon: TrendingUp, color: 'text-green-600' },
          { label: 'Growth Rate', value: '+12.5%', icon: Activity, color: 'text-purple-600' },
        ];
      case 'inventory':
        return [
          { label: 'Total Units', value: '422', icon: Droplets, color: 'text-red-600' },
          { label: 'Units Used', value: '358', icon: Heart, color: 'text-blue-600' },
          { label: 'Available', value: '64', icon: Activity, color: 'text-green-600' },
          { label: 'Utilization Rate', value: '84.8%', icon: TrendingUp, color: 'text-purple-600' },
        ];
      case 'campaigns':
        return [
          { label: 'Active Campaigns', value: '12', icon: Activity, color: 'text-blue-600' },
          { label: 'Total Donations', value: '150', icon: Droplets, color: 'text-red-600' },
          { label: 'Avg per Campaign', value: '25', icon: TrendingUp, color: 'text-green-600' },
          { label: 'Success Rate', value: '78%', icon: Users, color: 'text-purple-600' },
        ];
      case 'utilization':
        return [
          { label: 'Emergency Use', value: '299', icon: Heart, color: 'text-red-600' },
          { label: 'Surgery Use', value: '518', icon: Activity, color: 'text-blue-600' },
          { label: 'Treatment Use', value: '181', icon: Users, color: 'text-green-600' },
          { label: 'Total Utilized', value: '998', icon: TrendingUp, color: 'text-purple-600' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
          <p className="text-gray-600 mt-1">Comprehensive blood bank performance insights</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Report Type Selection */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Report Type</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportTypes.map((report) => (
            <button
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedReport === report.id
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <h4 className="font-medium text-gray-900 mb-1">{report.name}</h4>
              <p className="text-sm text-gray-600">{report.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Report Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {getReportStats().map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <Icon className={`h-8 w-8 ${stat.color} mr-3`} />
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      {renderChart()}

      {/* Report Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Summary</h3>
        <div className="prose max-w-none text-gray-600">
          {selectedReport === 'donations' && (
            <p>
              Donation trends show consistent growth with a 12.5% increase over the past 6 months. 
              The average monthly donation count of 244 units demonstrates strong community engagement. 
              Peak donation periods align with campaign activities, indicating effective outreach programs.
            </p>
          )}
          {selectedReport === 'inventory' && (
            <p>
              Blood inventory analysis reveals an 84.8% utilization rate, indicating efficient blood usage. 
              O+ and A+ blood types show highest demand, while rare types like AB- require strategic collection efforts. 
              Current stock levels are adequate with 64 units available across all blood types.
            </p>
          )}
          {selectedReport === 'campaigns' && (
            <p>
              Campaign performance shows university drives as the most effective source with 45 donations per campaign. 
              Corporate events and community centers also contribute significantly. The 78% success rate indicates 
              well-targeted campaign strategies with room for improvement in mobile unit effectiveness.
            </p>
          )}
          {selectedReport === 'utilization' && (
            <p>
              Blood utilization patterns show surgery as the primary use case (518 units), followed by emergency 
              situations (299 units) and ongoing treatments (181 units). This distribution helps inform inventory 
              planning and ensures adequate supply for critical medical procedures.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;