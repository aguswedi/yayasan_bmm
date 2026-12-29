import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteContactMessage,
  getAdminDashboardData,
  updateContactStatus,
} from "@/lib/repository";
import type { ContactStatus } from "@/types/database";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getAdminDashboardData();
  return NextResponse.json({ messages: data.messages });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as { id: string; status: ContactStatus };
    const updated = await updateContactStatus(body.id, body.status);
    return NextResponse.json({ message: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal memperbarui pesan." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID diperlukan." }, { status: 400 });
    }
    await deleteContactMessage(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menghapus pesan." },
      { status: 500 }
    );
  }
}
