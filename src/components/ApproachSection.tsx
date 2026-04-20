import { motion } from "framer-motion";
import { Eye, Crosshair, TrendingUp, Smartphone } from "lucide-react";

const pillars = [
  {
    icon: Eye,
    title: "Complete Transparency",
    description:
      "You get access to live dashboards showing every critical metric in real-time. No waiting for end-of-month reports — no wondering what's happening with your campaigns.",
  },
  {
    icon: Crosshair,
    title: "Total Attribution",
    description:
      "Advanced call and form tracking connects every single lead back to the exact keyword, ad, or channel that generated it. You always know precisely where your money is going.",
  },
  {
    icon: TrendingUp,
    title: "ROI Focus From Day One",
    description:
      "We don't chase vanity metrics like clicks or impressions. We're obsessed with one number: how much real revenue you're generating compared to what you're spending.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Conversion",
    description:
      "Over 70% of local leads come from mobile. We engineer every touchpoint — from your GBP to landing pages — with prominent tap-to-call buttons and frictionless mobile forms.",
  },
];

const ApproachSection = () => {
  return (
    <section id="approach" className="py-24 md:py-32 bg-section-alt">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Approach</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Makes Us Different
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Most agencies build generic campaigns that target everyone and no one at the same time —
            then hide behind monthly reports filled with useless metrics. Here's how we do it differently.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-card rounded-2xl p-8 border border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
