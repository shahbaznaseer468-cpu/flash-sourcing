import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteData, supabaseRest } from "@/lib/supabase";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const data = await getSiteData();
  const tableCheck = await supabaseRest<{ id: number }[]>("categories?select=id&limit=1");

  return NextResponse.json({
    ok: true,
    tablesReady: tableCheck.ok,
    ...data,
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      type: "settings" | "category" | "product";
      action: "create" | "update" | "delete";
      payload: Record<string, unknown>;
    };

    if (body.type === "settings" && body.action === "update") {
      const p = body.payload;
      const rawNumbers = Array.isArray(p.contactNumbers) ? p.contactNumbers : [];
      const contactNumbers = rawNumbers
        .map((item) => {
          const obj = item as { label?: unknown; number?: unknown; type?: unknown };
          const num = String(obj?.number || "").trim();
          const type =
            obj?.type === "phone" || obj?.type === "whatsapp" || obj?.type === "both"
              ? obj.type
              : "both";
          return {
            label: String(obj?.label || "").trim(),
            number: num,
            type,
          };
        })
        .filter((item) => item.number.length > 0);

      const rawEmails = Array.isArray(p.emails) ? p.emails : [];
      const contactEmails = rawEmails
        .map((e) => String(e || "").trim())
        .filter((e) => e.length > 0);

      const primaryPhone =
        contactNumbers.find((c) => c.type === "phone" || c.type === "both")?.number ||
        String(p.phone || "");
      const primaryWhatsapp =
        contactNumbers.find((c) => c.type === "whatsapp" || c.type === "both")?.number ||
        String(p.whatsapp || "");
      const primaryEmail = contactEmails[0] || String(p.email || "");

      const res = await supabaseRest("site_settings?on_conflict=id", {
        method: "POST",
        useSecret: true,
        prefer: "resolution=merge-duplicates",
        body: {
          id: 1,
          company_name: String(p.companyName || "FLASH SOURCING"),
          tagline: String(p.tagline || ""),
          announcement: String(p.announcement || ""),
          phone: primaryPhone,
          whatsapp: primaryWhatsapp,
          email: primaryEmail,
          contact_numbers: contactNumbers,
          contact_emails: contactEmails,
          address: String(p.address || ""),
          map_query: String(p.mapQuery || "Lahore,Pakistan"),
        },
      });
      if (!res.ok) {
        return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
      }
    } else if (body.type === "category") {
      const p = body.payload;
      if (body.action === "create") {
        const rawName = String(p.name || "").trim();
        const slug = String(p.slug || rawName)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        if (!slug || !rawName) {
          return NextResponse.json({ ok: false, error: "Category name & slug required" }, { status: 400 });
        }
        const res = await supabaseRest("categories", {
          method: "POST",
          useSecret: true,
          body: {
            slug,
            name: rawName,
            short_name: String(p.shortName || rawName),
            service_name: String(p.serviceName || rawName),
            eyebrow: String(p.eyebrow || `${rawName} sourcing`),
            short_tagline: String(p.shortTagline || ""),
            description: String(p.description || ""),
            image: String(p.image || ""),
            alt: String(p.alt || rawName),
            sourcing_note: String(
              p.sourcingNote ||
                "Share your specifications, target quantity, and destination requirements."
            ),
            sort_order: Number(p.sortOrder || 99),
          },
        });
        if (!res.ok) {
          return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
        }
      } else if (body.action === "update") {
        const slug = String(p.slug || "");
        const res = await supabaseRest(`categories?slug=eq.${encodeURIComponent(slug)}`, {
          method: "PATCH",
          useSecret: true,
          body: {
            name: String(p.name || ""),
            short_name: String(p.shortName || p.name || ""),
            service_name: String(p.serviceName || p.name || ""),
            eyebrow: String(p.eyebrow || ""),
            short_tagline: String(p.shortTagline || ""),
            description: String(p.description || ""),
            image: String(p.image || ""),
            sourcing_note: String(p.sourcingNote || ""),
          },
        });
        if (!res.ok) {
          return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
        }
      } else if (body.action === "delete") {
        const slug = String(p.slug || "");
        const res = await supabaseRest(`categories?slug=eq.${encodeURIComponent(slug)}`, {
          method: "DELETE",
          useSecret: true,
        });
        if (!res.ok) {
          return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
        }
      }
    } else if (body.type === "product") {
      const p = body.payload;
      if (body.action === "create") {
        const res = await supabaseRest("products", {
          method: "POST",
          useSecret: true,
          body: {
            category_slug: String(p.categorySlug || ""),
            name: String(p.name || ""),
            description: String(p.description || ""),
            image: String(p.image || ""),
            sort_order: Number(p.sortOrder || 99),
          },
        });
        if (!res.ok) {
          return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
        }
      } else if (body.action === "update") {
        const id = Number(p.id);
        const res = await supabaseRest(`products?id=eq.${id}`, {
          method: "PATCH",
          useSecret: true,
          body: {
            name: String(p.name || ""),
            description: String(p.description || ""),
            image: String(p.image || ""),
            category_slug: String(p.categorySlug || ""),
          },
        });
        if (!res.ok) {
          return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
        }
      } else if (body.action === "delete") {
        const id = Number(p.id);
        const res = await supabaseRest(`products?id=eq.${id}`, {
          method: "DELETE",
          useSecret: true,
        });
        if (!res.ok) {
          return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
        }
      }
    }

    revalidateTag("catalog", "max");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}
