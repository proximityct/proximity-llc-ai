import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingDown } from "lucide-react";

const Top3Section = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/10 text-destructive text-xs font-semibold uppercase tracking-widest mb-5">
              <TrendingDown className="w-3.5 h-3.5" /> The Brutal Truth
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              If You're Not in the <span className="text-gradient">Top 3</span>, You're Invisible
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-5 text-lg text-muted-foreground leading-relaxed mb-12"
          >
            <p>
              Every day, dozens of potential customers are searching for your exact services in your area.
            </p>
            <p>
              But here's the brutal truth: <span className="text-foreground font-semibold">if you're not in the top 3 spots, you might as well be invisible.</span> Your competitors are getting those clicks, those calls, and those jobs that should be going to you.
            </p>
            <p>
              This isn't just about "ranking better" — it's about capturing the leads who are <em>already looking for you</em> but finding someone else instead.
            </p>
            <p>
              The difference between position #3 and position #4 isn't just one spot. It's the difference between consistent leads and getting nothing at all.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          >
            {[
              { stat: "50–100%", label: "more monthly calls for top-3 businesses" },
              { stat: "70%+", label: "of local leads come from mobile devices" },
              { stat: "#1–3", label: "captures the vast majority of clicks" },
            ].map((s) => (
              <div key={s.label} className="bg-card border border-border rounded-2xl p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{s.stat}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-foreground font-semibold text-lg mb-2">SEO is non-negotiable.</p>
            <p className="text-muted-foreground mb-6">You need to be doing it.</p>
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">
                Claim Your Top-3 Spot <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Top3Section;
