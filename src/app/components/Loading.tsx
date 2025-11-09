"use client";

import { Heart, Activity, Brain, Stethoscope, Shield } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
      {/* Main Loading Container */}
      <div className="text-center">
        {/* Animated Logo */}
        <div className="relative mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/30 mx-auto mb-4 animate-pulse">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-ping"></div>
        </div>

        {/* Loading Text */}
        <h2 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-4">
          MediCare AI
        </h2>
        <p className="text-slate-600 font-medium mb-8">Loading your healthcare experience...</p>

        {/* Pulse Animation */}
        <div className="flex justify-center items-center space-x-2 mb-8">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"
              style={{ animationDelay: `${index * 0.2}s` }}
            ></div>
          ))}
        </div>

        {/* Medical Icons Animation */}
        <div className="flex justify-center space-x-6 mb-8">
          <div className="animate-bounce">
            <Activity className="w-6 h-6 text-blue-500" />
          </div>
          <div className="animate-bounce" style={{ animationDelay: '0.1s' }}>
            <Brain className="w-6 h-6 text-teal-500" />
          </div>
          <div className="animate-bounce" style={{ animationDelay: '0.2s' }}>
            <Stethoscope className="w-6 h-6 text-green-500" />
          </div>
          <div className="animate-bounce" style={{ animationDelay: '0.3s' }}>
            <Shield className="w-6 h-6 text-purple-500" />
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-slate-200 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full animate-progress"></div>
        </div>

        {/* Security Message */}
        <p className="text-sm text-slate-500 mt-6 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-green-500" />
          Securely loading your medical data...
        </p>
      </div>

      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-28 h-28 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float delay-2000"></div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}