import { useState } from "react";
import { Search, MoreHorizontal, UserCheck, UserX, Download, ChevronUp, ChevronDown, X } from "lucide-react";

const initialMembers = [
  { id: 1, name: "مریم میرزایی", email: "maria.j@email.com", memberNo: "4821", joined: "Mar 12, 2024", status: "active", claimsCount: 8, totalSaved: 1240, lastActivity: "Today" },
  { id: 2, name: "جواد بیگی", email: "t.braun@email.com", memberNo: "4719", joined: "Jan 5, 2024", status: "active", claimsCount: 5, totalSaved: 870, lastActivity: "Yesterday" },
  { id: 3, name: "پریسا شادمهر", email: "lucia.p@email.com", memberNo: "4655", joined: "Nov 20, 2023", status: "active", claimsCount: 12, totalSaved: 2150, lastActivity: "2d ago" },
  { id: 4, name: "Sven Hallberg", email: "sven.h@email.com", memberNo: "4502", joined: "Sep 3, 2023", status: "active", claimsCount: 3, totalSaved: 450, lastActivity: "1w ago" },
  { id: 5, name: "کیوان فلاح", email: "ana.k@email.com", memberNo: "4480", joined: "Aug 18, 2023", status: "suspended", claimsCount: 1, totalSaved: 120, lastActivity: "3w ago" },
  { id: 6, name: "شیرین خسروی", email: "p.dubois@email.com", memberNo: "4321", joined: "Jul 1, 2023", status: "active", claimsCount: 7, totalSaved: 980, lastActivity: "3d ago" },
  { id: 7, name: "سیده فاطمه علوی بادکوپه", email: "nadia.o@email.com", memberNo: "4278", joined: "Jun 15, 2023", status: "active", claimsCount: 9, totalSaved: 1550, lastActivity: "Today" },
  { id: 8, name: "مرتضی آقایی", email: "m.becker@email.com", memberNo: "4100", joined: "Apr 2, 2023", status: "inactive", claimsCount: 0, totalSaved: 0, lastActivity: "2mo ago" },
];

type SortKey = "name" | "joined" | "claimsCount" | "totalSaved";

const statusConfig: Record<string, { label: string; class: string }> = {
  active: { label: "Active", class: "bg-green-100 text-green-700" },
  suspended: { label: "Suspended", class: "bg-red-100 text-red-700" },
  inactive: { label: "Inactive", class: "bg-muted text-muted-foreground" },
};

export function AdminMembers() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("joined");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [menuOpen, setMenuOpen] = useState<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const filtered = members
    .filter((m) => {
      const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase()) || m.memberNo.includes(search);
      const matchStatus = statusFilter === "all" || m.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else if (sortKey === "claimsCount") cmp = a.claimsCount - b.claimsCount;
      else if (sortKey === "totalSaved") cmp = a.totalSaved - b.totalSaved;
      else cmp = new Date(a.joined).getTime() - new Date(b.joined).getTime();
      return sortDir === "asc" ? cmp : -cmp;
    });

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ChevronUp size={12} className="text-muted-foreground/40" />;
    return sortDir === "asc" ? <ChevronUp size={12} className="text-primary" /> : <ChevronDown size={12} className="text-primary" />;
  }

  function toggleSelect(id: number) {
    setSelectedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }

  function toggleSelectAll() {
    if (selectedIds.length === filtered.length) setSelectedIds([]);
    else setSelectedIds(filtered.map((m) => m.id));
  }

  function changeStatus(id: number, status: string) {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    setMenuOpen(null);
  }

  return (
    <div className="space-y-5 max-w-6xl" onClick={() => setMenuOpen(null)}>
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
            {members.filter((m) => m.status === "active").length} ACTIVE · {members.length} TOTAL
          </p>
          <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 24 }}>لیســت کامل اعضــا</h1>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or member #…"
            className="w-full pl-9 pr-9 py-2.5 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            style={{ fontFamily: "Inter, sans-serif" }}
          />
          {search && (
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" onClick={() => setSearch("")}>
              <X size={14} />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          {["all", "active", "suspended", "inactive"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-sm capitalize transition-colors ${
                statusFilter === s ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-muted"
              }`}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Bulk action bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-primary/10 border border-primary/20 rounded-lg">
          <span className="text-sm text-primary" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
            {selectedIds.length} selected
          </span>
          <div className="flex gap-2 ml-auto">
            <button
              onClick={() => { selectedIds.forEach((id) => changeStatus(id, "active")); setSelectedIds([]); }}
              className="flex items-center gap-1.5 px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors"
            >
              <UserCheck size={12} /> Activate
            </button>
            <button
              onClick={() => { selectedIds.forEach((id) => changeStatus(id, "suspended")); setSelectedIds([]); }}
              className="flex items-center gap-1.5 px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition-colors"
            >
              <UserX size={12} /> Suspend
            </button>
            <button onClick={() => setSelectedIds([])} className="px-3 py-1 text-xs text-muted-foreground hover:text-foreground">
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filtered.length && filtered.length > 0}
                    onChange={toggleSelectAll}
                    className="accent-primary"
                  />
                </th>
                {[
                  { key: "name", label: "Member" },
                  { key: null, label: "Member #" },
                  { key: "joined", label: "Joined" },
                  { key: "claimsCount", label: "Claims" },
                  { key: "totalSaved", label: "Saved" },
                  { key: null, label: "Last Active" },
                  { key: null, label: "Status" },
                  { key: null, label: "" },
                ].map((col, i) => (
                  <th
                    key={i}
                    className="text-left px-4 py-3 text-xs text-muted-foreground whitespace-nowrap"
                    style={{ fontFamily: "DM Mono, monospace" }}
                  >
                    {col.key ? (
                      <button
                        onClick={() => toggleSort(col.key as SortKey)}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        {col.label.toUpperCase()}
                        <SortIcon col={col.key as SortKey} />
                      </button>
                    ) : col.label.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((member) => {
                const st = statusConfig[member.status];
                const isSelected = selectedIds.includes(member.id);
                return (
                  <tr
                    key={member.id}
                    className={`border-b border-border last:border-0 transition-colors ${isSelected ? "bg-primary/5" : "hover:bg-muted/40"}`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(member.id)}
                        className="accent-primary"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                          <span style={{ fontFamily: "DM Mono, monospace", fontSize: 10, color: "#1b2d4f" }}>
                            {member.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
                        #{member.memberNo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap" style={{ fontFamily: "Inter, sans-serif" }}>
                      {member.joined}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>{member.claimsCount}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-accent text-sm" style={{ fontFamily: "Lora, serif", fontWeight: 600 }}>
                        €{member.totalSaved.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap" style={{ fontFamily: "Inter, sans-serif" }}>
                      {member.lastActivity}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${st.class}`} style={{ fontFamily: "DM Mono, monospace" }}>
                        {st.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative flex justify-end">
                        <button
                          onClick={(e) => { e.stopPropagation(); setMenuOpen(menuOpen === member.id ? null : member.id); }}
                          className="p-1 rounded hover:bg-muted text-muted-foreground transition-colors"
                        >
                          <MoreHorizontal size={15} />
                        </button>
                        {menuOpen === member.id && (
                          <div
                            className="absolute right-0 top-full mt-1 w-40 bg-card border border-border rounded-lg shadow-xl py-1 z-50"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => changeStatus(member.id, member.status === "active" ? "suspended" : "active")}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors"
                            >
                              {member.status === "active" ? <UserX size={13} /> : <UserCheck size={13} />}
                              {member.status === "active" ? "Suspend" : "Activate"}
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
            No members match your search.
          </div>
        )}
        <div className="px-4 py-3 border-t border-border flex items-center justify-between">
          <p className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
            SHOWING {filtered.length} OF {members.length} MEMBERS
          </p>
        </div>
      </div>
    </div>
  );
}
