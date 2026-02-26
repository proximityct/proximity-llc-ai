import { motion } from "framer-motion";
import { Search, Cog, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "We Audit Everything",
    description:
      "We analyze your Google Business Profile, website, citations, reviews, and competitors to find exactly what's holding you back and what opportunities exist.",
  },
  {
    icon: Cog,
    number: "02",
    title: "We Set Up & Automate",
    description:
      "Our team and AI optimize your entire online presence — GBP, reviews, citations, schema, social media, and cold email outreach — all fully managed for you.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "You Grow on Autopilot",
    description:
      "Watch your local rankings climb, reviews increase, and qualified leads flow into your pipeline while you focus on what you do best — running your business.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-section-alt">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">How It Works</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Simple. Automated. Effective.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative bg-card rounded-2xl p-8 border border-border shadow-sm"
            >
              <div className="text-5xl font-bold text-gradient opacity-30 mb-4">{s.number}</div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
