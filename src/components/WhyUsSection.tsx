import { motion } from "framer-motion";
import { FileCheck, MessageSquare, GraduationCap, Video } from "lucide-react";

const reasons = [
  {
    icon: FileCheck,
    title: "Total Transparency in Deliverables",
    description:
      "We send detailed proposals outlining every single deliverable you'll receive each month. No vague promises — just concrete actions we commit to completing. We're not afraid to be held accountable, because we actually do what we say.",
  },
  {
    icon: MessageSquare,
    title: "24/7 Slack Channel Access",
    description:
      "Every client gets a dedicated Slack channel with direct access to our team. No more waiting days for responses. Question at 8PM? Quick idea to share? Your message gets seen and responded to — not buried in a generic support queue.",
  },
  {
    icon: GraduationCap,
    title: "Education as Partnership",
    description:
      "We don't just work for you — we work with you. We explain the strategy behind every move and teach you the process, so you understand exactly what drives your results. We're not vendors; we're genuine partners in your growth.",
  },
  {
    icon: Video,
    title: "Monthly Video Strategy Calls",
    description:
      "No hiding behind emails or PDFs. Every month we jump on video to review performance, adjust strategy, and stay aligned with your business goals. Deep dives into what's working — and how to make it work even better.",
  },
];

const WhyUsSection = () => {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-section-alt">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">The Proximity Difference</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-5">
            No More Frustrating Agency Experiences
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Let's talk about what really kills most agency relationships: infrequent communication, empty promises, vague reporting, no transparency. You've experienced it before — agencies that vanish after the contract is signed.
            <br /><br />
            <span className="text-foreground font-semibold">We built our entire business model around solving this.</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-card rounded-2xl p-8 border border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{r.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{r.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
