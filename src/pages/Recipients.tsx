import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, Heart, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';

interface Recipient {
  id: string;
  name: string;
  age: number;
  bloodType: string;
  hospital: string;
  doctor: string;
  condition: string;
  unitsReceived: number;
  lastTransfusion: string;
  status: 'active' | 'recovered' | 'critical';
  emergencyContact: string;
  notes?: string;
}

const Recipients: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBloodType, setSelectedBloodType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const mockRecipients: Recipient[] = [
    {
      id: 'REC001',
      name: 'Alice Johnson',
      age: 45,
      bloodType: 'O-',
      hospital: 'City General Hospital',
      doctor: 'Dr. Sarah Wilson',
      condition: 'Emergency Surgery',
      unitsReceived: 4,
      lastTransfusion: '2024-02-15',
      status: 'recovered',
      emergencyContact: '+1 234 567 8901',
      notes: 'Car accident victim, successful surgery'
    },
    {
      id: 'REC002',
      name: 'Robert Chen',
      age: 32,
      bloodType: 'AB+',
      hospital: 'St. Mary Medical Center',
      doctor: 'Dr. John Anderson',
      condition: 'Leukemia Treatment',
      unitsReceived: 12,
      lastTransfusion: '2024-02-20',
      status: 'active',
      emergencyContact: '+1 234 567 8902',
      notes: 'Ongoing chemotherapy treatment'
    },
    {
      id: 'REC003',
      name: 'Maria Rodriguez',
      age: 28,
      bloodType: 'A-',
      hospital: 'Regional Emergency Center',
      doctor: 'Dr. Emily Davis',
      condition: 'Postpartum Hemorrhage',
      unitsReceived: 3,
      lastTransfusion: '2024-02-18',
      status: 'recovered',
      emergencyContact: '+1 234 567 8903',
      notes: 'Complications during childbirth, now stable'
    },
    {
      id: 'REC004',
      name: 'James Wilson',
      age: 67,
      bloodType: 'B+',
      hospital: 'University Medical Center',
      doctor: 'Dr. Michael Brown',
      condition: 'Chronic Anemia',
      unitsReceived: 8,
      lastTransfusion: '2024-02-22',
      status: 'critical',
      emergencyContact: '+1 234 567 8904',
      notes: 'Requires regular transfusions'
    },
  ];

  const filteredRecipients = mockRecipients.filter(recipient => {
    const matchesSearch = recipient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipient.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipient.condition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBloodType = selectedBloodType === 'all' || recipient.bloodType === selectedBloodType;
    const matchesStatus = selectedStatus === 'all' || recipient.status === selectedStatus;
    return matchesSearch && matchesBloodType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800';
      case 'recovered':
        return 'bg-green-100 text-green-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Heart className="h-4 w-4 text-blue-600" />;
      case 'recovered':
        return <Heart className="h-4 w-4 text-green-600" />;
      case 'critical':
        return <Heart className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const AddRecipientModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">Add New Recipient</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Enter patient name"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Age"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent">
                <option value="">Select Blood Type</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hospital</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Hospital name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Attending Doctor</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Doctor name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Medical Condition</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Medical condition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
            <input
              type="tel"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Emergency contact number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              rows={3}
              placeholder="Additional notes"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Add Recipient
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Blood Recipients</h2>
          <p className="text-gray-600 mt-1">Track patients who have received blood transfusions</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Recipient
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, hospital, or condition..."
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
            <option value="active">Active</option>
            <option value="recovered">Recovered</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Recipients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRecipients.map((recipient) => (
          <div key={recipient.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-gradient-to-r from-red-600 to-pink-600 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{recipient.name}</h3>
                  <p className="text-sm text-gray-500">{recipient.id}</p>
                </div>
              </div>
              <div className="flex items-center">
                {getStatusIcon(recipient.status)}
                <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(recipient.status)}`}>
                  {recipient.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-red-50 rounded-lg p-3">
                <p className="text-sm text-gray-600">Blood Type</p>
                <p className="text-lg font-bold text-red-600">{recipient.bloodType}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-gray-600">Age</p>
                <p className="text-lg font-bold text-blue-600">{recipient.age} years</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Heart className="h-4 w-4 mr-2" />
                {recipient.condition}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <User className="h-4 w-4 mr-2" />
                {recipient.doctor} at {recipient.hospital}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                Last transfusion: {format(new Date(recipient.lastTransfusion), 'MMM dd, yyyy')}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Units Received</span>
                <span className="text-lg font-bold text-red-600">{recipient.unitsReceived}</span>
              </div>
            </div>

            {recipient.notes && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 bg-yellow-50 p-2 rounded border-l-4 border-yellow-400">
                  <strong>Notes:</strong> {recipient.notes}
                </p>
              </div>
            )}

            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-500">
                Emergency: {recipient.emergencyContact}
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-green-600 rounded-lg hover:bg-green-50">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No recipients found matching your search criteria.</p>
        </div>
      )}

      {showAddModal && <AddRecipientModal />}
    </div>
  );
};

export default Recipients;