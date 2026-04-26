import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { apiClient } from "@/api/client";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settings, setSettings] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    apiClient.settings.get().then(s => { if (s) setSettings(s); });
  }, []);


  useEffect(() => { setMobileOpen(false); }, [location]);

  const navLinks = [
    { label: "Home",         path: "/" },
    { label: "About",        path: "/about" },
    { label: "Our Team",     path: "/team" },
    { label: "Projects",     path: "/projects" },
    { label: "Events",       path: "/events" },
    { label: "News",         path: "/news" },
    { label: "Volunteer",    path: "/volunteer" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-18 py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src="/logo.png" alt="Abanyembabazi Logo" className="h-10 w-10 object-contain rounded-full" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
            <div className="h-9 w-9 bg-primary items-center justify-center hidden">
              <Heart className="h-4 w-4 text-white" />
            </div>
            <span className={`font-heading font-bold text-base hidden sm:block transition-colors ${scrolled ? "text-foreground" : "text-white"}`}>
              Abanyembabazi <br />
              Organization
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? scrolled ? "text-primary" : "text-white font-bold"
                    : scrolled ? "text-foreground/60 hover:text-foreground" : "text-white/70 hover:text-white"
                }`}>
                {link.label}
                {isActive(link.path) && <div className="h-0.5 bg-primary mt-0.5 mx-auto" />}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <Link to="/donate">
              <button className={`hidden sm:flex items-center gap-2 px-6 py-2.5 text-sm font-semibold tracking-wide transition-all ${
                scrolled
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-white text-foreground hover:bg-white/90"
              }`}>
                <Heart className="h-3.5 w-3.5" />
                Donate
              </button>
            </Link>
            <Link to="/admin-login">
              <button className={`hidden sm:flex text-xs font-medium px-4 py-2 border transition-all ${
                scrolled
                  ? "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  : "border-white/25 text-white/60 hover:border-white/50 hover:text-white"
              }`}>
                Admin
              </button>
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 transition-colors ${scrolled ? "text-foreground" : "text-white"}`}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-border shadow-lg">
          <nav className="max-w-7xl mx-auto px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}
                className={`flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${
                  isActive(link.path) ? "text-primary bg-primary/5" : "text-foreground/70 hover:text-foreground hover:bg-muted/50"
                }`}>
                {link.label}
                {isActive(link.path) && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </Link>
            ))}
            <div className="pt-4 border-t border-border mt-4 space-y-2">
              <Link to="/donate">
                <button className="w-full bg-primary text-white py-3 text-sm font-semibold tracking-wide hover:bg-primary/90 transition-colors">
                  Donate Now
                </button>
              </Link>
              <Link to="/admin-login">
                <button className="w-full border border-border text-foreground/60 py-2.5 text-sm font-medium hover:border-foreground hover:text-foreground transition-colors">
                  Admin 
                </button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}