export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatTanggalIndonesia(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function normalizeWhatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("62")) {
    return digits;
  }
  return `62${digits}`;
}

export function buildWhatsappDonationUrl(params: {
  whatsappNumber: string;
  foundationName: string;
  programTitle: string;
  amount: number;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  donorName?: string;
  note?: string;
  receiptNumber?: string;
}): string {
  const wa = normalizeWhatsappNumber(params.whatsappNumber);
  const lines = [
    `Halo Pengurus ${params.foundationName}, saya ingin mengonfirmasi donasi.`,
    params.receiptNumber ? `• No. Catatan Ikrar: ${params.receiptNumber}` : null,
    `• Program Amanah: ${params.programTitle}`,
    `• Nominal Donasi: ${formatRupiah(params.amount)}`,
    `• Tujuan Transfer: ${params.bankName} (${params.accountNumber}) a.n. ${params.accountHolder}`,
    `• Nama Donatur: ${params.donorName?.trim() || "Hamba Allah"}`,
    params.note?.trim() ? `• Hajat / Doa: ${params.note.trim()}` : null,
  ].filter(Boolean);

  return `https://api.whatsapp.com/send/?phone=${wa}&text=${encodeURIComponent(
    lines.join("\n")
  )}&type=phone_number&app_absent=0`;
}
