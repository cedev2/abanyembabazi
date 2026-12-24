import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Calendar, X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";

import { format, parseISO } from "date-fns";

const CATEGORIES = ["Community", "Health", "Education", "Fundraising", "Volunteer", "Other"];
const STATUSES   = ["Upcoming", "Ongoing", "Completed", "Cancelled"];

const emptyForm = { title: "", description: "", date: "", time: "", location: "", category: "Community", image: "", status: "Upcoming" };

const statusColors = {
  "Upcoming":  "bg-emerald-100 text-emerald-700",
  "Ongoing":   "bg-blue-100 text-blue-700",
  "Completed": "bg-gray-100 text-gray-500",
  "Cancelled": "bg-red-100 text-red-600",
};

export default function AdminEvents() {
  const [events, setEvents]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState(emptyForm);
  const [editing, setEditing]   = useState(null);
  const [saving, setSaving]     = useState(false);
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter]     = useState("All");

  const load = () => apiClient.entities('events').list({ sort: 'date' }).then(d => { 
    const mapped = (d || []).map(e => ({
        ...e,
        image: e.photo
    }));
    setEvents(mapped); 
    setLoading(false); 
  });
  useEffect(() => { load(); }, []);


  const openCreate = () => { setForm(emptyForm); setEditing(null); setShowForm(true); };
  const openEdit   = (e) => { setForm({ ...e }); setEditing(e.id); setShowForm(true); };
  const closeForm  = () => { setShowForm(false); setEditing(null); setForm(emptyForm); };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await apiClient.uploadPhoto(file);
      setForm(f => ({ ...f, image: url }));
    } catch (err) {
      alert('Photo upload failed: ' + err.message);
    }
    setUploading(false);
  };


  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, photo: form.image };
    delete payload.image;
    try {
        if (editing) {
            await apiClient.entities('events').update(editing, payload);
        } else {
            await apiClient.entities('events').create(payload);
        }
        await load();
        closeForm();
    } catch (error) {
        console.error("Save failed", error);
        alert("Failed to save event.");
    }
    setSaving(false);
  };


  const handleDelete = async (id) => {
    if (!confirm("Delete this event?")) return;
    try {
        await apiClient.entities('events').delete(id);
        load();
    } catch (error) {
        console.error("Delete failed", error);
        alert("Failed to delete event.");
    }
  };


  const filtered = filter === "All" ? events : events.filter(e => e.status === filter);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Events Management</h2>
          <p className="text-muted-foreground text-sm mt-1">Create and manage community events</p>
        </div>
        <Button onClick={openCreate} className="rounded-xl self-start">
          <Plus className="h-4 w-4 mr-2" /> Add Event
        </Button>
      </div>

      {/* Status filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["All", ...STATUSES].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            }`}>
            {s}
            {s !== "All" && (
              <span className="ml-1.5 text-xs opacity-60">({events.filter(e => e.status === s).length})</span>
            )}
          </button>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl border border-border shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="font-heading font-semibold text-lg">{editing ? "Edit Event" : "Add New Event"}</h3>
              <button onClick={closeForm} className="h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <Label className="mb-2 block">Event Title *</Label>
                <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required className="rounded-xl" placeholder="e.g. Community Health Day" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Date *</Label>
                  <Input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required className="rounded-xl" />
                </div>
                <div>
                  <Label className="mb-2 block">Time</Label>
                  <Input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className="rounded-xl" />
                </div>
              </div>

              <div>
                <Label className="mb-2 block">Location</Label>
                <Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="rounded-xl" placeholder="e.g. Kigali Convention Centre" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Category</Label>
                  <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                    <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block">Status</Label>
                  <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v }))}>
                    <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="mb-2 block">Event Image</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Label htmlFor="event-img" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-muted/50 transition-all text-sm text-muted-foreground">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Uploading..." : "Upload Image"}
                      </div>
                    </Label>
                    <input id="event-img" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                    {form.image && <img src={apiClient.getImageUrl(form.image)} alt="Preview" className="h-12 w-12 rounded-lg object-cover border border-border" />}
                  </div>
                  <Input value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="Or paste image URL" className="rounded-xl text-sm" />
                </div>
              </div>

              <div>
                <Label className="mb-2 block">Description</Label>
                <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={4} className="rounded-xl resize-none" placeholder="Describe the event..." />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} className="flex-1 rounded-xl">
                  {saving ? "Saving..." : editing ? "Save Changes" : "Create Event"}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} className="rounded-xl">Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Events List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
          <Calendar className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No events yet. Create your first event above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(event => (
            <div key={event.id} className="bg-card rounded-2xl border border-border shadow-sm p-4 flex items-center gap-4">
              {/* Date block */}
              <div className="h-14 w-14 bg-primary/10 flex flex-col items-center justify-center text-primary shrink-0 rounded-xl">
                <span className="font-heading font-bold text-xl leading-none">{format(parseISO(event.date), "d")}</span>
                <span className="text-xs font-semibold tracking-wide">{format(parseISO(event.date), "MMM").toUpperCase()}</span>
              </div>

              {event.image && (
                <img src={apiClient.getImageUrl(event.image)} alt={event.title} className="h-14 w-20 object-cover rounded-lg border border-border shrink-0 hidden sm:block" />
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="font-heading font-semibold text-foreground truncate">{event.title}</p>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColors[event.status]}`}>{event.status}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                  {event.time && <span>🕐 {event.time}</span>}
                  {event.location && <span>📍 {event.location}</span>}
                  {event.category && <span className="font-medium text-primary">{event.category}</span>}
                </div>
              </div>

              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(event)} className="h-8 w-8 rounded-lg bg-muted hover:bg-muted/80 flex items-center justify-center">
                  <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
                <button onClick={() => handleDelete(event.id)} className="h-8 w-8 rounded-lg bg-muted hover:bg-destructive/10 flex items-center justify-center">
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}