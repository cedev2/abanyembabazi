import { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { apiClient } from "@/api/client";


export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    apiClient.testimonials.getAll().then(d => setTestimonials((d || []).filter(t => t.status === "Published")));
  }, []);


  if (testimonials.length === 0) return null;

  const prev = () => setCurrent(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(i => (i + 1) % testimonials.length);
  const t = testimonials[current];

  return (
    <section className="py-28 bg-foreground text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Voices of Hope</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="font-heading text-5xl font-bold text-white">Stories That Inspire</h2>
        </div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/5 border border-white/10 p-10 sm:p-14">
            {/* Quote icon */}
            <Quote className="h-10 w-10 text-primary/60 mb-6" />

            <p className="font-heading text-xl sm:text-2xl italic text-white/90 leading-relaxed mb-10">
              "{t.content}"
            </p>


            <div className="flex items-center gap-4">
              {t.photo ? (
                <img src={apiClient.getImageUrl(t.photo)} alt={t.author} className="h-14 w-14 object-cover border-2 border-primary/40" />
              ) : (
                <div className="h-14 w-14 bg-white/10 flex items-center justify-center border border-white/20">
                  <Users className="h-6 w-6 text-white/40" />
                </div>
              )}
              <div>
                <p className="font-heading font-bold text-white text-base">{t.author}</p>
                {t.role && <p className="text-sm text-white/50 mt-0.5">{t.role}</p>}
              </div>

            </div>

            {/* Navigation arrows */}
            {testimonials.length > 1 && (
              <div className="absolute right-8 bottom-8 flex items-center gap-2">
                <button onClick={prev} className="h-9 w-9 border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <ChevronLeft className="h-4 w-4 text-white" />
                </button>
                <button onClick={next} className="h-9 w-9 border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <ChevronRight className="h-4 w-4 text-white" />
                </button>
              </div>
            )}
          </div>

          {/* Dots */}
          {testimonials.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`h-1.5 transition-all ${i === current ? "w-8 bg-primary" : "w-1.5 bg-white/20"}`} />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}