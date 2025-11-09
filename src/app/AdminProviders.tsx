"use client";

import { ReactNode } from "react";
import { SessionProvider, useSession } from "next-auth/react";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./components/ToastProvider";
import AdminSidebar from "./components/admin/AdminSidebar";
import AdminTopBar from "./components/admin/AdminTopBar";
import Loading from "./components/Loading";

interface AdminProvidersProps {
  children: ReactNode;
}

export default function AdminProviders({ children }: AdminProvidersProps) {
  return (
    <SessionProvider>
      <AuthProvider>
        <AdminLayout>{children}</AdminLayout>
        <ToastProvider />
      </AuthProvider>
    </SessionProvider>
  );
}

interface AdminLayoutProps {
  children: ReactNode;
}

function AdminLayout({ children }: AdminLayoutProps) {
  const { data: session, status } = useSession();
  
  const isLoading = status === "loading";

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminTopBar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4">
          {children}
        </main>
      </div>
    </div>
  );
}