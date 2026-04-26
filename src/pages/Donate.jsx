import { useState } from "react";
import { Heart, Phone, Building2, Hash, CheckCircle, Copy, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/api/client";


const PRESET_AMOUNTS = [5000, 10000, 25000, 50000, 100000, 250000];

const PAYMENT_METHODS = [
  {
    id: "WhatsApp / Mobile Money",
    icon: Phone,
    label: "WhatsApp / Mobile Money",
    color: "border-emerald-300 bg-emerald-50 text-emerald-700",
    selectedColor: "border-emerald-500 bg-emerald-100 ring-2 ring-emerald-400",
    instructions: [
      { step: "1", text: "Save this number on your phone: +250 787 069 078" },
      { step: "2", text: "Send your donation via MTN or Airtel Mobile Money to: 0787069078" },
      { step: "3", text: "Send your payment screenshot to us on WhatsApp at +250 787 069 078" },
      { step: "4", text: 'Use reference: "DONATE - [Your Name]"' },
    ],
    action: { label: "Open WhatsApp", href: "https://wa.me/250787069078?text=Hi%2C%20I%20would%20like%20to%20donate%20to%20Abanyembabazi%20Organization." },
  },
  {
    id: "USSD",
    icon: Hash,
    label: "USSD Code",
    color: "border-blue-300 bg-blue-50 text-blue-700",
    selectedColor: "border-blue-500 bg-blue-100 ring-2 ring-blue-400",
    instructions: [
      { step: "1", text: "Dial *182*8*1*999969# on your phone" },
      { step: "2", text: "Follow the prompts to complete your donation" },
      { step: "3", text: "You will receive an SMS confirmation" },
      { step: "4", text: "Share your transaction ID with us via WhatsApp for our records" },
    ],
    action: { label: "Dial *182*8*1*999969#", href: "tel:*182*8*1*999969%23" },
    copyText: "*182*8*1*999969#",
  },
  {
    id: "Bank Transfer",
    icon: Building2,
    label: "Bank Transfer",
    color: "border-amber-300 bg-amber-50 text-amber-700",
    selectedColor: "border-amber-500 bg-amber-100 ring-2 ring-amber-400",
    instructions: [
      { step: "1", text: "Bank: Bank of Kigali" },
      { step: "2", text: "Account Name: Abanyembabazi Organization" },
      { step: "3", text: "Account Number: 100219584557" },
      { step: "4", text: "After transfer, email or WhatsApp us your receipt for confirmation" },
    ],
    action: null,
  },
];

const impactMap = [
  { amount: 5000,   label: "Feeds one child for a week" },
  { amount: 10000,  label: "Covers basic medical supplies for a patient visit" },
  { amount: 25000,  label: "Supports a teen mother with post-natal care" },
  { amount: 50000,  label: "Provides school supplies for 3 children" },
  { amount: 100000, label: "Funds a community health outreach day" },
  { amount: 250000, label: "Sponsors a child's education for a term" },
];

export default function Donate() {
  const [amount, setAmount]           = useState(null);
  const [customAmount, setCustomAmount] = useState("");
  const [method, setMethod]           = useState(null);
  const [form, setForm]               = useState({ full_name: "", email: "", phone: "", message: "" });
  const [step, setStep]               = useState(1); // 1=amount, 2=method, 3=details, 4=done
  const [loading, setLoading]         = useState(false);
  const [copied, setCopied]           = useState(false);

  const finalAmount = amount || Number(customAmount) || 0;
  const selectedMethod = PAYMENT_METHODS.find(m => m.id === method);
  const impact = impactMap.find(i => i.amount === amount);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        await apiClient.entities('donations').create({
            donor_name: form.full_name,
            email: form.email,
            phone: form.phone,
            message: form.message,
            amount: finalAmount,
            payment_method: method,
            status: "Pending",
        });
        setStep(4);
    } catch (error) {
        console.error("Donation failed", error);
        alert("Something went wrong. Please try again.");
    }

    setLoading(false);
  };


  return (
    <div className="font-body bg-background min-h-screen">

      {/* Hero */}
      <section className="pt-32 pb-16 bg-foreground text-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Give Today</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h1 className="font-heading text-6xl font-bold leading-tight mb-4">Make a Donation</h1>
          <p className="text-white/55 text-base max-w-md mx-auto leading-relaxed">
            Your generosity brings hope, healing, and dignity to those who need it most.
          </p>
        </div>
      </section>

      {/* Progress steps */}
      <div className="bg-background border-b border-border sticky top-[65px] z-30">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center justify-center gap-2">
            {["Amount", "Payment", "Your Details"].map((label, i) => {
              const s = i + 1;
              const done = step > s;
              const active = step === s;
              return (
                <div key={s} className="flex items-center gap-2">
                  <div className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold transition-all ${
                    done   ? "text-primary" :
                    active ? "text-foreground" :
                             "text-muted-foreground"
                  }`}>
                    <div className={`h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      done   ? "bg-primary text-white" :
                      active ? "bg-foreground text-background" :
                               "bg-muted text-muted-foreground"
                    }`}>
                      {done ? "✓" : s}
                    </div>
                    <span className="hidden sm:block">{label}</span>
                  </div>
                  {i < 2 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/40" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 py-16">

        {/* ── STEP 1: AMOUNT ── */}
        {step === 1 && (
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">Choose an Amount</h2>
            <p className="text-muted-foreground text-sm mb-8">Select a preset amount or enter your own.</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {PRESET_AMOUNTS.map(a => {
                const imp = impactMap.find(i => i.amount === a);
                return (
                  <button key={a} onClick={() => { setAmount(a); setCustomAmount(""); }}
                    className={`p-4 border-2 text-left transition-all ${
                      amount === a
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50 hover:bg-muted/30"
                    }`}>
                    <p className="font-heading font-bold text-lg text-foreground">{a.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">RWF</span></p>
                    {imp && <p className="text-xs text-muted-foreground mt-1 leading-tight">{imp.label}</p>}
                  </button>
                );
              })}
            </div>

            <div className="mb-8">
              <Label className="mb-2 block text-sm font-medium">Or enter a custom amount (RWF)</Label>
              <div className="flex gap-3">
                <Input
                  type="number"
                  min="500"
                  value={customAmount}
                  onChange={e => { setCustomAmount(e.target.value); setAmount(null); }}
                  placeholder="e.g. 15000"
                  className="rounded-none h-12 border-2 text-base"
                />
              </div>
            </div>

            {impact && (
              <div className="mb-8 p-4 border-l-4 border-primary bg-primary/5">
                <p className="text-sm font-medium text-primary">💛 Your impact: {impact.label}</p>
              </div>
            )}

            <Button onClick={() => setStep(2)} disabled={!finalAmount || finalAmount < 500}
              size="lg" className="rounded-none px-12 h-13 text-base font-semibold tracking-wide w-full sm:w-auto">
              Continue — {finalAmount > 0 ? `${finalAmount.toLocaleString()} RWF` : "Select an amount"}
              <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
          </div>
        )}

        {/* ── STEP 2: METHOD ── */}
        {step === 2 && (
          <div>
            <button onClick={() => setStep(1)} className="text-xs text-muted-foreground hover:text-foreground mb-6 flex items-center gap-1">← Back</button>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">Choose Payment Method</h2>
            <p className="text-muted-foreground text-sm mb-8">Donating <span className="font-semibold text-foreground">{finalAmount.toLocaleString()} RWF</span> — select how you'd like to pay.</p>

            <div className="space-y-4 mb-8">
              {PAYMENT_METHODS.map(m => {
                const Icon = m.icon;
                const isSelected = method === m.id;
                return (
                  <div key={m.id}>
                    <button onClick={() => setMethod(m.id)}
                      className={`w-full p-5 border-2 text-left transition-all ${isSelected ? m.selectedColor : "border-border hover:border-primary/30 bg-card"}`}>
                      <div className="flex items-center gap-3 mb-1">
                        <Icon className="h-5 w-5" />
                        <span className="font-heading font-bold text-foreground">{m.label}</span>
                        {isSelected && <div className="ml-auto h-5 w-5 bg-primary rounded-full flex items-center justify-center text-white text-xs">✓</div>}
                      </div>
                    </button>

                    {/* Instructions expand inline when selected */}
                    {isSelected && (
                      <div className="border-2 border-t-0 border-primary/20 bg-muted/30 p-5">
                        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-4">Instructions</p>
                        <ol className="space-y-3">
                          {m.instructions.map((ins, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm text-foreground">
                              <span className="h-5 w-5 bg-primary text-white text-xs flex items-center justify-center shrink-0 font-bold">{ins.step}</span>
                              <span className="leading-relaxed">{ins.text}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="flex gap-3 mt-5 flex-wrap">
                          {m.copyText && (
                            <button onClick={() => handleCopy(m.copyText)}
                              className="flex items-center gap-2 px-4 py-2 border border-border text-sm font-medium hover:border-foreground transition-colors">
                              <Copy className="h-3.5 w-3.5" />
                              {copied ? "Copied!" : `Copy ${m.copyText}`}
                            </button>
                          )}
                          {m.action && (
                            <a href={m.action.href} target="_blank" rel="noopener noreferrer">
                              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors">
                                {m.action.label} <ChevronRight className="h-3.5 w-3.5" />
                              </button>
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <Button onClick={() => setStep(3)} disabled={!method}
              size="lg" className="rounded-none px-12 h-13 text-base font-semibold tracking-wide w-full sm:w-auto">
              Continue <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
          </div>
        )}

        {/* ── STEP 3: DETAILS ── */}
        {step === 3 && (
          <div>
            <button onClick={() => setStep(2)} className="text-xs text-muted-foreground hover:text-foreground mb-6 flex items-center gap-1">← Back</button>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">Your Details</h2>
            <p className="text-muted-foreground text-sm mb-8">We'll send a confirmation email with payment instructions to complete your donation.</p>

            {/* Summary */}
            <div className="bg-muted/40 border border-border p-5 mb-8 flex flex-wrap gap-6">
              <div><p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Amount</p><p className="font-heading font-bold text-foreground text-lg">{finalAmount.toLocaleString()} RWF</p></div>
              <div><p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Payment</p><p className="font-heading font-bold text-foreground text-lg">{method}</p></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <Label className="mb-2 block font-medium">Full Name *</Label>
                  <Input value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} required className="rounded-none h-12 border-2" placeholder="Your full name" />
                </div>
                <div>
                  <Label className="mb-2 block font-medium">Email Address *</Label>
                  <Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required className="rounded-none h-12 border-2" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <Label className="mb-2 block font-medium">Phone Number</Label>
                <Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="rounded-none h-12 border-2" placeholder="+250 ..." />
              </div>
              <div>
                <Label className="mb-2 block font-medium">Message (optional)</Label>
                <Textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={3} className="rounded-none border-2 resize-none" placeholder="A message or dedication..." />
              </div>
              <Button type="submit" size="lg" disabled={loading} className="rounded-none px-12 h-13 text-base font-semibold tracking-wide w-full sm:w-auto">
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending confirmation...
                  </div>
                ) : (
                  <><Heart className="h-5 w-5 mr-2" />Confirm Donation Pledge</>
                )}
              </Button>
              <p className="text-xs text-muted-foreground">By confirming, you agree to complete payment via your chosen method. A confirmation email will be sent immediately.</p>
            </form>
          </div>
        )}

        {/* ── STEP 4: SUCCESS ── */}
        {step === 4 && (
          <div className="text-center py-10">
            <div className="h-20 w-20 bg-emerald-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-emerald-600" />
            </div>
            <h2 className="font-heading text-4xl font-bold text-foreground mb-3">Thank You, {form.full_name.split(" ")[0]}!</h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-md mx-auto mb-2">
              Your donation pledge of <span className="font-bold text-foreground">{finalAmount.toLocaleString()} RWF</span> has been received.
            </p>
            <p className="text-muted-foreground text-sm mb-10 max-w-md mx-auto">
              A confirmation email with payment instructions has been sent to <span className="font-semibold text-foreground">{form.email}</span>.
              Please complete your payment via <span className="font-semibold">{method}</span> to finalise your donation.
            </p>
            <div className="p-6 bg-muted/30 border border-border max-w-sm mx-auto text-left mb-10">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-4">Next Steps</p>
              {selectedMethod?.instructions.map((ins, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-foreground mb-3">
                  <span className="h-5 w-5 bg-primary text-white text-xs flex items-center justify-center shrink-0 font-bold">{ins.step}</span>
                  <span className="leading-relaxed">{ins.text}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {selectedMethod?.action && (
                <a href={selectedMethod.action.href} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-none px-8">{selectedMethod.action.label}</Button>
                </a>
              )}
              <Button variant="outline" size="lg" className="rounded-none px-8" onClick={() => { setStep(1); setAmount(null); setCustomAmount(""); setMethod(null); setForm({ full_name: "", email: "", phone: "", message: "" }); }}>
                Make Another Donation
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}