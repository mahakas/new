import type { Metadata } from "next";
import AdminThemeBoot from "@/components/admin/AdminThemeBoot";

export const metadata: Metadata = {
  title: "پنل مدیریت | درسیار",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminThemeBoot>{children}</AdminThemeBoot>;
}
