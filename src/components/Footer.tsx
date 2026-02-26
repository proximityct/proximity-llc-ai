const Footer = () => {
  return (
    <footer className="bg-hero border-t border-hero-foreground/10 py-8">
      <div className="container px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-hero-foreground">Proximity LLC</span>
        <span className="text-hero-muted text-sm">
          © {new Date().getFullYear()} Proximity LLC. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
