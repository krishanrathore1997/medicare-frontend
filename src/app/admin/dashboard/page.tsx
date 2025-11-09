'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  Stethoscope,
  Calendar,
  FileText,
  MessageSquare,
  DollarSign,
  Activity,
  AlertTriangle,
  TrendingUp,
  Shield,
  UserPlus,
  Download
} from 'lucide-react';

// Static data
const dashboardStats = {
  totalUsers: 1247,
  totalPatients: 892,
  totalDoctors: 155,
  totalAppointments: 2341,
  pendingAppointments: 23,
  totalRevenue: 154230,
  aiReportsGenerated: 567,
  systemHealth: 'healthy' as const
};

const recentActivities = [
  {
    id: '1',
    type: 'appointment' as const,
    description: 'New appointment scheduled with Dr. Smith',
    timestamp: '2025-01-15T10:30:00Z',
    user: 'John Doe'
  },
  {
    id: '2',
    type: 'registration' as const,
    description: 'New patient registered',
    timestamp: '2025-01-15T09:15:00Z',
    user: 'Sarah Wilson'
  },
  {
    id: '3',
    type: 'report' as const,
    description: 'AI report generated for patient #789',
    timestamp: '2025-01-15T08:45:00Z',
    user: 'System'
  },
  {
    id: '4',
    type: 'payment' as const,
    description: 'Payment completed for appointment #456',
    timestamp: '2025-01-15T08:30:00Z',
    user: 'Mike Johnson'
  }
];

const systemStatus = [
  { service: 'API Server', status: 'operational', color: 'green' },
  { service: 'Database', status: 'healthy', color: 'green' },
  { service: 'AI Service', status: 'running', color: 'green' },
  { service: 'Redis Cache', status: 'warning', color: 'yellow' }
];

export default function AdminDashboard() {
  const router = useRouter();
  const [stats] = useState(dashboardStats);
  const [activities] = useState(recentActivities);

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    color = 'blue',
    trend 
  }: { 
    title: string;
    value: number | string;
    icon: any;
    color?: string;
    trend?: { value: number; isPositive: boolean };
  }) => (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {trend && (
            <p className={`text-sm mt-1 ${
              trend.isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${
          color === 'blue' ? 'bg-blue-100' :
          color === 'green' ? 'bg-green-100' :
          color === 'purple' ? 'bg-purple-100' :
          color === 'orange' ? 'bg-orange-100' :
          color === 'red' ? 'bg-red-100' :
          color === 'indigo' ? 'bg-indigo-100' : 'bg-gray-100'
        }`}>
          <Icon className={`h-6 w-6 ${
            color === 'blue' ? 'text-blue-600' :
            color === 'green' ? 'text-green-600' :
            color === 'purple' ? 'text-purple-600' :
            color === 'orange' ? 'text-orange-600' :
            color === 'red' ? 'text-red-600' :
            color === 'indigo' ? 'text-indigo-600' : 'text-gray-600'
          }`} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">
              Welcome to LifeQuant Administration Panel
            </p>
          </div>
          <div className="flex gap-3">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Add User
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Data
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          icon={Users}
          color="blue"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Total Patients"
          value={stats.totalPatients.toLocaleString()}
          icon={Users}
          color="green"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Total Doctors"
          value={stats.totalDoctors}
          icon={Stethoscope}
          color="purple"
        />
        <StatCard
          title="Total Appointments"
          value={stats.totalAppointments.toLocaleString()}
          icon={Calendar}
          color="orange"
          trend={{ value: 15, isPositive: true }}
        />
        <StatCard
          title="Pending Appointments"
          value={stats.pendingAppointments}
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          color="green"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="AI Reports"
          value={stats.aiReportsGenerated}
          icon={FileText}
          color="indigo"
          trend={{ value: 25, isPositive: true }}
        />
        <StatCard
          title="System Health"
          value={stats.systemHealth.charAt(0).toUpperCase() + stats.systemHealth.slice(1)}
          icon={Activity}
          color={stats.systemHealth === 'healthy' ? 'green' : 'red'}
        />
      </div>

      {/* Charts and Additional Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => router.push('/admin/users')}
              className="w-full text-left p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors border border-blue-200"
            >
              <Users className="h-5 w-5 inline mr-2 text-blue-600" />
              Manage Users
            </button>
            <button
              onClick={() => router.push('/admin/appointments')}
              className="w-full text-left p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors border border-green-200"
            >
              <Calendar className="h-5 w-5 inline mr-2 text-green-600" />
              View Appointments
            </button>
            <button
              onClick={() => router.push('/admin/reports')}
              className="w-full text-left p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors border border-purple-200"
            >
              <FileText className="h-5 w-5 inline mr-2 text-purple-600" />
              AI Reports
            </button>
            <button
              onClick={() => router.push('/admin/analytics')}
              className="w-full text-left p-3 rounded-lg bg-orange-50 hover:bg-orange-100 transition-colors border border-orange-200"
            >
              <TrendingUp className="h-5 w-5 inline mr-2 text-orange-600" />
              Analytics
            </button>
            <button
              onClick={() => router.push('/admin/security')}
              className="w-full text-left p-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors border border-red-200"
            >
              <Shield className="h-5 w-5 inline mr-2 text-red-600" />
              Security Settings
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
            <button className="text-blue-600 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className={`p-2 rounded-full ${
                  activity.type === 'appointment' ? 'bg-blue-100 border border-blue-200' :
                  activity.type === 'registration' ? 'bg-green-100 border border-green-200' :
                  activity.type === 'report' ? 'bg-purple-100 border border-purple-200' : 
                  'bg-yellow-100 border border-yellow-200'
                }`}>
                  {activity.type === 'appointment' && <Calendar className="h-4 w-4 text-blue-600" />}
                  {activity.type === 'registration' && <Users className="h-4 w-4 text-green-600" />}
                  {activity.type === 'report' && <FileText className="h-4 w-4 text-purple-600" />}
                  {activity.type === 'payment' && <DollarSign className="h-4 w-4 text-yellow-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                  <p className="text-xs text-gray-500">
                    By {activity.user} • {new Date(activity.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">System Status</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {systemStatus.map((service, index) => (
            <div key={index} className="text-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${
                service.color === 'green' ? 'bg-green-500' :
                service.color === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
              <p className="text-sm font-medium text-gray-900">{service.service}</p>
              <p className="text-xs text-gray-500 capitalize">{service.status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Monthly Growth</h3>
          <div className="space-y-3">
            {[
              { label: 'User Registrations', value: '247', change: '+12%' },
              { label: 'Appointments', value: '189', change: '+8%' },
              { label: 'AI Reports', value: '156', change: '+25%' },
              { label: 'Revenue', value: '$45,230', change: '+15%' }
            ].map((metric, index) => (
              <div key={index} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                <span className="text-sm text-gray-600">{metric.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{metric.value}</span>
                  <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    {metric.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Top Performing Doctors</h3>
          <div className="space-y-3">
            {[
              { name: 'Dr. Sarah Johnson', specialty: 'Cardiology', appointments: 45, rating: 4.9 },
              { name: 'Dr. Michael Chen', specialty: 'Neurology', appointments: 38, rating: 4.8 },
              { name: 'Dr. Emily Davis', specialty: 'Pediatrics', appointments: 42, rating: 4.7 },
              { name: 'Dr. Robert Brown', specialty: 'Orthopedics', appointments: 35, rating: 4.9 }
            ].map((doctor, index) => (
              <div key={index} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                <div>
                  <p className="text-sm font-medium">{doctor.name}</p>
                  <p className="text-xs text-gray-500">{doctor.specialty}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{doctor.appointments} apps</p>
                  <p className="text-xs text-yellow-600">⭐ {doctor.rating}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}