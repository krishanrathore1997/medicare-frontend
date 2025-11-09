"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { showToast } from "../../lib/toast";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaEnvelope, FaLock } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      showToast.error("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        showToast.error(result.error);
      } else if (result?.ok) {
        showToast.success("Login successful!");
        window.location.href = "/dashboard";
      }
    } catch (error: any) {
      showToast.error(error?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: string) => {
    setSocialLoading(provider);
    try {
      await signIn(provider, { callbackUrl: "/dashboard" });
    } catch (error: any) {
      showToast.error(error?.message || "Something went wrong");
      setSocialLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-60 animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40 animate-float delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      </div>

      {/* Brand Logo */}
  <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8 z-20">
        <div className="flex items-center justify-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <FaLock className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              MediCare AI
            </span>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-600 font-medium">Secure Login</span>
            </div>
          </div>
        </div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-20">
        <div className="bg-white/90 backdrop-blur-lg py-10 px-8 shadow-2xl rounded-3xl sm:px-12 border border-blue-200">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Welcome Back!</h2>
            <p className="text-slate-600">Access your healthcare dashboard securely</p>
          </div>

          {/* Social Login Buttons */}
          <div className="mt-8">
            <div className="grid grid-cols-1 gap-3">
              <button
                onClick={() => handleSocialLogin("google")}
                disabled={!!socialLoading}
                className="group relative w-full inline-flex justify-center items-center py-3 px-4 border-2 border-blue-100 rounded-xl bg-white/50 backdrop-blur-sm text-sm font-medium text-slate-700 hover:bg-white hover:border-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-[1.02]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                <span className="relative flex items-center">
                  {socialLoading === "google" ? (
                    <AiOutlineLoading3Quarters className="w-5 h-5 mr-3 animate-spin text-blue-500" />
                  ) : (
                    <FcGoogle className="w-5 h-5 mr-3" />
                  )}
                  Continue with Google
                </span>
              </button>

              <button
                onClick={() => handleSocialLogin("github")}
                disabled={!!socialLoading}
                className="group relative w-full inline-flex justify-center items-center py-3 px-4 border-2 border-blue-100 rounded-xl bg-white/50 backdrop-blur-sm text-sm font-medium text-slate-700 hover:bg-white hover:border-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-[1.02]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                <span className="relative flex items-center">
                  {socialLoading === "github" ? (
                    <AiOutlineLoading3Quarters className="w-5 h-5 mr-3 animate-spin text-blue-500" />
                  ) : (
                    <FaGithub className="w-5 h-5 mr-3 text-gray-800" />
                  )}
                  Continue with GitHub
                </span>
              </button>
            </div>

            {/* Divider */}
            <div className="mt-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-gray-500 font-medium">Or continue with email</span>
              </div>
            </div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border-2 border-blue-100 rounded-xl bg-white/50 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-200 transition-all duration-200 placeholder-slate-400 text-slate-600"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border-2 border-blue-100 rounded-xl bg-white/50 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-200 transition-all duration-200 placeholder-slate-400 text-slate-600"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-500 focus:ring-2 focus:ring-blue-500 border-2 border-blue-200 rounded transition-colors duration-200"
                />
                <label htmlFor="remember-me" className="ml-2 text-slate-600 hover:text-slate-800 transition-colors duration-200">
                  Remember me
                </label>
              </div>
              <a href="#" className="font-medium text-blue-500 hover:text-blue-600 transition-colors duration-200">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center items-center py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-[1.02]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl"></span>
              <span className="relative flex items-center">
                {loading ? (
                  <>
                    <AiOutlineLoading3Quarters className="w-4 h-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </span>
            </button>
          </form>

          {/* Sign up link */}
          <div className="mt-8 text-center">
            <span className="text-slate-600">Don't have an account?</span>{' '}
            <button
              type="button"
              onClick={() => router.push('/auth/signup')}
              className="font-medium bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-teal-700 transition-all duration-200"
            >
              Create one now
            </button>
          </div>

          {/* Security Badge */}
          <div className="mt-8 pt-6 border-t border-blue-100">
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <svg className="w-4 h-4 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
              </svg>
              <span>Protected by industry-standard encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}