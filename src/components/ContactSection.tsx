import { useEffect } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const CALENDLY_URL = "https://calendly.com/proximityct/proximity-ai-demo";

const ContactSection = () => {
  useEffect(() => {
    const id = "calendly-widget-script";
    if (document.getElementById(id)) return;
    const script = document.createElement("script");
    script.id = id;
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section id="contact" className="py-24 md:py-32 bg-section-alt">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Start Generating More Leads Today
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Book a free strategy call and we'll build a plan to dominate your local market.
          </p>

          <div
            className="calendly-inline-widget rounded-2xl overflow-hidden border border-border bg-card shadow-sm"
            data-url={`${CALENDLY_URL}?hide_gdpr_banner=1`}
            style={{ minWidth: "320px", height: "700px" }}
          />

          <div className="mt-10 flex items-center justify-center">
            <a
              href="mailto:proximityctai@gmail.com"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-sm">proximityctai@gmail.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
