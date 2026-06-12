import { useState } from "react";
import { MemberHeader } from "./components/MemberHeader";
import { Dashboard } from "./components/Dashboard";
import { OffersPage } from "./components/OffersPage";
import { MyBenefits } from "./components/MyBenefits";
import { CommunityPage } from "./components/CommunityPage";
import { AdminShell } from "./components/admin/AdminShell";
import { AdminOverview } from "./components/admin/AdminOverview";
import { AdminOffers } from "./components/admin/AdminOffers";
import { AdminPartners } from "./components/admin/AdminPartners";
import { AdminMembers } from "./components/admin/AdminMembers";
import { Settings, BarChart3 } from "lucide-react";

function AdminSettings() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>CONFIGURATION</p>
        <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 24 }}>Settings</h1>
      </div>
      {[
        { label: "Organization name", value: "BenefitHub Association" },
        { label: "Member portal URL", value: "portal.benefithub.org" },
        { label: "Support email", value: "support@benefithub.org" },
      ].map((field) => (
        <div key={field.label} className="bg-card border border-border rounded-xl p-5">
          <label className="block text-xs text-muted-foreground mb-2" style={{ fontFamily: "DM Mono, monospace" }}>
            {field.label.toUpperCase()}
          </label>
          <input
            defaultValue={field.value}
            className="w-full px-3 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            style={{ fontFamily: "Inter, sans-serif" }}
          />
        </div>
      ))}
      <div className="bg-card border border-border rounded-xl p-5">
        <label className="block text-xs text-muted-foreground mb-2" style={{ fontFamily: "DM Mono, monospace" }}>
          CLAIM NOTIFICATION EMAIL
        </label>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            defaultChecked
            className="accent-primary w-4 h-4"
          />
          <span className="text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
            Send admin email when a member claims an offer
          </span>
        </div>
      </div>
      <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
        Save Settings
      </button>
    </div>
  );
}

function AdminAnalytics() {
  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>REPORTING</p>
        <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 24 }}>کنسول تحلیلی</h1>
        <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
          داشبورد تحلیلی و دستیار هوشمند
        </p>
      </div>
      <div className="bg-card border border-border rounded-xl p-10 text-center">
        <BarChart3 size={40} className="text-muted-foreground mx-auto mb-3" />
        <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
          نمودار های تحلیلی در نسخه بعد قرار خواهد گرفت
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [memberSection, setMemberSection] = useState("dashboard");
  const [adminSection, setAdminSection] = useState("overview");

  const memberContent = {
    dashboard: <Dashboard onNavigate={setMemberSection} />,
    benefits: <MyBenefits />,
    offers: <OffersPage />,
    community: <CommunityPage />,
  }[memberSection] ?? <Dashboard onNavigate={setMemberSection} />;

  const adminContent = {
    overview: <AdminOverview />,
    offers: <AdminOffers />,
    partners: <AdminPartners />,
    members: <AdminMembers />,
    analytics: <AdminAnalytics />,
    settings: <AdminSettings />,
  }[adminSection] ?? <AdminOverview />;

  if (isAdmin) {
    return (
      <AdminShell
        activeSection={adminSection}
        onNavigate={setAdminSection}
        onExitAdmin={() => setIsAdmin(false)}
      >
        {adminContent}
      </AdminShell>
    );
  }

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "Inter, sans-serif" }}>
      <MemberHeader activeSection={memberSection} onNavigate={setMemberSection} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {memberContent}
      </main>
      {/* Dev role switcher — remove before production */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsAdmin(true)}
          className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg text-xs shadow-lg hover:bg-muted transition-colors"
          style={{ fontFamily: "DM Mono, monospace" }}
        >
          <Settings size={13} />
          Switch to Admin View
        </button>
      </div>
    </div>
  );
}
