import { useState, useEffect } from "react";
import { Heart, Mail, Phone, Clock, CheckCircle, XCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";


const statusColors = {
  "Pending":   "bg-amber-100 text-amber-700 border-amber-200",
  "Confirmed": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Cancelled": "bg-red-100 text-red-600 border-red-200",
};

export default function AdminDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [filter, setFilter]       = useState("All");

  const load = () => apiClient.entities('donations').list({ sort: '-created_at' }).then(d => { 
    const mapped = (d || []).map(item => ({
        ...item,
        full_name: item.donor_name
    }));
    setDonations(mapped); 
    setLoading(false); 
  });
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
        await apiClient.entities('donations').update(id, { status });
        load();
    } catch (error) {
        console.error("Update status failed", error);
    }
  };


  const filtered = filter === "All" ? donations : donations.filter(d => d.status === filter);
  const total = donations.filter(d => d.status === "Confirmed").reduce((s, d) => s + Number(d.amount || 0), 0);

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-heading text-2xl font-bold text-foreground">Donation Pledges</h2>
        <p className="text-muted-foreground text-sm mt-1">Track and confirm incoming donation pledges</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Pledges", value: donations.length, color: "text-foreground" },
          { label: "Pending", value: donations.filter(d => d.status === "Pending").length, color: "text-amber-600" },
          { label: "Confirmed", value: donations.filter(d => d.status === "Confirmed").length, color: "text-emerald-600" },
          { label: "Confirmed RWF", value: total.toLocaleString(), color: "text-primary" },
        ].map((s, i) => (
          <div key={i} className="bg-card border border-border rounded-2xl p-4">
            <p className={`font-heading text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["All", "Pending", "Confirmed", "Cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            }`}>
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
          <Heart className="h-12 w-12 text-muted-foreground/20 mx-auto mb-3" />
          <p className="text-muted-foreground">No donations in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(d => (
            <div key={d.id} className="bg-card rounded-2xl border border-border shadow-sm p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <p className="font-heading font-semibold text-foreground">{d.full_name}</p>
                  <p className="text-xs text-muted-foreground">{d.payment_method}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-heading font-bold text-primary text-lg">{Number(d.amount || 0).toLocaleString()} <span className="text-xs font-normal text-muted-foreground">RWF</span></p>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${statusColors[d.status] || ""}`}>{d.status}</span>
                </div>
              </div>

              <div className="space-y-1 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-3.5 w-3.5" /><span>{d.email}</span>
                </div>
                {d.phone && <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" /><span>{d.phone}</span>
                </div>}
              </div>

              {d.message && (
                <p className="text-sm text-muted-foreground italic bg-muted/40 rounded-xl p-3 mb-4">"{d.message}"</p>
              )}

              <div className="flex items-center gap-2">
                <Select value={d.status} onValueChange={v => updateStatus(d.id, v)}>
                  <SelectTrigger className="rounded-xl flex-1 h-9 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Pending", "Confirmed", "Cancelled"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <a href={`mailto:${d.email}`}>
                  <button className="h-9 px-3 rounded-xl bg-primary text-white text-xs font-medium hover:bg-primary/90 transition-colors">
                    Reply
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}