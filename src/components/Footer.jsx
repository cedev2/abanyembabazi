import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { apiClient } from "@/api/client";

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    apiClient.settings.get().then(s => { if (s) setSettings(s); }).catch(() => {});
  }, []);

  const whatsappRaw = (settings?.whatsapp_number || "250787069078").replace(/[^0-9]/g, "");
  const whatsappDisplay = `+${whatsappRaw}`;
  const whatsappLink = `https://wa.me/${whatsappRaw}`;
  const ussd = settings?.ussd_code || "*182*8*1*999969#";
  const bankAccount = settings?.bank_account || "100219584557";
  const bankName = settings?.bank_name || "Bank of Kigali";
  const accountName = settings?.account_name || "Abanyembabazi";

  const links = [
    { label: "Home",           path: "/" },
    { label: "About Us",       path: "/about" },
    { label: "Our Team",       path: "/team" },
    { label: "Projects",       path: "/projects" },
    { label: "Donate",          path: "/donate" },
    { label: "Events",         path: "/events" },
    { label: "News",           path: "/news" },
    { label: "Partner With Us",path: "/partner" },
    { label: "Volunteer",      path: "/volunteer" },
  ];

  return (
    <footer className="bg-[#0d1117] text-white">
      {/* Top CTA strip */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-heading text-2xl font-bold text-white">Ready to make an impact?</p>
          <Link to="/partner">
            <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-3 text-sm font-semibold tracking-wide transition-colors">
              Partner With Us <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

          {/* Brand — wider column */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <img src={apiClient.getImageUrl(settings?.logo_url) || "/logo.png"} alt="Abanyembabazi Logo" className="h-10 w-10 object-contain rounded-full" onError={(e) => { e.target.src = '/logo.png'; }} />
              <span className="font-heading font-bold text-xl tracking-tight">{settings?.site_name || "Abanyembabazi"}</span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              Restoring hope and dignity to vulnerable communities through healthcare,
              child welfare, and youth empowerment programs in Rwanda.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <div className="h-px w-6 bg-primary" />
              <span className="text-xs text-white/30 tracking-widest uppercase">Rwanda</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-6">Navigation</h4>
            <ul className="space-y-3">
              {links.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-white/55 hover:text-primary transition-colors flex items-center gap-2 group">
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Donate */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-6">Donate</h4>
            <div className="space-y-4 text-sm text-white/50">
              <div>
                <p className="text-white/80 font-semibold text-xs uppercase tracking-wide mb-1">WhatsApp</p>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">{whatsappDisplay}</a>
              </div>
              <div>
                <p className="text-white/80 font-semibold text-xs uppercase tracking-wide mb-1">USSD</p>
                <p className="font-mono tracking-wider">{ussd}</p>
              </div>
              <div>
                <p className="text-white/80 font-semibold text-xs uppercase tracking-wide mb-1">{bankName}</p>
                <p>{bankAccount}</p>
                <p className="text-white/35">{accountName}</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-6">Contact</h4>
            <div className="space-y-4">
              <a href={`tel:+${whatsappRaw}`} className="flex items-center gap-3 text-sm text-white/50 hover:text-primary transition-colors group">
                <div className="h-8 w-8 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                {whatsappDisplay}
              </a>
              {settings?.contact_email && (
                <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-3 text-sm text-white/50 hover:text-primary transition-colors group">
                  <div className="h-8 w-8 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                    <Mail className="h-3.5 w-3.5" />
                  </div>
                  {settings.contact_email}
                </a>
              )}
              <div className="flex items-center gap-3 text-sm text-white/50">
                <div className="h-8 w-8 border border-white/10 flex items-center justify-center">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                Kigali, Rwanda
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="h-px bg-white/5 mt-16 mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <p>© {new Date().getFullYear()} Abanyembabazi Organization. All rights reserved.</p>
          <p className="italic font-heading">Restoring hope, one life at a time.</p>
        </div>
      </div>
    </footer>
  );
}

function ChevronRight({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}