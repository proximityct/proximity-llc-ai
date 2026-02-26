const Footer = () => {
  return (
    <footer className="bg-foreground py-10">
      <div className="container px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-primary-foreground text-lg">Proximity LLC</span>
        <span className="text-primary-foreground/60 text-sm">
          © {new Date().getFullYear()} Proximity LLC. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
