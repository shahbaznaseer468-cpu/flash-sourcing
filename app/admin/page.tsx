"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import type { CategoryConfig, ProductItem, SiteSettings } from "@/lib/catalog";

type AdminDataResponse = {
  ok: boolean;
  tablesReady: boolean;
  fromDatabase: boolean;
  categories: CategoryConfig[];
  settings: SiteSettings;
};

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [tab, setTab] = useState<"products" | "categories" | "settings">("products");
  const [tablesReady, setTablesReady] = useState(true);
  const [fromDatabase, setFromDatabase] = useState(false);
  const [categories, setCategories] = useState<CategoryConfig[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // Selected category for products tab
  const [selectedCatSlug, setSelectedCatSlug] = useState("clothes");

  // New / Edit Product form
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [prodName, setProdName] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodImage, setProdImage] = useState("");

  // New / Edit Category form
  const [editingCatSlug, setEditingCatSlug] = useState<string | null>(null);
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catTagline, setCatTagline] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [catImage, setCatImage] = useState("");

  async function loadData() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/data", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as AdminDataResponse;
      if (data.ok) {
        setTablesReady(data.tablesReady);
        setFromDatabase(data.fromDatabase);
        setCategories(data.categories);
        setSettings(data.settings);
        if (data.categories.length > 0 && !data.categories.some((c) => c.slug === selectedCatSlug)) {
          setSelectedCatSlug(data.categories[0].slug);
        }
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetch("/api/admin/auth", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { authenticated: boolean }) => {
        setAuthenticated(d.authenticated);
        setAuthChecked(true);
        if (d.authenticated) {
          loadData();
        }
      })
      .catch(() => setAuthChecked(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword("");
      loadData();
    } else {
      const data = (await res.json()) as { error?: string };
      setAuthError(data.error || "Invalid password");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    setAuthenticated(false);
  }

  async function handleSeed() {
    setSaving(true);
    setStatusMsg(null);
    const res = await fetch("/api/admin/seed", { method: "POST" });
    const data = (await res.json()) as { ok: boolean; error?: string };
    setSaving(false);
    if (data.ok) {
      setStatusMsg({ type: "ok", text: "Default categories & products synced to database!" });
      loadData();
    } else {
      setStatusMsg({ type: "err", text: data.error || "Seed failed" });
    }
  }

  async function handleImageUpload(file: File, target: "product" | "category") {
    setUploading(true);
    setStatusMsg(null);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = (await res.json()) as { ok: boolean; url?: string; error?: string };
    setUploading(false);
    if (data.ok && data.url) {
      if (target === "product") setProdImage(data.url);
      else setCatImage(data.url);
      setStatusMsg({ type: "ok", text: "Image uploaded successfully!" });
    } else {
      setStatusMsg({ type: "err", text: data.error || "Upload failed" });
    }
  }

  async function mutate(
    type: "settings" | "category" | "product",
    action: "create" | "update" | "delete",
    payload: Record<string, unknown>,
    successText: string
  ) {
    setSaving(true);
    setStatusMsg(null);
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, action, payload }),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    setSaving(false);
    if (data.ok) {
      setStatusMsg({ type: "ok", text: successText });
      loadData();
      return true;
    } else {
      setStatusMsg({ type: "err", text: data.error || "Action failed" });
      return false;
    }
  }

  async function handleSaveProduct(e: FormEvent) {
    e.preventDefault();
    const ok = await mutate(
      "product",
      editingProductId ? "update" : "create",
      {
        id: editingProductId,
        categorySlug: selectedCatSlug,
        name: prodName,
        description: prodDesc,
        image: prodImage,
      },
      editingProductId ? "Product updated!" : "Product added!"
    );
    if (ok) {
      setEditingProductId(null);
      setProdName("");
      setProdDesc("");
      setProdImage("");
    }
  }

  async function handleSaveCategory(e: FormEvent) {
    e.preventDefault();
    const ok = await mutate(
      "category",
      editingCatSlug ? "update" : "create",
      {
        slug: editingCatSlug || catSlug || catName,
        name: catName,
        shortName: catName,
        serviceName: catName,
        shortTagline: catTagline,
        description: catDesc,
        image: catImage,
      },
      editingCatSlug ? "Category updated!" : "Category added!"
    );
    if (ok) {
      setEditingCatSlug(null);
      setCatName("");
      setCatSlug("");
      setCatTagline("");
      setCatDesc("");
      setCatImage("");
    }
  }

  async function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    if (!settings) return;
    await mutate(
      "settings",
      "update",
      settings as unknown as Record<string, unknown>,
      "Contact & site settings saved!"
    );
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4 text-sm text-neutral-600">
        Loading admin panel...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Flash Sourcing" className="h-10 w-10 rounded-lg object-contain" />
            <div>
              <h1 className="text-lg font-black text-neutral-950">Admin Panel</h1>
              <p className="text-xs text-neutral-500">Flash Sourcing Content Manager</p>
            </div>
          </div>

          <label className="mt-6 block text-xs font-semibold text-neutral-700">
            Admin Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100"
            />
          </label>

          {authError && (
            <p className="mt-2 text-xs font-semibold text-red-700">{authError}</p>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-red-700 py-2.5 text-sm font-bold text-white transition hover:bg-red-800"
          >
            Sign In
          </button>

          <Link
            href="/"
            className="mt-4 block text-center text-xs font-semibold text-neutral-500 hover:text-red-700"
          >
            ← Back to Website
          </Link>
        </form>
      </div>
    );
  }

  const activeCat = categories.find((c) => c.slug === selectedCatSlug) ?? categories[0];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Logo" className="h-8 w-8 rounded-lg object-contain" />
            <div>
              <span className="block text-sm font-black">FLASH SOURCING ADMIN</span>
              <span className="block text-[11px] text-neutral-500">
                Manage categories, products, images &amp; contact info
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-bold text-neutral-700 hover:border-red-700 hover:text-red-700"
            >
              View Site ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-neutral-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Database Setup / Seed Notice */}
        {!tablesReady && (
          <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-6 text-amber-950 sm:p-5 sm:text-sm">
            <p className="font-extrabold">One-Time Database Setup Required</p>
            <p className="mt-1">
              Open your Supabase Dashboard → <strong>SQL Editor</strong> → paste the SQL from{" "}
              <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">supabase/schema.sql</code>{" "}
              and click <strong>Run</strong>. Then click the button below to load all 6 categories &amp; products.
            </p>
            <button
              type="button"
              onClick={handleSeed}
              disabled={saving}
              className="mt-3 rounded-lg bg-amber-900 px-4 py-2 text-xs font-bold text-white hover:bg-amber-800 disabled:opacity-50"
            >
              {saving ? "Syncing..." : "Initialize & Seed Database"}
            </button>
          </div>
        )}

        {tablesReady && !fromDatabase && (
          <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-xs leading-6 text-blue-950 sm:p-5 sm:text-sm">
            <p className="font-extrabold">Database tables are ready — click to import default catalog</p>
            <p className="mt-1">
              Import the 6 default categories (including Perfumes), 24 products, and contact info into Supabase so you can edit them here.
            </p>
            <button
              type="button"
              onClick={handleSeed}
              disabled={saving}
              className="mt-3 rounded-lg bg-blue-700 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800 disabled:opacity-50"
            >
              {saving ? "Importing..." : "Seed Default Categories & Products"}
            </button>
          </div>
        )}

        {statusMsg && (
          <div
            className={`mb-5 rounded-xl border px-4 py-3 text-xs font-semibold sm:text-sm ${
              statusMsg.type === "ok"
                ? "border-green-200 bg-green-50 text-green-900"
                : "border-red-200 bg-red-50 text-red-900"
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto border-b border-neutral-200 pb-3">
          {(
            [
              ["products", "Products"],
              ["categories", "Categories"],
              ["settings", "Contact & Site Settings"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                tab === key
                  ? "bg-red-700 text-white"
                  : "bg-white text-neutral-700 border border-neutral-200 hover:border-red-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading && !settings ? (
          <p className="text-sm text-neutral-500">Loading data...</p>
        ) : null}

        {/* TAB 1: PRODUCTS */}
        {tab === "products" && (
          <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <form
              onSubmit={handleSaveProduct}
              className="space-y-4 self-start rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-base font-extrabold">
                {editingProductId ? "Edit Product" : "Add New Product"}
              </h2>

              <label className="block text-xs font-semibold">
                Category
                <select
                  value={selectedCatSlug}
                  onChange={(e) => setSelectedCatSlug(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.shortName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold">
                Product Name *
                <input
                  required
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  placeholder="e.g. Luxury Glass Perfume Bottle"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-xs font-semibold">
                Short Details *
                <textarea
                  required
                  rows={3}
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  placeholder="Short description, sizes, materials..."
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>

              <div className="space-y-2">
                <label className="block text-xs font-semibold">
                  Product Image (Upload or paste URL) *
                  <input
                    required
                    value={prodImage}
                    onChange={(e) => setProdImage(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs font-bold text-neutral-800 hover:bg-neutral-100">
                  <span>{uploading ? "Uploading..." : "Upload Photo from Device"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f, "product");
                    }}
                  />
                </label>
                {prodImage && (
                  <img
                    src={prodImage}
                    alt="Preview"
                    className="h-28 w-full rounded-xl border border-neutral-200 object-cover"
                  />
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={saving || !fromDatabase}
                  className="rounded-lg bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-50"
                >
                  {saving ? "Saving..." : editingProductId ? "Update Product" : "Add Product"}
                </button>
                {editingProductId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setProdName("");
                      setProdDesc("");
                      setProdImage("");
                    }}
                    className="rounded-lg border border-neutral-300 px-4 py-2 text-xs font-bold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Product List */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold">
                  {activeCat?.shortName || "Category"} Products ({activeCat?.products.length || 0})
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => setSelectedCatSlug(c.slug)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        c.slug === selectedCatSlug
                          ? "bg-neutral-900 text-white"
                          : "border border-neutral-200 bg-white text-neutral-700"
                      }`}
                    >
                      {c.shortName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {(activeCat?.products || []).map((p: ProductItem) => (
                  <div
                    key={`${p.id ?? p.name}`}
                    className="flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-32 w-full bg-neutral-100 object-cover"
                    />
                    <div className="flex flex-1 flex-col p-3.5">
                      <h3 className="text-sm font-extrabold">{p.name}</h3>
                      <p className="mt-1 flex-1 text-xs text-neutral-600 line-clamp-2">
                        {p.description}
                      </p>
                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          disabled={!p.id}
                          onClick={() => {
                            setEditingProductId(p.id ?? null);
                            setProdName(p.name);
                            setProdDesc(p.description);
                            setProdImage(p.image);
                          }}
                          className="rounded-md border border-neutral-300 px-2.5 py-1 text-xs font-bold hover:border-red-700 disabled:opacity-40"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={!p.id || saving}
                          onClick={() => {
                            if (p.id && confirm(`Delete "${p.name}"?`)) {
                              mutate("product", "delete", { id: p.id }, "Product deleted!");
                            }
                          }}
                          className="rounded-md border border-red-200 px-2.5 py-1 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-40"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CATEGORIES */}
        {tab === "categories" && (
          <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <form
              onSubmit={handleSaveCategory}
              className="space-y-4 self-start rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-base font-extrabold">
                {editingCatSlug ? `Edit Category (${editingCatSlug})` : "Add New Category"}
              </h2>

              <label className="block text-xs font-semibold">
                Category Name *
                <input
                  required
                  value={catName}
                  onChange={(e) => {
                    setCatName(e.target.value);
                    if (!editingCatSlug) {
                      setCatSlug(
                        e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "")
                      );
                    }
                  }}
                  placeholder="e.g. Watches & Jewelry"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>

              {!editingCatSlug && (
                <label className="block text-xs font-semibold">
                  URL Slug *
                  <input
                    required
                    value={catSlug}
                    onChange={(e) => setCatSlug(e.target.value)}
                    placeholder="e.g. watches"
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
              )}

              <label className="block text-xs font-semibold">
                Short Tagline
                <input
                  value={catTagline}
                  onChange={(e) => setCatTagline(e.target.value)}
                  placeholder="e.g. Luxury & everyday timepieces"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-xs font-semibold">
                Description *
                <textarea
                  required
                  rows={3}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Category page intro..."
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>

              <div className="space-y-2">
                <label className="block text-xs font-semibold">
                  Category Banner Image *
                  <input
                    required
                    value={catImage}
                    onChange={(e) => setCatImage(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs font-bold text-neutral-800 hover:bg-neutral-100">
                  <span>{uploading ? "Uploading..." : "Upload Photo from Device"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f, "category");
                    }}
                  />
                </label>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={saving || !fromDatabase}
                  className="rounded-lg bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-50"
                >
                  {saving ? "Saving..." : editingCatSlug ? "Update Category" : "Add Category"}
                </button>
                {editingCatSlug && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatSlug(null);
                      setCatName("");
                      setCatSlug("");
                      setCatTagline("");
                      setCatDesc("");
                      setCatImage("");
                    }}
                    className="rounded-lg border border-neutral-300 px-4 py-2 text-xs font-bold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map((c) => (
                <div
                  key={c.slug}
                  className="flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white"
                >
                  <img src={c.image} alt={c.name} className="h-28 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold">{c.shortName}</h3>
                      <span className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-[10px] text-neutral-600">
                        /{c.slug}
                      </span>
                    </div>
                    <p className="mt-1 flex-1 text-xs text-neutral-600 line-clamp-2">
                      {c.shortTagline || c.description}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        disabled={!fromDatabase}
                        onClick={() => {
                          setEditingCatSlug(c.slug);
                          setCatName(c.shortName);
                          setCatTagline(c.shortTagline);
                          setCatDesc(c.description);
                          setCatImage(c.image);
                        }}
                        className="rounded-md border border-neutral-300 px-2.5 py-1 text-xs font-bold hover:border-red-700 disabled:opacity-40"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={!fromDatabase || saving}
                        onClick={() => {
                          if (confirm(`Delete category "${c.shortName}" and all its products?`)) {
                            mutate("category", "delete", { slug: c.slug }, "Category deleted!");
                          }
                        }}
                        className="rounded-md border border-red-200 px-2.5 py-1 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-40"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CONTACT & SITE SETTINGS */}
        {tab === "settings" && settings && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-2xl space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <h2 className="text-base font-extrabold">Contact &amp; Site Settings</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-semibold">
                Phone Number
                <input
                  required
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs font-semibold">
                WhatsApp Number
                <input
                  required
                  value={settings.whatsapp}
                  onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold">
              Contact Email
              <input
                required
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-semibold">
              Office Address
              <input
                required
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-semibold">
              Google Map Location Query
              <input
                required
                value={settings.mapQuery}
                onChange={(e) => setSettings({ ...settings, mapQuery: e.target.value })}
                placeholder="e.g. Gulberg III, Lahore, Pakistan"
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-semibold">
                Company Name
                <input
                  required
                  value={settings.companyName}
                  onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs font-semibold">
                Tagline
                <input
                  required
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold">
              Top Announcement Bar
              <input
                required
                value={settings.announcement}
                onChange={(e) => setSettings({ ...settings, announcement: e.target.value })}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              />
            </label>

            <button
              type="submit"
              disabled={saving || !tablesReady}
              className="rounded-lg bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
