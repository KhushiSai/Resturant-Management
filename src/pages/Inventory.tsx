import React, { useState } from 'react';
import { Search, Plus, AlertTriangle, CheckCircle, Clock, Droplets } from 'lucide-react';

interface BloodUnit {
  id: string;
  bloodType: string;
  units: number;
  expiryDate: string;
  donorId: string;
  donorName: string;
  collectionDate: string;
  status: 'available' | 'reserved' | 'expired' | 'used';
  location: string;
}

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBloodType, setSelectedBloodType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const mockInventory: BloodUnit[] = [
    {
      id: 'BU001',
      bloodType: 'O+',
      units: 1,
      expiryDate: '2024-03-15',
      donorId: 'D001',
      donorName: 'John Smith',
      collectionDate: '2024-01-15',
      status: 'available',
      location: 'Refrigerator A1'
    },
    {
      id: 'BU002',
      bloodType: 'A-',
      units: 1,
      expiryDate: '2024-03-20',
      donorId: 'D002',
      donorName: 'Sarah Johnson',
      collectionDate: '2024-01-20',
      status: 'reserved',
      location: 'Refrigerator B2'
    },
    {
      id: 'BU003',
      bloodType: 'B+',
      units: 1,
      expiryDate: '2024-02-28',
      donorId: 'D003',
      donorName: 'Michael Brown',
      collectionDate: '2024-01-05',
      status: 'expired',
      location: 'Refrigerator C1'
    },
    {
      id: 'BU004',
      bloodType: 'AB-',
      units: 1,
      expiryDate: '2024-03-25',
      donorId: 'D004',
      donorName: 'Emily Davis',
      collectionDate: '2024-01-25',
      status: 'available',
      location: 'Refrigerator A2'
    },
  ];

  const bloodTypeSummary = [
    { type: 'A+', available: 45, reserved: 8, expired: 2, total: 55 },
    { type: 'A-', available: 23, reserved: 4, expired: 1, total: 28 },
    { type: 'B+', available: 38, reserved: 6, expired: 3, total: 47 },
    { type: 'B-', available: 15, reserved: 2, expired: 1, total: 18 },
    { type: 'AB+', available: 12, reserved: 3, expired: 0, total: 15 },
    { type: 'AB-', available: 8, reserved: 1, expired: 0, total: 9 },
    { type: 'O+', available: 67, reserved: 12, expired: 4, total: 83 },
    { type: 'O-', available: 34, reserved: 8, expired: 2, total: 44 },
  ];

  const filteredInventory = mockInventory.filter(unit => {
    const matchesSearch = unit.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         unit.donorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBloodType = selectedBloodType === 'all' || unit.bloodType === selectedBloodType;
    const matchesStatus = selectedStatus === 'all' || unit.status === selectedStatus;
    return matchesSearch && matchesBloodType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'reserved':
        return 'bg-blue-100 text-blue-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      case 'used':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'reserved':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'expired':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'used':
        return <CheckCircle className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Blood Inventory</h2>
          <p className="text-gray-600 mt-1">Monitor blood stock levels and expiry dates</p>
        </div>
        <button className="mt-4 sm:mt-0 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Blood Unit
        </button>
      </div>

      {/* Blood Type Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {bloodTypeSummary.map((summary) => (
          <div key={summary.type} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="text-center">
              <div className="h-12 w-12 bg-gradient-to-r from-red-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <Droplets className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-red-600">{summary.type}</h3>
              <p className="text-2xl font-bold text-gray-900">{summary.available}</p>
              <p className="text-xs text-gray-500">Available</p>
              <div className="mt-2 text-xs text-gray-600">
                <div>Reserved: {summary.reserved}</div>
                <div>Expired: {summary.expired}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by unit ID or donor name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedBloodType}
            onChange={(e) => setSelectedBloodType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="all">All Blood Types</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="expired">Expired</option>
            <option value="used">Used</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Unit ID</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Blood Type</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Donor</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Collection Date</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Expiry Date</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Location</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredInventory.map((unit) => {
                const daysUntilExpiry = getDaysUntilExpiry(unit.expiryDate);
                return (
                  <tr key={unit.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6 text-sm font-medium text-gray-900">{unit.id}</td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2 py-1 text-sm font-semibold bg-red-100 text-red-800 rounded-full">
                        <Droplets className="h-3 w-3 mr-1" />
                        {unit.bloodType}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{unit.donorName}</p>
                        <p className="text-sm text-gray-500">{unit.donorId}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-900">{unit.collectionDate}</td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm text-gray-900">{unit.expiryDate}</p>
                        <p className={`text-xs ${
                          daysUntilExpiry <= 7 ? 'text-red-600' :
                          daysUntilExpiry <= 14 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {daysUntilExpiry > 0 ? `${daysUntilExpiry} days left` : 'Expired'}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-900">{unit.location}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        {getStatusIcon(unit.status)}
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(unit.status)}`}>
                          {unit.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        {unit.status === 'available' && (
                          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            Reserve
                          </button>
                        )}
                        {unit.status === 'reserved' && (
                          <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                            Use
                          </button>
                        )}
                        {unit.status === 'expired' && (
                          <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                            Dispose
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredInventory.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No blood units found matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;