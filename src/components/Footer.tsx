import { Link } from "react-router-dom";

const legalLinks = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Fulfillment Policy", href: "/fulfillment" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container px-4 md:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-display font-bold text-primary-foreground text-lg">Proximity LLC</span>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <span className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Proximity LLC. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
