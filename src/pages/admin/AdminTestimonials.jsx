import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Quote, X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";


const empty = { name: "", role: "", photo: "", story: "", display_order: 0, status: "Published" };

export default function AdminTestimonials() {
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState(empty);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving]   = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => apiClient.entities('testimonials').list({ sort: 'display_order' }).then(d => { 
    const mapped = (d || []).map(t => ({
        ...t,
        name: t.author,
        story: t.content
    }));
    setItems(mapped); 
    setLoading(false); 
  });
  useEffect(() => { load(); }, []);


  const openCreate = () => { setForm(empty); setEditing(null); setShowForm(true); };
  const openEdit   = (t) => { setForm({ ...t }); setEditing(t.id); setShowForm(true); };
  const closeForm  = () => { setShowForm(false); setEditing(null); setForm(empty); };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await apiClient.uploadPhoto(file);
      setForm(f => ({ ...f, photo: url }));
    } catch (err) {
      alert('Photo upload failed: ' + err.message);
    }
    setUploading(false);
  };


  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, author: form.name, content: form.story };
    delete payload.name;
    delete payload.story;
    try {
        if (editing) {
            await apiClient.entities('testimonials').update(editing, payload);
        } else {
            await apiClient.entities('testimonials').create(payload);
        }
        await load();
        closeForm();
    } catch (error) {
        console.error("Save failed", error);
        alert("Failed to save testimonial.");
    }
    setSaving(false);
  };


  const handleDelete = async (id) => {
    if (!confirm("Delete this testimonial?")) return;
    try {
        await apiClient.entities('testimonials').delete(id);
        load();
    } catch (error) {
        console.error("Delete failed", error);
        alert("Failed to delete testimonial.");
    }
  };


  const toggleStatus = async (t) => {
    try {
        await apiClient.entities('testimonials').update(t.id, { status: t.status === "Published" ? "Draft" : "Published" });
        load();
    } catch (error) {
        console.error("Toggle status failed", error);
    }
  };


  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Testimonials</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage community stories shown on the homepage</p>
        </div>
        <Button onClick={openCreate} className="rounded-xl self-start">
          <Plus className="h-4 w-4 mr-2" /> Add Testimonial
        </Button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl border border-border shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="font-heading font-semibold text-lg">{editing ? "Edit Testimonial" : "Add Testimonial"}</h3>
              <button onClick={closeForm} className="h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <Label className="mb-2 block">Full Name *</Label>
                <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required className="rounded-xl" placeholder="e.g. Marie Uwase" />
              </div>
              <div>
                <Label className="mb-2 block">Role / Description</Label>
                <Input value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} className="rounded-xl" placeholder="e.g. Teen Mother, Kigali" />
              </div>
              <div>
                <Label className="mb-2 block">Impact Story *</Label>
                <Textarea value={form.story} onChange={e => setForm(f => ({ ...f, story: e.target.value }))} required rows={5} className="rounded-xl resize-none" placeholder="Their story in their own words..." />
              </div>
              <div>
                <Label className="mb-2 block">Photo</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Label htmlFor="t-photo" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-muted/50 transition-all text-sm text-muted-foreground">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Uploading..." : "Upload Photo"}
                      </div>
                    </Label>
                    <input id="t-photo" type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} disabled={uploading} />
                    {form.photo && <img src={apiClient.getImageUrl(form.photo)} alt="Preview" className="h-12 w-12 rounded-full object-cover border border-border" />}
                  </div>
                  <Input value={form.photo} onChange={e => setForm(f => ({ ...f, photo: e.target.value }))} placeholder="Or paste photo URL" className="rounded-xl text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Status</Label>
                  <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v }))}>
                    <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Published">Published</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block">Display Order</Label>
                  <Input type="number" value={form.display_order} onChange={e => setForm(f => ({ ...f, display_order: +e.target.value }))} className="rounded-xl" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} className="flex-1 rounded-xl">
                  {saving ? "Saving..." : (editing ? "Save Changes" : "Add Testimonial")}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} className="rounded-xl">Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
          <Quote className="h-12 w-12 text-muted-foreground/20 mx-auto mb-3" />
          <p className="text-muted-foreground">No testimonials yet. Add your first one above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(t => (
            <div key={t.id} className="bg-card rounded-2xl border border-border shadow-sm p-5">
              <div className="flex items-start gap-4 mb-3">
                {t.photo ? (
                  <img src={apiClient.getImageUrl(t.photo)} alt={t.name} className="h-14 w-14 rounded-full object-cover border border-border shrink-0" />
                ) : (
                  <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Quote className="h-5 w-5 text-muted-foreground/40" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 justify-between">
                    <p className="font-heading font-semibold text-foreground text-sm">{t.name}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${t.status === "Published" ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`}>
                      {t.status}
                    </span>
                  </div>
                  {t.role && <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>}
                </div>
              </div>
              <p className="text-sm text-muted-foreground italic leading-relaxed line-clamp-3 mb-4">"{t.story}"</p>
              <div className="flex gap-2">
                <button onClick={() => toggleStatus(t)}
                  className="flex-1 h-8 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground transition-colors">
                  {t.status === "Published" ? "Unpublish" : "Publish"}
                </button>
                <button onClick={() => openEdit(t)} className="h-8 w-8 rounded-xl bg-muted hover:bg-muted/80 flex items-center justify-center">
                  <Pencil className="h-3 w-3 text-muted-foreground" />
                </button>
                <button onClick={() => handleDelete(t.id)} className="h-8 w-8 rounded-xl bg-muted hover:bg-destructive/10 flex items-center justify-center">
                  <Trash2 className="h-3 w-3 text-destructive" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}