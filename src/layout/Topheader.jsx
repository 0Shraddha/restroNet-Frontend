import React from 'react';
import { User, Menu, Bell } from 'lucide-react';

export default function TopHeader({ title = "" }) {
  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-100 animate-fade-in">
      <div className="flex justify-between items-center px-6 py-4">
        {/* Left side - Title */}
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden p-2.5 hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-100 hover:border-gray-200 hover:shadow-sm"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-gray-900">
              {title}
            </h1>
          </div>
        </div>

        {/* Right side - Actions & User Info */}
        <div className="flex items-center gap-3">
          {/* Notification Bell */}
          <button 
            className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-100 hover:border-gray-200 hover:shadow-sm group"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full ring-2 ring-white" />
          </button>

          {/* User Info Card */}
          <div className="flex items-center gap-3 bg-gray-50/80 rounded-xl px-4 py-2.5 border border-gray-100 hover:bg-gray-100/80 hover:border-gray-200 hover:shadow-sm transition-all duration-200 cursor-pointer group">
            <div className="hidden md:block text-right">
              <p className="font-semibold text-sm text-gray-900 group-hover:text-gray-900 transition-colors">
                {user?.username || "Guest"}
              </p>
              <p className="text-xs text-gray-500">
                {user?.email || "guest@example.com"}
              </p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl flex items-center justify-center ring-2 ring-orange-200/50 group-hover:ring-orange-300/50 transition-all duration-200">
              <User className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
