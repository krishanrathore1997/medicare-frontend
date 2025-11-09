// components/admin/AdminSidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Stethoscope,
  FileText,
  Bell,
  Settings,
  MessageCircle,
  Activity,
  Pill,
  Heart,
  Brain,
  BookOpen,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/appointments", label: "Appointments", icon: Calendar },
  { path: "/admin/patients", label: "Patients", icon: Users },
  { path: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { path: "/admin/reports", label: "Reports", icon: FileText },
  { path: "/admin/notifications", label: "Notifications", icon: Bell },
  { path: "/admin/messages", label: "Messages", icon: MessageCircle },
  { path: "/admin/prescriptions", label: "Prescriptions", icon: Pill },
  { path: "/admin/analytics", label: "Analytics", icon: Activity },
  { path: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white border-r border-gray-200 shadow-sm">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              MediCare AI
            </span>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg shadow-blue-500/25"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-500 hover:shadow-md"
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`h-5 w-5 ${isActive ? "text-white" : "text-gray-400 group-hover:text-blue-500"}`} />
                <span className="font-medium">{item.label}</span>
              </div>
              {isActive && (
                <ChevronRight className="h-4 w-4 text-white" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Quick Stats */}
      {/* <div className="mx-4 mt-8 p-4 bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl border border-blue-100">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-medium text-gray-800">System Status</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Users Online</span>
            <span className="font-medium text-green-600">1,247</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Appointments Today</span>
            <span className="font-medium text-blue-600">89</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">AI Reports</span>
            <span className="font-medium text-purple-600">567</span>
          </div>
        </div>
      </div> */}

      {/* Health Tip */}
      {/* <div className="mx-4 mt-4 p-4 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl text-white">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="h-4 w-4 text-white" />
          <span className="text-sm font-bold">Admin Tip</span>
        </div>
        <p className="text-xs text-blue-50">
          Monitor system performance and user activity regularly for optimal healthcare delivery.
        </p>
      </div> */}

      {/* User Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
        <div className="flex items-center space-x-3">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
            alt="Admin Avatar"
            className="w-10 h-10 rounded-full border-2 border-gray-200"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">Admin User</p>
            <p className="text-xs text-gray-500 truncate">admin@medicare.ai</p>
          </div>
          <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}