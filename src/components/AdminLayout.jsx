import { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  Users,
  FolderOpen,
  Handshake,
  Settings,
  LayoutDashboard,
  ArrowLeft,
  Menu,
  X,
  HeartHandshake,
  Newspaper,
  CalendarDays,
  Heart,
  MessageSquare,
  LogOut,
} from "lucide-react";
import PageTransition from "./PageTransition";
import { apiClient } from "@/api/client";

const adminNavGroups = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    label: "Content",
    items: [
      { label: "Staff", path: "/admin/staff", icon: Users },
      { label: "Projects", path: "/admin/projects", icon: FolderOpen },
      { label: "Events", path: "/admin/events", icon: CalendarDays },
      { label: "Blog", path: "/admin/blog", icon: Newspaper },
      { label: "Testimonials", path: "/admin/testimonials", icon: MessageSquare },
    ],
  },
  {
    label: "Engagement",
    items: [
      { label: "Applications", path: "/admin/applications", icon: Handshake },
      { label: "Volunteers", path: "/admin/volunteers", icon: HeartHandshake },
      { label: "Donations", path: "/admin/donations", icon: Heart },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Settings", path: "/admin/settings", icon: Settings },
    ],
  },
];

const adminNavItems = adminNavGroups.flatMap((g) => g.items);

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    localStorage.removeItem("admin_user");
    localStorage.removeItem("admin_token");
    navigate("/admin-login");
  };

  // Real-time Session Check
  useEffect(() => {
    const checkSession = async () => {
      const stored = localStorage.getItem("admin_user");
      if (!stored) return;
      try {
        const user = JSON.parse(stored);
        const admins = await apiClient.entities('Admins').list();
        const current = admins.find(a => a.id === user.id);
        if (!current || current.status === 'Deactivated') {
          handleLogout();
        }
      } catch (e) {
        console.error("Session verification failed", e);
        if ((e.message || "").toLowerCase().includes("unauthorized")) {
          handleLogout();
        }
      }
    };
    checkSession();
  }, []);

  const isActive = (path) => location.pathname === path;
  const activeItem = adminNavItems.find((i) => isActive(i.path));

  const closeMobile = () => setMobileNavOpen(false);

  const renderSidebarContent = (mobile) => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className={`flex items-center gap-3 h-16 px-4 border-b border-border shrink-0 ${mobile ? "" : "md:justify-center lg:justify-start lg:px-5"}`}>
        <div className="h-9 w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shrink-0">
          <LayoutDashboard className="h-4 w-4" />
        </div>
        <div className={`min-w-0 ${mobile ? "" : "hidden lg:block"}`}>
          <p className="font-heading font-bold text-sm leading-tight text-foreground truncate">Abanyembabazi</p>
          <p className="text-[11px] text-muted-foreground truncate">Admin Portal</p>
        </div>
        {mobile && (
          <button onClick={closeMobile} className="ml-auto p-2 text-muted-foreground hover:text-foreground" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {adminNavGroups.map((group) => (
          <div key={group.label}>
            <p className={`px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70 ${mobile ? "" : "hidden lg:block"}`}>
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={closeMobile}
                      title={item.label}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        mobile ? "" : "md:justify-center lg:justify-start"
                      } ${
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      <span className={`truncate ${mobile ? "" : "hidden lg:inline"}`}>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Back to site */}
      <div className="border-t border-border p-3 shrink-0">
        <Link
          to="/"
          title="Back to Site"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors ${
            mobile ? "" : "md:justify-center lg:justify-start"
          }`}
        >
          <ArrowLeft className="h-[18px] w-[18px] shrink-0" />
          <span className={mobile ? "" : "hidden lg:inline"}>Back to Site</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Desktop / tablet sidebar */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 z-40 w-20 lg:w-72 bg-card border-r border-border flex-col">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile drawer */}
      {mobileNavOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={closeMobile} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-card border-r border-border shadow-xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      <div className="md:pl-20 lg:pl-72 flex flex-col min-h-screen">
        {/* Compact top header */}
        <header className="bg-foreground text-background sticky top-0 z-30 shrink-0">
          <div className="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileNavOpen(true)}
                className="md:hidden p-2 -ml-2 rounded-lg hover:bg-background/10 transition-colors"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h1 className="font-heading font-semibold text-sm sm:text-base truncate">
                Admin Portal
                {activeItem && <span className="ml-2 text-background/50 font-normal hidden sm:inline">/ {activeItem.label}</span>}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all text-xs font-medium"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Mobile breadcrumb bar */}
          <div className="md:hidden mb-6 flex items-center gap-2">
            {activeItem && (() => { const Icon = activeItem.icon; return <><Icon className="h-5 w-5 text-primary" /><h2 className="font-heading font-semibold text-lg text-foreground">{activeItem.label}</h2></>; })()}
          </div>

          {/* Page Content */}
          <PageTransition />
        </div>
      </div>
    </div>
  );
}
