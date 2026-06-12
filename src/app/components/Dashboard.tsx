import { Laptop, Tag, TrendingDown, Clock, ArrowRight, Star, CheckCircle } from "lucide-react";

const recentOffers = [
  {
    id: 1,
    name: "Dell XPS 13 Plus",
    store: "TechChain",
    originalPrice: 1499,
    memberPrice: 1099,
    savings: 400,
    category: "Ultrabook",
    badge: "Top Pick",
    daysLeft: 12,
    rating: 4.8,
    claimed: false,
  },
  {
    id: 2,
    name: "Lenovo ThinkPad X1 Carbon",
    store: "TechChain",
    originalPrice: 1799,
    memberPrice: 1349,
    savings: 450,
    category: "Business",
    badge: "Best Value",
    daysLeft: 7,
    rating: 4.7,
    claimed: false,
  },
  {
    id: 3,
    name: 'HP EliteBook 840 G10 14"',
    store: "TechChain",
    originalPrice: 1299,
    memberPrice: 979,
    savings: 320,
    category: "Professional",
    badge: "Popular",
    daysLeft: 20,
    rating: 4.6,
    claimed: true,
  },
];

const stats = [
  { label: "آفـرهای فعــال", value: "14", icon: Tag, color: "text-primary" },
  { label: "تخفیف تا بحال", value: "54.000.000", icon: TrendingDown, color: "text-accent" },
  { label: "آفــرهای گرفته شده", value: "8", icon: CheckCircle, color: "text-primary" },
  { label: "در حال انقضاء", value: "3", icon: Clock, color: "text-accent" },
];

interface DashboardProps {
  onNavigate: (section: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1b2d4f 0%, #243d69 60%, #1b2d4f 100%)" }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 70% 50%, #c8501a 0%, transparent 60%)",
          }}
        />
        <div className="relative px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-white/60 text-sm mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
              WELCOME BACK
            </p>
            <h1
              className="text-3xl sm:text-4xl text-white mb-2"
              style={{ fontFamily: "Lora, serif", fontWeight: 600, lineHeight: 1.2 }}
            >
              خوش آمدی، محمد محمدی.
            </h1>
            <p className="text-white/70 text-sm max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              شما 3 پیشنهاد جدید دارید
            </p>
          </div>
          <div className="flex-shrink-0">
            <button
              onClick={() => onNavigate("offers")}
              className="flex items-center gap-2 px-5 py-2.5 bg-accent text-white rounded-lg text-sm hover:bg-accent/90 transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
            >
              تمــامی آفــرها
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-start justify-between mb-3">
              <stat.icon size={18} className={stat.color} />
            </div>
            <p
              className="text-2xl text-foreground mb-0.5"
              style={{ fontFamily: "Lora, serif", fontWeight: 600 }}
            >
              {stat.value}
            </p>
            <p className="text-xs text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Featured offers */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 20 }}>
            آفــرهای لپ تــاپ مــوجــود
          </h2>
          <button
            onClick={() => onNavigate("offers")}
            className="text-sm text-accent hover:underline flex items-center gap-1"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            مشاهده همه <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recentOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </div>

      {/* Partner spotlight */}
      <div className="bg-card border border-border rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-14 h-14 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
          <Laptop size={24} className="text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
            PARTNER SPOTLIGHT
          </p>
          <h3 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 16 }} className="mb-1">
            TechChain — Exclusive Member Deals
          </h3>
          <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
            Our certified partner offers members up to 35% off on top laptop brands. In-store pickup and delivery available at all 47 locations nationwide.
          </p>
        </div>
        <button
          onClick={() => onNavigate("offers")}
          className="flex-shrink-0 px-4 py-2 border border-primary text-primary rounded-lg text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
        >
          جزییــات بیشــتر
        </button>
      </div>
    </div>
  );
}

export function OfferCard({ offer }: { offer: typeof recentOffers[0] }) {
  const discountPct = Math.round(((offer.originalPrice - offer.memberPrice) / offer.originalPrice) * 100);

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden group hover:shadow-md transition-shadow">
      <div
        className="h-36 flex items-center justify-center relative"
        style={{ background: "linear-gradient(135deg, #e8e4db, #d6d1c6)" }}
      >
        <Laptop size={48} className="text-primary/30" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className="text-xs px-2 py-0.5 bg-accent text-white rounded"
            style={{ fontFamily: "DM Mono, monospace" }}
          >
            -{discountPct}%
          </span>
          {offer.badge && (
            <span
              className="text-xs px-2 py-0.5 bg-primary text-white rounded"
              style={{ fontFamily: "DM Mono, monospace" }}
            >
              {offer.badge}
            </span>
          )}
        </div>
        {offer.claimed && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="flex items-center gap-1.5 text-sm text-primary font-medium">
              <CheckCircle size={16} className="text-green-600" />
              Claimed
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
          {offer.category.toUpperCase()} · {offer.store.toUpperCase()}
        </p>
        <h3
          className="text-foreground mb-3 leading-tight"
          style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 15 }}
        >
          {offer.name}
        </h3>

        <div className="flex items-end justify-between mb-3">
          <div>
            <p
              className="text-xl text-foreground"
              style={{ fontFamily: "Lora, serif", fontWeight: 600 }}
            >
              €{offer.memberPrice.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground line-through">
              €{offer.originalPrice.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-accent font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
              Save €{offer.savings}
            </p>
            <div className="flex items-center gap-1 justify-end">
              <Star size={11} className="text-amber-500 fill-amber-500" />
              <span className="text-xs text-muted-foreground">{offer.rating}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock size={12} />
            {offer.daysLeft}d left
          </span>
          <button
            disabled={offer.claimed}
            className={`text-xs px-3 py-1.5 rounded transition-colors ${
              offer.claimed
                ? "bg-muted text-muted-foreground cursor-default"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
          >
            {offer.claimed ? "خریده شد" : "درخواست خرید"}
          </button>
        </div>
      </div>
    </div>
  );
}
