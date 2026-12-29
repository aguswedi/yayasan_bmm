import { cookies } from "next/headers";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { PREVIEW_SESSION_COOKIE } from "@/lib/supabase/middleware";

export interface AdminAuthSession {
  authenticated: boolean;
  mode: "supabase" | "preview";
  email?: string;
}

export async function getAdminSession(): Promise<AdminAuthSession> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        return {
          authenticated: true,
          mode: "supabase",
          email: user.email ?? undefined,
        };
      }
      return { authenticated: false, mode: "supabase" };
    } catch {
      return { authenticated: false, mode: "supabase" };
    }
  }

  const cookieStore = await cookies();
  const hasPreview = cookieStore.get(PREVIEW_SESSION_COOKIE)?.value === "1";
  return {
    authenticated: hasPreview,
    mode: "preview",
    email: hasPreview ? "pengurus-pratinjau@yabima.local" : undefined,
  };
}
