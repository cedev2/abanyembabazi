import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, Tag, ArrowRight, Newspaper } from "lucide-react";
import { apiClient } from "@/api/client";

import { format } from "date-fns";

const categoryColors = {
  "Community Progress": "bg-emerald-100 text-emerald-700",
  "Upcoming Events":    "bg-blue-100 text-blue-700",
  "Health Updates":     "bg-rose-100 text-rose-700",
  "Education":          "bg-amber-100 text-amber-700",
  "Fundraising":        "bg-purple-100 text-purple-700",
  "Announcements":      "bg-orange-100 text-orange-700",
};

export default function News() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    apiClient.blog.getAll().then(d => {
      setPosts((d || []).filter(p => p.status === "Published"));
      setLoading(false);
    });
  }, []);


  const categories = ["All", ...Array.from(new Set(posts.map(p => p.category)))];
  const filtered = filter === "All" ? posts : posts.filter(p => p.category === filter);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  if (selected) {
    return (
      <div className="font-body">
        <div className="pt-24 pb-6 bg-foreground text-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <button onClick={() => setSelected(null)} className="flex items-center gap-2 text-background/60 hover:text-background text-sm mb-6 transition-colors">
              <ArrowRight className="h-4 w-4 rotate-180" /> Back to News
            </button>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[selected.category] || "bg-muted text-muted-foreground"}`}>
              {selected.category}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mt-4 mb-4 leading-tight">{selected.title}</h1>
            <div className="flex items-center gap-4 text-background/60 text-sm">
              {selected.author && <span>By {selected.author}</span>}
              {selected.published_date && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {format(new Date(selected.published_date), "MMMM d, yyyy")}
                </span>
              )}
            </div>
          </div>
        </div>
        {selected.photo && (
          <div className="w-full h-72 sm:h-96 overflow-hidden">
            <img src={apiClient.getImageUrl(selected.photo)} alt={selected.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {selected.excerpt && (
            <p className="text-lg text-muted-foreground font-medium leading-relaxed mb-8 border-l-4 border-primary pl-4">{selected.excerpt}</p>
          )}
          <div className="prose prose-slate max-w-none text-foreground leading-relaxed whitespace-pre-wrap">
            {selected.content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-body">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-foreground text-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">Stay Informed</p>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-4 leading-tight">News & Updates</h1>
          <p className="text-background/70 text-lg max-w-xl mx-auto">
            Stories of hope, progress, and community from Abanyembabazi Organization.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
                {c}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
              <Newspaper className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No published posts yet.</p>
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {featured && (
                <div onClick={() => setSelected(featured)}
                  className="cursor-pointer group mb-12 rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all bg-card flex flex-col lg:flex-row">
                  <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden bg-muted">
                    {featured.photo ? (
                      <img src={apiClient.getImageUrl(featured.photo)} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Newspaper className="h-16 w-16 text-muted-foreground/20" />
                      </div>
                    )}
                  </div>
                  <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[featured.category] || "bg-muted"}`}>{featured.category}</span>
                      <span className="text-xs text-muted-foreground bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">Featured</span>
                    </div>
                    <h2 className="font-heading text-3xl font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">{featured.title}</h2>
                    {featured.excerpt && <p className="text-muted-foreground leading-relaxed mb-5">{featured.excerpt}</p>}
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground flex items-center gap-4">
                        {featured.author && <span>{featured.author}</span>}
                        {featured.published_date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {format(new Date(featured.published_date), "MMM d, yyyy")}
                          </span>
                        )}
                      </div>
                      <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              )}

              {/* Post Grid */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map(post => (
                    <div key={post.id} onClick={() => setSelected(post)}
                      className="cursor-pointer group bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-all">
                      <div className="h-48 overflow-hidden bg-muted">
                        {post.photo ? (
                          <img src={apiClient.getImageUrl(post.photo)} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Newspaper className="h-10 w-10 text-muted-foreground/20" />
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${categoryColors[post.category] || "bg-muted"}`}>{post.category}</span>
                        </div>
                        <h3 className="font-heading font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                        {post.excerpt && <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.excerpt}</p>}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{post.author || ""}</span>
                          {post.published_date && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(post.published_date), "MMM d, yyyy")}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}