import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

const LegalLayout = ({ title, lastUpdated, children }: LegalLayoutProps) => {
  return (
    <main className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container px-4 md:px-8 py-6 flex items-center justify-between">
          <Link to="/" className="font-display text-xl font-bold text-foreground tracking-tight">
            Proximity LLC
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </div>

      <article className="container px-4 md:px-8 py-16 md:py-24 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">{title}</h1>
        <p className="text-sm text-muted-foreground mb-12">Last Updated: {lastUpdated}</p>
        <div className="prose prose-slate max-w-none text-foreground/90 leading-relaxed space-y-5
          [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-4
          [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:mt-6 [&_h3]:mb-2
          [&_p]:text-foreground/80 [&_p]:leading-relaxed
          [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_ul]:text-foreground/80
          [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80
          [&_strong]:text-foreground [&_strong]:font-semibold">
          {children}
        </div>
      </article>

      <Footer />
    </main>
  );
};

export default LegalLayout;
