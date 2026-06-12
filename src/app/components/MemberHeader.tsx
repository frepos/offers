import { useState } from "react";
import { Bell, ChevronDown, Menu, X, Laptop, Tag, Home, Users, LogOut } from "lucide-react";

const navItems = [
  { label: "صفحه اصلی", icon: Home, href: "#dashboard" },
  { label: "بستــه های مــن", icon: Tag, href: "#benefits" },
  { label: "آفــرهای مــوجــود", icon: Laptop, href: "#offers" },
  { label: "بررســی و دیدگــاه ها", icon: Users, href: "#community" },
];

interface MemberHeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export function MemberHeader({ activeSection, onNavigate }: MemberHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
            <span style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 14, color: "#fff" }}>B</span>
          </div>
          <div>
            <span style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em" }}>
              خدمات کارت اجتماعی
            </span>
            <span className="ml-2 text-xs text-primary-foreground/50 hidden sm:inline">  صفحــه کـاربــری</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const section = item.href.replace("#", "");
            const active = activeSection === section;
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(section)}
                className={`flex items-center gap-2 px-3 py-2 rounded text-sm transition-colors ${
                  active
                    ? "bg-white/15 text-white"
                    : "text-primary-foreground/70 hover:text-white hover:bg-white/10"
                }`}
              >
                <item.icon size={15} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded hover:bg-white/10 transition-colors text-primary-foreground/70 hover:text-white">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 pl-2 pr-1 py-1 rounded hover:bg-white/10 transition-colors"
            >
              <div className="w-7 h-7 bg-accent/20 border border-accent/40 rounded-full flex items-center justify-center">
                <span style={{ fontFamily: "DM Mono, monospace", fontSize: 11, color: "#f5f3ef" }}>MJ</span>
              </div>
              <span className="text-sm text-primary-foreground/80 hidden sm:block">محمد محمدی - دانشجو</span>
              <ChevronDown size={14} className="text-primary-foreground/50" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full mt-1 w-44 bg-card text-card-foreground rounded-lg shadow-xl border border-border py-1 z-50">
                <div className="px-3 py-2 border-b border-border">
                  <p className="text-sm" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>Maria Johnson</p>
                  <p className="text-xs text-muted-foreground">Member #4821</p>
                </div>
                <button className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors flex items-center gap-2">
                  <LogOut size={14} />
                  Sign out
                </button>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden bg-primary border-t border-white/10 px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const section = item.href.replace("#", "");
            const active = activeSection === section;
            return (
              <button
                key={item.label}
                onClick={() => { onNavigate(section); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                  active ? "bg-white/15 text-white" : "text-primary-foreground/70 hover:text-white"
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
