import { useState, useEffect } from "react";
import { Users, Mail, Phone, Clock, CheckCircle, XCircle, Eye, MessageSquare, FileText, ExternalLink, Calendar, Zap, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";


const statusConfig = {
  "Pending":   { color: "bg-amber-100 text-amber-700 border-amber-200",       icon: Clock },
  "Reviewed":  { color: "bg-blue-100 text-blue-700 border-blue-200",          icon: Eye },
  "Accepted":  { color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle },
  "Contacted": { color: "bg-purple-100 text-purple-700 border-purple-200",    icon: MessageSquare },
  "Declined":  { color: "bg-red-100 text-red-700 border-red-200",             icon: XCircle },
};

export default function AdminVolunteers() {
  const [apps, setApps]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState("All");
  const [notesOpen, setNotesOpen] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [displayLimit, setDisplayLimit] = useState(10);

  const load = () => apiClient.entities('volunteers').list({ sort: '-created_at' }).then(d => { 
    const mapped = (d || []).map(v => ({
        ...v,
        full_name: v.name
    }));
    setApps(mapped); 
    setLoading(false); 
  });
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
        await apiClient.entities('volunteers').update(id, { status });
        load();
    } catch (error) {
        console.error("Update status failed", error);
    }
  };

  const updateNotes = async (id, notes) => {
    try {
        await apiClient.entities('volunteers').update(id, { admin_notes: notes });
        load();
    } catch (error) {
        console.error("Update notes failed", error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to permanently delete this application?")) return;
    try {
      await apiClient.entities('volunteers').delete(id);
      load();
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };


  const filters = ["All", "Pending", "Reviewed", "Accepted", "Contacted", "Declined"];
  
  const filtered = apps.filter(a => {
    const matchesFilter = filter === "All" || a.status === filter;
    const matchesSearch = !searchTerm || 
      a.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.skills?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.message?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const displayed = filtered.slice(0, displayLimit);
  const pendingCount = apps.filter(a => a.status === "Pending").length;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Volunteer Applications</h2>
          <p className="text-muted-foreground text-sm mt-1">Review skills, availability, and manage volunteer applicants</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search volunteers..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-9 rounded-xl bg-card border-border h-10"
          />
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
        {["All", "Pending", "Reviewed", "Accepted", "Declined"].map(s => {
          const count = s === "All" ? apps.length : apps.filter(a => a.status === s).length;
          return (
            <button key={s} onClick={() => { setFilter(s); setDisplayLimit(10); }}
              className={`rounded-2xl border p-3 text-left transition-all ${filter === s ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/30"}`}>
              <p className={`font-heading text-2xl font-bold ${filter === s ? "text-primary" : "text-foreground"}`}>{count}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s}</p>
            </button>
          );
        })}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map(f => (
          <button key={f} onClick={() => { setFilter(f); setDisplayLimit(10); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
            {f}
            {f === "Pending" && pendingCount > 0 && (
              <span className="ml-2 bg-rose-500 text-white text-xs rounded-full px-1.5 py-0.5">{pendingCount}</span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
          <Users className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No volunteer applications found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {displayed.map(app => {
              const sc = statusConfig[app.status] || statusConfig["Pending"];
              const StatusIcon = sc.icon;
              return (
                <div key={app.id} className="bg-card rounded-2xl border border-border shadow-sm p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="font-heading font-semibold text-foreground">{app.full_name}</p>
                      <p className="text-xs text-muted-foreground font-medium">{app.opportunity}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${sc.color}`}>
                      <StatusIcon className="h-3 w-3" />{app.status}
                    </span>
                  </div>

                  {/* Contact */}
                  <div className="space-y-1 mb-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-3.5 w-3.5" /><span>{app.email}</span>
                    </div>
                    {app.phone && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-3.5 w-3.5" /><span>{app.phone}</span>
                      </div>
                    )}
                  </div>

                  {/* Skills & Availability badges */}
                  {(app.skills || app.availability || app.hours_per_week) && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {app.availability && (
                        <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                          <Calendar className="h-3 w-3" />{app.availability}
                        </span>
                      )}
                      {app.hours_per_week && (
                        <span className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                          <Clock className="h-3 w-3" />{app.hours_per_week}
                        </span>
                      )}
                    </div>
                  )}

                  {app.skills && (
                    <div className="mb-3 p-3 bg-muted/50 rounded-xl">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1 flex items-center gap-1">
                        <Zap className="h-3 w-3" /> Skills
                      </p>
                      <p className="text-sm text-foreground/80 leading-relaxed">{app.skills}</p>
                    </div>
                  )}

                  {app.message && (
                    <p className="text-sm text-muted-foreground bg-muted/40 rounded-xl p-3 leading-relaxed line-clamp-3 mb-3 italic">
                      "{app.message}"
                    </p>
                  )}

                  {app.cv_url && (
                    <a href={apiClient.getImageUrl(app.cv_url)} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:underline mb-3">
                      <FileText className="h-4 w-4" />View CV / Resume<ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  {app.admin_notes && (
                    <div className="mt-2 mb-3 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                      <p className="text-xs text-amber-700 font-medium mb-1">Admin Notes:</p>
                      <p className="text-xs text-amber-600">{app.admin_notes}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-3">
                    <Select value={app.status} onValueChange={v => updateStatus(app.id, v)}>
                      <SelectTrigger className="rounded-xl flex-1 h-9 text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Pending","Reviewed","Accepted","Contacted","Declined"].map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <button onClick={() => setNotesOpen(notesOpen === app.id ? null : app.id)}
                      className="h-9 px-3 rounded-xl bg-muted hover:bg-muted/80 text-xs font-medium text-muted-foreground transition-colors">
                      Notes
                    </button>
                    <a href={`mailto:${app.email}`}>
                      <Button size="sm" className="rounded-xl h-9 text-xs">Reply</Button>
                    </a>
                    <button onClick={() => handleDelete(app.id)}
                      className="h-9 w-9 rounded-xl flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all border border-red-100"
                      title="Delete Application">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {notesOpen === app.id && (
                    <NotesEditor app={app} onSave={async (notes) => { await updateNotes(app.id, notes); setNotesOpen(null); }} />
                  )}
                </div>
              );
            })}
          </div>

          {filtered.length > displayLimit && (
            <div className="flex justify-center pt-6">
              <Button 
                variant="outline" 
                onClick={() => setDisplayLimit(prev => prev + 10)}
                className="rounded-xl px-8"
              >
                Load More Volunteers
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function NotesEditor({ app, onSave }) {
  const [notes, setNotes]   = useState(app.admin_notes || "");
  const [saving, setSaving] = useState(false);
  return (
    <div className="mt-4 pt-4 border-t border-border">
      <p className="text-xs font-medium text-muted-foreground mb-2">Admin Notes</p>
      <Textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Add internal notes..." className="rounded-xl resize-none text-sm" />
      <Button size="sm" disabled={saving} onClick={async () => { setSaving(true); await onSave(notes); setSaving(false); }} className="mt-2 rounded-xl">
        {saving ? "Saving..." : "Save Notes"}
      </Button>
    </div>
  );
}