import { NextResponse } from "next/server";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { PREVIEW_SESSION_COOKIE } from "@/lib/supabase/middleware";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    if (isSupabaseConfigured()) {
      if (!body.email?.trim() || !body.password) {
        return NextResponse.json(
          { error: "Email dan kata sandi pengurus wajib diisi." },
          { status: 400 }
        );
      }
      const supabase = await createServerSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: body.email.trim(),
        password: body.password,
      });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 401 });
      }
      return NextResponse.json({ ok: true, mode: "supabase" });
    }

    const expected = process.env.ADMIN_PREVIEW_PASSWORD || "admin-yabima";
    if (body.password && body.password !== expected) {
      return NextResponse.json(
        { error: "Kata sandi pratinjau tidak sesuai." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ ok: true, mode: "preview" });
    response.cookies.set(PREVIEW_SESSION_COOKIE, "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal masuk." },
      { status: 500 }
    );
  }
}
