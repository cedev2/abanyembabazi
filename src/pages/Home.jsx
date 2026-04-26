import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowRight, Users, Baby, ShieldCheck, HandHeart, Play, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/api/client";
import { motion, AnimatePresence } from "framer-motion";

import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function Home() {
  const [settings, setSettings] = useState(null);
  const [projects, setProjects] = useState([]);
  const [staff, setStaff] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    apiClient.settings.get().then(s => s && setSettings(s));
    apiClient.projects.getAll(6).then(setProjects);
    apiClient.staff.getAll().then(setStaff);
  }, []);

  const slides = [
    {
      image: apiClient.getImageUrl(settings?.hero_image) || "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80",
      title: settings?.hero_title || "From Hope to Healing",
      subtitle: settings?.hero_subtitle || "Restoring dignity and hope to vulnerable children, mothers, and families in Rwanda through hospital care, child welfare, and community health programs."
    },
    {
      image: "/home2.png",
      title: "Empowering Lives",
      subtitle: "Dedicated to supporting Rwanda's most vulnerable communities through sustainable development and compassionate care."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);


  const impacts = [
    { icon: Baby,       label: "Children Fed",        value: "500+",  color: "bg-orange-50 text-orange-600 border-orange-100" },
    { icon: Heart,      label: "Mothers Supported",   value: "200+",  color: "bg-rose-50 text-rose-600 border-rose-100" },
    { icon: ShieldCheck,label: "Hospital Programs",   value: "12+",   color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
    { icon: HandHeart,  label: "Partners Worldwide",  value: "30+",   color: "bg-blue-50 text-blue-600 border-blue-100" },
  ];

  const categoryColors = {
    "Street Children": "bg-orange-100 text-orange-700",
    "Hospital Care":   "bg-emerald-100 text-emerald-700",
    "Teen Mothers":    "bg-rose-100 text-rose-700",
    "Food Program":    "bg-amber-100 text-amber-700",
    "Education":       "bg-blue-100 text-blue-700",
    "Other":           "bg-muted text-muted-foreground",
  };

  const programs = [
    { title: "Hospital Care",    desc: "Supporting mothers and newborns in medical facilities across Rwanda.",          icon: "🏥" },
    { title: "Street Children",  desc: "Providing meals, shelter, and education to children living on the streets.",   icon: "🍽️" },
    { title: "Home Births",      desc: "Assisting girls who gave birth at home with post-natal care and support.",     icon: "👶" },
    { title: "Community Health", desc: "Running outreach programs that bring healthcare to underserved villages.",      icon: "🌿" },
  ];

  return (
    <div className="font-body bg-background">

      {/* ── HERO SLIDER ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Images */}
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => index === currentSlide && (
            <motion.div 
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 z-0"
            >
              <motion.img 
                src={slide.image} 
                alt="Abanyembabazi" 
                className="w-full h-full object-cover"
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 10, ease: "linear" }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0d1117]/90 via-[#0d1117]/60 to-[#0d1117]/20" />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Fixed Content Overlay */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center w-full">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-8">
              <div className="h-px w-8 bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Abanyembabazi · Rwanda</span>
            </div>

            <h1 className="font-heading text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-8">
              From Hope<br />
              <span className="italic text-primary">to Healing.</span>
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-12 max-w-lg">
              {settings?.hero_subtitle || "Restoring dignity and hope to vulnerable children, mothers, and families in Rwanda through hospital care, child welfare, and community health programs."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/projects">
                <Button size="lg" className="rounded-none px-10 h-14 text-base font-medium tracking-wide bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30">
                  See Our Work
                  <ChevronRight className="h-5 w-5 ml-1" />
                </Button>
              </Link>
              <Link to="/partner">
                <Button size="lg" variant="ghost" className="rounded-none px-10 h-14 text-base font-medium tracking-wide text-white border border-white/25 hover:bg-white/10 hover:text-white">
                  Donate Now
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 left-10 z-30 flex gap-4">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all duration-300 ${i === currentSlide ? "w-12 bg-primary" : "w-6 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>

        {/* Vertical label */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-30">
          <div className="h-20 w-px bg-white/20" />
          <span className="text-xs text-white/30 tracking-[0.25em] uppercase" style={{writingMode:'vertical-rl'}}>Scroll Down</span>
          <div className="h-20 w-px bg-white/20" />
        </div>
      </section>

      {/* ── IMPACT NUMBERS ── */}
      <section className="bg-foreground text-background py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-background/10">
            {impacts.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex flex-col items-center py-8 px-6 text-center">
                  <p className="font-heading text-5xl font-bold text-background mb-1">{item.value}</p>
                  <p className="text-sm text-background/50 tracking-wide">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PARTNERS SLIDER (Infinite Logo Scroll) ── */}
      <section className="py-12 bg-white border-y border-border overflow-hidden">
        <div className="flex animate-scroll gap-12">
          {/* First set of logos */}
          <div className="flex gap-12 items-center flex-shrink-0">
            {[1,2,3,4,5,6].map(i => (
              <img key={`a-${i}`} src="/logo.png" alt="Partner" className="h-12 w-auto object-contain grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all" />
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex gap-12 items-center flex-shrink-0">
            {[1,2,3,4,5,6].map(i => (
              <img key={`b-${i}`} src="/logo.png" alt="Partner" className="h-12 w-auto object-contain grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all" />
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="h-px w-8 bg-primary" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Our Mission</span>
              </div>
              <h2 className="font-heading text-5xl font-bold text-foreground leading-tight mb-8">
                Building a Future Where Every Child Matters
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5 text-base">
                Abanyembabazi Organization was founded with a single unwavering belief: that every 
                child, every mother, and every vulnerable community member deserves dignity, care, and opportunity.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10 text-base">
                From hospitals to street corners, from rural homes to community centers —
                we show up where help is needed most.
              </p>
              <Link to="/about">
                <Button variant="outline" className="rounded-none px-8 h-12 font-medium border-foreground text-foreground hover:bg-foreground hover:text-background transition-all">
                  Our Full Story <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {programs.map((item, i) => (
                <div key={i} className="group bg-background border border-border p-7 hover:border-primary hover:shadow-lg transition-all duration-300 cursor-default">
                  <div className="text-4xl mb-5">{item.icon}</div>
                  <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LATEST PROJECTS ── */}
      {projects.length > 0 && (
        <section className="py-28 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Our Work</span>
                </div>
                <h2 className="font-heading text-5xl font-bold text-foreground">Latest Projects</h2>
              </div>
              <Link to="/projects">
                <Button variant="ghost" className="rounded-none font-medium text-muted-foreground hover:text-foreground group">
                  View All Projects <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="group bg-card border border-border overflow-hidden hover:shadow-xl transition-all duration-400">
                  <div className="h-52 overflow-hidden bg-muted">
                    {project.photo ? (
                      <img src={apiClient.getImageUrl(project.photo)} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Heart className="h-12 w-12 text-muted-foreground/20" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <span className={`inline-block text-xs font-semibold px-3 py-1 mb-4 ${categoryColors[project.category] || "bg-muted text-muted-foreground"}`}>
                      {project.category}
                    </span>
                    <h3 className="font-heading font-bold text-foreground mb-2 text-lg">{project.title}</h3>
                    {project.description && (
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{project.description}</p>
                    )}
                    {project.impact_count && (
                      <p className="mt-4 text-xs font-bold text-primary tracking-wide uppercase">
                        {project.impact_count.toLocaleString()} people helped
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TEAM ── */}
      {staff.length > 0 && (
        <section className="py-28 bg-background">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">The People Behind the Mission</span>
                <div className="h-px w-8 bg-primary" />
              </div>
              <h2 className="font-heading text-5xl font-bold text-foreground">Our Leadership</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {staff.map((member) => (
                <div key={member.id} className="group text-center">
                  <div className="relative mx-auto w-28 h-28 mb-5 overflow-hidden border-2 border-border group-hover:border-primary transition-colors duration-300">
                    {member.photo ? (
                      <img src={apiClient.getImageUrl(member.photo)} alt={member.full_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400" />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <Users className="h-8 w-8 text-muted-foreground/40" />
                      </div>
                    )}
                  </div>
                  <p className="font-heading font-bold text-foreground text-sm">{member.full_name}</p>
                  <p className="text-xs text-muted-foreground mt-1 tracking-wide">{member.role}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/team">
                <Button variant="outline" className="rounded-none px-8 h-12 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all font-medium">
                  Meet the Full Team <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      <TestimonialsSection />

      {/* ── DONATE CTA ── */}
      <section className="relative py-28 overflow-hidden bg-foreground">
        {/* Subtle texture */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px"}} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Make a Difference</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="font-heading text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Your Support<br />Transforms Lives
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Every contribution — big or small — helps us reach another child, another mother,
            another community in need. Together, we create lasting change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/250787069078" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-none px-10 h-14 text-base font-medium bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30 tracking-wide">
                💬 Donate via WhatsApp
              </Button>
            </a>
            <Link to="/partner">
              <Button size="lg" variant="ghost" className="rounded-none px-10 h-14 text-base font-medium border border-white/20 text-white hover:bg-white/10 hover:text-white tracking-wide">
                Become a Partner
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}