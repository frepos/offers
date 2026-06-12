import { useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Tag,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  Menu,
  Bell,
  LogOut,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { id: "overview", label: "داشبـــورد", icon: LayoutDashboard },
  { id: "offers", label: "آفــرها", icon: Tag },
  { id: "partners", label: "فروشــندگــان", icon: Building2 },
  { id: "members", label: "اعضــاء", icon: Users },
  { id: "analytics", label: "تحلیــل", icon: BarChart3 },
  { id: "settings", label: "تنظیمــات", icon: Settings },
];

interface AdminShellProps {
  children: React.ReactNode;
  activeSection: string;
  onNavigate: (section: string) => void;
  onExitAdmin: () => void;
}

export function AdminShell({ children, activeSection, onNavigate, onExitAdmin }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar — desktop */}
      <aside
        className={`hidden md:flex flex-col border-r border-border bg-card transition-all duration-200 ${
          sidebarOpen ? "w-56" : "w-16"
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border flex-shrink-0">
          {sidebarOpen && (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center">
                <span style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 13, color: "#f5f3ef" }}>B</span>
              </div>
              <div>
                <p style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 14 }}>پنــل مــدیــریــتی</p>
                <p className="text-muted-foreground" style={{ fontFamily: "DM Mono, monospace", fontSize: 10 }}>ADMIN</p>
              </div>
            </div>
          )}
          {!sidebarOpen && (
            <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center mx-auto">
              <span style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 13, color: "#f5f3ef" }}>B</span>
            </div>
          )}
          {sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={!sidebarOpen ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <item.icon size={16} className="flex-shrink-0" />
                {sidebarOpen && (
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: active ? 500 : 400 }}>
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Collapse toggle when closed */}
        {!sidebarOpen && (
          <div className="pb-4 px-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="w-full flex items-center justify-center py-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
            >
              <Menu size={16} />
            </button>
          </div>
        )}

        {/* Exit admin */}
        {sidebarOpen && (
          <div className="p-3 border-t border-border">
            <button
              onClick={onExitAdmin}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <ChevronLeft size={15} />
              <span style={{ fontFamily: "Inter, sans-serif" }}>Member View</span>
            </button>
          </div>
        )}
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-56 bg-card border-r border-border flex flex-col">
            <div className="h-16 flex items-center justify-between px-4 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center">
                  <span style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 13, color: "#f5f3ef" }}>B</span>
                </div>
                <div>
                  <p style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 14 }}>BenefitHub</p>
                  <p className="text-muted-foreground" style={{ fontFamily: "DM Mono, monospace", fontSize: 10 }}>ADMIN</p>
                </div>
              </div>
            </div>
            <nav className="flex-1 py-4 px-2 space-y-0.5">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { onNavigate(item.id); setMobileSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <item.icon size={16} />
                    <span style={{ fontFamily: "Inter, sans-serif" }}>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-3 border-t border-border">
              <button
                onClick={() => { onExitAdmin(); setMobileSidebarOpen(false); }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <ChevronLeft size={15} />
                <span>Member View</span>
              </button>
            </div>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileSidebarOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-border bg-card flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 rounded hover:bg-muted transition-colors"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu size={18} />
            </button>
            <div>
              <h2 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 16 }}>
                {navItems.find((n) => n.id === activeSection)?.label ?? "Admin"}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground relative">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full" />
            </button>
            <div className="flex items-center gap-2 pl-2">
              <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
                <span style={{ fontFamily: "DM Mono, monospace", fontSize: 11, color: "#f5f3ef" }}>SA</span>
              </div>
              <span className="hidden sm:block text-sm" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
                Super Admin
              </span>
              <ChevronDown size={14} className="text-muted-foreground" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
