import { useState, useEffect } from "react";
import { Calendar, Clock, MapPin, ChevronRight, Filter } from "lucide-react";
import { apiClient } from "@/api/client";

import { format, isPast, parseISO } from "date-fns";

const CATEGORIES = ["All", "Community", "Health", "Education", "Fundraising", "Volunteer", "Other"];

const categoryColors = {
  "Community":   "bg-blue-100 text-blue-700",
  "Health":      "bg-emerald-100 text-emerald-700",
  "Education":   "bg-violet-100 text-violet-700",
  "Fundraising": "bg-amber-100 text-amber-700",
  "Volunteer":   "bg-rose-100 text-rose-700",
  "Other":       "bg-gray-100 text-gray-600",
};

const statusColors = {
  "Upcoming":  "bg-emerald-100 text-emerald-700",
  "Ongoing":   "bg-blue-100 text-blue-700",
  "Completed": "bg-gray-100 text-gray-500",
  "Cancelled": "bg-red-100 text-red-600",
};

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    apiClient.events.getAll().then(d => { setEvents(d || []); setLoading(false); });
  }, []);


  const filtered = filter === "All" ? events : events.filter(e => e.category === filter);

  const upcoming = filtered.filter(e => e.status !== "Completed" && e.status !== "Cancelled");
  const past = filtered.filter(e => e.status === "Completed" || e.status === "Cancelled");

  return (
    <div className="font-body bg-background">

      {/* Hero */}
      <section className="pt-32 pb-16 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Community</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h1 className="font-heading text-6xl font-bold leading-tight">Upcoming Events</h1>
            <p className="text-white/50 text-sm max-w-sm leading-relaxed">
              Join us at our community gatherings, health clinics, fundraisers, and volunteer drives.
            </p>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="border-b border-border bg-background sticky top-[65px] z-30">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-1 py-3 overflow-x-auto scrollbar-hide">
            <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0 mr-2" />
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                  filter === cat
                    ? "bg-foreground text-white"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 border-2 border-dashed border-border">
            <Calendar className="h-14 w-14 text-muted-foreground/20 mx-auto mb-4" />
            <p className="font-heading text-xl font-bold text-foreground mb-2">No events found</p>
            <p className="text-muted-foreground text-sm">Check back soon for upcoming community events.</p>
          </div>
        ) : (
          <>
            {/* Upcoming */}
            {upcoming.length > 0 && (
              <div className="mb-20">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <div className="h-5 w-1 bg-primary" />
                  Upcoming & Ongoing
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcoming.map(event => (
                    <EventCard key={event.id} event={event} onClick={() => setSelected(event)} />
                  ))}
                </div>
              </div>
            )}

            {/* Past */}
            {past.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <div className="h-5 w-1 bg-muted-foreground/40" />
                  <span className="text-muted-foreground">Past Events</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-70">
                  {past.map(event => (
                    <EventCard key={event.id} event={event} onClick={() => setSelected(event)} past />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-background w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            {selected.image && (
              <div className="h-56 overflow-hidden">
                <img src={apiClient.getImageUrl(selected.image)} alt={selected.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className={`text-xs font-semibold px-3 py-1 ${categoryColors[selected.category] || "bg-muted text-muted-foreground"}`}>
                  {selected.category}
                </span>
                <span className={`text-xs font-semibold px-3 py-1 ${statusColors[selected.status] || ""}`}>
                  {selected.status}
                </span>
              </div>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">{selected.title}</h2>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 text-primary shrink-0" />
                  <span>{format(parseISO(selected.date), "EEEE, MMMM d, yyyy")}</span>
                </div>
                {selected.time && (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary shrink-0" />
                    <span>{selected.time}</span>
                  </div>
                )}
                {selected.location && (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span>{selected.location}</span>
                  </div>
                )}
              </div>
              {selected.description && (
                <p className="text-muted-foreground text-sm leading-relaxed border-t border-border pt-6">{selected.description}</p>
              )}
              <button onClick={() => setSelected(null)}
                className="mt-8 w-full border border-border py-3 text-sm font-medium text-muted-foreground hover:border-foreground hover:text-foreground transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EventCard({ event, onClick, past }) {
  const dateObj = parseISO(event.date);
  const day   = format(dateObj, "d");
  const month = format(dateObj, "MMM").toUpperCase();
  const year  = format(dateObj, "yyyy");

  return (
    <div onClick={onClick}
      className={`group border border-border bg-card overflow-hidden cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all duration-300 ${past ? "grayscale" : ""}`}>
      {event.photo ? (
        <div className="h-44 overflow-hidden">
          <img src={apiClient.getImageUrl(event.photo)} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      ) : (
        <div className="h-44 bg-muted flex items-center justify-center">
          <Calendar className="h-10 w-10 text-muted-foreground/20" />
        </div>
      )}

      <div className="p-5">
        {/* Date badge + category */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-1 text-xs font-bold text-primary border-l-2 border-primary pl-3">
            <span className="text-2xl font-heading leading-none">{day}</span>
            <div className="flex flex-col">
              <span>{month}</span>
              <span className="text-muted-foreground font-normal">{year}</span>
            </div>
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 ${categoryColors[event.category] || "bg-muted text-muted-foreground"}`}>
            {event.category}
          </span>
        </div>

        <h3 className="font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">{event.title}</h3>

        <div className="space-y-1.5">
          {event.time && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />{event.time}
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" /><span className="line-clamp-1">{event.location}</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
          View Details <ChevronRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}