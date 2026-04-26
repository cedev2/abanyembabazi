import { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { Users, FolderOpen, Handshake, Settings, LayoutDashboard, ArrowLeft, Menu, X, HeartHandshake, Newspaper, CalendarDays, Heart, MessageSquare, LogOut } from "lucide-react";
import PageTransition from "./PageTransition";
import { apiClient } from "@/api/client";

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    localStorage.removeItem("admin_user");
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
        console.error("Session verification failed");
      }
    };
    checkSession();
  }, []);

  const navItems = [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Staff", path: "/admin/staff", icon: Users },
    { label: "Projects", path: "/admin/projects", icon: FolderOpen },
    { label: "Applications", path: "/admin/applications", icon: Handshake },
    { label: "Volunteers", path: "/admin/volunteers", icon: HeartHandshake },
    { label: "Events", path: "/admin/events", icon: CalendarDays },
    { label: "Donations", path: "/admin/donations", icon: Heart },
    { label: "Testimonials", path: "/admin/testimonials", icon: MessageSquare },
    { label: "Blog", path: "/admin/blog", icon: Newspaper },
    { label: "Settings", path: "/admin/settings", icon: Settings },
  ];

  const isActive = (path) => location.pathname === path;
  const activeItem = navItems.find(i => isActive(i.path));

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top Bar */}
      <div className="bg-foreground text-background sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-background/60 hover:text-background transition-colors flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Site</span>
            </Link>
            <div className="h-4 w-px bg-background/20" />
            <h1 className="font-heading font-semibold text-sm">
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
            
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-1.5 rounded-lg bg-background/10 hover:bg-background/20 transition-colors"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown nav */}
        {mobileNavOpen && (
          <div className="lg:hidden border-t border-background/10 bg-foreground">
            <nav className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive(item.path)
                        ? "bg-primary text-primary-foreground"
                        : "text-background/70 hover:text-background hover:bg-background/10"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex flex-wrap gap-1 mb-8 bg-background rounded-xl p-1.5 border border-border shadow-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive(item.path)
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile breadcrumb bar */}
        <div className="lg:hidden mb-6 flex items-center gap-2">
          {activeItem && (() => { const Icon = activeItem.icon; return <><Icon className="h-5 w-5 text-primary" /><h2 className="font-heading font-semibold text-lg text-foreground">{activeItem.label}</h2></>; })()}
        </div>

        {/* Page Content */}
        <PageTransition />
      </div>
    </div>
  );
}