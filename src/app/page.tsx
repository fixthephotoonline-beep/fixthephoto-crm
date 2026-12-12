"use client";

import { useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness,
  CalendarClock, CheckCircle2, ChevronDown, CircleHelp, Clock3, Command,
  CreditCard, FileText, Filter, Image as ImageIcon, LayoutDashboard, Menu,
  MoreHorizontal, Plus, Search, Settings2, ShieldCheck, Sparkles, Target,
  Users, UsersRound, X
} from "lucide-react";

type Section = "Overview" | "Clients" | "Orders" | "Free Trials" | "Leads" | "Invoices" | "Team" | "Reports";

const navigation: { label: Section; icon: typeof LayoutDashboard; count?: string }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Clients", icon: Users, count: "128" },
  { label: "Orders", icon: BriefcaseBusiness, count: "24" },
  { label: "Free Trials", icon: ImageIcon, count: "8" },
  { label: "Leads", icon: Target, count: "16" },
  { label: "Invoices", icon: CreditCard },
  { label: "Team", icon: UsersRound },
  { label: "Reports", icon: FileText }
];

const orders = [
  { id: "FT-2048", client: "Northstar Studio", service: "Product retouching", images: "240 images", due: "Today, 4:30 PM", status: "In progress", tone: "blue", initials: "NS" },
  { id: "FT-2047", client: "Mila Creative", service: "Background removal", images: "86 images", due: "Today, 6:00 PM", status: "Quality check", tone: "violet", initials: "MC" },
  { id: "FT-2046", client: "Urban Supply Co.", service: "Ghost mannequin", images: "124 images", due: "Tomorrow, 11 AM", status: "New order", tone: "amber", initials: "US" },
  { id: "FT-2045", client: "Studio Forme", service: "Portrait retouching", images: "32 images", due: "Tomorrow, 2 PM", status: "Ready to deliver", tone: "green", initials: "SF" }
];

const activity = [
  { icon: CheckCircle2, tone: "green", title: "Order FT-2044 delivered", detail: "Studio Forme · 48 edited images", time: "12 min ago" },
  { icon: ImageIcon, tone: "violet", title: "New free trial received", detail: "Luma Product Co. · Clipping path", time: "38 min ago" },
  { icon: Users, tone: "blue", title: "New client added", detail: "Northstar Studio · United States", time: "1 hour ago" },
  { icon: CreditCard, tone: "amber", title: "Invoice payment recorded", detail: "INV-0082 · $1,240.00", time: "2 hours ago" }
];

const metrics = [
  { label: "Total clients", value: "128", change: "+12.8%", note: "vs. last month", icon: Users, tone: "blue", up: true },
  { label: "Active orders", value: "24", change: "+4.2%", note: "vs. last week", icon: BriefcaseBusiness, tone: "violet", up: true },
  { label: "Free trial requests", value: "8", change: "+2.1%", note: "vs. last week", icon: ImageIcon, tone: "amber", up: true },
  { label: "Pending invoices", value: "$4,820", change: "-8.4%", note: "vs. last month", icon: CreditCard, tone: "green", up: false }
];

export default function Home() {
  const [active, setActive] = useState<Section>("Overview");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredOrders = orders.filter((order) =>
    [order.id, order.client, order.service, order.status].join(" ").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={19} strokeWidth={2.4} /></div>
          <div><strong>FixThePhoto</strong><span>WORKSPACE</span></div>
          <button className="mobile-close icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">F</div>
          <div className="workspace-copy"><strong>FixThePhoto</strong><span>Business workspace</span></div>
          <ChevronDown size={15} className="muted-icon" />
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(({ label, icon: Icon, count }) => (
            <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => { setActive(label); setMenuOpen(false); }}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>{count && <small>{count}</small>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={17} /></div>
            <strong>Need a hand?</strong>
            <p>Visit the workspace guide to learn how everything works.</p>
            <button onClick={() => setActive("Reports")}>View guide <ArrowRight size={14} /></button>
          </div>
          <button className="nav-item"><Settings2 size={18} /><span>Settings</span></button>
          <div className="profile">
            <div className="profile-avatar">AD</div>
            <div className="profile-copy"><strong>Workspace Admin</strong><span>Administrator</span></div>
            <MoreHorizontal size={18} className="muted-icon" />
          </div>
        </div>
      </aside>

      {menuOpen && <button className="mobile-scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders..." aria-label="Search orders" /><kbd>⌘ K</kbd></div>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
            <div className="top-avatar">AD</div>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot" /> MONDAY, DECEMBER 12, 2026</div>
              <h1>{active === "Overview" ? "Good morning, Admin" : active}</h1>
              <p className="page-subtitle">{active === "Overview" ? "Here’s what’s happening across your photo editing business today." : `Your ${active.toLowerCase()} workspace. This is a demo interface with sample records.`}</p>
            </div>
            <button className="primary-button" onClick={() => setActive("Orders")}><Plus size={17} /> Create new order</button>
          </div>

          <div className="demo-banner"><ShieldCheck size={17} /><span><strong>Demo workspace</strong> — All names, figures and activity below are illustrative. No live client data is connected.</span><button aria-label="Dismiss notice"><X size={15} /></button></div>

          <div className="section-heading"><div><h2>Business overview</h2><p>A quick snapshot of your operations</p></div><button className="date-filter"><CalendarClock size={15} /> Last 30 days <ChevronDown size={14} /></button></div>

          <div className="metric-grid">
            {metrics.map(({ label, value, change, note, icon: Icon, tone, up }) => (
              <article className="metric-card" key={label}>
                <div className="metric-top"><span>{label}</span><div className={`metric-icon ${tone}`}><Icon size={18} /></div></div>
                <div className="metric-value">{value}</div>
                <div className="metric-foot"><span className={up ? "trend-up" : "trend-down"}>{up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{change}</span><span>{note}</span></div>
              </article>
            ))}
          </div>

          <div className="content-grid">
            <section className="panel orders-panel">
              <div className="panel-heading"><div><h3>Recent orders</h3><p>Keep track of your active editing projects</p></div><button className="text-button" onClick={() => setActive("Orders")}>View all <ArrowRight size={14} /></button></div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>ORDER / CLIENT</th><th>SERVICE</th><th>DUE DATE</th><th>STATUS</th><th /></tr></thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td><div className="client-cell"><div className={`client-avatar ${order.tone}`}>{order.initials}</div><div><strong>{order.client}</strong><span>{order.id}</span></div></div></td>
                        <td><strong className="service-name">{order.service}</strong><span className="cell-sub">{order.images}</span></td>
                        <td><span className="due-date"><Clock3 size={13} />{order.due}</span></td>
                        <td><span className={`status-pill ${order.tone}`}><i />{order.status}</span></td>
                        <td><button className="icon-button row-more" aria-label={`More options for ${order.id}`}><MoreHorizontal size={17} /></button></td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && <tr><td colSpan={5} className="empty-state">No demo orders match your search.</td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="panel-footer"><span>Showing {filteredOrders.length} of 24 active orders</span><button onClick={() => setActive("Orders")}>Open order management <ArrowRight size={14} /></button></div>
            </section>

            <section className="panel activity-panel">
              <div className="panel-heading"><div><h3>Recent activity</h3><p>Latest workspace updates</p></div><button className="icon-button" aria-label="More activity options"><MoreHorizontal size={18} /></button></div>
              <div className="activity-list">
                {activity.map(({ icon: Icon, tone, title, detail, time }) => (
                  <div className="activity-item" key={title}><div className={`activity-icon ${tone}`}><Icon size={16} /></div><div className="activity-copy"><strong>{title}</strong><span>{detail}</span><small>{time}</small></div></div>
                ))}
              </div>
              <button className="activity-link" onClick={() => setActive("Reports")}>View activity log <ArrowRight size={14} /></button>
            </section>
          </div>

          <div className="bottom-grid">
            <section className="panel pipeline-panel">
              <div className="panel-heading"><div><h3>Free trial pipeline</h3><p>Sample editing requests by stage</p></div><button className="text-button" onClick={() => setActive("Free Trials")}>Manage trials <ArrowRight size={14} /></button></div>
              <div className="pipeline-stages">
                {[["Received","3","stage-blue"],["Assigned","2","stage-violet"],["Editing","1","stage-amber"],["Review","1","stage-pink"],["Delivered","1","stage-green"]].map(([label, count, tone]) => (
                  <div className="pipeline-stage" key={label}><div className="stage-label"><span className={tone} />{label}</div><strong>{count}</strong><div className="stage-track"><i className={tone} style={{ width: `${Number(count) * 24}%` }} /></div></div>
                ))}
              </div>
            </section>
            <section className="insight-card">
              <div className="insight-orb"><Sparkles size={19} /></div><div className="insight-tag">WORKSPACE TIP</div><h3>Turn great samples into long-term clients.</h3><p>Follow up with delivered free trials and record the outcome to understand which services convert best.</p><button onClick={() => setActive("Free Trials")}>Explore free trials <ArrowRight size={14} /></button>
              <div className="insight-decoration"><Activity size={100} /></div>
            </section>
          </div>

          <footer className="page-footer"><span>© 2026 FixThePhoto CRM</span><span><i /> Demo environment · Not connected to production</span><span>Built for better creative workflows</span></footer>
        </div>
      </section>
    </main>
  );
}
