import { Heart, Target, Eye, Award, Users, Baby, ShieldCheck, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function About() {
  const values = [
    { icon: Heart, title: "Compassion First", desc: "Every decision we make is guided by deep empathy for the vulnerable communities we serve." },
    { icon: ShieldCheck, title: "Dignity Always", desc: "We treat every individual with the respect and dignity they deserve as a human being." },
    { icon: Award, title: "Transparency", desc: "We operate with radical transparency — every donation, every program, every result is shared openly." },
    { icon: Handshake, title: "Partnership", desc: "We believe in the power of collaboration and work with local and international partners." },
  ];

  const offerings = [
    {
      icon: "🏥",
      title: "Hospital Care Support",
      desc: "We work directly inside hospitals to support patients who lack family support, providing emotional, physical, and material assistance to mothers and children receiving medical care.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
    },
    {
      icon: "👶",
      title: "Home Birth Assistance",
      desc: "Reaching girls and young women who gave birth at home without access to medical facilities. We provide post-natal care, nutrition support, and health education to ensure both mother and child thrive.",
      image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=800&q=80"
    },
    {
      icon: "🍽️",
      title: "Street Children Food Program",
      desc: "Daily meals, safe shelter referrals, and educational opportunities for children living on the streets. We document each child's story and progress to ensure individual attention.",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
    },
    {
      icon: "🌱",
      title: "Community Health Outreach",
      desc: "Mobile health teams that travel to underserved villages and communities, bringing essential healthcare services to those who cannot access hospitals or clinics.",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80"
    },
  ];

  return (
    <div className="font-body">
      {/* ──────── HERO ──────── */}
      <section className="relative pt-32 pb-20 bg-foreground text-background overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">Our Story</p>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            About Abanyembabazi Organization
          </h1>
          <p className="text-lg text-background/70 leading-relaxed max-w-2xl mx-auto">
            Founded in Rwanda with a mission to bring compassionate care to the most vulnerable — 
            children, mothers, and communities who need it most.
          </p>
        </div>
      </section>

      {/* ──────── STORY ──────── */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">Who We Are</p>
              <h2 className="font-heading text-4xl font-bold text-foreground mb-6 leading-tight">
                A Community of Healing, Built on Love
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-base">
                <p>
                  Abanyembabazi Organization was born from a simple yet powerful conviction: that no child should go 
                  to sleep hungry, no mother should face illness alone, and no community should be left without care.
                </p>
                <p>
                  Operating across Rwanda, our dedicated team of founders, healthcare professionals, social workers, 
                  and volunteers work tirelessly every day to provide tangible, life-changing support to those who 
                  need it most.
                </p>
                <p>
                  The name <strong className="text-foreground">"Abanyembabazi"</strong> — meaning "the compassionate ones" in Kinyarwanda — 
                  reflects our core identity. We are called to serve, and we answer that call with everything we have.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=800&q=80"
                alt="Our work"
                className="rounded-2xl w-full h-[450px] object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary rounded-2xl p-6 text-primary-foreground shadow-xl">
                <p className="font-heading text-3xl font-bold">5+</p>
                <p className="text-sm text-primary-foreground/80 mt-1">Years of Service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── MISSION & VISION ──────── */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background rounded-2xl p-8 border border-border shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-6">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide compassionate, dignified care and support services to vulnerable children, 
                mothers, and communities across Rwanda — ensuring access to healthcare, nutrition, 
                education, and opportunity for those who need it most.
              </p>
            </div>
            <div className="bg-foreground rounded-2xl p-8 text-background shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 mb-6">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-background/70 leading-relaxed">
                A Rwanda — and ultimately a world — where every child grows up healthy, loved, and 
                filled with potential. Where no mother faces illness or hardship alone, and where 
                every community has the resources to thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── WHAT WE OFFER ──────── */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-3">What We Offer</p>
            <h2 className="font-heading text-4xl font-bold text-foreground">Our Programs & Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offerings.map((item, i) => (
              <div key={i} className="group flex flex-col sm:flex-row gap-6 bg-muted/30 rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-md transition-all">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full sm:w-32 h-40 sm:h-32 rounded-xl object-cover shrink-0"
                />
                <div>
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── VALUES ──────── */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-3">What Drives Us</p>
            <h2 className="font-heading text-4xl font-bold text-foreground">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="bg-background rounded-2xl p-6 border border-border text-center shadow-sm hover:shadow-md transition-shadow">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────── CTA ──────── */}
      <section className="py-20 bg-primary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl font-bold text-primary-foreground mb-6">
            Join Our Mission
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
            Whether you donate, volunteer, or partner with us — every action creates 
            ripples of positive change in vulnerable lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/partner">
              <Button size="lg" className="rounded-full px-8 bg-background text-foreground hover:bg-background/90">
                Become a Partner
              </Button>
            </Link>
            <Link to="/team">
              <Button size="lg" variant="outline" className="rounded-full px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Meet Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}