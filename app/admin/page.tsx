import type { Metadata } from "next";
import { AdminDashboardPage } from '@/components';

export const metadata: Metadata = {
  title: "Dashboard Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Dashboard Admin Desa Nogosari</h1>
      <AdminDashboardPage />
    </>
  );
}
