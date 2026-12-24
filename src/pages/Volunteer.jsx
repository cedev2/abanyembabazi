import { useState } from "react";
import { Heart, Upload, CheckCircle, Users, Stethoscope, BookOpen, UtensilsCrossed, Building2, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";


const opportunities = [
  { icon: Stethoscope, title: "Hospital Support", value: "Hospital Support", desc: "Accompany and comfort patients, assist nurses with non-medical tasks, and help families navigate hospital care.", time: "Flexible — 2–4 hrs/week", color: "bg-emerald-50 border-emerald-200", iconColor: "bg-emerald-100 text-emerald-600" },
  { icon: Users, title: "Street Children Program", value: "Street Children Program", desc: "Spend time with street children, assist with meal distribution, and provide mentorship and emotional support.", time: "Weekends · 4–6 hrs", color: "bg-orange-50 border-orange-200", iconColor: "bg-orange-100 text-orange-600" },
  { icon: Heart, title: "Community Health Outreach", value: "Community Health Outreach", desc: "Join mobile health clinic teams traveling to rural villages to provide basic healthcare and health education.", time: "Monthly trips · Full day", color: "bg-rose-50 border-rose-200", iconColor: "bg-rose-100 text-rose-600" },
  { icon: UtensilsCrossed, title: "Food Program", value: "Food Program", desc: "Help prepare and distribute daily meals to vulnerable children and families in Kigali.", time: "Daily · 2–3 hrs/morning", color: "bg-amber-50 border-amber-200", iconColor: "bg-amber-100 text-amber-600" },
  { icon: BookOpen, title: "Education & Tutoring", value: "Education & Tutoring", desc: "Tutor and mentor street children enrolled in school, helping with homework and building confidence.", time: "Weekdays · 2 hrs/day", color: "bg-blue-50 border-blue-200", iconColor: "bg-blue-100 text-blue-600" },
  { icon: Building2, title: "Administrative Support", value: "Administrative Support", desc: "Support the team with documentation, communications, data entry, and organizational tasks.", time: "Flexible · Remote possible", color: "bg-purple-50 border-purple-200", iconColor: "bg-purple-100 text-purple-600" },
];

const emptyForm = { full_name: "", email: "", phone: "", opportunity: "", skills: "", availability: "", hours_per_week: "", message: "", cv_url: "" };

export default function Volunteer() {
  const [form, setForm]           = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedOpp, setSelectedOpp] = useState(null);

  const handleCVUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await apiClient.uploadPhoto(file);
      setForm(f => ({ ...f, cv_url: url }));
    } catch (err) {
      alert('CV upload failed: ' + err.message);
    }
    setUploading(false);
  };


  const selectOpportunity = (val) => {
    setSelectedOpp(val);
    setForm(f => ({ ...f, opportunity: val }));
    document.getElementById("register-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
        await apiClient.volunteers.submit({ 
            name: form.full_name, // Mapping full_name to name in DB
            email: form.email,
            phone: form.phone,
            cv_url: form.cv_url || null,
            skills: form.skills,
            availability: form.availability,
            hours_per_week: form.hours_per_week,
            message: form.message + "\n\nOpportunity: " + form.opportunity
        });
        setSubmitted(true);
    } catch (error) {
        console.error("Submission failed", error);
        alert("Submission failed. Please try again.");
    }
    setLoading(false);
  };


  return (
    <div className="font-body">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-foreground text-background">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Get Involved</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-6 leading-tight">Volunteer With Us</h1>
          <p className="text-background/60 text-lg max-w-xl mx-auto leading-relaxed">
            Give your time and skills to transform lives. Every hour you contribute brings hope to a child, a mother, or a community in need.
          </p>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-8 bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Open Roles</span>
              <div className="h-px w-8 bg-primary" />
            </div>
            <h2 className="font-heading text-4xl font-bold text-foreground">Current Volunteer Opportunities</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Click any opportunity below to pre-fill the registration form.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp) => {
              const Icon = opp.icon;
              const isSelected = selectedOpp === opp.value;
              return (
                <div key={opp.value} onClick={() => selectOpportunity(opp.value)}
                  className={`rounded-2xl border-2 p-6 cursor-pointer transition-all hover:shadow-lg ${opp.color} ${isSelected ? "ring-2 ring-primary shadow-lg" : ""}`}>
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 ${opp.iconColor}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{opp.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{opp.desc}</p>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className="text-xs text-primary font-medium">{opp.time}</span>
                  </div>
                  {isSelected && <div className="mt-3 text-xs font-semibold text-primary">✓ Selected — fill the form below</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register-form" className="py-20 bg-muted/30">
        <div className="max-w-2xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-8 bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Join the Team</span>
              <div className="h-px w-8 bg-primary" />
            </div>
            <h2 className="font-heading text-4xl font-bold text-foreground">Register Your Interest</h2>
            <p className="text-muted-foreground mt-3">Tell us about yourself and we'll be in touch within 3–5 days.</p>
          </div>

          {submitted ? (
            <div className="bg-background rounded-2xl border border-border p-12 text-center shadow-sm">
              <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Application Received!</h3>
              <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Thank you! Our team will review your application and contact you within 3–5 business days.
              </p>
              <Button onClick={() => { setSubmitted(false); setForm(emptyForm); setSelectedOpp(null); }} variant="outline" className="rounded-full mt-6">
                Submit Another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-background rounded-2xl border border-border p-8 shadow-sm space-y-6">

              {/* Contact Info */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Contact Information</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label className="mb-2 block font-medium">Full Name *</Label>
                    <Input value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} required className="rounded-xl h-12 border-2" placeholder="Your full name" />
                  </div>
                  <div>
                    <Label className="mb-2 block font-medium">Email Address *</Label>
                    <Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required className="rounded-xl h-12 border-2" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="mt-5">
                  <Label className="mb-2 block font-medium">Phone Number</Label>
                  <Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="rounded-xl h-12 border-2" placeholder="+250 ..." />
                </div>
              </div>

              {/* Opportunity */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Opportunity</p>
                <Label className="mb-2 block font-medium">Opportunity of Interest *</Label>
                <Select value={form.opportunity} onValueChange={v => { setForm(f => ({ ...f, opportunity: v })); setSelectedOpp(v); }} required>
                  <SelectTrigger className="rounded-xl h-12 border-2">
                    <SelectValue placeholder="Select an opportunity" />
                  </SelectTrigger>
                  <SelectContent>
                    {opportunities.map(o => <SelectItem key={o.value} value={o.value}>{o.title}</SelectItem>)}
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Skills & Availability */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Skills & Availability</p>
                <div className="space-y-5">
                  <div>
                    <Label className="mb-2 block font-medium">Skills & Relevant Experience</Label>
                    <Textarea value={form.skills} onChange={e => setForm(f => ({ ...f, skills: e.target.value }))} rows={3} placeholder="e.g. nursing background, teaching experience, fluent in Kinyarwanda..." className="rounded-xl border-2 resize-none" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label className="mb-2 block font-medium">Availability</Label>
                      <Select value={form.availability} onValueChange={v => setForm(f => ({ ...f, availability: v }))}>
                        <SelectTrigger className="rounded-xl h-12 border-2"><SelectValue placeholder="When are you free?" /></SelectTrigger>
                        <SelectContent>
                          {["Weekdays", "Weekends", "Both Weekdays & Weekends", "Flexible / Remote", "Monthly Trips"].map(a => (
                            <SelectItem key={a} value={a}>{a}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="mb-2 block font-medium">Hours Per Week</Label>
                      <Select value={form.hours_per_week} onValueChange={v => setForm(f => ({ ...f, hours_per_week: v }))}>
                        <SelectTrigger className="rounded-xl h-12 border-2"><SelectValue placeholder="How many hours?" /></SelectTrigger>
                        <SelectContent>
                          {["1–2 hrs", "3–5 hrs", "6–10 hrs", "10+ hrs"].map(h => (
                            <SelectItem key={h} value={h}>{h}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              {/* CV & Motivation */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Background</p>
                <div className="space-y-5">
                  <div>
                    <Label className="mb-2 block font-medium">Upload Your CV / Resume</Label>
                    <Label htmlFor="cv-upload" className="cursor-pointer block">
                      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed transition-all text-sm ${form.cv_url ? "border-emerald-400 bg-emerald-50 text-emerald-700" : "border-border hover:border-primary hover:bg-muted/50 text-muted-foreground"}`}>
                        <Upload className="h-5 w-5 shrink-0" />
                        {uploading ? "Uploading..." : form.cv_url ? "✓ CV uploaded successfully" : "Click to upload your CV (PDF, DOC, DOCX)"}
                      </div>
                    </Label>
                    <input id="cv-upload" type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleCVUpload} disabled={uploading} />
                  </div>
                  <div>
                    <Label className="mb-2 block font-medium">Why do you want to volunteer?</Label>
                    <Textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={4} placeholder="Tell us about your motivation and what you hope to contribute..." className="rounded-xl border-2 resize-none" />
                  </div>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full rounded-xl text-base font-medium h-14" disabled={loading || uploading}>
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Submitting...
                  </div>
                ) : (
                  <><HandHeart className="h-5 w-5 mr-2" />Submit Volunteer Application</>
                )}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}