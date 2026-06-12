import { useState } from "react";
import { Search, Filter, Laptop, Star, Clock, CheckCircle, SlidersHorizontal, X } from "lucide-react";

const allOffers = [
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
    specs: "Intel Core i7, 16GB RAM, 512GB SSD, 13.4\" OLED",
    stock: 8,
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
    specs: "Intel Core i7, 32GB RAM, 1TB SSD, 14\" IPS",
    stock: 5,
  },
  {
    id: 3,
    name: 'HP EliteBook 840 G10',
    store: "TechChain",
    originalPrice: 1299,
    memberPrice: 979,
    savings: 320,
    category: "Professional",
    badge: "Popular",
    daysLeft: 20,
    rating: 4.6,
    claimed: true,
    specs: "Intel Core i5, 16GB RAM, 512GB SSD, 14\" FHD",
    stock: 12,
  },
  {
    id: 4,
    name: "Apple MacBook Air M3",
    store: "TechChain",
    originalPrice: 1299,
    memberPrice: 1049,
    savings: 250,
    category: "Ultrabook",
    badge: "New",
    daysLeft: 30,
    rating: 4.9,
    claimed: false,
    specs: "Apple M3, 8GB RAM, 256GB SSD, 13.6\" Retina",
    stock: 3,
  },
  {
    id: 5,
    name: "ASUS ZenBook Pro 14",
    store: "TechChain",
    originalPrice: 1199,
    memberPrice: 899,
    savings: 300,
    category: "Creative",
    badge: "",
    daysLeft: 15,
    rating: 4.5,
    claimed: false,
    specs: "AMD Ryzen 7, 16GB RAM, 512GB SSD, 14\" OLED",
    stock: 7,
  },
  {
    id: 6,
    name: "Microsoft Surface Laptop 5",
    store: "TechChain",
    originalPrice: 1399,
    memberPrice: 1079,
    savings: 320,
    category: "Business",
    badge: "",
    daysLeft: 9,
    rating: 4.4,
    claimed: false,
    specs: "Intel Core i5, 16GB RAM, 512GB SSD, 13.5\" Touch",
    stock: 6,
  },
];

const categories = ["All", "Ultrabook", "Business", "Professional", "Creative"];

export function OffersPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("savings");
  const [showFilters, setShowFilters] = useState(false);
  const [claimedIds, setClaimedIds] = useState<number[]>([3]);
  const [maxPrice, setMaxPrice] = useState(2000);

  const filtered = allOffers
    .filter((o) => {
      const matchSearch =
        o.name.toLowerCase().includes(search.toLowerCase()) ||
        o.category.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory === "All" || o.category === selectedCategory;
      const matchPrice = o.memberPrice <= maxPrice;
      return matchSearch && matchCat && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === "savings") return b.savings - a.savings;
      if (sortBy === "price_asc") return a.memberPrice - b.memberPrice;
      if (sortBy === "price_desc") return b.memberPrice - a.memberPrice;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  function claimOffer(id: number) {
    setClaimedIds((prev) => [...prev, id]);
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
            PARTNER: TECHCHAIN
          </p>
          <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 26 }}>
            آفــر‌های موجــود
          </h1>
          <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
            {allOffers.length} exclusive deals for members — updated weekly
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span style={{ fontFamily: "Inter, sans-serif" }}>Offers active</span>
        </div>
      </div>

      {/* Search + filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search laptops…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            style={{ fontFamily: "Inter, sans-serif" }}
          />
          {search && (
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              onClick={() => setSearch("")}
            >
              <X size={14} />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 text-foreground"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <option value="savings">Most savings</option>
            <option value="price_asc">Price: low–high</option>
            <option value="price_desc">Price: high–low</option>
            <option value="rating">Top rated</option>
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-2.5 border rounded-lg text-sm transition-colors ${
              showFilters
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-foreground hover:bg-muted"
            }`}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <SlidersHorizontal size={15} />
            <span className="hidden sm:block">Filters</span>
          </button>
        </div>
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-2" style={{ fontFamily: "DM Mono, monospace" }}>
              MAX MEMBER PRICE — €{maxPrice.toLocaleString()}
            </p>
            <input
              type="range"
              min={500}
              max={2000}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>€500</span>
              <span>€2,000</span>
            </div>
          </div>
        </div>
      )}

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm transition-colors ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-foreground hover:bg-muted"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
        {filtered.length} OFFER{filtered.length !== 1 ? "S" : ""} FOUND
      </p>

      {/* Offers grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((offer) => {
          const isClaimed = claimedIds.includes(offer.id);
          const discountPct = Math.round(((offer.originalPrice - offer.memberPrice) / offer.originalPrice) * 100);

          return (
            <div
              key={offer.id}
              className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Image area */}
              <div
                className="h-40 flex items-center justify-center relative"
                style={{ background: "linear-gradient(135deg, #e8e4db, #d6d1c6)" }}
              >
                <Laptop size={52} className="text-primary/25" />
                <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                  <span
                    className="text-xs px-2 py-0.5 bg-accent text-white rounded"
                    style={{ fontFamily: "DM Mono, monospace" }}
                  >
                    -{discountPct}%
                  </span>
                  {offer.badge && (
                    <span
                      className="text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded"
                      style={{ fontFamily: "DM Mono, monospace" }}
                    >
                      {offer.badge}
                    </span>
                  )}
                </div>
                {offer.stock <= 5 && !isClaimed && (
                  <div className="absolute bottom-3 right-3">
                    <span className="text-xs bg-white/80 text-accent px-2 py-0.5 rounded" style={{ fontFamily: "DM Mono, monospace" }}>
                      {offer.stock} LEFT
                    </span>
                  </div>
                )}
                {isClaimed && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <span className="flex items-center gap-1.5 text-sm text-primary font-medium">
                      <CheckCircle size={16} className="text-green-600" />
                      Claimed
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5">
                <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
                  {offer.category.toUpperCase()}
                </p>
                <h3
                  className="text-foreground mb-1"
                  style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 16, lineHeight: 1.3 }}
                >
                  {offer.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
                  {offer.specs}
                </p>

                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p
                      className="text-2xl text-foreground"
                      style={{ fontFamily: "Lora, serif", fontWeight: 600 }}
                    >
                      €{offer.memberPrice.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground line-through">
                      €{offer.originalPrice.toLocaleString()} retail
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-accent" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600 }}>
                      €{offer.savings} off
                    </p>
                    <div className="flex items-center gap-1 justify-end mt-0.5">
                      <Star size={12} className="text-amber-500 fill-amber-500" />
                      <span className="text-xs text-muted-foreground">{offer.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={12} />
                    {offer.daysLeft} days left
                  </span>
                  <button
                    disabled={isClaimed}
                    onClick={() => claimOffer(offer.id)}
                    className={`text-sm px-4 py-1.5 rounded-lg transition-colors ${
                      isClaimed
                        ? "bg-muted text-muted-foreground cursor-default"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                    style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
                  >
                    {isClaimed ? "درخواست شده" : "درخواست خرید"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Laptop size={36} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
            No offers match your search.
          </p>
          <button
            onClick={() => { setSearch(""); setSelectedCategory("All"); setMaxPrice(2000); }}
            className="mt-3 text-sm text-accent hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
