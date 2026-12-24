import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Users, X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";


const ROLES = ["Founder", "President", "Vice President", "Health Care", "Conflict Resolution",
  "County Audit President", "Patient Aids", "County Treasurer", "Project Manager", "Staff Member"];

const emptyForm = { full_name: "", role: "", bio: "", quote: "", photo: "", display_order: 0 };

export default function AdminStaff() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => apiClient.entities('staff').list({ sort: 'display_order' }).then(d => { setStaff(d || []); setLoading(false); });
  useEffect(() => { load(); }, []);


  const openCreate = () => { setForm(emptyForm); setEditing(null); setShowForm(true); };
  const openEdit = (m) => { setForm({ ...m }); setEditing(m.id); setShowForm(true); };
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
    try {
        if (editing) {
            await apiClient.entities('staff').update(editing, form);
        } else {
            await apiClient.entities('staff').create(form);
        }
        await load();
        closeForm();
    } catch (error) {
        console.error("Save failed", error);
        alert("Failed to save staff member.");
    }
    setSaving(false);
  };


  const handleDelete = async (id) => {
    if (!confirm("Delete this staff member?")) return;
    try {
        await apiClient.entities('staff').delete(id);
        load();
    } catch (error) {
        console.error("Delete failed", error);
        alert("Failed to delete staff member.");
    }
  };


  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Staff Management</h2>
          <p className="text-muted-foreground text-sm mt-1">Add, edit, or remove team members</p>
        </div>
        <Button onClick={openCreate} className="rounded-xl self-start">
          <Plus className="h-4 w-4 mr-2" />
          Add Staff Member
        </Button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl border border-border shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="font-heading font-semibold text-lg">{editing ? "Edit Staff Member" : "Add Staff Member"}</h3>
              <button onClick={closeForm} className="h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <Label className="mb-2 block">Full Name *</Label>
                <Input value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} required className="rounded-xl" />
              </div>
              <div>
                <Label className="mb-2 block">Role *</Label>
                <Select value={form.role} onValueChange={v => setForm(f => ({ ...f, role: v }))}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2 block">Photo</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Label htmlFor="photo-upload" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-muted/50 transition-all text-sm text-muted-foreground">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Uploading..." : "Upload Photo"}
                      </div>
                    </Label>
                    <input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} disabled={uploading} />
                    {form.photo && <img src={apiClient.getImageUrl(form.photo)} alt="Preview" className="h-12 w-12 rounded-lg object-cover border border-border" />}
                  </div>
                  <Input value={form.photo} onChange={e => setForm(f => ({ ...f, photo: e.target.value }))} placeholder="Or paste photo URL" className="rounded-xl text-sm" />
                </div>
              </div>
              <div>
                <Label className="mb-2 block">Biography</Label>
                <Textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} rows={3} placeholder="Short biography..." className="rounded-xl resize-none" />
              </div>
              <div>
                <Label className="mb-2 block">Personal Quote</Label>
                <Input value={form.quote} onChange={e => setForm(f => ({ ...f, quote: e.target.value }))} placeholder="Their personal mission statement..." className="rounded-xl" />
              </div>
              <div>
                <Label className="mb-2 block">Display Order</Label>
                <Input type="number" value={form.display_order} onChange={e => setForm(f => ({ ...f, display_order: +e.target.value }))} className="rounded-xl" />
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} className="flex-1 rounded-xl">
                  {saving ? "Saving..." : (editing ? "Save Changes" : "Add Member")}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} className="rounded-xl">Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Staff List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : staff.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
          <Users className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No staff members yet. Add your first team member above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {staff.map(member => (
            <div key={member.id} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="flex items-center gap-4 p-4">
                <div className="h-16 w-16 rounded-xl overflow-hidden bg-muted shrink-0">
                  {member.photo ? (
                    <img src={apiClient.getImageUrl(member.photo)} alt={member.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Users className="h-7 w-7 text-muted-foreground/30" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-semibold text-foreground text-sm leading-tight truncate">{member.full_name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{member.role}</p>
                  {member.bio && <p className="text-xs text-muted-foreground/70 mt-1 line-clamp-2">{member.bio}</p>}
                </div>
              </div>
              <div className="flex gap-2 px-4 pb-4">
                <Button size="sm" variant="outline" className="flex-1 rounded-xl text-xs" onClick={() => openEdit(member)}>
                  <Pencil className="h-3 w-3 mr-1" /> Edit
                </Button>
                <Button size="sm" variant="outline" className="rounded-xl text-xs text-destructive hover:bg-destructive/10" onClick={() => handleDelete(member.id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}