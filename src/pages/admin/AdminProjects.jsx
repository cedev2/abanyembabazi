import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, FolderOpen, X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";


const CATEGORIES = ["Street Children", "Hospital Care", "Teen Mothers", "Food Program", "Education", "Other"];
const STATUSES = ["Active", "Completed", "Planned"];

const emptyForm = { title: "", description: "", category: "", photo: "", status: "Active", impact_count: "" };

const categoryColors = {
  "Street Children": "bg-orange-100 text-orange-700",
  "Hospital Care": "bg-emerald-100 text-emerald-700",
  "Teen Mothers": "bg-rose-100 text-rose-700",
  "Food Program": "bg-amber-100 text-amber-700",
  "Education": "bg-blue-100 text-blue-700",
  "Other": "bg-muted text-muted-foreground",
};

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => apiClient.entities('projects').list({ sort: '-created_at' }).then(d => { setProjects(d || []); setLoading(false); });
  useEffect(() => { load(); }, []);


  const openCreate = () => { setForm(emptyForm); setEditing(null); setShowForm(true); };
  const openEdit = (p) => { setForm({ ...p, impact_count: p.impact_count ?? "" }); setEditing(p.id); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); setForm(emptyForm); };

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
    const payload = { ...form, impact_count: form.impact_count ? +form.impact_count : null };
    try {
        if (editing) {
            await apiClient.entities('projects').update(editing, payload);
        } else {
            await apiClient.entities('projects').create(payload);
        }
        await load();
        closeForm();
    } catch (error) {
        console.error("Save failed", error);
        alert("Failed to save project.");
    }
    setSaving(false);
  };


  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    try {
        await apiClient.entities('projects').delete(id);
        load();
    } catch (error) {
        console.error("Delete failed", error);
        alert("Failed to delete project.");
    }
  };


  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Projects Management</h2>
          <p className="text-muted-foreground text-sm mt-1">Add, edit, or remove projects and programs</p>
        </div>
        <Button onClick={openCreate} className="rounded-xl self-start">
          <Plus className="h-4 w-4 mr-2" />
          Add Project
        </Button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl border border-border shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="font-heading font-semibold text-lg">{editing ? "Edit Project" : "Add Project"}</h3>
              <button onClick={closeForm} className="h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <Label className="mb-2 block">Project Title *</Label>
                <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required className="rounded-xl" />
              </div>
              <div>
                <Label className="mb-2 block">Category *</Label>
                <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2 block">Status</Label>
                <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v }))}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2 block">Photo</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Label htmlFor="proj-photo" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-muted/50 transition-all text-sm text-muted-foreground">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Uploading..." : "Upload Photo"}
                      </div>
                    </Label>
                    <input id="proj-photo" type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} disabled={uploading} />
                    {form.photo && <img src={apiClient.getImageUrl(form.photo)} alt="Preview" className="h-12 w-12 rounded-lg object-cover border border-border" />}
                  </div>
                  <Input value={form.photo} onChange={e => setForm(f => ({ ...f, photo: e.target.value }))} placeholder="Or paste photo URL" className="rounded-xl text-sm" />
                </div>
              </div>
              <div>
                <Label className="mb-2 block">Description</Label>
                <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={4} className="rounded-xl resize-none" />
              </div>
              <div>
                <Label className="mb-2 block">Learn More Link (URL)</Label>
                <Input value={form.link || ""} onChange={e => setForm(f => ({ ...f, link: e.target.value }))} placeholder="https://..." className="rounded-xl" />
              </div>
              <div>
                <Label className="mb-2 block">People Helped (Number)</Label>
                <Input type="number" value={form.impact_count} onChange={e => setForm(f => ({ ...f, impact_count: e.target.value }))} placeholder="e.g. 250" className="rounded-xl" />
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} className="flex-1 rounded-xl">
                  {saving ? "Saving..." : (editing ? "Save Changes" : "Add Project")}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} className="rounded-xl">Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Projects List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
          <FolderOpen className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No projects yet. Add your first project above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map(project => (
            <div key={project.id} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm flex gap-4 p-4">
              <div className="h-20 w-20 rounded-xl overflow-hidden bg-muted shrink-0">
                {project.photo ? (
                  <img src={apiClient.getImageUrl(project.photo)} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FolderOpen className="h-7 w-7 text-muted-foreground/30" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-heading font-semibold text-sm text-foreground leading-tight truncate">{project.title}</p>
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => openEdit(project)} className="h-7 w-7 rounded-lg bg-muted hover:bg-muted/80 flex items-center justify-center">
                      <Pencil className="h-3 w-3 text-muted-foreground" />
                    </button>
                    <button onClick={() => handleDelete(project.id)} className="h-7 w-7 rounded-lg bg-muted hover:bg-destructive/10 flex items-center justify-center">
                      <Trash2 className="h-3 w-3 text-destructive" />
                    </button>
                  </div>
                </div>
                <span className={`inline-block text-xs px-2 py-0.5 rounded-full ${categoryColors[project.category] || "bg-muted text-muted-foreground"}`}>
                  {project.category}
                </span>
                {project.description && (
                  <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">{project.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}