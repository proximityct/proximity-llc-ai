import { motion } from "framer-motion";
import { Search, Settings, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "We Audit Your Presence",
    description:
      "We analyze your Google Business Profile, website, citations, and competitors to find gaps and opportunities.",
  },
  {
    icon: Settings,
    step: "02",
    title: "We Set Up & Automate",
    description:
      "Our AI and team optimize everything — GBP, reviews, social posts, citations, schema, and email outreach — fully managed.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "You Grow on Autopilot",
    description:
      "Watch your local rankings climb, reviews increase, and leads flow in while you focus on running your business.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-surface-elevated">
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
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="text-primary font-bold text-sm tracking-widest">{s.step}</span>
              <h3 className="text-xl font-bold text-foreground mt-2 mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
