import { useState, useEffect } from "react";
import { Heart, Filter, X, ExternalLink, Users, ArrowRight } from "lucide-react";
import { apiClient } from "@/api/client";


const CATEGORIES = ["All", "Street Children", "Hospital Care", "Teen Mothers", "Food Program", "Education", "Other"];

const categoryColors = {
  "Street Children": "bg-orange-100 text-orange-700",
  "Hospital Care":   "bg-emerald-100 text-emerald-700",
  "Teen Mothers":    "bg-rose-100 text-rose-700",
  "Food Program":    "bg-amber-100 text-amber-700",
  "Education":       "bg-blue-100 text-blue-700",
  "Other":           "bg-muted text-muted-foreground",
};

const statusColors = {
  "Active":    "bg-green-100 text-green-700",
  "Completed": "bg-blue-100 text-blue-700",
  "Planned":   "bg-yellow-100 text-yellow-700",
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [active, setActive]     = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    apiClient.projects.getAll().then(data => {
      setProjects(data || []);
      setLoading(false);
    });
  }, []);


  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);
  const featured = filtered[0];
  const rest     = filtered.slice(1);

  return (
    <div className="font-body">

      {/* Hero */}
      <section className="pt-32 pb-16 bg-foreground text-background">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Our Impact</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-6">Project Archives</h1>
          <p className="text-background/60 text-lg max-w-xl mx-auto leading-relaxed">
            A transparent record of every program, every life touched, and every story of transformation.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 sm:top-20 z-40 bg-background border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            <Filter className="h-4 w-4 text-muted-foreground shrink-0 mr-1" />
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">No projects in this category yet.</p>
            </div>
          ) : (
            <>
              {/* Featured project */}
              {featured && (
                <div
                  onClick={() => setSelected(featured)}
                  className="group cursor-pointer grid grid-cols-1 lg:grid-cols-2 gap-0 mb-12 border border-border overflow-hidden hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative h-72 lg:h-auto overflow-hidden bg-muted">
                    {featured.photo ? (
                      <img src={apiClient.getImageUrl(featured.photo)} alt={featured.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                        <Heart className="h-20 w-20 text-muted-foreground/20" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 ${categoryColors[featured.category] || ""}`}>
                      {featured.category}
                    </span>
                  </div>
                  <div className="p-10 lg:p-14 flex flex-col justify-center bg-card">
                    <span className={`inline-block self-start text-xs font-medium px-3 py-1 rounded-full mb-4 ${statusColors[featured.status] || ""}`}>
                      {featured.status}
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">{featured.title}</h2>
                    {featured.description && (
                      <p className="text-muted-foreground leading-relaxed mb-6">{featured.description}</p>
                    )}
                    {featured.impact_count && (
                      <div className="flex items-center gap-2 mb-6">
                        <Users className="h-4 w-4 text-primary" />
                        <span className="text-sm font-bold text-primary">{featured.impact_count.toLocaleString()} people impacted</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      View Details <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              )}

              {/* Rest of the grid */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map(project => (
                    <div key={project.id} onClick={() => setSelected(project)}
                      className="group cursor-pointer bg-card border border-border overflow-hidden hover:shadow-xl transition-all duration-400">
                      <div className="relative h-52 overflow-hidden bg-muted">
                        {project.photo ? (
                          <img src={apiClient.getImageUrl(project.photo)} alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Heart className="h-12 w-12 text-muted-foreground/20" />
                          </div>
                        )}
                        <span className={`absolute top-3 right-3 text-xs font-medium px-2.5 py-0.5 rounded-full ${statusColors[project.status] || "bg-muted text-muted-foreground"}`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="p-6">
                        <span className={`inline-block text-xs font-semibold px-3 py-1 mb-3 ${categoryColors[project.category] || "bg-muted text-muted-foreground"}`}>
                          {project.category}
                        </span>
                        <h3 className="font-heading font-bold text-foreground text-lg mb-2 leading-tight">{project.title}</h3>
                        {project.description && (
                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{project.description}</p>
                        )}
                        {project.impact_count && (
                          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <p className="text-xs font-bold text-primary">{project.impact_count.toLocaleString()} people impacted</p>
                          </div>
                        )}
                      </div>
                      <div className="h-0.5 bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0 group-hover:via-primary transition-all duration-500" />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-background w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            {selected.photo && (
              <div className="h-72 overflow-hidden bg-muted">
                <img src={apiClient.getImageUrl(selected.photo)} alt={selected.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex gap-2 flex-wrap">
                  <span className={`text-xs font-semibold px-3 py-1 ${categoryColors[selected.category] || ""}`}>{selected.category}</span>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColors[selected.status] || ""}`}>{selected.status}</span>
                </div>
                <button onClick={() => setSelected(null)} className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 shrink-0">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">{selected.title}</h2>
              {selected.description && (
                <p className="text-muted-foreground leading-relaxed mb-6">{selected.description}</p>
              )}
              {selected.impact_count && (
                <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 mb-6">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-bold text-primary">{selected.impact_count.toLocaleString()} people impacted by this program</span>
                </div>
              )}
              {selected.link && (
                <a href={selected.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors">
                  Learn More <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}