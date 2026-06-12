import { useState } from "react";
import { Plus, MoreHorizontal, Laptop, Coffee, Car, Zap, Tag, CheckCircle, XCircle, Edit2, Trash2, ExternalLink } from "lucide-react";

const initialPartners = [
  {
    id: 1,
    name: "سامسونگ چهارسو",
    category: "Technology",
    icon: Laptop,
    status: "active",
    contactName: "Erik Larsen",
    contactEmail: "erik.larsen@techchain.com",
    activeOffers: 6,
    totalClaims: 87,
    contractExpiry: "Dec 31, 2026",
    locations: 47,
    discount: "Up to 35%",
  },
  {
    id: 2,
    name: "بانک شهر",
    category: "Food & Beverage",
    icon: Coffee,
    status: "active",
    contactName: "Anna Müller",
    contactEmail: "anna@caferoast.com",
    activeOffers: 1,
    totalClaims: 212,
    contractExpiry: "Jun 30, 2026",
    locations: 12,
    discount: "20% + free Mondays",
  },
  {
    id: 3,
    name: "آزمایشگاه نیلو",
    category: "Transport",
    icon: Car,
    status: "active",
    contactName: "João Silva",
    contactEmail: "j.silva@movecity.pt",
    activeOffers: 2,
    totalClaims: 145,
    contractExpiry: "Dec 31, 2026",
    locations: null,
    discount: "30% monthly pass",
  },
  {
    id: 4,
    name: "فروشگاه رفاه",
    category: "Energy",
    icon: Zap,
    status: "expiring",
    contactName: "Lena Fischer",
    contactEmail: "lena@greenpower.eu",
    activeOffers: 1,
    totalClaims: 34,
    contractExpiry: "Jun 20, 2026",
    locations: null,
    discount: "€15/month off",
  },
  {
    id: 5,
    name: "فروشگاه کوروش",
    category: "Retail",
    icon: Tag,
    status: "inactive",
    contactName: "Marco Rossi",
    contactEmail: "m.rossi@stylehub.it",
    activeOffers: 0,
    totalClaims: 56,
    contractExpiry: "Jan 1, 2026",
    locations: 8,
    discount: "20% off",
  },
];

const statusConfig: Record<string, { label: string; class: string }> = {
  active: { label: "Active", class: "bg-green-100 text-green-700" },
  expiring: { label: "Expiring", class: "bg-amber-100 text-amber-700" },
  inactive: { label: "Inactive", class: "bg-muted text-muted-foreground" },
};

export function AdminPartners() {
  const [partners, setPartners] = useState(initialPartners);
  const [showAddModal, setShowAddModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState<number | null>(null);
  const [newPartner, setNewPartner] = useState({ name: "", category: "", contactName: "", contactEmail: "", discount: "" });

  function handleAdd() {
    if (!newPartner.name.trim()) return;
    setPartners((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newPartner.name,
        category: newPartner.category || "Other",
        icon: Tag,
        status: "active",
        contactName: newPartner.contactName,
        contactEmail: newPartner.contactEmail,
        activeOffers: 0,
        totalClaims: 0,
        contractExpiry: "—",
        locations: null,
        discount: newPartner.discount,
      },
    ]);
    setNewPartner({ name: "", category: "", contactName: "", contactEmail: "", discount: "" });
    setShowAddModal(false);
  }

  function toggleStatus(id: number) {
    setPartners((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === "active" ? "inactive" : "active" } : p
      )
    );
    setMenuOpen(null);
  }

  function removePartner(id: number) {
    setPartners((prev) => prev.filter((p) => p.id !== id));
    setMenuOpen(null);
  }

  return (
    <div className="space-y-6 max-w-6xl" onClick={() => setMenuOpen(null)}>
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
            {partners.filter((p) => p.status === "active").length} ACTIVE
          </p>
          <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 24 }}>شبکه همکاران</h1>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); setShowAddModal(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90 transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
        >
          <Plus size={15} />
          افــزودن همکــار
        </button>
      </div>

      {/* Partner cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {partners.map((partner) => {
          const Icon = partner.icon;
          const status = statusConfig[partner.status];
          return (
            <div key={partner.id} className="bg-card border border-border rounded-xl p-5 relative">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 15 }}>{partner.name}</h3>
                    <p className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
                      {partner.category.toUpperCase()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${status.class}`} style={{ fontFamily: "DM Mono, monospace" }}>
                    {status.label}
                  </span>
                  <div className="relative">
                    <button
                      onClick={(e) => { e.stopPropagation(); setMenuOpen(menuOpen === partner.id ? null : partner.id); }}
                      className="p-1 rounded hover:bg-muted transition-colors text-muted-foreground"
                    >
                      <MoreHorizontal size={15} />
                    </button>
                    {menuOpen === partner.id && (
                      <div className="absolute right-0 top-full mt-1 w-40 bg-card border border-border rounded-lg shadow-xl py-1 z-50" onClick={(e) => e.stopPropagation()}>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors">
                          <Edit2 size={13} />
                          Edit
                        </button>
                        <button
                          onClick={() => toggleStatus(partner.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors"
                        >
                          {partner.status === "active" ? <XCircle size={13} /> : <CheckCircle size={13} />}
                          {partner.status === "active" ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          onClick={() => removePartner(partner.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-muted transition-colors"
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-muted rounded-lg p-3">
                  <p className="text-lg text-foreground" style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>
                    {partner.activeOffers}
                  </p>
                  <p className="text-xs text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Active offers</p>
                </div>
                <div className="bg-muted rounded-lg p-3">
                  <p className="text-lg text-foreground" style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>
                    {partner.totalClaims}
                  </p>
                  <p className="text-xs text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Total claims</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-muted-foreground border-t border-border pt-3">
                <div className="flex justify-between">
                  <span style={{ fontFamily: "Inter, sans-serif" }}>Contact</span>
                  <span className="text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{partner.contactName}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ fontFamily: "Inter, sans-serif" }}>Discount</span>
                  <span className="text-accent" style={{ fontFamily: "DM Mono, monospace" }}>{partner.discount}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ fontFamily: "Inter, sans-serif" }}>Contract expiry</span>
                  <span
                    className={partner.status === "expiring" ? "text-amber-600" : "text-foreground"}
                    style={{ fontFamily: "DM Mono, monospace" }}
                  >
                    {partner.contractExpiry}
                  </span>
                </div>
                {partner.locations && (
                  <div className="flex justify-between">
                    <span style={{ fontFamily: "Inter, sans-serif" }}>Locations</span>
                    <span style={{ fontFamily: "DM Mono, monospace" }} className="text-foreground">{partner.locations}</span>
                  </div>
                )}
              </div>

              <button className="mt-3 flex items-center gap-1 text-xs text-primary hover:underline" style={{ fontFamily: "Inter, sans-serif" }}>
                <ExternalLink size={11} />
                {partner.contactEmail}
              </button>
            </div>
          );
        })}
      </div>

      {/* Add partner modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowAddModal(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div
            className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 20 }}>مشخصات فروشنــده</h2>
            {[
              { label: "نــام شــرکــت", key: "name", placeholder: " نام حقوقی" },
              { label: "Category", key: "حوزه فعالیت", placeholder: "مالی، سلامت، شتابدهنده شغلی، تخفیفات" },
              { label: "نام نمایــنده", key: "contactName", placeholder: "نام و نام خانوادگی" },
              { label: "مشخصات تمــاس", key: "contactEmail", placeholder: " تلفن همراه" },
              { label: "میزان تخفیــف", key: "discount", placeholder: "تا سقف 30درصد" },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
                  {field.label.toUpperCase()}
                </label>
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={(newPartner as any)[field.key]}
                  onChange={(e) => setNewPartner((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  style={{ fontFamily: "Inter, sans-serif" }}
                />
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90 transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
              >
                Add Partner
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
