import { useState } from "react";
import { Heart, MessageCircle, Phone, Building2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";


export default function Partner() {
  const [form, setForm] = useState({
    organization_name: "",
    email: "",
    phone: "",
    partnership_type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
        await apiClient.applications.submit({ 
            type: "Partnership",
            name: form.organization_name,
            email: form.email,
            details: form.message + "\n\nPhone: " + form.phone + "\nType: " + form.partnership_type
        });
        setSubmitted(true);
    } catch (error) {
        console.error("Partnership failed", error);
        alert("Failed to submit application.");
    }
    setLoading(false);
  };


  const donationMethods = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+250 787 069 078",
      action: "https://wa.me/250787069078",
      actionLabel: "Send a Message",
      color: "bg-emerald-50 border-emerald-200",
      iconColor: "text-emerald-600 bg-emerald-100",
    },
    {
      icon: Phone,
      label: "USSD Mobile Money",
      value: "*182*1*999969#",
      action: null,
      actionLabel: "Dial on your phone",
      color: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600 bg-blue-100",
    },
    {
      icon: Building2,
      label: "Bank of Kigali",
      value: "100219584557",
      subValue: "Account: Abanyembabazi",
      action: null,
      actionLabel: "Bank Transfer",
      color: "bg-amber-50 border-amber-200",
      iconColor: "text-amber-600 bg-amber-100",
    },
  ];

  return (
    <div className="font-body">
      {/* Header */}
      <section className="pt-32 pb-16 bg-foreground text-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">Get Involved</p>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            Partner With Us
          </h1>
          <p className="text-background/70 text-lg max-w-xl mx-auto leading-relaxed">
            Your support — whether as a donor, volunteer, or organizational partner — 
            creates real, lasting change in vulnerable lives.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* LEFT — Donation Methods */}
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-3">Support Us Directly</p>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8 leading-tight">
                How to Donate
              </h2>
              <div className="space-y-4">
                {donationMethods.map((method, i) => {
                  const Icon = method.icon;
                  return (
                    <div key={i} className={`rounded-2xl border p-6 ${method.color}`}>
                      <div className="flex items-start gap-4">
                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${method.iconColor}`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <p className="font-heading font-semibold text-foreground mb-1">{method.label}</p>
                          <p className="font-mono text-lg font-bold text-foreground">{method.value}</p>
                          {method.subValue && (
                            <p className="text-sm text-muted-foreground">{method.subValue}</p>
                          )}
                          <p className="text-xs text-muted-foreground mt-2">{method.actionLabel}</p>
                        </div>
                        {method.action && (
                          <a href={method.action} target="_blank" rel="noopener noreferrer">
                            <Button size="sm" className="rounded-full shrink-0">
                              Open
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Impact note */}
              <div className="mt-8 bg-muted/50 rounded-2xl p-6 border border-border">
                <Heart className="h-6 w-6 text-primary mb-3" />
                <h3 className="font-heading font-semibold text-foreground mb-2">Your Impact</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• $10 provides meals for a street child for a week</li>
                  <li>• $25 funds post-natal care for a mother in need</li>
                  <li>• $50 supports a hospital patient visit and supplies</li>
                  <li>• $100 funds a full community health outreach day</li>
                </ul>
              </div>
            </div>

            {/* RIGHT — Partnership Form */}
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-3">For Organizations & Individuals</p>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8 leading-tight">
                Partnership Application
              </h2>

              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16 gap-4">
                  <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">Application Received!</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-sm">
                    Thank you for reaching out. Our team will review your application and 
                    contact you within 3–5 business days.
                  </p>
                  <Button onClick={() => { setSubmitted(false); setForm({ organization_name: "", email: "", phone: "", partnership_type: "", message: "" }); }} variant="outline" className="rounded-full mt-4">
                    Submit Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label className="text-base font-medium mb-2 block">Name / Organization *</Label>
                    <Input
                      value={form.organization_name}
                      onChange={e => setForm(f => ({ ...f, organization_name: e.target.value }))}
                      placeholder="Your name or organization name"
                      required
                      className="rounded-xl h-12 border-2 focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label className="text-base font-medium mb-2 block">Email Address *</Label>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="your@email.com"
                      required
                      className="rounded-xl h-12 border-2 focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label className="text-base font-medium mb-2 block">Phone Number</Label>
                    <Input
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="+250 ..."
                      className="rounded-xl h-12 border-2 focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label className="text-base font-medium mb-2 block">Partnership Type</Label>
                    <Select onValueChange={v => setForm(f => ({ ...f, partnership_type: v }))}>
                      <SelectTrigger className="rounded-xl h-12 border-2">
                        <SelectValue placeholder="Select a type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Individual Sponsor">Individual Sponsor</SelectItem>
                        <SelectItem value="Corporate Partner">Corporate Partner</SelectItem>
                        <SelectItem value="NGO Collaboration">NGO Collaboration</SelectItem>
                        <SelectItem value="Volunteer">Volunteer</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-base font-medium mb-2 block">Message / Proposal *</Label>
                    <Textarea
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us about yourself and how you'd like to partner with us..."
                      required
                      rows={5}
                      className="rounded-xl border-2 focus:border-primary resize-none"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full rounded-xl font-medium text-base" disabled={loading}>
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Submitting...
                      </div>
                    ) : (
                      <>
                        <Heart className="h-5 w-5 mr-2" />
                        Submit Application
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}