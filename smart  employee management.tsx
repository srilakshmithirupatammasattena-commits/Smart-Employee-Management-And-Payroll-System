import React, { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import {
  Users,
  DollarSign,
  Calendar,
  TrendingUp,
  Clock,
  FileText,
  AlertCircle,
  CheckCircle,
  Download,
  Bell,
  UserCheck,
  Award,
  Briefcase
} from 'lucide-react';

const SmartHRDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userRole] = useState('admin');

  const stats = {
    totalEmployees: 245,
    presentToday: 228,
    onLeave: 12,
    absent: 5,
    monthlyPayroll: 4250000,
    avgPerformance: 4.2,
    pendingApprovals: 8,
    newHires: 3
  };

  const attendanceTrend = [
    { date: 'Mon', present: 235, absent: 10, late: 5 },
    { date: 'Tue', present: 238, absent: 7, late: 3 },
    { date: 'Wed', present: 232, absent: 13, late: 8 },
    { date: 'Thu', present: 228, absent: 17, late: 6 },
    { date: 'Fri', present: 240, absent: 5, late: 2 }
  ];

  const departmentData = [
    { name: 'Engineering', employees: 85, color: '#3b82f6' },
    { name: 'Sales', employees: 62, color: '#10b981' },
    { name: 'Marketing', employees: 38, color: '#f59e0b' },
    { name: 'HR', employees: 25, color: '#8b5cf6' },
    { name: 'Finance', employees: 35, color: '#ef4444' }
  ];

  const payrollData = [
    { month: 'Jan', amount: 4100000, deductions: 205000, netPay: 3895000 },
    { month: 'Feb', amount: 4150000, deductions: 207500, netPay: 3942500 },
    { month: 'Mar', amount: 4200000, deductions: 210000, netPay: 3990000 },
    { month: 'Apr', amount: 4180000, deductions: 209000, netPay: 3971000 },
    { month: 'May', amount: 4250000, deductions: 212500, netPay: 4037500 }
  ];

  const performanceData = [
    { department: 'Engineering', score: 4.5 },
    { department: 'Sales', score: 4.2 },
    { department: 'Marketing', score: 4.0 },
    { department: 'HR', score: 4.3 },
    { department: 'Finance', score: 4.4 }
  ];

  const notifications = [
    { id: 1, type: 'approval', message: '8 leave requests pending approval', priority: 'high', time: '10 mins ago' },
    { id: 2, type: 'payroll', message: 'Payroll processing for May completed', priority: 'normal', time: '2 hours ago' },
    { id: 3, type: 'attendance', message: '5 employees marked absent today', priority: 'medium', time: '3 hours ago' },
    { id: 4, type: 'onboarding', message: '3 new employees onboarded this week', priority: 'normal', time: '1 day ago' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'leave',
      title: 'Leave Request - Approved',
      description: 'Sarah Johnson - Medical Leave (3 days)',
      timestamp: '2 hours ago',
      status: 'approved'
    },
    {
      id: 2,
      type: 'payroll',
      title: 'Payroll Processed',
      description: 'May 2025 - 245 employees - ₹42.5L',
      timestamp: '5 hours ago',
      status: 'completed'
    },
    {
      id: 3,
      type: 'performance',
      title: 'Performance Review Submitted',
      description: 'Q2 2025 - Engineering Department',
      timestamp: '1 day ago',
      status: 'completed'
    },
    {
      id: 4,
      type: 'onboarding',
      title: 'New Employee Onboarded',
      description: 'Michael Chen - Senior Developer',
      timestamp: '2 days ago',
      status: 'completed'
    }
  ];

  const StatCard = ({ icon: Icon, title, value, subtitle, color, trend }) => (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-2">{value}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-2">{subtitle}</p>}
          {trend && (
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600 font-medium">{trend}</span>
            </div>
          )}
        </div>
        <div className={`p-4 rounded-xl ${color} bg-opacity-10`}>
          <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
        </div>
      </div>
    </div>
  );

  const NotificationBadge = ({ priority }) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      normal: 'bg-blue-100 text-blue-800'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[priority]}`}>
        {priority}
      </span>
    );
  };

  const StatusBadge = ({ status }) => {
    const colors = {
      approved: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <Briefcase className="w-8 h-8 mr-3 text-blue-600" />
                Smart Employee Management
              </h1>
              <p className="text-gray-600 mt-1">Payroll & HR Automation Platform</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                  {notifications.length}
                </span>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  AD
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Admin User</p>
                  <p className="text-xs text-gray-500 capitalize">{userRole}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8 border-b border-gray-200">
          <nav className="flex space-x-8">
            {['overview', 'employees', 'attendance', 'payroll', 'reports'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-2 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            title="Total Employees"
            value={stats.totalEmployees}
            subtitle={`${stats.presentToday} present today`}
            color="bg-blue-600"
            trend="+3 this month"
          />
          <StatCard
            icon={UserCheck}
            title="Attendance Rate"
            value={`${Math.round((stats.presentToday / stats.totalEmployees) * 100)}%`}
            subtitle={`${stats.absent} absent, ${stats.onLeave} on leave`}
            color="bg-green-600"
            trend="+2.5% vs last week"
          />
          <StatCard
            icon={DollarSign}
            title="Monthly Payroll"
            value={`₹${(stats.monthlyPayroll / 100000).toFixed(1)}L`}
            subtitle="Current month estimate"
            color="bg-purple-600"
            trend="+1.7% vs last month"
          />
          <StatCard
            icon={Award}
            title="Avg Performance"
            value={stats.avgPerformance}
            subtitle={`${stats.pendingApprovals} pending approvals`}
            color="bg-orange-600"
          />
        </div>

        {/* Alerts Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-8">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-1">Action Required</h3>
              <p className="text-sm text-blue-800">
                {stats.pendingApprovals} leave requests pending approval • {stats.newHires} new employees need onboarding completion
              </p>
            </div>
            <button className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              Review Now
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Attendance Trend */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Clock className="w-6 h-6 mr-2 text-blue-600" />
                  Weekly Attendance Trend
                </h2>
                <button className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium">
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </button>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={attendanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="present" fill="#10b981" name="Present" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="late" fill="#f59e0b" name="Late" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="absent" fill="#ef4444" name="Absent" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Payroll Trend */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
                  Payroll Analysis (5 Months)
                </h2>
                <button className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium">
                  <Download className="w-4 h-4 mr-1" />
                  Export PDF
                </button>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={payrollData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${(value / 100000).toFixed(2)}L`} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stackId="1"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.6}
                    name="Gross Pay"
                  />
                  <Area
                    type="monotone"
                    dataKey="deductions"
                    stackId="2"
                    stroke="#ef4444"
                    fill="#ef4444"
                    fillOpacity={0.6}
                    name="Deductions"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Department Distribution */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-2 text-purple-600" />
                Departments
              </h2>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    dataKey="employees"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Performance Scores */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 mr-2 text-orange-600" />
                Performance Scores
              </h2>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={performanceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis type="number" domain={[0, 5]} />
                  <YAxis dataKey="department" type="category" width={80} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Notifications */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Bell className="w-6 h-6 mr-2 text-blue-600" />
              Notifications & Alerts
            </h2>
            <div className="space-y-4">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{notif.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                  </div>
                  <NotificationBadge priority={notif.priority} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-green-600" />
              Recent Activities
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 border-l-4 border-blue-500 bg-gray-50 rounded-r-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-2">{activity.timestamp}</p>
                  </div>
                  <StatusBadge status={activity.status} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions Footer */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-white">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
              <p className="text-blue-100 text-sm">Manage your HR operations efficiently</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Add Employee
              </button>
              <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Process Payroll
              </button>
              <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Generate Report
              </button>
              <button className="px-4 py-2 bg-blue-700 text-white rounded-lg font-medium hover:bg-blue-800 transition-colors">
                View All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartHRDashboard;