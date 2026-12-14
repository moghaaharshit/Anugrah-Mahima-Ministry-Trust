import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";

export const metadata: Metadata = {
  title: "Admin panel",
  description: "Content manager for the Anugrah Mahima Ministry Trust website.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
