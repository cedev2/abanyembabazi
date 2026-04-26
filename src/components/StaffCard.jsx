import { motion } from "framer-motion";
import { User } from "lucide-react";

export default function StaffCard({ member, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-500"
    >
      {/* Photo */}
      <div className="aspect-[3/4] bg-muted overflow-hidden">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.full_name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <User className="h-16 w-16 text-muted-foreground/30" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-heading font-bold text-lg">{member.full_name}</h3>
        <p className="text-primary text-sm font-medium mt-1">{member.role}</p>
        {member.bio && (
          <p className="text-muted-foreground text-xs leading-relaxed mt-3 line-clamp-3">
            {member.bio}
          </p>
        )}
      </div>

      {/* Hover Quote Overlay */}
      {member.quote && (
        <div className="absolute inset-0 bg-foreground/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
          <p className="font-heading text-background text-center italic text-lg leading-relaxed">
            "{member.quote}"
          </p>
        </div>
      )}
    </motion.div>
  );
}