import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAdminDashboardData, updateSettingsAndBanks } from "@/lib/repository";
import type { BankAccount, SiteSettings } from "@/types/database";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getAdminDashboardData();
  return NextResponse.json({
    settings: data.settings,
    bankAccounts: data.bankAccounts,
  });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      settings: Partial<SiteSettings>;
      bankAccounts?: BankAccount[];
    };
    const updated = await updateSettingsAndBanks(body.settings, body.bankAccounts);
    revalidatePath("/");
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal memperbarui pengaturan." },
      { status: 500 }
    );
  }
}
