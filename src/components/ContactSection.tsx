import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-section-alt">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Start Generating More Leads Today
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Let's get in touch and build a plan to dominate your local market. Schedule a call or reach out directly.
          </p>

          <Button variant="hero" size="lg" asChild>
            <a href="#contact">
              Get Started <ArrowRight className="ml-1 w-4 h-4" />
            </a>
          </Button>

          {/* Calendly placeholder */}
          <div className="mt-12 rounded-2xl border border-border bg-card p-10 shadow-sm">
            <p className="text-muted-foreground text-sm">
              📅 Your Calendly booking widget will be embedded here — just share your link.
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-8">
            <a
              href="mailto:proximityct@gmail.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-sm">proximityct@gmail.com</span>
            </a>
            <a
              href="tel:2034564787"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Phone className="w-5 h-5 text-primary" />
              <span className="text-sm">(203) 456-4787</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
