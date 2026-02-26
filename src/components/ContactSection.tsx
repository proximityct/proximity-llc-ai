import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 hero-glow" />

      <div className="container relative z-10 px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-hero-foreground mb-4">
            Ready to Dominate Your Local Market?
          </h2>
          <p className="text-hero-muted text-lg mb-10 leading-relaxed">
            Let's talk about how Proximity can automate your online presence and bring you more local customers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">
                Schedule a Call <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Calendly placeholder */}
          <div className="rounded-2xl border border-hero-foreground/10 bg-hero-foreground/5 p-8 mb-12">
            <p className="text-hero-muted text-sm">
              📅 Calendly booking widget will go here — add your link and we'll embed it.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-hero-muted">
            <a
              href="mailto:proximityct@gmail.com"
              className="flex items-center gap-2 hover:text-hero-foreground transition-colors"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-sm">proximityct@gmail.com</span>
            </a>
            <a
              href="tel:2034564787"
              className="flex items-center gap-2 hover:text-hero-foreground transition-colors"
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
