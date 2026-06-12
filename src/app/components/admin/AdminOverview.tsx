import { Users, Tag, Building2, TrendingUp, ArrowUpRight, ArrowDownRight, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const claimsOverTime = [
  { month: "Jan", claims: 42, members: 980 },
  { month: "Feb", claims: 58, members: 1020 },
  { month: "Mar", claims: 71, members: 1085 },
  { month: "Apr", claims: 65, members: 1120 },
  { month: "May", claims: 93, members: 1190 },
  { month: "Jun", claims: 87, members: 1240 },
];

const offersByCategory = [
  { category: "سلامت", offers: 6, claims: 87 },
  { category: "بانکی", offers: 1, claims: 212 },
  { category: "تخفیفات", offers: 2, claims: 145 },
  { category: "شغلی", offers: 1, claims: 34 },
  { category: "خرید دستگاه", offers: 3, claims: 56 },
];

const recentActivity = [
  { id: 1, type: "claim", text: "درخواست محمد محمدی: Dell XPS 13 offer", time: "2m ago", icon: CheckCircle, color: "text-green-600" },
  { id: 2, type: "partner", text:" اعضای جدید هفته = 50 نفر", time: "3h ago", icon: Users, color: "text-blue-600" },
  { id: 4, type: "expiry", text: "آفر شهروند 14 روز دیگر منقضی می شود", time: "5h ago", icon: AlertCircle, color: "text-accent" },
  { id: 5, type: "claim", text: "نگار جیحونی از تخفیف کارت سلامت استفاده کرد", time: "6h ago", icon: CheckCircle, color: "text-green-600" },
  { id: 6, type: "partner", text: "یک تیم استارتآپی جدید پیشنهد گردید", time: "1d ago", icon: Building2, color: "text-primary" },
];

const kpis = [
  { label: "تعداد کل اعضاء", value: "1,240", change: "+50", positive: true, icon: Users },
  { label: "آفــرهای فعــال", value: "14", change: "+3", positive: true, icon: Tag },
  { label: "شبکــه همکاران", value: "5", change: "0", positive: null, icon: Building2 },
  { label: "درخواستهای این هفته", value: "87", change: "+6%", positive: true, icon: TrendingUp },
];

export function AdminOverview() {
  return (
    <div className="space-y-6 max-w-6xl">
      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <kpi.icon size={17} className="text-muted-foreground" />
              {kpi.positive !== null && (
                <span
                  className={`flex items-center gap-0.5 text-xs ${
                    kpi.positive ? "text-green-600" : "text-accent"
                  }`}
                  style={{ fontFamily: "DM Mono, monospace" }}
                >
                  {kpi.positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                  {kpi.change}
                </span>
              )}
            </div>
            <p style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 26 }}>{kpi.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>
              {kpi.label}
            </p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Claims chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
                LAST 6 MONTHS
              </p>
              <h3 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 16 }}>درخواست‌های اعضــاء</h3>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={claimsOverTime} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="claimsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1b2d4f" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1b2d4f" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="membersGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c8501a" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#c8501a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "DM Mono, monospace", fill: "#6b6558" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fontFamily: "DM Mono, monospace", fill: "#6b6558" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontFamily: "Inter, sans-serif", fontSize: 12, border: "1px solid var(--border)", borderRadius: 8, background: "#fff" }}
              />
              <Area type="monotone" dataKey="claims" stroke="#1b2d4f" strokeWidth={2} fill="url(#claimsGrad)" name="Claims" />
              <Area type="monotone" dataKey="members" stroke="#c8501a" strokeWidth={2} fill="url(#membersGrad)" name="Members" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-5 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-3 h-0.5 bg-primary inline-block rounded" />
              Claims
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-3 h-0.5 bg-accent inline-block rounded" />
              Members
            </span>
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 16 }}>آخرین فعالیت‌ها</h3>
            <Clock size={15} className="text-muted-foreground" />
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <activity.icon size={14} className={`${activity.color} flex-shrink-0 mt-0.5`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
                    {activity.text}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: "DM Mono, monospace" }}>
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Offers by category */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="mb-5">
          <p className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>PERFORMANCE</p>
          <h3 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 16 }}>درخواست‌ها به تفکیک موضوع</h3>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={offersByCategory} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
            <XAxis dataKey="category" tick={{ fontSize: 11, fontFamily: "DM Mono, monospace", fill: "#6b6558" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fontFamily: "DM Mono, monospace", fill: "#6b6558" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ fontFamily: "Inter, sans-serif", fontSize: 12, border: "1px solid var(--border)", borderRadius: 8 }}
            />
            <Bar dataKey="claims" fill="#1b2d4f" radius={[4, 4, 0, 0]} name="Claims" />
            <Bar dataKey="offers" fill="#e8e4db" radius={[4, 4, 0, 0]} name="Offers" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
