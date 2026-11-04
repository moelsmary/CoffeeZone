import AdminOrdersView from "@/components/AdminOrdersView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Management — CoffeeZone",
  robots: "noindex, nofollow", // لا يظهر في Google أبداً
};

export default function ManagementPage() {
  return (
    <main className="min-h-screen bg-stone-950 py-10 px-4">
      <AdminOrdersView />
    </main>
  );
}
