import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  createGalleryItem,
  deleteGalleryItem,
  getAdminDashboardData,
  updateGalleryItem,
} from "@/lib/repository";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { GalleryCategory } from "@/types/database";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getAdminDashboardData();
  return NextResponse.json({ gallery: data.gallery });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let title = "";
    let category: GalleryCategory = "sosial";
    let description = "";
    let badgeText = "";
    let isFeatured = false;
    let imageUrl = "";

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      title = String(form.get("title") || "");
      category = (String(form.get("category") || "sosial") as GalleryCategory) || "sosial";
      description = String(form.get("description") || "");
      badgeText = String(form.get("badge_text") || "");
      isFeatured = String(form.get("is_featured")) === "true";
      imageUrl = String(form.get("image_url") || "");

      const file = form.get("file");
      if (file && file instanceof File && file.size > 0) {
        const ext = path.extname(file.name) || ".jpg";
        const filename = `upload-${Date.now()}-${crypto
          .randomBytes(3)
          .toString("hex")}${ext}`;
        const bytes = Buffer.from(await file.arrayBuffer());

        if (isSupabaseConfigured()) {
          const supabase = await createServerSupabaseClient();
          const { error: upErr } = await supabase.storage
            .from("dokumentasi")
            .upload(filename, bytes, { contentType: file.type || "image/jpeg" });
          if (upErr) throw new Error(upErr.message);
          const { data: pub } = supabase.storage
            .from("dokumentasi")
            .getPublicUrl(filename);
          imageUrl = pub.publicUrl;
        } else {
          const targetDir = path.join(
            process.cwd(),
            "public",
            "images",
            "dokumentasi"
          );
          await fs.mkdir(targetDir, { recursive: true });
          await fs.writeFile(path.join(targetDir, filename), bytes);
          imageUrl = `/images/dokumentasi/${filename}`;
        }
      }
    } else {
      const body = (await request.json()) as {
        title: string;
        category: GalleryCategory;
        description: string;
        image_url: string;
        badge_text?: string;
        is_featured?: boolean;
      };
      title = body.title;
      category = body.category;
      description = body.description;
      imageUrl = body.image_url;
      badgeText = body.badge_text || "";
      isFeatured = Boolean(body.is_featured);
    }

    if (!title.trim() || !imageUrl.trim()) {
      return NextResponse.json(
        { error: "Judul dan foto/URL gambar wajib diisi." },
        { status: 400 }
      );
    }

    const item = await createGalleryItem({
      title,
      category,
      description,
      image_url: imageUrl,
      badge_text: badgeText,
      is_featured: isFeatured,
    });
    revalidatePath("/");
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menambah dokumentasi." },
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
    const body = (await request.json()) as {
      id: string;
      title?: string;
      category?: GalleryCategory;
      description?: string;
      image_url?: string;
      badge_text?: string;
      is_featured?: boolean;
    };
    const { id, ...patch } = body;
    const item = await updateGalleryItem(id, patch);
    revalidatePath("/");
    return NextResponse.json({ item });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal memperbarui dokumentasi." },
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
    await deleteGalleryItem(id);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menghapus dokumentasi." },
      { status: 500 }
    );
  }
}
