import React from 'react';
import { Users, Droplets, Heart, TrendingUp, Calendar, Bell, AlertTriangle, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Dashboard: React.FC = () => {
  const stats = [
    { title: 'Total Donors', value: '2,847', change: '+12%', icon: Users, color: 'bg-blue-500' },
    { title: 'Blood Units Available', value: '1,234', change: '+8%', icon: Droplets, color: 'bg-red-500' },
    { title: 'Lives Saved', value: '892', change: '+15%', icon: Heart, color: 'bg-green-500' },
    { title: 'Active Campaigns', value: '12', change: '+3%', icon: Calendar, color: 'bg-purple-500' },
  ];

  const bloodInventoryData = [
    { type: 'A+', units: 145, demand: 120 },
    { type: 'A-', units: 89, demand: 95 },
    { type: 'B+', units: 167, demand: 140 },
    { type: 'B-', units: 78, demand: 85 },
    { type: 'AB+', units: 56, demand: 45 },
    { type: 'AB-', units: 34, demand: 40 },
    { type: 'O+', units: 234, demand: 200 },
    { type: 'O-', units: 123, demand: 150 },
  ];

  const donationTrends = [
    { month: 'Jan', donations: 180 },
    { month: 'Feb', donations: 220 },
    { month: 'Mar', donations: 195 },
    { month: 'Apr', donations: 267 },
    { month: 'May', donations: 289 },
    { month: 'Jun', donations: 312 },
  ];

  const bloodTypeDistribution = [
    { name: 'O+', value: 38, color: '#EF4444' },
    { name: 'A+', value: 28, color: '#F97316' },
    { name: 'B+', value: 18, color: '#EAB308' },
    { name: 'AB+', value: 8, color: '#22C55E' },
    { name: 'O-', value: 4, color: '#3B82F6' },
    { name: 'A-', value: 2, color: '#8B5CF6' },
    { name: 'B-', value: 1.5, color: '#EC4899' },
    { name: 'AB-', value: 0.5, color: '#6B7280' },
  ];

  const recentActivities = [
    { type: 'donation', message: 'John Doe donated O+ blood', time: '2 hours ago', status: 'success' },
    { type: 'request', message: 'Emergency request for AB- blood at City Hospital', time: '4 hours ago', status: 'urgent' },
    { type: 'campaign', message: 'Blood drive at University Campus completed', time: '6 hours ago', status: 'success' },
    { type: 'alert', message: 'Low stock alert for B- blood type', time: '8 hours ago', status: 'warning' },
  ];

  const urgentRequests = [
    { id: 1, hospital: 'City General Hospital', bloodType: 'O-', units: 4, priority: 'Critical' },
    { id: 2, hospital: 'St. Mary Medical Center', bloodType: 'AB+', units: 2, priority: 'High' },
    { id: 3, hospital: 'Regional Emergency Center', bloodType: 'A-', units: 3, priority: 'Medium' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                    <span className="text-sm text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Inventory Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Blood Inventory vs Demand</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bloodInventoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="units" fill="#EF4444" name="Available Units" />
              <Bar dataKey="demand" fill="#FCA5A5" name="Demand" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donation Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Donation Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={donationTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="donations" stroke="#EF4444" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Blood Type Distribution & Urgent Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Type Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Blood Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={bloodTypeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {bloodTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-4 gap-2 mt-4">
            {bloodTypeDistribution.map((item, index) => (
              <div key={index} className="flex items-center text-xs">
                <div className={`w-3 h-3 rounded-full mr-1`} style={{ backgroundColor: item.color }}></div>
                <span className="text-gray-600">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Urgent Requests */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Urgent Blood Requests</h3>
          <div className="space-y-4">
            {urgentRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-red-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{request.hospital}</p>
                    <p className="text-sm text-gray-600">Blood Type: {request.bloodType} • {request.units} units needed</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  request.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                  request.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {request.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
            <Bell className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.status === 'success' ? 'bg-green-100' :
                  activity.status === 'urgent' ? 'bg-red-100' :
                  'bg-yellow-100'
                }`}>
                  {activity.status === 'success' && <CheckCircle className="h-4 w-4 text-green-600" />}
                  {activity.status === 'urgent' && <AlertTriangle className="h-4 w-4 text-red-600" />}
                  {activity.status === 'warning' && <Bell className="h-4 w-4 text-yellow-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center">
              <Users className="h-4 w-4 mr-2" />
              Register Donor
            </button>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
              <Droplets className="h-4 w-4 mr-2" />
              Record Donation
            </button>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
              <Heart className="h-4 w-4 mr-2" />
              Process Request
            </button>
            <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;