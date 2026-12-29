import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAdminDashboardData } from "@/lib/repository";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    redirect("/login");
  }

  const data = await getAdminDashboardData();
  return <AdminDashboardClient initialData={data} sessionEmail={session.email} />;
}
