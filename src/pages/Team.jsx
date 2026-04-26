import { useState, useEffect } from "react";
import { Users } from "lucide-react";
import { apiClient } from "@/api/client";


const roleOrder = [
  "Founder", "President", "Vice President", "Health Care",
  "Conflict Resolution", "County Audit President", "Patient Aids",
  "County Treasurer", "Project Manager", "Staff Member"
];

export default function Team() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    apiClient.staff.getAll().then(data => {
      const sorted = [...(data || [])].sort((a, b) => {
        const ai = roleOrder.indexOf(a.role);
        const bi = roleOrder.indexOf(b.role);
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      });
      setStaff(sorted);
      setLoading(false);
    });
  }, []);


  const roleColors = {
    "Founder": "bg-amber-100 text-amber-600",
    "President": "bg-blue-100 text-blue-600",
    "Vice President": "bg-purple-100 text-purple-600",
    "Health Care": "bg-emerald-100 text-emerald-600",
    "Conflict Resolution": "bg-orange-100 text-orange-600",
    "County Audit President": "bg-rose-100 text-rose-600",
    "Patient Aids": "bg-teal-100 text-teal-600",
    "County Treasurer": "bg-indigo-100 text-indigo-600",
    "Project Manager": "bg-cyan-100 text-cyan-600",
    "Staff Member": "bg-slate-100 text-slate-500",
  };

  return (
    <div className="font-body">
      {/* Header */}
      <section className="pt-32 pb-16 bg-foreground text-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">The People</p>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            Our Leadership Team
          </h1>
          <p className="text-background/70 text-lg max-w-xl mx-auto leading-relaxed">
            Dedicated professionals committed to serving Rwanda's most vulnerable communities 
            with compassion and excellence.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
            </div>
          ) : staff.length === 0 ? (
            <div className="text-center py-20">
              <Users className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">No team members added yet. Visit the admin panel to add staff.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {staff.map((member) => (
                <div
                  key={member.id}
                  className="group relative bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
                  onMouseEnter={() => setHovered(member.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Photo */}
                  <div className="relative h-72 overflow-hidden bg-muted">
                    {member.photo ? (
                      <img
                        src={apiClient.getImageUrl(member.photo)}
                        alt={member.full_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                        <Users className="h-20 w-20 text-muted-foreground/20" />
                      </div>
                    )}

                    {/* Quote overlay on hover */}
                    {member.quote && hovered === member.id && (
                      <div className="absolute inset-0 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-6 transition-all duration-300">
                        <p className="font-heading text-background text-center italic text-lg leading-relaxed">
                          "{member.quote}"
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-6 flex flex-col h-full">
                    <h3 className="font-heading font-bold text-2xl text-foreground tracking-wide mb-4">
                      {member.full_name}
                    </h3>
                    
                    <div>
                      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5 ${roleColors[member.role] || roleColors["Staff Member"]}`}>
                        {member.role}
                      </span>
                    </div>

                    {member.bio && (
                      <p className="text-sm text-foreground/80 leading-relaxed mb-6 flex-grow">{member.bio}</p>
                    )}
                    
                    <p className="text-xs text-muted-foreground/60 italic mt-auto">
                      ✦ Hover to see their personal mission
                    </p>
                  </div>

                  {/* Accent line */}
                  <div className="h-1.5 bg-gradient-to-r from-primary/80 to-primary/40 group-hover:from-primary group-hover:to-primary/80 transition-all duration-500 absolute bottom-0 left-0 right-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}