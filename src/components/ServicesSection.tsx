import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

import serviceGbp from "@/assets/service-gbp.png";
import serviceReviews from "@/assets/service-reviews.png";
import serviceAiSeo from "@/assets/service-ai-seo.png";
import serviceOutreach from "@/assets/service-outreach.png";

interface ServiceBlockProps {
  tag: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  reverse?: boolean;
  imageSrc: string;
  imageAlt: string;
}

const ServiceBlock = ({ tag, title, paragraphs, bullets, reverse, imageSrc, imageAlt }: ServiceBlockProps) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
    <motion.div
      initial={{ opacity: 0, x: reverse ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={reverse ? "lg:order-2" : ""}
    >
      <span className="text-primary font-semibold text-sm uppercase tracking-widest">{tag}</span>
      <h3 className="text-2xl md:text-4xl font-bold text-foreground mt-3 mb-5">{title}</h3>
      {paragraphs.map((p, i) => (
        <p key={i} className="text-muted-foreground leading-relaxed mb-4">{p}</p>
      ))}
      {bullets && (
        <ul className="space-y-2 mb-6">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      )}
      <Button variant="hero" size="default" asChild>
        <a href="#contact">
          Get Started <ArrowRight className="ml-1 w-4 h-4" />
        </a>
      </Button>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, x: reverse ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`rounded-2xl overflow-hidden shadow-xl shadow-primary/10 border border-border ${reverse ? "lg:order-1" : ""}`}
    >
      <img src={imageSrc} alt={imageAlt} className="w-full h-auto object-cover" loading="lazy" />
    </motion.div>
  </div>
);

const services: ServiceBlockProps[] = [
  {
    tag: "Google Business Profile",
    title: "Rank #1 on Google Maps",
    paragraphs: [
      "Your Google Business Profile is the most powerful tool for getting found locally. We fully optimize and manage it so you show up when customers are searching for businesses like yours.",
      "From keyword-rich descriptions, services, and categories to automated posts, photos, and offers — we handle every detail that impacts your ranking on Google Maps and local search.",
    ],
    bullets: [
      "Full GBP optimization — services, descriptions, attributes, categories",
      "Automated weekly posts with keyword-rich content and images",
      "Q&A management and business updates",
      "Performance tracking and ranking reports",
    ],
    imageSrc: serviceGbp,
    imageAlt: "Google Business Profile optimization dashboard",
  },
  {
    tag: "Reviews & Reputation",
    title: "Get More 5-Star Reviews on Autopilot",
    paragraphs: [
      "Reviews are the #1 factor in local search rankings. Our automated review system sends requests to your customers, follows up if they forget, and even replies to reviews on your behalf with SEO-optimized responses.",
      "We integrate with your existing tools so getting reviews becomes completely set-and-forget.",
    ],
    bullets: [
      "Automated review request campaigns via SMS & email",
      "AI-powered keyword-optimized review responses",
      "Follow-up sequences for customers who haven't left a review",
      "Review monitoring and sentiment alerts",
    ],
    reverse: true,
    imageSrc: serviceReviews,
    imageAlt: "Review management and automation",
  },
  {
    tag: "AI Search & Citations",
    title: "Get Found on ChatGPT, Perplexity & Beyond",
    paragraphs: [
      "People are searching on AI platforms like ChatGPT, Perplexity, and Google AI Mode. We implement AI SEO strategies — from structured data and schema markup to citation management — so your business shows up where people are actually searching.",
      "We distribute your optimized business information across 70+ directories that both Google and AI search engines cross-reference.",
    ],
    bullets: [
      "Website schema markup and technical SEO implementation",
      "Citation building across 70+ directories and data aggregators",
      "AI search optimization for ChatGPT, Perplexity, and Gemini",
      "Social media profile syndication (Facebook, Instagram, LinkedIn)",
    ],
    imageSrc: serviceAiSeo,
    imageAlt: "AI search optimization and citation management",
  },
  {
    tag: "Cold Email Outreach",
    title: "B2B Lead Generation on Autopilot",
    paragraphs: [
      "Our AI-powered cold email outreach system finds local business owners who need your services, personalizes every message, and manages entire email campaigns — all on autopilot. It's like having a full sales team working 24/7 without the overhead.",
      "We scrape Google Maps for targeted local leads, find decision-maker emails, and send best-practice cold emails that actually get responses. From deliverability management to CRM integration, we handle the entire pipeline so you just show up to close deals.",
    ],
    bullets: [
      "Automated scraping of Google Maps for local business leads",
      "AI-personalized cold emails based on prospect data",
      "Full email deliverability setup and management",
      "CRM inbox with lead tracking and follow-up sequences",
      "Campaign management for multiple target industries simultaneously",
    ],
    reverse: true,
    imageSrc: serviceOutreach,
    imageAlt: "Cold email outreach and B2B lead generation",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to Grow Locally
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From Google rankings to cold email outreach — we automate the entire process of getting you more customers.
          </p>
        </motion.div>

        <div className="space-y-32 max-w-6xl mx-auto">
          {services.map((service) => (
            <ServiceBlock key={service.tag} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
