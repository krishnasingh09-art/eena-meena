"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  ScrollText,
  ShoppingBag,
  Tag,
  Upload,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { PRODUCTS } from "@/lib/data/products";
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_ORDERS,
  INVENTORY_LOCATIONS,
  SALES_LAST_14_DAYS,
} from "@/lib/data/admin-mock";
import { DEMO_COUPONS } from "@/lib/pricing";
import { formatINR, sanitizeSpreadsheetCell } from "@/lib/utils";
import type { AdminRole } from "@/lib/types";

type AdminSection =
  | "dashboard"
  | "products"
  | "import"
  | "orders"
  | "inventory"
  | "coupons"
  | "audit";

interface ParsedImportRow {
  rowNum: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  costPrice: number;
  stock: number;
  status: "Valid" | "Warning" | "Error";
  note: string;
}

const ROLE_ACCESS: Record<AdminRole, AdminSection[]> = {
  admin: ["dashboard", "products", "import", "orders", "inventory", "coupons", "audit"],
  catalog_manager: ["dashboard", "products", "import", "inventory"],
  store_staff: ["dashboard", "orders", "inventory"],
};

export default function AdminDashboardPage() {
  const { adminSession, logoutAdmin, showToast } = useStore();
  const role: AdminRole = adminSession?.role || "admin";
  const allowedSections = ROLE_ACCESS[role];

  const [section, setSection] = useState<AdminSection>("dashboard");
  const [productSearch, setProductSearch] = useState("");
  const [importMode, setImportMode] = useState<"add" | "update">("update");
  const [importRows, setImportRows] = useState<ParsedImportRow[]>([]);
  const [importSummary, setImportSummary] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }, [productSearch]);

  const lowStockItems = PRODUCTS.filter((p) => p.stock <= 5);
  const maxSales = Math.max(...SALES_LAST_14_DAYS.map((d) => d.amount));

  const handleDownloadTemplate = () => {
    const header =
      "sku,name,description,category,style,occasion,price,mrp,cost_price,gst_percent,hsn_code,stock,status\n";
    const sample =
      "EM-NCK-201,Zari Pearl Choker,Handcrafted bridal choker,necklaces,Kundan,Wedding,1999,3299,850,3,7117,12,active\n";
    const blob = new Blob([header + sample], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "eena-meena-products-template.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV template downloaded");
  };

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportSummary(null);
    if (!file.name.toLowerCase().endsWith(".csv")) {
      showToast("Please upload a .csv file (formula-safe parser).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("File exceeds 5 MB limit.");
      return;
    }

    const text = await file.text();
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0).slice(0, 2001);
    const parsed: ParsedImportRow[] = [];
    const existingSkus = new Set(PRODUCTS.map((p) => p.sku.toUpperCase()));

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(",").map(sanitizeSpreadsheetCell);
      const sku = cols[0] || "";
      const name = cols[1] || "";
      const category = cols[3] || "necklaces";
      const price = Number(cols[6] || 0);
      const costPrice = Number(cols[8] || 0);
      const stock = Number(cols[11] || 0);

      let status: ParsedImportRow["status"] = "Valid";
      let note = "Ready to import";

      if (!sku || !name || !Number.isFinite(price) || price <= 0) {
        status = "Error";
        note = "Missing SKU, name, or valid price";
      } else if (costPrice > price) {
        status = "Warning";
        note = "Selling price is below cost price";
      } else if (existingSkus.has(sku.toUpperCase()) && importMode === "add") {
        status = "Warning";
        note = "Duplicate SKU — will be skipped";
      }

      parsed.push({
        rowNum: i + 1,
        sku,
        name,
        category,
        price,
        costPrice,
        stock: Number.isFinite(stock) ? stock : 0,
        status,
        note,
      });
    }

    setImportRows(parsed);
  };

  const handleConfirmImport = () => {
    const valid = importRows.filter((r) => r.status === "Valid").length;
    const warnings = importRows.filter((r) => r.status === "Warning").length;
    const errors = importRows.filter((r) => r.status === "Error").length;
    setImportSummary(
      `Import preview complete (${importMode === "update" ? "Update by SKU" : "Add new only"}): ${valid} ready, ${warnings} warnings, ${errors} errors. Connect Neon DB to commit rows.`
    );
    showToast("Bulk import validated safely!");
  };

  const NAV_ITEMS: { id: AdminSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "import", label: "Bulk CSV Import", icon: FileSpreadsheet },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "inventory", label: "Inventory", icon: MapPin },
    { id: "coupons", label: "Coupons", icon: Tag },
    { id: "audit", label: "Audit Log", icon: ScrollText },
  ];

  return (
    <div className="flex min-h-screen bg-ivory text-ink">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-emerald-brand p-5 text-ivory lg:flex">
        <div className="mb-8">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-wide">
            Eena Meena
          </Link>
          <p className="text-[10px] tracking-[0.2em] text-gold-light uppercase">
            Atelier Admin · {role.replace("_", " ")}
          </p>
        </div>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.filter((item) => allowedSections.includes(item.id)).map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition ${
                  active ? "bg-ivory text-emerald-brand shadow-sm" : "text-ivory/80 hover:bg-emerald-soft/60 hover:text-ivory"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-6 space-y-2 border-t border-ivory/15 pt-4 text-xs">
          <Link href="/" className="flex items-center gap-2 text-ivory/80 hover:text-ivory">
            <ArrowLeft className="h-3.5 w-3.5" /> View Storefront
          </Link>
          <Link href="/admin/login" onClick={logoutAdmin} className="flex items-center gap-2 text-gold-light hover:text-ivory">
            <LogOut className="h-3.5 w-3.5" /> Switch Role / Sign Out
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white/95 px-5 py-3.5 backdrop-blur-sm">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-emerald-brand">
              {NAV_ITEMS.find((n) => n.id === section)?.label}
            </h1>
            <p className="text-[11px] text-muted">
              {adminSession ? `Signed in as ${adminSession.email} (${role})` : "Preview Mode — Full Admin View"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/login"
              className="rounded-full border border-line bg-ivory px-3.5 py-1.5 text-xs font-medium text-emerald-brand hover:border-gold"
            >
              Switch Role
            </Link>
            <Link
              href="/"
              className="rounded-full bg-emerald-brand px-4 py-1.5 text-xs font-medium text-ivory lg:hidden"
            >
              Store
            </Link>
          </div>

          {/* Mobile section tabs */}
          <div className="flex w-full gap-1.5 overflow-x-auto pb-1 lg:hidden scrollbar-hide">
            {NAV_ITEMS.filter((item) => allowedSections.includes(item.id)).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                  section === item.id ? "bg-emerald-brand text-ivory" : "bg-cream text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <main className="p-5 md:p-7">
          {/* DASHBOARD */}
          {section === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { label: "Today's Sales", value: formatINR(39200), sub: "+14% vs yesterday" },
                  { label: "Total Orders", value: "28", sub: "4 pending dispatch" },
                  { label: "Active SKUs", value: String(PRODUCTS.length), sub: "Across 10 categories" },
                  { label: "Low-Stock Alerts", value: String(lowStockItems.length), sub: "5 units or fewer" },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-2xl border border-line bg-white p-5">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted">{kpi.label}</p>
                    <p className="mt-2 font-serif text-3xl font-semibold text-emerald-brand">{kpi.value}</p>
                    <p className="mt-1 text-[11px] text-gold-dark">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* 14-Day Sales Chart */}
              <div className="rounded-2xl border border-line bg-white p-6">
                <h2 className="mb-4 font-serif text-2xl font-medium text-emerald-brand">
                  Sales (Last 14 Days)
                </h2>
                <div className="flex h-48 items-end gap-2">
                  {SALES_LAST_14_DAYS.map((d) => {
                    const pct = Math.max(12, Math.round((d.amount / maxSales) * 100));
                    return (
                      <div key={d.day} className="group flex flex-1 flex-col items-center gap-1.5">
                        <div className="relative flex w-full flex-1 items-end">
                          <div
                            title={`${d.day}: ${formatINR(d.amount)}`}
                            className="w-full rounded-t-md bg-emerald-brand/85 transition-colors group-hover:bg-gold"
                            style={{ height: `${pct}%` }}
                          />
                        </div>
                        <span className="hidden text-[10px] text-muted sm:block">{d.day.split(" ")[0]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Low Stock */}
              <div className="rounded-2xl border border-line bg-white p-6">
                <h2 className="mb-4 flex items-center gap-2 font-serif text-2xl font-medium text-emerald-brand">
                  <AlertTriangle className="h-5 w-5 text-gold-dark" /> Low-Stock Alerts
                </h2>
                <div className="divide-y divide-line">
                  {lowStockItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-2.5 text-xs">
                      <div>
                        <p className="font-medium text-ink">{item.name}</p>
                        <p className="text-muted">{item.sku} · {item.categoryLabel}</p>
                      </div>
                      <span className="rounded-full bg-blush-soft px-3 py-1 font-semibold text-rose-700">
                        {item.stock} left
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {section === "products" && (
            <div className="rounded-2xl border border-line bg-white p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <input
                  type="search"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search by name, SKU, or category..."
                  className="w-full max-w-sm rounded-full border border-line bg-ivory px-4 py-2 text-xs focus:border-emerald-brand focus:outline-none"
                />
                <span className="text-xs text-muted">{filteredProducts.length} products</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-line text-[11px] uppercase tracking-wider text-muted">
                    <tr>
                      <th className="py-2.5 pr-4">Product</th>
                      <th className="py-2.5 pr-4">SKU</th>
                      <th className="py-2.5 pr-4">Category</th>
                      <th className="py-2.5 pr-4">Price</th>
                      <th className="py-2.5 pr-4">Cost</th>
                      <th className="py-2.5 pr-4">Stock</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-cream/40">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="relative h-10 w-8 shrink-0 overflow-hidden rounded bg-cream">
                              <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
                            </div>
                            <span className="font-medium text-ink">{p.name}</span>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-muted">{p.sku}</td>
                        <td className="py-3 pr-4">{p.categoryLabel}</td>
                        <td className="py-3 pr-4 font-semibold text-emerald-brand">{formatINR(p.price)}</td>
                        <td className="py-3 pr-4 text-muted">{formatINR(p.costPrice)}</td>
                        <td className="py-3 pr-4">{p.stock}</td>
                        <td className="py-3">
                          <span className="rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-semibold text-emerald-brand uppercase">
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BULK IMPORT */}
          {section === "import" && (
            <div className="space-y-5 rounded-2xl border border-line bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-emerald-brand">
                    Safe Bulk CSV Product Import
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    Formula-injection protected: automatically strips leading <code>= + - @</code> characters. Max 5 MB / 2,000 rows.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadTemplate}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-brand px-4 py-2 text-xs font-medium text-emerald-brand hover:bg-cream"
                >
                  <Download className="h-3.5 w-3.5" /> Download Template
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-medium text-ink">Import mode:</span>
                <label className="flex items-center gap-1.5">
                  <input type="radio" checked={importMode === "update"} onChange={() => setImportMode("update")} className="accent-[#0F4C3A]" />
                  Update existing by SKU
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="radio" checked={importMode === "add"} onChange={() => setImportMode("add")} className="accent-[#0F4C3A]" />
                  Add new only
                </label>
              </div>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gold/60 bg-cream/50 px-6 py-10 text-center transition hover:bg-cream">
                <Upload className="h-7 w-7 text-emerald-brand" />
                <span className="mt-2 text-sm font-medium text-emerald-brand">Choose a .csv file to validate</span>
                <span className="mt-1 text-xs text-muted">Rows are previewed safely before saving</span>
                <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
              </label>

              {importRows.length > 0 && (
                <div className="space-y-4">
                  <div className="overflow-x-auto rounded-xl border border-line">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-cream text-[11px] uppercase text-muted">
                        <tr>
                          <th className="p-2.5">Row</th>
                          <th className="p-2.5">SKU</th>
                          <th className="p-2.5">Name</th>
                          <th className="p-2.5">Price</th>
                          <th className="p-2.5">Status</th>
                          <th className="p-2.5">Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {importRows.map((r) => (
                          <tr key={r.rowNum}>
                            <td className="p-2.5">{r.rowNum}</td>
                            <td className="p-2.5 font-medium">{r.sku}</td>
                            <td className="p-2.5">{r.name}</td>
                            <td className="p-2.5">{formatINR(r.price)}</td>
                            <td className="p-2.5">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  r.status === "Valid"
                                    ? "bg-cream text-emerald-brand"
                                    : r.status === "Warning"
                                    ? "bg-amber-50 text-amber-700"
                                    : "bg-rose-50 text-rose-700"
                                }`}
                              >
                                {r.status}
                              </span>
                            </td>
                            <td className="p-2.5 text-muted">{r.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <button
                    type="button"
                    onClick={handleConfirmImport}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-6 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase"
                  >
                    <CheckCircle2 className="h-4 w-4 text-gold-light" /> Confirm Safe Import
                  </button>
                </div>
              )}

              {importSummary && (
                <p className="rounded-xl bg-cream px-4 py-3 text-xs font-medium text-emerald-brand">
                  {importSummary}
                </p>
              )}
            </div>
          )}

          {/* ORDERS */}
          {section === "orders" && (
            <div className="rounded-2xl border border-line bg-white p-5">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-line text-[11px] uppercase text-muted">
                    <tr>
                      <th className="py-2.5 pr-4">Order</th>
                      <th className="py-2.5 pr-4">Customer</th>
                      <th className="py-2.5 pr-4">Channel</th>
                      <th className="py-2.5 pr-4">Payment</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60">
                    {INITIAL_ORDERS.map((o) => (
                      <tr key={o.id}>
                        <td className="py-3 pr-4 font-medium text-emerald-brand">{o.orderNumber}</td>
                        <td className="py-3 pr-4">{o.customerName}</td>
                        <td className="py-3 pr-4 capitalize">{o.channel} · {o.locationName}</td>
                        <td className="py-3 pr-4">{o.paymentMethod} ({o.paymentStatus})</td>
                        <td className="py-3 pr-4">
                          <span className="rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-semibold text-emerald-brand">
                            {o.status}
                          </span>
                        </td>
                        <td className="py-3 text-right font-semibold">{formatINR(o.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* INVENTORY */}
          {section === "inventory" && (
            <div className="grid gap-4 md:grid-cols-3">
              {INVENTORY_LOCATIONS.map((loc) => (
                <div key={loc.id} className="rounded-2xl border border-line bg-white p-5">
                  <span className="rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-semibold text-emerald-brand uppercase">
                    {loc.type}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ink">{loc.name}</h3>
                  <p className="mt-1 text-xs text-muted">{loc.address}</p>
                  <p className="mt-3 text-[11px] font-medium text-gold-dark">GSTIN: {loc.gstin}</p>
                </div>
              ))}
            </div>
          )}

          {/* COUPONS */}
          {section === "coupons" && (
            <div className="grid gap-4 md:grid-cols-2">
              {DEMO_COUPONS.map((c) => (
                <div key={c.code} className="rounded-2xl border border-line bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl font-semibold text-emerald-brand">{c.code}</span>
                    <span className="rounded-full bg-cream px-3 py-0.5 text-[10px] font-semibold text-emerald-brand">
                      {c.active ? "Active" : "Paused"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">{c.description}</p>
                  <p className="mt-3 text-[11px] text-ink">
                    Used {c.usedCount}/{c.totalLimit} · Expires {c.expiresAt}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* AUDIT LOG */}
          {section === "audit" && (
            <div className="space-y-3 rounded-2xl border border-line bg-white p-5">
              {INITIAL_AUDIT_LOGS.map((log) => (
                <div key={log.id} className="flex flex-wrap items-start justify-between gap-2 border-b border-line/60 pb-3 text-xs last:border-0">
                  <div>
                    <p className="font-medium text-ink">
                      <span className="rounded bg-cream px-1.5 py-0.5 text-[10px] font-semibold text-emerald-brand">
                        {log.action}
                      </span>{" "}
                      {log.summary}
                    </p>
                    <p className="mt-1 text-muted">
                      {log.actor} ({log.role}) · Entity: {log.entity}
                    </p>
                  </div>
                  <span className="text-[11px] text-muted">{log.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
