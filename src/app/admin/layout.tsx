// app/admin/layout.tsx
import type { Metadata } from "next";;
import AdminProviders from "../AdminProviders";
export const metadata: Metadata = {
  title: "LifeQuant Admin",
  description: "Admin dashboard for LifeQuant",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <AdminProviders>
      {children}
    </AdminProviders>

  );
}