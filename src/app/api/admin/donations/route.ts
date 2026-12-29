import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  createDonationRecord,
  deleteDonationRecord,
  getAdminDashboardData,
  updateDonationStatus,
} from "@/lib/repository";
import type { DonationStatus } from "@/types/database";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getAdminDashboardData();
  return NextResponse.json({ donations: data.donations });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      donor_name?: string;
      donor_phone?: string;
      program_slug?: string;
      program_title: string;
      bank_name: string;
      amount: number;
      note?: string;
      status?: DonationStatus;
    };
    const created = await createDonationRecord({
      ...body,
      status: body.status ?? "terverifikasi",
    });
    return NextResponse.json({ donation: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyimpan mutasi." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as { id: string; status: DonationStatus };
    const updated = await updateDonationStatus(body.id, body.status);
    return NextResponse.json({ donation: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal memperbarui status." },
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
    await deleteDonationRecord(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menghapus mutasi." },
      { status: 500 }
    );
  }
}
