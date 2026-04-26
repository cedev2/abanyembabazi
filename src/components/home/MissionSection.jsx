import { motion } from "framer-motion";

const HOSPITAL_IMAGE = "https://media.base44.com/images/public/69dba68f2fa41b41013bee56/16ec74510_generated_d89d15ed.png";
const FOOD_IMAGE = "https://media.base44.com/images/public/69dba68f2fa41b41013bee56/5da538973_generated_6bed6ae2.png";

export default function MissionSection() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* First Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-medium uppercase tracking-widest">Healthcare</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-3 mb-6">
              Hospital Care & <br />Support Programs
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We provide critical healthcare support at hospitals, helping patients who cannot 
              afford treatment. Our team works directly with medical staff to ensure every 
              patient receives the care they deserve.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We give special attention to young girls who gave birth at their homes without 
              proper medical care, connecting them with professional healthcare and emotional support.
            </p>
            <div className="w-16 h-1 bg-primary rounded-full mt-8" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src={HOSPITAL_IMAGE}
              alt="Healthcare support at hospital"
              className="rounded-2xl w-full aspect-[4/3] object-cover shadow-xl"
            />
            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-xl px-6 py-3 shadow-lg">
              <span className="font-heading text-2xl font-bold">200+</span>
              <span className="block text-xs text-primary-foreground/80">Patients Supported</span>
            </div>
          </motion.div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative"
          >
            <img
              src={FOOD_IMAGE}
              alt="Feeding street children"
              className="rounded-2xl w-full aspect-[4/3] object-cover shadow-xl"
            />
            <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-xl px-6 py-3 shadow-lg">
              <span className="font-heading text-2xl font-bold">500+</span>
              <span className="block text-xs text-primary-foreground/80">Children Fed</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="text-primary text-sm font-medium uppercase tracking-widest">Child Welfare</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-3 mb-6">
              Nourishing Lives <br />on the Street
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our food program reaches street children across Rwanda, providing regular 
              meals and nutrition support to those who need it most.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Beyond food, we work to classify and document each child's situation, 
              creating pathways to education, shelter, and a brighter future.
            </p>
            <div className="w-16 h-1 bg-primary rounded-full mt-8" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}