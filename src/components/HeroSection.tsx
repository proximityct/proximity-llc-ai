import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const pillItems = ["Google Business Profile", "Google Ads", "Local SEO", "Web Design", "Cold Email Outreach"];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-hero-gradient overflow-hidden">
      <div className="container relative z-10 px-4 md:px-8 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight mb-6">
            Get More Leads &{" "}
            <span className="text-gradient">Dominate Locally</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Proximity is a full-service local marketing agency that turns Google Search, Google Ads,
            and AI-powered outreach into a 24/7 lead-generation machine — so you can focus on running your business.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {pillItems.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground shadow-sm"
              >
                <Check className="w-4 h-4 text-primary" />
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">
                Get Started <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
