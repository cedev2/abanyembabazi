import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const statusColors = {
  Active: "bg-green-100 text-green-800 border-green-200",
  Completed: "bg-blue-100 text-blue-800 border-blue-200",
  Planned: "bg-amber-100 text-amber-800 border-amber-200",
};

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all duration-500 group"
    >
      {/* Photo */}
      <div className="aspect-[4/3] bg-muted overflow-hidden relative">
        {project.photo ? (
          <img
            src={project.photo}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FolderOpen className="h-12 w-12 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="inline-block bg-foreground/80 backdrop-blur-sm text-background text-xs font-medium px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-heading font-bold text-lg">{project.title}</h3>
          {project.status && (
            <Badge variant="outline" className={`text-xs ${statusColors[project.status] || ""}`}>
              {project.status}
            </Badge>
          )}
        </div>
        {project.description && (
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
        )}
        {project.impact_count > 0 && (
          <div className="mt-4 pt-4 border-t border-border">
            <span className="font-heading text-xl font-bold text-primary">{project.impact_count}</span>
            <span className="text-xs text-muted-foreground ml-1.5">people helped</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}