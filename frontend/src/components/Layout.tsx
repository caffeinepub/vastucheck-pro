import { ReactNode } from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { Compass } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-xs">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex-shrink-0">
            <img
              src="/assets/generated/vastucheck-logo.dim_256x256.png"
              alt="VastuCheck Pro Logo"
              className="w-10 h-10 object-contain rounded-full"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div
              className="w-10 h-10 rounded-full gold-gradient items-center justify-center hidden"
              aria-hidden="true"
            >
              <Compass className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <span className="font-serif font-bold text-xl text-foreground group-hover:text-primary transition-colors">
              VastuCheck
            </span>
            <span className="font-serif font-bold text-xl text-primary"> Pro</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            to="/vastu-form"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Check Vastu
          </Link>
        </nav>

        <Link
          to="/vastu-form"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gold-gradient text-primary-foreground text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
        >
          <Compass className="w-4 h-4" />
          <span className="hidden sm:inline">Start Analysis</span>
          <span className="sm:hidden">Analyse</span>
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'vastucheck-pro');

  return (
    <footer className="bg-foreground text-primary-foreground py-10 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center">
              <Compass className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <p className="font-serif font-bold text-lg">VastuCheck Pro</p>
              <p className="text-xs text-primary-foreground/60">Vastu Compliance Checker</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-primary-foreground/70">
              Helping Indian property buyers make informed decisions through ancient Vastu wisdom.
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-primary-foreground/60">
              © {year} VastuCheck Pro. All rights reserved.
            </p>
            <p className="text-xs text-primary-foreground/50 mt-1">
              Built with{' '}
              <span className="text-primary" aria-label="love">♥</span>
              {' '}using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-primary transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
