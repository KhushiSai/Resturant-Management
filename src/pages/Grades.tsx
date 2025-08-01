import React, { useState } from 'react';
import { Search, Plus, Edit, Eye, Download, Trophy, TrendingUp } from 'lucide-react';

interface Grade {
  id: string;
  studentName: string;
  studentId: string;
  subject: string;
  grade: string;
  points: number;
  maxPoints: number;
  percentage: number;
  examType: string;
  date: string;
  teacher: string;
}

const Grades: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');

  const mockGrades: Grade[] = [
    {
      id: '1',
      studentName: 'Alice Johnson',
      studentId: 'ST001',
      subject: 'Mathematics',
      grade: 'A',
      points: 95,
      maxPoints: 100,
      percentage: 95,
      examType: 'Final Exam',
      date: '2024-01-15',
      teacher: 'Dr. Sarah Wilson'
    },
    {
      id: '2',
      studentName: 'Bob Smith',
      studentId: 'ST002',
      subject: 'Physics',
      grade: 'B+',
      points: 87,
      maxPoints: 100,
      percentage: 87,
      examType: 'Mid-term',
      date: '2024-01-20',
      teacher: 'Mr. John Anderson'
    },
    {
      id: '3',
      studentName: 'Carol Williams',
      studentId: 'ST003',
      subject: 'English',
      grade: 'A-',
      points: 92,
      maxPoints: 100,
      percentage: 92,
      examType: 'Assignment',
      date: '2024-01-25',
      teacher: 'Ms. Emily Davis'
    },
    {
      id: '4',
      studentName: 'David Brown',
      studentId: 'ST004',
      subject: 'Chemistry',
      grade: 'B',
      points: 82,
      maxPoints: 100,
      percentage: 82,
      examType: 'Quiz',
      date: '2024-01-30',
      teacher: 'Dr. Michael Brown'
    },
  ];

  const filteredGrades = mockGrades.filter(grade => {
    const matchesSearch = grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grade.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || grade.subject === selectedSubject;
    const matchesGrade = selectedGrade === 'all' || grade.grade === selectedGrade;
    return matchesSearch && matchesSubject && matchesGrade;
  });

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'bg-green-100 text-green-800';
      case 'A-':
        return 'bg-green-100 text-green-700';
      case 'B+':
        return 'bg-blue-100 text-blue-800';
      case 'B':
        return 'bg-blue-100 text-blue-700';
      case 'B-':
        return 'bg-yellow-100 text-yellow-800';
      case 'C+':
        return 'bg-yellow-100 text-yellow-700';
      case 'C':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-red-100 text-red-800';
    }
  };

  const gradeStats = {
    totalGrades: filteredGrades.length,
    averagePercentage: filteredGrades.length > 0 ? 
      Math.round(filteredGrades.reduce((sum, grade) => sum + grade.percentage, 0) / filteredGrades.length) : 0,
    topPerformers: filteredGrades.filter(g => g.percentage >= 90).length,
    needsImprovement: filteredGrades.filter(g => g.percentage < 70).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Grades</h2>
          <p className="text-gray-600 mt-1">Manage student grades and assessments</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Grade
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <Trophy className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-600">Total Grades</p>
              <p className="text-2xl font-bold text-gray-900">{gradeStats.totalGrades}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-green-600">{gradeStats.averagePercentage}%</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
              <Trophy className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Top Performers</p>
              <p className="text-2xl font-bold text-green-600">{gradeStats.topPerformers}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-orange-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">!</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Needs Help</p>
              <p className="text-2xl font-bold text-orange-600">{gradeStats.needsImprovement}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by student name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="English">English</option>
            <option value="Biology">Biology</option>
          </select>
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Grades</option>
            <option value="A">Grade A</option>
            <option value="A-">Grade A-</option>
            <option value="B+">Grade B+</option>
            <option value="B">Grade B</option>
            <option value="B-">Grade B-</option>
            <option value="C+">Grade C+</option>
            <option value="C">Grade C</option>
          </select>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Student</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Subject</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Grade</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Score</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Exam Type</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Date</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Teacher</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredGrades.map((grade) => (
                <tr key={grade.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-medium">
                          {grade.studentName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{grade.studentName}</p>
                        <p className="text-sm text-gray-500">{grade.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-900">{grade.subject}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${getGradeColor(grade.grade)}`}>
                      {grade.grade}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm text-gray-900">
                      {grade.points}/{grade.maxPoints}
                      <div className="text-xs text-gray-500">({grade.percentage}%)</div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-900">{grade.examType}</td>
                  <td className="py-4 px-6 text-sm text-gray-900">{grade.date}</td>
                  <td className="py-4 px-6 text-sm text-gray-900">{grade.teacher}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-gray-400 hover:text-blue-600">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-green-600">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredGrades.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No grades found matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Grades;