import { motion } from "framer-motion";
import {
  MapPin,
  Star,
  Globe,
  Share2,
  Bot,
  Mail,
  Code,
} from "lucide-react";

const services = [
  {
    icon: MapPin,
    title: "Google Business Profile Management",
    description:
      "We fully optimize and manage your GBP — services, descriptions, posts, images, and keyword-rich content to rank higher on Google Maps.",
  },
  {
    icon: Star,
    title: "Review Management",
    description:
      "Automated review requests, keyword-optimized responses, and follow-ups that boost your reputation and local SEO rankings.",
  },
  {
    icon: Globe,
    title: "Citation Management",
    description:
      "We distribute your optimized business info across all the directories that Google and AI search engines cross-reference.",
  },
  {
    icon: Share2,
    title: "Social Media Automation",
    description:
      "Automated posts across Facebook, Instagram, LinkedIn, and more — keeping your business active and visible everywhere.",
  },
  {
    icon: Bot,
    title: "AI Search Engine Optimization",
    description:
      "Get found on ChatGPT, Perplexity, Gemini, and Google AI Mode. We implement AI SEO strategies so you show up where people search.",
  },
  {
    icon: Code,
    title: "Website Schema & Technical SEO",
    description:
      "Optimized schema markup, FAQ code, and technical website improvements that boost both traditional and AI search rankings.",
  },
  {
    icon: Mail,
    title: "AI Email Marketing & B2B Outreach",
    description:
      "AI-powered cold email campaigns that find local business owners, personalize outreach, and build B2B relationships on autopilot.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Full-Service Local Marketing
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to dominate local search — managed and automated by Proximity.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={item}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
