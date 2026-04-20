import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Star, Sparkles, Mail, Target, Check, Globe } from "lucide-react";

interface Service {
  icon: React.ElementType;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
}

const services: Service[] = [
  {
    icon: MapPin,
    tag: "Google Business Profile",
    title: "Rank #1 on Google Maps",
    description:
      "Your Google Business Profile is the single biggest lever for local visibility. We fully optimize and actively manage it so you show up in the Map Pack when high-intent customers search for what you do.",
    bullets: [
      "Full GBP optimization — services, descriptions, attributes, categories",
      "Weekly keyword-rich posts, photos, and offers",
      "Q&A management and proactive business updates",
      "Geo-grid rank tracking and monthly performance reports",
    ],
  },
  {
    icon: Star,
    tag: "Reviews & Reputation",
    title: "Get More 5-Star Reviews on Autopilot",
    description:
      "Reviews are the #1 factor in local rankings and the #1 thing customers check before they call. Our automated system requests reviews, follows up with customers who forget, and replies on your behalf with SEO-optimized responses.",
    bullets: [
      "Automated review requests via SMS & email",
      "AI-written, keyword-optimized review responses",
      "Smart follow-up sequences for non-responders",
      "Real-time review monitoring and sentiment alerts",
    ],
  },
  {
    icon: Target,
    tag: "Google Ads",
    title: "Targeted Ads, Measurable ROI",
    description:
      "Stop wasting budget on clicks that don't convert. We build precision-targeted Google Search and Local Services Ads campaigns engineered around the exact keywords that bring in qualified leads — not just traffic.",
    bullets: [
      "Google Search, Performance Max & Local Services Ads",
      "Conversion tracking and call-recording setup",
      "Daily bid management and negative keyword pruning",
      "Transparent reporting on cost-per-lead and ROI",
    ],
  },
  {
    icon: Sparkles,
    tag: "AI Search & Citations",
    title: "Get Found on ChatGPT, Perplexity & Google AI",
    description:
      "Customers are searching on AI platforms — not just Google. We implement schema markup, structured data, and citation strategies so your business surfaces in ChatGPT, Perplexity, Gemini, and Google AI Overviews.",
    bullets: [
      "Schema markup and technical SEO implementation",
      "Citations across 70+ directories and data aggregators",
      "AI search optimization for ChatGPT, Perplexity & Gemini",
      "Social profile syndication (Facebook, Instagram, LinkedIn)",
    ],
  },
  {
    icon: Globe,
    tag: "Web Design",
    title: "High-Converting Websites That Rank",
    description:
      "Your website is the engine behind every Google ranking, ad click, and cold email reply. We design fast, mobile-first sites built on a conversion-focused framework — engineered to turn visitors into booked calls and quotes.",
    bullets: [
      "Custom mobile-first design optimized for local conversions",
      "Built-in SEO foundation: schema, speed, and Core Web Vitals",
      "Lead capture forms, click-to-call, and booking integrations",
      "Ongoing edits, hosting, and security updates included",
    ],
  },
  {
    icon: Mail,
    tag: "Cold Email Outreach",
    title: "B2B Lead Generation on Autopilot",
    description:
      "Our AI-powered outreach system finds local business owners who need your services, personalizes every message, and runs entire campaigns — all on autopilot. Like a full sales team working 24/7 without the overhead.",
    bullets: [
      "Automated Google Maps scraping for targeted local leads",
      "AI-personalized cold emails based on prospect data",
      "Full deliverability setup (domains, warmup, DNS)",
      "Unified inbox with lead tracking and follow-ups",
      "Multi-industry campaigns running in parallel",
    ],
  },
];

const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-brand flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-7 h-7 text-primary-foreground" />
      </div>
      <span className="text-primary font-semibold text-xs uppercase tracking-widest">{service.tag}</span>
      <h3 className="text-2xl font-bold text-foreground mt-2 mb-4">{service.title}</h3>
      <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
      <ul className="space-y-3">
        {service.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3 text-sm text-foreground/80">
            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-section-alt">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to Grow Locally
          </h2>
          <p className="text-muted-foreground text-lg">
            From Google rankings to paid ads to cold email outreach — we automate the entire process of getting you more qualified leads.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((s, i) => (
            <ServiceCard key={s.tag} service={s} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 max-w-4xl mx-auto bg-card rounded-2xl border border-border p-8 md:p-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-widest mb-5">
            <Sparkles className="w-3.5 h-3.5" /> Powered by Claude AI
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Built by Claude AI Experts
          </h3>
          <p className="text-muted-foreground leading-relaxed md:text-lg">
            We're deep specialists in Anthropic's Claude — the most capable AI model for marketing automation.
            Every part of our stack, from Google Ads optimization to cold email personalization to GBP content,
            is built on custom Claude workflows that out-perform generic AI tools and free up our team to focus
            on strategy, not busywork.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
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

export default ServicesSection;
