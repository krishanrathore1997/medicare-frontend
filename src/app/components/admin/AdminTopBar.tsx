// components/admin/AdminTopBar.tsx
"use client";
import { useRouter } from "next/navigation";
import { 
  Search, 
  Bell, 
  MessageCircle, 
  HelpCircle, 
  LogOut, 
  User,
  Settings,
  Menu,
  Plus,
  Activity,
  TrendingUp
} from "lucide-react";
import { useState } from "react";
import { signOut } from "next-auth/react";

export default function AdminTopBar() {
  const router = useRouter();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    // Implement logout logic (clear tokens, etc.)
    router.push("/admin/login");
  };

  const notifications = [
    { id: 1, text: "New appointment scheduled with Dr. Wilson", time: "5 min ago", unread: true, type: "appointment" },
    { id: 2, text: "System backup completed successfully", time: "1 hour ago", unread: true, type: "system" },
    { id: 3, text: "New patient registration: John Doe", time: "2 hours ago", unread: false, type: "registration" },
    { id: 4, text: "AI report generated for patient #789", time: "3 hours ago", unread: false, type: "report" },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      // case "appointment": return <Calendar className="h-4 w-4 text-blue-500" />;
      case "system": return <Activity className="h-4 w-4 text-green-500" />;
      case "registration": return <User className="h-4 w-4 text-purple-500" />;
      // case "report": return <FileText className="h-4 w-4 text-orange-500" />;
      default: return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section - Page Title */}
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-lg">
            <TrendingUp className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-700">System Operational</span>
          </div>
        </div>

        {/* Right Section - Icons & User */}
        <div className="flex items-center space-x-4">
          {/* New Appointment Button */}
          <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg hover:shadow-lg transition-all duration-200">
            <Plus className="w-4 h-4" />
            New Appointment
          </button>

          {/* Search Bar */}
          <div className="hidden lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search patients, doctors, records..."
                className="w-64 pl-10 pr-4 py-2 border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              />
            </div>
          </div>

          {/* Help Button */}
          <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-colors duration-200">
            <HelpCircle className="h-5 w-5" />
          </button>

          {/* Messages */}
          <button className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-xl transition-colors duration-200 relative">
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-colors duration-200 relative"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                  <p className="text-sm text-gray-500">{unreadCount} unread messages</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-l-2 ${
                        notification.unread 
                          ? 'border-l-blue-500 bg-blue-50' 
                          : 'border-l-transparent'
                      }`}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {notification.text}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {notification.time}
                        </p>
                      </div>
                      {notification.unread && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-gray-100">
                  <button className="text-sm text-blue-500 hover:text-blue-700 font-medium w-full text-center py-2">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-xl transition-colors duration-200"
            >
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                alt="Admin Avatar"
                className="w-8 h-8 rounded-full border-2 border-gray-200"
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                      alt="Admin Avatar"
                      className="w-10 h-10 rounded-full border-2 border-gray-200"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Admin User</p>
                      <p className="text-sm text-gray-500">admin@medicare.ai</p>
                    </div>
                  </div>
                </div>
                
                <div className="py-2">
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg mx-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span>Profile Settings</span>
                  </button>
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg mx-2">
                    <Settings className="h-4 w-4 text-gray-400" />
                    <span>Account Settings</span>
                  </button>
                </div>

                <div className="border-t border-gray-100 pt-2">
                  <button
                    onClick={() => signOut({ callbackUrl: '/auth/admin/login' })}
                    className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg mx-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-gradient-to-r from-blue-50 to-teal-50 border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-gray-700">System: <strong className="text-green-600">Operational</strong></span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span className="text-gray-700">Users: <strong className="text-blue-600">1,247 online</strong></span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              <span className="text-gray-700">AI Reports: <strong className="text-purple-600">567 generated</strong></span>
            </div>
          </div>
          <div className="text-gray-600 flex items-center gap-2">
            <Activity className="h-3 w-3" />
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </header>
  );
}