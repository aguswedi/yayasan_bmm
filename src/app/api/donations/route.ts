import { NextResponse } from "next/server";
import { createDonationRecord } from "@/lib/repository";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      donor_name?: string;
      donor_phone?: string;
      program_slug?: string;
      program_title?: string;
      bank_name?: string;
      amount?: number;
      note?: string;
    };

    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount < 1000) {
      return NextResponse.json(
        { error: "Nominal donasi minimal Rp 1.000." },
        { status: 400 }
      );
    }

    if (!body.program_title || !body.bank_name) {
      return NextResponse.json(
        { error: "Program amanah dan bank tujuan wajib dipilih." },
        { status: 400 }
      );
    }

    const donation = await createDonationRecord({
      donor_name: body.donor_name,
      donor_phone: body.donor_phone,
      program_slug: body.program_slug,
      program_title: body.program_title,
      bank_name: body.bank_name,
      amount,
      note: body.note,
      status: "menunggu_verifikasi",
    });

    return NextResponse.json({ donation }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal mencatat donasi." },
      { status: 500 }
    );
  }
}
