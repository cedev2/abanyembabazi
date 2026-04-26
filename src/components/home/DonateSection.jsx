import { Phone, Landmark, Hash, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const donationMethods = [
  {
    icon: Phone,
    title: "WhatsApp",
    detail: "+250 787 069 078",
    description: "Send your donation via WhatsApp mobile money",
    action: "https://wa.me/250787069078?text=Hello%20Abanyembabazi%2C%20I%20would%20like%20to%20make%20a%20donation",
    actionLabel: "Message Us",
    external: true,
  },
  {
    icon: Hash,
    title: "USSD Code",
    detail: "*182*8*1*999969#",
    description: "Dial this code on your phone to donate instantly",
    action: null,
    actionLabel: "Dial to Donate",
  },
  {
    icon: Landmark,
    title: "Bank Transfer",
    detail: "100219584557",
    description: "Bank of Kigali — Account Name: Abanyembabazi",
    action: null,
    actionLabel: "Bank Details",
  },
];

export default function DonateSection() {
  return (
    <section className="py-20 sm:py-28 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-primary text-sm font-medium uppercase tracking-widest">Support Our Mission</span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6 text-background">
              Every Contribution <br />Changes a Life
            </h2>
            <p className="text-background/60 leading-relaxed mb-8 max-w-md">
              Your generous donations help us provide food, healthcare, and 
              hope to vulnerable children and families across Rwanda.
            </p>
            <Link to="/partner">
              <Button variant="outline" className="rounded-full px-8 border-background/30 text-background hover:bg-background/10 font-body gap-2">
                Become a Partner
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Right */}
          <div className="space-y-4">
            {donationMethods.map((method, i) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-6 hover:bg-background/10 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-background mb-1">{method.title}</h3>
                      <p className="font-mono text-primary text-lg font-semibold mb-1">{method.detail}</p>
                      <p className="text-sm text-background/50">{method.description}</p>
                    </div>
                    {method.external && (
                      <a href={method.action} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="rounded-full font-body text-xs">
                          {method.actionLabel}
                        </Button>
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}