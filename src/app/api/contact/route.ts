import { NextResponse } from "next/server";
import { createContactMessage } from "@/lib/repository";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      full_name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    if (!body.full_name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Nama lengkap, email, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    const created = await createContactMessage({
      full_name: body.full_name,
      email: body.email,
      subject: body.subject || "Informasi Program",
      message: body.message,
    });

    return NextResponse.json({ message: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal mengirim pesan." },
      { status: 500 }
    );
  }
}
