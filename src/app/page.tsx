"use client";

import { 
  Stethoscope, 
  Sparkles, 
  Zap, 
  Video, 
  Shield, 
  Globe, 
  Clock, 
  ArrowRight, 
  Star, 
  Users, 
  CheckCircle,
  Heart,
  Activity,
  Calendar,
  FileText,
  MessageCircle,
  Bot,
  Ambulance,
  Pill,
  Microscope,
  Brain,
  Phone,
  MapPin,
  Mail,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-60 animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40 animate-float delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-white/80 backdrop-blur-md border-b border-blue-100 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  MediCare AI
                </span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-600 font-medium">24/7 Available</span>
                </div>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-1 bg-white/50 rounded-2xl p-2 border border-blue-100">
              {['Home', 'Services', 'Doctors', 'Departments', 'AI Tools', 'Contact'].map((item) => (
                <button key={item} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200">
                  {item}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4" />
                Emergency
              </button>
              <button 
                onClick={() => router.push('/auth/login')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105">
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 rounded-xl bg-blue-50 text-blue-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 bg-white rounded-2xl p-4 border border-blue-100 shadow-lg">
              <div className="grid gap-2">
                {['Home', 'Services', 'Doctors', 'Departments', 'AI Tools', 'Contact'].map((item) => (
                  <button key={item} className="px-4 py-3 rounded-xl text-left font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                    {item}
                  </button>
                ))}
                <div className="border-t border-blue-100 pt-4 mt-2">
                  <button 
                    onClick={() => router.push('/auth/login')}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-teal-500">
                    <Calendar className="w-4 h-4" />
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 pt-16 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div className="text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-green-200 px-6 py-3 rounded-2xl mb-8 shadow-sm">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-medium text-slate-700">Trusted by 50,000+ Patients</span>
              <Shield className="w-4 h-4 text-green-500" />
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-slate-800">Smart</span>
              <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Healthcare
              </span>
              <span className="text-slate-800">Powered by AI</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Experience the future of medical care with our intelligent hospital management system. 
              AI-powered diagnostics, real-time monitoring, and personalized treatment plans.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={() => router.push('/auth/login')}
                className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105">
                <Calendar className="w-5 h-5" />
                Book Appointment
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-lg font-medium text-blue-600 border-2 border-blue-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition-all duration-300">
                <Video className="w-5 h-5" />
                Video Consultation
              </button>
            </div>

            {/* Emergency Quick Action */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center">
                  <Ambulance className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-red-800 text-lg">Emergency Care</h3>
                  <p className="text-red-600 text-sm">24/7 emergency services available</p>
                </div>
                <button className="ml-auto px-6 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors">
                  Call Now
                </button>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image/Illustration */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl p-8 shadow-2xl shadow-blue-500/25">
              {/* Main Card */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Activity className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">AI Health Dashboard</h3>
                  <p className="text-slate-600">Real-time patient monitoring</p>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: 'Heart Rate', value: '72', unit: 'bpm', trend: 'normal' },
                    { label: 'Blood Press', value: '120/80', unit: 'mmHg', trend: 'normal' },
                    { label: 'Oxygen', value: '98', unit: '%', trend: 'good' },
                    { label: 'Temperature', value: '36.6', unit: '°C', trend: 'normal' }
                  ].map((stat, index) => (
                    <div key={index} className="bg-slate-50 rounded-xl p-4 text-center">
                      <div className="text-sm text-slate-600 mb-1">{stat.label}</div>
                      <div className="text-xl font-bold text-slate-800">{stat.value}</div>
                      <div className="text-xs text-slate-500">{stat.unit}</div>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors">
                  View Full Report
                </button>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <Brain className="w-4 h-4 text-blue-500" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <Microscope className="w-4 h-4 text-teal-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-slate-800">Comprehensive</span>
              <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Healthcare Solutions
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From AI-powered diagnostics to personalized treatment plans, we provide end-to-end healthcare services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Bot,
                title: "AI Diagnostics",
                description: "Advanced machine learning for accurate symptom analysis and early detection",
                features: ["Symptom Checker", "Risk Assessment", "Treatment Suggestions"],
                color: "blue"
              },
              {
                icon: Activity,
                title: "Health Monitoring",
                description: "Continuous tracking of vital signs with smart alert systems",
                features: ["Real-time Tracking", "Smart Alerts", "Progress Reports"],
                color: "teal"
              },
              {
                icon: FileText,
                title: "Digital Records",
                description: "Secure electronic health records accessible anytime, anywhere",
                features: ["Cloud Storage", "AI Insights", "Easy Sharing"],
                color: "green"
              },
              {
                icon: Video,
                title: "Telemedicine",
                description: "Virtual consultations with specialist doctors from your home",
                features: ["Video Calls", "Prescription", "Follow-ups"],
                color: "purple"
              },
              {
                icon: Pill,
                title: "Pharmacy",
                description: "Integrated pharmacy services with automated prescription handling",
                features: ["Online Orders", "Home Delivery", "Drug Interactions"],
                color: "orange"
              },
              {
                icon: Ambulance,
                title: "Emergency Care",
                description: "24/7 emergency services with rapid response teams",
                features: ["Quick Response", "ICU Facilities", "Ambulance"],
                color: "red"
              }
            ].map((feature, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 border-2 border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:scale-105">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-${feature.color}-50 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-8 h-8 text-${feature.color}-500`} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-800 mb-4">{feature.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{feature.description}</p>

                {/* Features List */}
                <ul className="space-y-3">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 bg-gradient-to-r from-blue-500 to-teal-500 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
            {[
              { number: "50,000+", label: "Happy Patients", icon: Users },
              { number: "200+", label: "Expert Doctors", icon: Stethoscope },
              { number: "24/7", label: "Emergency Care", icon: Clock },
              { number: "99.9%", label: "Accuracy Rate", icon: Shield }
            ].map((stat, index) => (
              <div key={index} className="text-white">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4 backdrop-blur-sm">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl p-12 border-2 border-blue-100">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                <span className="text-slate-800">Ready to Experience</span>
                <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  Better Healthcare?
                </span>
              </h2>
              
              <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                Join thousands of patients who trust us with their health. Book your appointment today and experience the future of medical care.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <button 
                  onClick={() => router.push('/auth/login')}
                  className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105">
                  Book Appointment Now
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
                <button className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-lg font-medium text-blue-600 border-2 border-blue-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition-all duration-300">
                  <Phone className="w-5 h-5" />
                  Call: (555) 123-HELP
                </button>
              </div>

              {/* Trust Badge */}
              <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
                <Shield className="w-4 h-4 text-green-500" />
                <span>HIPAA Compliant • 100% Secure • 24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-800 text-white pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">MediCare AI</span>
              </div>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Advanced AI-powered healthcare solutions for modern medical facilities and patients.
              </p>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">123 Healthcare Ave, Medical City</span>
              </div>
            </div>
            
            {/* Quick Links */}
            {[
              {
                title: "Services",
                links: ["AI Diagnostics", "Telemedicine", "Emergency Care", "Health Monitoring"]
              },
              {
                title: "Departments",
                links: ["Cardiology", "Neurology", "Pediatrics", "Surgery", "Dermatology"]
              },
              {
                title: "Support",
                links: ["Help Center", "Emergency", "Patient Portal", "Contact Us", "Feedback"]
              }
            ].map((column, index) => (
              <div key={index}>
                <h4 className="font-semibold text-white mb-6 text-lg">{column.title}</h4>
                <ul className="space-y-3">
                  {column.links.map((link, idx) => (
                    <li key={idx}>
                      <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>© 2024 MediCare AI Hospital System. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">HIPAA Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}