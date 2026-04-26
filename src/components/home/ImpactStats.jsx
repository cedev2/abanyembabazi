import { motion } from "framer-motion";
import { Heart, Users, Home, HandHeart } from "lucide-react";

const stats = [
  { icon: Users, label: "Children Helped", value: "500+", description: "Street children given food and shelter" },
  { icon: Heart, label: "Healthcare", value: "200+", description: "Hospital patients supported" },
  { icon: Home, label: "Teen Mothers", value: "100+", description: "Girls helped through difficult births" },
  { icon: HandHeart, label: "Active Programs", value: "8+", description: "Community programs running" },
];

export default function ImpactStats() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-widest">Our Impact</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Making a Difference
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group text-center p-8 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/20 transition-all duration-500"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="font-heading text-4xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="font-medium text-sm text-foreground mb-1">{stat.label}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}