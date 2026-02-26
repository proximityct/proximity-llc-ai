import { motion } from "framer-motion";
import { Shield, MessageSquare, BarChart3 } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    number: "01",
    title: "Dedicated Support",
    description:
      "You'll have direct access to our team. Get immediate responses to your questions and never feel left in the dark about your marketing.",
  },
  {
    icon: MessageSquare,
    number: "02",
    title: "Monthly Strategy Calls",
    description:
      "We meet with you each month to review performance, discuss strategy adjustments, and ensure your marketing aligns with your business goals.",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Detailed Reporting",
    description:
      "Receive monthly reports showing exactly how your marketing dollars are performing. We track leads, rankings, reviews, and ROI so you see real impact.",
  },
];

const WhyUsSection = () => {
  return (
    <section id="why-us" className="py-24 md:py-32">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Why Proximity</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            No More Frustrating Agency Experiences
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We combine personal relationships with cutting-edge AI technology to deliver real results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reasons.map((r, i) => (
            <motion.div
              key={r.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="text-center p-8"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center mx-auto mb-6">
                <r.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{r.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{r.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
