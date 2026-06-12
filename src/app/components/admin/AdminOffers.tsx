import { useState } from "react";
import { Plus, Search, MoreHorizontal, Laptop, Clock, Edit2, Trash2, Eye, EyeOff, X } from "lucide-react";

const initialOffers = [
  { id: 1, name: "Dell XPS 13 Plus", partner: "TechChain", category: "Ultrabook", memberPrice: 1099, originalPrice: 1499, daysLeft: 12, claims: 23, maxClaims: 50, status: "active", badge: "Top Pick" },
  { id: 2, name: "Lenovo ThinkPad X1 Carbon", partner: "TechChain", category: "Business", memberPrice: 1349, originalPrice: 1799, daysLeft: 7, claims: 18, maxClaims: 30, status: "active", badge: "Best Value" },
  { id: 3, name: "HP EliteBook 840 G10", partner: "TechChain", category: "Professional", memberPrice: 979, originalPrice: 1299, daysLeft: 20, claims: 30, maxClaims: 30, status: "active", badge: "Popular" },
  { id: 4, name: "Apple MacBook Air M3", partner: "TechChain", category: "Ultrabook", memberPrice: 1049, originalPrice: 1299, daysLeft: 30, claims: 7, maxClaims: 20, status: "active", badge: "New" },
  { id: 5, name: "ASUS ZenBook Pro 14", partner: "TechChain", category: "Creative", memberPrice: 899, originalPrice: 1199, daysLeft: 15, claims: 9, maxClaims: 25, status: "active", badge: "" },
  { id: 6, name: "Microsoft Surface Laptop 5", partner: "TechChain", category: "Business", memberPrice: 1079, originalPrice: 1399, daysLeft: 9, claims: 4, maxClaims: 20, status: "draft", badge: "" },
];

const statusConfig: Record<string, { label: string; class: string }> = {
  active: { label: "Active", class: "bg-green-100 text-green-700" },
  draft: { label: "Draft", class: "bg-muted text-muted-foreground" },
  paused: { label: "Paused", class: "bg-amber-100 text-amber-700" },
};

type Offer = typeof initialOffers[0];

const emptyOffer = {
  name: "", partner: "TechChain", category: "Ultrabook",
  memberPrice: 0, originalPrice: 0, daysLeft: 30,
  claims: 0, maxClaims: 50, status: "draft", badge: "",
};

export function AdminOffers() {
  const [offers, setOffers] = useState(initialOffers);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Partial<Offer>>(emptyOffer);
  const [editingId, setEditingId] = useState<number | null>(null);

  const filtered = offers.filter(
    (o) =>
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.partner.toLowerCase().includes(search.toLowerCase()) ||
      o.category.toLowerCase().includes(search.toLowerCase())
  );

  function openNew() {
    setEditingOffer(emptyOffer);
    setEditingId(null);
    setShowModal(true);
  }

  function openEdit(offer: Offer) {
    setEditingOffer({ ...offer });
    setEditingId(offer.id);
    setShowModal(true);
    setMenuOpen(null);
  }

  function saveOffer() {
    if (!editingOffer.name?.trim()) return;
    if (editingId !== null) {
      setOffers((prev) => prev.map((o) => (o.id === editingId ? { ...o, ...editingOffer } as Offer : o)));
    } else {
      setOffers((prev) => [...prev, { id: Date.now(), ...emptyOffer, ...editingOffer } as Offer]);
    }
    setShowModal(false);
  }

  function toggleStatus(id: number) {
    setOffers((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: o.status === "active" ? "paused" : "active" } : o
      )
    );
    setMenuOpen(null);
  }

  function deleteOffer(id: number) {
    setOffers((prev) => prev.filter((o) => o.id !== id));
    setMenuOpen(null);
  }

  return (
    <div className="space-y-5 max-w-6xl" onClick={() => setMenuOpen(null)}>
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
            {offers.filter((o) => o.status === "active").length} ACTIVE · {offers.filter((o) => o.status === "draft").length} DRAFT
          </p>
          <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 24 }}>لیست کلیه آفــرها</h1>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); openNew(); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90 transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
        >
          <Plus size={15} />
          افزودن آفــر جدیــد
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search offers…"
          className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          style={{ fontFamily: "Inter, sans-serif" }}
        />
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["Offer", "Partner", "Member Price", "Discount", "Claims", "Expires", "Status", ""].map((col) => (
                  <th
                    key={col}
                    className="text-left px-4 py-3 text-xs text-muted-foreground whitespace-nowrap"
                    style={{ fontFamily: "DM Mono, monospace" }}
                  >
                    {col.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((offer) => {
                const discountPct = Math.round(((offer.originalPrice - offer.memberPrice) / offer.originalPrice) * 100);
                const claimPct = Math.round((offer.claims / offer.maxClaims) * 100);
                const st = statusConfig[offer.status];
                return (
                  <tr key={offer.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center flex-shrink-0">
                          <Laptop size={14} className="text-primary" />
                        </div>
                        <div>
                          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }} className="text-foreground whitespace-nowrap">
                            {offer.name}
                          </p>
                          <p className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
                            {offer.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap" style={{ fontFamily: "Inter, sans-serif" }}>
                      {offer.partner}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>€{offer.memberPrice.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground line-through">€{offer.originalPrice.toLocaleString()}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-accent text-xs" style={{ fontFamily: "DM Mono, monospace", fontWeight: 500 }}>
                        -{discountPct}%
                      </span>
                    </td>
                    <td className="px-4 py-3 min-w-[120px]">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${Math.min(claimPct, 100)}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap" style={{ fontFamily: "DM Mono, monospace" }}>
                          {offer.claims}/{offer.maxClaims}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`flex items-center gap-1 text-xs ${offer.daysLeft <= 10 ? "text-accent" : "text-muted-foreground"}`} style={{ fontFamily: "DM Mono, monospace" }}>
                        <Clock size={11} />
                        {offer.daysLeft}d
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${st.class}`} style={{ fontFamily: "DM Mono, monospace" }}>
                        {st.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative flex justify-end">
                        <button
                          onClick={(e) => { e.stopPropagation(); setMenuOpen(menuOpen === offer.id ? null : offer.id); }}
                          className="p-1 rounded hover:bg-muted transition-colors text-muted-foreground"
                        >
                          <MoreHorizontal size={15} />
                        </button>
                        {menuOpen === offer.id && (
                          <div className="absolute right-0 top-full mt-1 w-40 bg-card border border-border rounded-lg shadow-xl py-1 z-50" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => openEdit(offer)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors"
                            >
                              <Edit2 size={13} /> Edit
                            </button>
                            <button
                              onClick={() => toggleStatus(offer.id)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors"
                            >
                              {offer.status === "active" ? <EyeOff size={13} /> : <Eye size={13} />}
                              {offer.status === "active" ? "Pause" : "Activate"}
                            </button>
                            <button
                              onClick={() => deleteOffer(offer.id)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-muted transition-colors"
                            >
                              <Trash2 size={13} /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
            No offers match your search.
          </div>
        )}
      </div>

      {/* Add/Edit modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div
            className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 20 }}>
                {editingId ? "Edit Offer" : "آفـر جــدیــد"}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-muted transition-colors text-muted-foreground">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-4">
              <Field label="Offer name" value={editingOffer.name ?? ""} onChange={(v) => setEditingOffer((p) => ({ ...p, name: v }))} placeholder="e.g. Dell XPS 13 Plus" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Member price (€)" value={String(editingOffer.memberPrice ?? "")} onChange={(v) => setEditingOffer((p) => ({ ...p, memberPrice: Number(v) }))} placeholder="999" type="number" />
                <Field label="Original price (€)" value={String(editingOffer.originalPrice ?? "")} onChange={(v) => setEditingOffer((p) => ({ ...p, originalPrice: Number(v) }))} placeholder="1299" type="number" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Max claims" value={String(editingOffer.maxClaims ?? "")} onChange={(v) => setEditingOffer((p) => ({ ...p, maxClaims: Number(v) }))} placeholder="50" type="number" />
                <Field label="Days active" value={String(editingOffer.daysLeft ?? "")} onChange={(v) => setEditingOffer((p) => ({ ...p, daysLeft: Number(v) }))} placeholder="30" type="number" />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>STATUS</label>
                <select
                  value={editingOffer.status ?? "draft"}
                  onChange={(e) => setEditingOffer((p) => ({ ...p, status: e.target.value }))}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="paused">Paused</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Cancel
              </button>
              <button
                onClick={saveOffer}
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90 transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
              >
                {editingId ? "Save Changes" : "Create Offer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <label className="block text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
        {label.toUpperCase()}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        style={{ fontFamily: "Inter, sans-serif" }}
      />
    </div>
  );
}
