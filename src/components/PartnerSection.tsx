import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock, Users, ClipboardCheck } from "lucide-react";

const principles = [
  {
    icon: Lock,
    title: "One business per industry, per market",
    description:
      "We only work with ONE business per industry per location — so you get complete market exclusivity and we're never competing against ourselves.",
  },
  {
    icon: Users,
    title: "Limited client roster",
    description:
      "We intentionally cap how many clients we take on so your business gets the senior attention and deep strategic work it deserves.",
  },
  {
    icon: ClipboardCheck,
    title: "Strict qualification process",
    description:
      "We only partner with businesses ready to handle significant growth. Together we build a lead-generation machine that runs 24/7.",
  },
];

const PartnerSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Partner With Proximity</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-5">
              We Can't Work With Everyone
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
              Local SEO, Google Ads, and automated outreach combined create a lead-generation machine
              that works 24/7. To deliver real results, we operate differently than most agencies:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card rounded-2xl p-7 border border-border"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.description}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-foreground font-medium mb-6">
              If you're serious about transforming your local business with a proven digital strategy,
              apply for a partnership with Proximity.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">
                Apply Now <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
