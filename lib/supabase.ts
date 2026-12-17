import { cacheLife, cacheTag } from "next/cache";
import {
  CATEGORIES,
  DEFAULT_SITE_SETTINGS,
  type CategoryConfig,
  type ProductItem,
  type SiteSettings,
} from "./catalog";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_PUB_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY || "";

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_PUB_KEY);
}

export function getSupabaseHeaders(useSecret = false): Record<string, string> {
  const key = useSecret && SUPABASE_SECRET_KEY ? SUPABASE_SECRET_KEY : SUPABASE_PUB_KEY;
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

export async function supabaseRest<T>(
  path: string,
  options: {
    method?: string;
    body?: unknown;
    useSecret?: boolean;
    prefer?: string;
  } = {}
): Promise<{ ok: boolean; status: number; data: T | null; error?: string }> {
  if (!SUPABASE_URL) {
    return { ok: false, status: 500, data: null, error: "Supabase URL not configured" };
  }

  const headers = getSupabaseHeaders(options.useSecret);
  if (options.prefer) {
    headers["Prefer"] = options.prefer;
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      method: options.method || "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });

    const text = await res.text();
    let parsed: T | null = null;
    try {
      parsed = text ? (JSON.parse(text) as T) : null;
    } catch {
      parsed = null;
    }

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        data: null,
        error: text || `HTTP ${res.status}`,
      };
    }

    return { ok: true, status: res.status, data: parsed };
  } catch (err) {
    return {
      ok: false,
      status: 500,
      data: null,
      error: err instanceof Error ? err.message : "Network error",
    };
  }
}

type DbCategoryRow = {
  id: number;
  slug: string;
  name: string;
  short_name: string;
  service_name: string;
  eyebrow: string;
  short_tagline: string;
  description: string;
  image: string;
  alt: string;
  sourcing_note: string;
  sort_order: number;
};

type DbProductRow = {
  id: number;
  category_slug: string;
  name: string;
  description: string;
  image: string;
  sort_order: number;
};

type DbSettingsRow = {
  id: number;
  company_name: string;
  tagline: string;
  announcement: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  map_query: string;
};

export async function getSiteData(): Promise<{
  categories: CategoryConfig[];
  settings: SiteSettings;
  fromDatabase: boolean;
}> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  if (!isSupabaseConfigured()) {
    return {
      categories: CATEGORIES,
      settings: DEFAULT_SITE_SETTINGS,
      fromDatabase: false,
    };
  }

  const [catRes, prodRes, setRes] = await Promise.all([
    supabaseRest<DbCategoryRow[]>("categories?select=*&order=sort_order.asc,id.asc"),
    supabaseRest<DbProductRow[]>("products?select=*&order=sort_order.asc,id.asc"),
    supabaseRest<DbSettingsRow[]>("site_settings?select=*&id=eq.1"),
  ]);

  const dbSettings = setRes.ok && setRes.data && setRes.data.length > 0 ? setRes.data[0] : null;
  const settings: SiteSettings = dbSettings
    ? {
        companyName: dbSettings.company_name || DEFAULT_SITE_SETTINGS.companyName,
        tagline: dbSettings.tagline || DEFAULT_SITE_SETTINGS.tagline,
        announcement: dbSettings.announcement || DEFAULT_SITE_SETTINGS.announcement,
        phone: dbSettings.phone || DEFAULT_SITE_SETTINGS.phone,
        whatsapp: dbSettings.whatsapp || DEFAULT_SITE_SETTINGS.whatsapp,
        email: dbSettings.email || DEFAULT_SITE_SETTINGS.email,
        address: dbSettings.address || DEFAULT_SITE_SETTINGS.address,
        mapQuery: dbSettings.map_query || DEFAULT_SITE_SETTINGS.mapQuery,
      }
    : DEFAULT_SITE_SETTINGS;

  if (!catRes.ok || !catRes.data || catRes.data.length === 0) {
    return {
      categories: CATEGORIES,
      settings,
      fromDatabase: false,
    };
  }

  const productsBySlug = new Map<string, ProductItem[]>();
  if (prodRes.ok && prodRes.data) {
    for (const p of prodRes.data) {
      const list = productsBySlug.get(p.category_slug) || [];
      list.push({
        id: p.id,
        name: p.name,
        description: p.description,
        image: p.image,
      });
      productsBySlug.set(p.category_slug, list);
    }
  }

  const categories: CategoryConfig[] = catRes.data.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    shortName: c.short_name,
    serviceName: c.service_name,
    eyebrow: c.eyebrow,
    shortTagline: c.short_tagline,
    description: c.description,
    image: c.image,
    alt: c.alt || c.name,
    sourcingNote: c.sourcing_note,
    products: productsBySlug.get(c.slug) || [],
  }));

  return {
    categories,
    settings,
    fromDatabase: true,
  };
}

export function formatWhatsAppUrl(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `https://wa.me/92${digits.slice(1)}`;
  }
  return `https://wa.me/${digits || "923229344312"}`;
}

export function formatTelUrl(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `tel:+92${digits.slice(1)}`;
  }
  return `tel:+${digits || "923229344312"}`;
}
