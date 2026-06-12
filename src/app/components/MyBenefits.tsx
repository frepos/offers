import { CheckCircle, Clock, Gift, Laptop, Tag, Coffee, Car, Zap } from "lucide-react";

const benefits = [
  {
    id: 1,
    category: "Technology",
    partner: "TechChain",
    title: "Laptop & Electronics Discounts",
    description: "Up to 35% off on laptops, tablets, and accessories at all TechChain locations.",
    icon: Laptop,
    status: "active",
    validUntil: "Dec 31, 2026",
    usedCount: 2,
    totalUses: 5,
    color: "#1b2d4f",
  },
  {
    id: 2,
    category: "Lifestyle",
    partner: "CaféRoast",
    title: "Coffee Shop Membership",
    description: "Free coffee every Monday, 20% off all orders throughout the week.",
    icon: Coffee,
    status: "active",
    validUntil: "Jun 30, 2026",
    usedCount: 18,
    totalUses: null,
    color: "#7c4a1e",
  },
  {
    id: 3,
    category: "Transport",
    partner: "MoveCity",
    title: "Commuter Travel Card",
    description: "30% off monthly public transport passes across the metro network.",
    icon: Car,
    status: "active",
    validUntil: "Dec 31, 2026",
    usedCount: 1,
    totalUses: 12,
    color: "#1f6b44",
  },
  {
    id: 4,
    category: "Energy",
    partner: "GreenPower",
    title: "Home Energy Discount",
    description: "€15/month off your electricity bill when you switch to GreenPower.",
    icon: Zap,
    status: "expiring",
    validUntil: "Jun 20, 2026",
    usedCount: 0,
    totalUses: 1,
    color: "#c8501a",
  },
  {
    id: 5,
    category: "Retail",
    partner: "StyleHub",
    title: "Clothing & Fashion 20% Off",
    description: "Exclusive member discount on full-price items at StyleHub online and in-store.",
    icon: Tag,
    status: "inactive",
    validUntil: "Jan 1, 2026",
    usedCount: 3,
    totalUses: null,
    color: "#717182",
  },
];

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  expiring: "bg-amber-100 text-amber-700",
  inactive: "bg-muted text-muted-foreground",
};

const statusLabels: Record<string, string> = {
  active: "فعــال",
  expiring: "در حال پــایــان",
  inactive: "منقضــی شــده",
};

export function MyBenefits() {
  const activeBenefits = benefits.filter((b) => b.status !== "inactive");
  const expiredBenefits = benefits.filter((b) => b.status === "inactive");

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
          MEMBER #4821
        </p>
        <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 26 }}>My Benefits</h1>
        <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
          خدماتــی که تا به حال استفاده کرده اید. — {activeBenefits.length} بسته فعال
        </p>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-4 text-center">
          <p className="text-2xl text-foreground" style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>
            {activeBenefits.length}
          </p>
          <p className="text-xs text-muted-foreground mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
            فعــال
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 text-center">
          <p className="text-2xl text-foreground" style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>
            {benefits.filter((b) => b.status === "expiring").length}
          </p>
          <p className="text-xs text-muted-foreground mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
            در حال پایان
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 text-center">
          <p className="text-2xl text-foreground" style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>
            {expiredBenefits.length}
          </p>
          <p className="text-xs text-muted-foreground mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
            منقضی شده
          </p>
        </div>
      </div>

      {/* Active benefits */}
      <section>
        <h2 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 18 }} className="mb-4">
          بستــه‌های فعــال مــن
        </h2>
        <div className="space-y-3">
          {activeBenefits.map((benefit) => (
            <BenefitRow key={benefit.id} benefit={benefit} />
          ))}
        </div>
      </section>

      {/* Expired */}
      {expiredBenefits.length > 0 && (
        <section>
          <h2 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 18 }} className="mb-4 text-muted-foreground">
            بستــه‌هـای منقضــی شــده
          </h2>
          <div className="space-y-3 opacity-60">
            {expiredBenefits.map((benefit) => (
              <BenefitRow key={benefit.id} benefit={benefit} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function BenefitRow({ benefit }: { benefit: typeof benefits[0] }) {
  const Icon = benefit.icon;
  const usagePercent = benefit.totalUses
    ? Math.round((benefit.usedCount / benefit.totalUses) * 100)
    : null;

  return (
    <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
      <div
        className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: benefit.color + "18" }}
      >
        <Icon size={20} style={{ color: benefit.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 mb-1">
          <div>
            <p className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
              {benefit.category.toUpperCase()} · {benefit.partner.toUpperCase()}
            </p>
            <h3 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 15 }}>{benefit.title}</h3>
          </div>
          <span
            className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full ${statusColors[benefit.status]}`}
            style={{ fontFamily: "DM Mono, monospace" }}
          >
            {statusLabels[benefit.status]}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
          {benefit.description}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1" style={{ fontFamily: "Inter, sans-serif" }}>
            <Clock size={11} />
            Valid until {benefit.validUntil}
          </span>
          {benefit.totalUses !== null ? (
            <div className="flex items-center gap-2">
              <span style={{ fontFamily: "DM Mono, monospace" }}>
                {benefit.usedCount}/{benefit.totalUses} uses
              </span>
              <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${usagePercent}%` }}
                />
              </div>
            </div>
          ) : (
            <span className="flex items-center gap-1" style={{ fontFamily: "DM Mono, monospace" }}>
              <CheckCircle size={11} className="text-green-500" />
              {benefit.usedCount} uses
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
