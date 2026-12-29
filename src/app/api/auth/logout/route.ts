import { NextResponse } from "next/server";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { PREVIEW_SESSION_COOKIE } from "@/lib/supabase/middleware";

export async function POST() {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      await supabase.auth.signOut();
    } catch {
      // Ignore signout error
    }
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(PREVIEW_SESSION_COOKIE);
  return response;
}
