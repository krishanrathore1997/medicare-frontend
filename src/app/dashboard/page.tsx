"use client";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import {
  Calendar,
  Clock,
  Activity,
  Heart,
  Users,
  FileText,
  Bell,
  Settings,
  Search,
  Plus,
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Video,
  Stethoscope,
  Pill,
  Brain,
  BookOpen,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

export default function Dashboard() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState("overview");

  if (!session) return <p>Not logged in</p>;

  const user = session.user as { id: string; name: string; email: string; token?: string };

  const appointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Wilson",
      specialty: "Cardiologist",
      date: "Today",
      time: "2:30 PM",
      type: "Video Call",
      status: "upcoming",
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "Neurologist",
      date: "Tomorrow",
      time: "10:00 AM",
      type: "In Person",
      status: "confirmed",
    },
    {
      id: 3,
      doctor: "Dr. Emily Brown",
      specialty: "Dermatologist",
      date: "Nov 10",
      time: "3:15 PM",
      type: "Video Call",
      status: "pending",
    },
  ];

  const healthMetrics = [
    { name: "Heart Rate", value: "72", unit: "bpm", trend: "stable", color: "text-rose-500" },
    { name: "Blood Pressure", value: "120/80", unit: "mmHg", trend: "normal", color: "text-blue-500" },
    { name: "Blood Sugar", value: "95", unit: "mg/dL", trend: "low", color: "text-green-500" },
    { name: "Temperature", value: "98.6", unit: "°F", trend: "normal", color: "text-orange-500" },
  ];

  const medications = [
    { name: "Aspirin", dosage: "81mg", frequency: "Daily", timeLeft: "20 days" },
    { name: "Metformin", dosage: "500mg", frequency: "Twice daily", timeLeft: "15 days" },
    { name: "Lisinopril", dosage: "10mg", frequency: "Daily", timeLeft: "7 days" },
  ];

  const recentActivities = [
    { type: "appointment", text: "Completed checkup with Dr. Wilson", time: "2 hours ago" },
    { type: "prescription", text: "New prescription added: Amoxicillin", time: "Yesterday" },
    { type: "test", text: "Blood test results uploaded", time: "2 days ago" },
    { type: "message", text: "Message from Dr. Chen", time: "3 days ago" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              MediCare AI
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for doctors, appointments, or medical records..."
                className="w-full pl-10 pr-4 py-2 border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              />
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-blue-500 transition-colors" title="Notifications">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors" title="Settings">
              <Settings className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="flex flex-col items-end">
                <span className="font-medium text-gray-700">{user.name}</span>
                <span className="text-sm text-gray-400">Patient</span>
              </div>
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                alt="Avatar"
                className="w-10 h-10 rounded-full border-2 border-gray-200"
              />
            </div>

            {/* Logout button */}
            <button
              onClick={() => signOut({ callbackUrl: '/auth/login' })}
              className="ml-4 px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
              title="Sign out"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 border-t border-gray-100">
          {[
            { id: "overview", label: "Overview", icon: Activity },
            { id: "appointments", label: "Appointments", icon: Calendar },
            { id: "records", label: "Medical Records", icon: FileText },
            { id: "messages", label: "Messages", icon: MessageCircle },
            { id: "prescriptions", label: "Prescriptions", icon: Pill },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2 ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-500"
                  : "border-transparent text-gray-500 hover:text-blue-500 hover:border-blue-200"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user.name.split(" ")[0]}! 👋</h1>
              <p className="text-gray-500">Here's your health summary for today</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              <Plus className="w-5 h-5" />
              New Appointment
            </button>
          </div>

          {/* Health Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {healthMetrics.map((metric, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-500 font-medium">{metric.name}</span>
                  <Activity className={`w-5 h-5 ${metric.color}`} />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gray-800">{metric.value}</span>
                  <span className="text-gray-500">{metric.unit}</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-green-500">{metric.trend}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Upcoming Appointments */}
              <div className="bg-white rounded-xl border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-xl font-bold text-gray-800">Upcoming Appointments</h2>
                    <button className="text-blue-500 text-sm font-medium hover:text-blue-600">View All</button>
                  </div>
                  <p className="text-gray-500 text-sm">You have {appointments.length} upcoming appointments</p>
                </div>
                <div className="divide-y divide-gray-100">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                            {apt.type === "Video Call" ? (
                              <Video className="w-6 h-6 text-blue-500" />
                            ) : (
                              <Stethoscope className="w-6 h-6 text-blue-500" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800">{apt.doctor}</h3>
                            <p className="text-sm text-gray-500">{apt.specialty}</p>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            apt.status === "upcoming"
                              ? "bg-yellow-100 text-yellow-700"
                              : apt.status === "confirmed"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2 text-gray-500">
                            <Calendar className="w-4 h-4" />
                            {apt.date}
                          </div>
                          <div className="flex items-center gap-2 text-gray-500">
                            <Clock className="w-4 h-4" />
                            {apt.time}
                          </div>
                        </div>
                        <button className="flex items-center gap-1 text-blue-500 font-medium hover:text-blue-600">
                          Details
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
                </div>
                <div className="divide-y divide-gray-100">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                          {activity.type === "appointment" ? (
                            <Calendar className="w-4 h-4 text-blue-500" />
                          ) : activity.type === "prescription" ? (
                            <Pill className="w-4 h-4 text-blue-500" />
                          ) : activity.type === "test" ? (
                            <FileText className="w-4 h-4 text-blue-500" />
                          ) : (
                            <MessageCircle className="w-4 h-4 text-blue-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-800">{activity.text}</p>
                          <p className="text-sm text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Medications */}
              <div className="bg-white rounded-xl border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-xl font-bold text-gray-800">Current Medications</h2>
                    <button className="text-blue-500 text-sm font-medium hover:text-blue-600">All Medications</button>
                  </div>
                  <p className="text-gray-500 text-sm">Don't forget to take your meds!</p>
                </div>
                <div className="divide-y divide-gray-100">
                  {medications.map((med, index) => (
                    <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-800">{med.name}</span>
                        <span className="text-sm text-gray-500">{med.timeLeft} left</span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{med.dosage}</span>
                        <span>{med.frequency}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4">
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border-2 border-blue-100 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add Medication
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Video, label: "Video Call", color: "bg-blue-50 text-blue-500" },
                    { icon: FileText, label: "Request Report", color: "bg-green-50 text-green-500" },
                    { icon: MessageCircle, label: "Message", color: "bg-purple-50 text-purple-500" },
                    { icon: Brain, label: "AI Assistant", color: "bg-orange-50 text-orange-500" },
                  ].map((action, index) => (
                    <button
                      key={index}
                      className="p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-200"
                    >
                      <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-2`}>
                        <action.icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Health Tips */}
              <div className="bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl p-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-6 h-6" />
                  <h2 className="text-xl font-bold">Daily Health Tip</h2>
                </div>
                <p className="mb-4 text-blue-50">
                  Regular exercise can help reduce stress, improve sleep quality, and boost your immune system.
                </p>
                <button className="flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white">
                  Read More Tips
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
