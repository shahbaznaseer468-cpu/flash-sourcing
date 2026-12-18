import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CATEGORIES, DEFAULT_SITE_SETTINGS } from "@/lib/catalog";
import { supabaseRest } from "@/lib/supabase";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY || "";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  // Ensure media bucket exists
  if (SUPABASE_URL && SUPABASE_SECRET_KEY) {
    await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_SECRET_KEY,
        Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: "media", name: "media", public: true }),
    });
  }

  // Upsert default site settings
  const settingsRes = await supabaseRest("site_settings?on_conflict=id", {
    method: "POST",
    useSecret: true,
    prefer: "resolution=merge-duplicates",
    body: {
      id: 1,
      company_name: DEFAULT_SITE_SETTINGS.companyName,
      tagline: DEFAULT_SITE_SETTINGS.tagline,
      announcement: DEFAULT_SITE_SETTINGS.announcement,
      phone: DEFAULT_SITE_SETTINGS.phone,
      whatsapp: DEFAULT_SITE_SETTINGS.whatsapp,
      email: DEFAULT_SITE_SETTINGS.email,
      contact_numbers: DEFAULT_SITE_SETTINGS.contactNumbers,
      contact_emails: DEFAULT_SITE_SETTINGS.emails,
      address: DEFAULT_SITE_SETTINGS.address,
      map_query: DEFAULT_SITE_SETTINGS.mapQuery,
    },
  });

  if (!settingsRes.ok) {
    return NextResponse.json(
      {
        ok: false,
        needsSchema: true,
        error:
          settingsRes.error ||
          "Database tables not found. Please run supabase/schema.sql in Supabase SQL Editor first.",
      },
      { status: 400 }
    );
  }

  // Upsert default categories
  const categoryRows = CATEGORIES.map((cat, idx) => ({
    slug: cat.slug,
    name: cat.name,
    short_name: cat.shortName,
    service_name: cat.serviceName,
    eyebrow: cat.eyebrow,
    short_tagline: cat.shortTagline,
    description: cat.description,
    image: cat.image,
    alt: cat.alt,
    sourcing_note: cat.sourcingNote,
    sort_order: idx + 1,
  }));

  const catRes = await supabaseRest("categories?on_conflict=slug", {
    method: "POST",
    useSecret: true,
    prefer: "resolution=merge-duplicates",
    body: categoryRows,
  });

  if (!catRes.ok) {
    return NextResponse.json(
      { ok: false, error: catRes.error || "Failed to seed categories" },
      { status: 500 }
    );
  }

  // Check existing products to avoid duplicates
  const existingProds = await supabaseRest<{ id: number }[]>("products?select=id&limit=1");
  if (existingProds.ok && (!existingProds.data || existingProds.data.length === 0)) {
    const productRows = CATEGORIES.flatMap((cat) =>
      cat.products.map((p, idx) => ({
        category_slug: cat.slug,
        name: p.name,
        description: p.description,
        image: p.image,
        sort_order: idx + 1,
      }))
    );

    const prodRes = await supabaseRest("products", {
      method: "POST",
      useSecret: true,
      body: productRows,
    });

    if (!prodRes.ok) {
      return NextResponse.json(
        { ok: false, error: prodRes.error || "Failed to seed products" },
        { status: 500 }
      );
    }
  }

  revalidateTag("catalog", "max");
  return NextResponse.json({ ok: true });
}
