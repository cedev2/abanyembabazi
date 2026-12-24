import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Newspaper, X, Upload, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/api/client";

import { format } from "date-fns";

const CATEGORIES = ["Community Progress", "Upcoming Events", "Health Updates", "Education", "Fundraising", "Announcements"];

const categoryColors = {
  "Community Progress": "bg-emerald-100 text-emerald-700",
  "Upcoming Events":    "bg-blue-100 text-blue-700",
  "Health Updates":     "bg-rose-100 text-rose-700",
  "Education":          "bg-amber-100 text-amber-700",
  "Fundraising":        "bg-purple-100 text-purple-700",
  "Announcements":      "bg-orange-100 text-orange-700",
};

const emptyForm = {
  title: "", slug: "", category: "", featured_image: "", excerpt: "",
  content: "", author: "", status: "Draft", published_date: ""
};

export default function AdminBlog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter] = useState("All");

  const load = () => apiClient.entities('blog').list({ sort: '-created_at' }).then(d => { 
    const mapped = (d || []).map(p => ({
        ...p,
        featured_image: p.photo
    }));
    setPosts(mapped); 
    setLoading(false); 
  });
  useEffect(() => { load(); }, []);


  const openCreate = () => { setForm({ ...emptyForm, published_date: new Date().toISOString().split("T")[0] }); setEditing(null); setShowForm(true); };
  const openEdit = (p) => { setForm({ ...p }); setEditing(p.id); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); setForm(emptyForm); };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await apiClient.uploadPhoto(file);
      setForm(f => ({ ...f, featured_image: url }));
    } catch (err) {
      alert('Photo upload failed: ' + err.message);
    }
    setUploading(false);
  };


  const generateSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const handleTitleChange = (val) => {
    setForm(f => ({ ...f, title: val, slug: f.slug || generateSlug(val) }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, photo: form.featured_image };
    delete payload.featured_image;
    try {
        if (editing) {
            await apiClient.entities('blog').update(editing, payload);
        } else {
            await apiClient.entities('blog').create(payload);
        }
        await load();
        closeForm();
    } catch (error) {
        console.error("Save failed", error);
        alert("Failed to save post.");
    }
    setSaving(false);
  };


  const handleDelete = async (id) => {
    if (!confirm("Delete this post?")) return;
    try {
        await apiClient.entities('blog').delete(id);
        load();
    } catch (error) {
        console.error("Delete failed", error);
        alert("Failed to delete post.");
    }
  };


  const toggleStatus = async (post) => {
    const newStatus = post.status === "Published" ? "Draft" : "Published";
    try {
        await apiClient.entities('blog').update(post.id, { status: newStatus });
        load();
    } catch (error) {
        console.error("Toggle status failed", error);
    }
  };


  const filters = ["All", "Published", "Draft"];
  const filtered = filter === "All" ? posts : posts.filter(p => p.status === filter);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">News & Blog</h2>
          <p className="text-muted-foreground text-sm mt-1">Publish updates, stories, and event announcements</p>
        </div>
        <Button onClick={openCreate} className="rounded-xl self-start">
          <Plus className="h-4 w-4 mr-2" /> New Post
        </Button>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 mb-6">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
            {f}
            {f !== "All" && <span className="ml-1.5 text-xs opacity-70">({posts.filter(p => p.status === f).length})</span>}
          </button>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-background rounded-2xl border border-border shadow-2xl w-full max-w-2xl my-8">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="font-heading font-semibold text-lg">{editing ? "Edit Post" : "New Post"}</h3>
              <button onClick={closeForm} className="h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <Label className="mb-2 block">Title *</Label>
                <Input value={form.title} onChange={e => handleTitleChange(e.target.value)} required className="rounded-xl" placeholder="Post title..." />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Category *</Label>
                  <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                    <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block">Status</Label>
                  <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v }))}>
                    <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Author</Label>
                  <Input value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))} className="rounded-xl" placeholder="Author name" />
                </div>
                <div>
                  <Label className="mb-2 block">Published Date</Label>
                  <Input type="date" value={form.published_date} onChange={e => setForm(f => ({ ...f, published_date: e.target.value }))} className="rounded-xl" />
                </div>
              </div>
              <div>
                <Label className="mb-2 block">Featured Image</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Label htmlFor="blog-img" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-muted/50 transition-all text-sm text-muted-foreground">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Uploading..." : "Upload Image"}
                      </div>
                    </Label>
                    <input id="blog-img" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                    {form.featured_image && <img src={apiClient.getImageUrl(form.featured_image)} alt="Preview" className="h-12 w-20 rounded-lg object-cover border border-border" />}
                  </div>
                  <Input value={form.featured_image} onChange={e => setForm(f => ({ ...f, featured_image: e.target.value }))} placeholder="Or paste image URL" className="rounded-xl text-sm" />
                </div>
              </div>
              <div>
                <Label className="mb-2 block">Short Excerpt</Label>
                <Textarea value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} rows={2} className="rounded-xl resize-none" placeholder="Brief summary shown in post cards..." />
              </div>
              <div>
                <Label className="mb-2 block">Full Content</Label>
                <Textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} rows={8} className="rounded-xl resize-none" placeholder="Write your full post content here..." />
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} className="flex-1 rounded-xl">
                  {saving ? "Saving..." : (editing ? "Save Changes" : "Create Post")}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} className="rounded-xl">Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Posts List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
          <Newspaper className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No posts yet. Create your first update above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(post => (
            <div key={post.id} className="bg-card rounded-2xl border border-border shadow-sm flex gap-4 p-4 items-start">
              <div className="h-16 w-24 rounded-xl overflow-hidden bg-muted shrink-0">
                {post.featured_image ? (
                  <img src={apiClient.getImageUrl(post.featured_image)} alt={post.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Newspaper className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-heading font-semibold text-sm text-foreground">{post.title}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[post.category] || "bg-muted text-muted-foreground"}`}>{post.category}</span>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => toggleStatus(post)} title={post.status === "Published" ? "Unpublish" : "Publish"}
                      className={`h-7 w-7 rounded-lg flex items-center justify-center ${post.status === "Published" ? "bg-emerald-100 text-emerald-600 hover:bg-emerald-200" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                      {post.status === "Published" ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    </button>
                    <button onClick={() => openEdit(post)} className="h-7 w-7 rounded-lg bg-muted hover:bg-muted/80 flex items-center justify-center">
                      <Pencil className="h-3 w-3 text-muted-foreground" />
                    </button>
                    <button onClick={() => handleDelete(post.id)} className="h-7 w-7 rounded-lg bg-muted hover:bg-destructive/10 flex items-center justify-center">
                      <Trash2 className="h-3 w-3 text-destructive" />
                    </button>
                  </div>
                </div>
                {post.excerpt && <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{post.excerpt}</p>}
                <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                  {post.author && <span>{post.author}</span>}
                  {post.published_date && <span>{format(new Date(post.published_date), "MMM d, yyyy")}</span>}
                  <span className={`px-2 py-0.5 rounded-full font-medium ${post.status === "Published" ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`}>{post.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}