import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const HERO_IMAGE = "https://media.base44.com/images/public/69dba68f2fa41b41013bee56/b8ed05748_generated_a047bf49.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Children of hope"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-foreground/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-1.5 mb-8">
            <Heart className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium text-background/90">Abanyembabazi Organization</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold text-background leading-tight mb-6">
            From Hope
            <span className="block text-primary">to Healing</span>
          </h1>

          <p className="text-lg sm:text-xl text-background/70 leading-relaxed mb-10 max-w-lg">
            Restoring dignity and building futures for vulnerable children, 
            teen mothers, and communities across Rwanda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/partner">
              <Button size="lg" className="rounded-full px-8 text-base font-body gap-2">
                <Heart className="h-4 w-4" />
                Donate Now
              </Button>
            </Link>
            <Link to="/about">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 text-base font-body gap-2 bg-background/10 border-background/30 text-background hover:bg-background/20"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border-2 border-background/30 flex justify-center pt-2"
      >
        <div className="w-1 h-2 rounded-full bg-background/50" />
      </motion.div>
    </section>
  );
}