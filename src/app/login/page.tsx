import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getPublicSiteData } from "@/lib/repository";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { LoginClient } from "@/app/login/LoginClient";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getAdminSession();
  if (session.authenticated) {
    redirect("/admin");
  }

  const siteData = await getPublicSiteData();

  return (
    <LoginClient
      supabaseConfigured={isSupabaseConfigured()}
      settings={siteData.settings}
      bankAccounts={siteData.bankAccounts}
    />
  );
}
