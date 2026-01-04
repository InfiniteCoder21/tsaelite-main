import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronRight, Mail, Phone, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Events', href: '/events' },
  { label: 'Competitions', href: '/competitions' },
  { label: 'Resources', href: '/resources' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const isHeroPage = location.pathname === '/' || location.pathname === '/about';

  return (
    <>
      {/* Top Contact Bar */}
      <div className="hidden lg:block bg-secondary text-secondary-foreground py-2 border-b border-secondary-foreground/10">
        <div className="container-custom">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a href="mailto:fhstsa@friscoisd.org" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span>fhstsa@friscoisd.org</span>
              </a>
              <span className="flex items-center gap-2 text-secondary-foreground/70">
                <Phone className="w-4 h-4" />
                <span>(469) 633-5800</span>
              </span>
            </div>
            <a 
              href="https://instagram.com/tsa_eliteclub" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>@tsa_eliteclub</span>
            </a>
          </div>
        </div>
      </div>

      <nav
        className={cn(
          "fixed top-0 lg:top-10 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "lg:top-0 bg-card/95 backdrop-blur-xl shadow-card border-b border-border/50"
            : isHeroPage
            ? "bg-transparent"
            : "bg-card/95 backdrop-blur-xl shadow-card border-b border-border/50"
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md group-hover:shadow-glow transition-shadow duration-300">
                <span className="font-display font-bold text-primary-foreground text-lg">F</span>
              </div>
              <div className="hidden sm:block">
                <span className={cn(
                  "font-display font-bold text-xl transition-colors",
                  isScrolled || !isHeroPage ? "text-foreground" : "text-primary-foreground"
                )}>
                  FHS
                </span>
                <span className={cn(
                  "font-display text-xl ml-1 transition-colors",
                  isScrolled || !isHeroPage ? "text-muted-foreground" : "text-primary-foreground/80"
                )}>
                  TSA
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-4 py-2 rounded-lg font-medium transition-all duration-200",
                    location.pathname === link.href
                      ? isScrolled || !isHeroPage
                        ? "bg-primary/10 text-primary"
                        : "bg-primary-foreground/20 text-primary-foreground"
                      : isScrolled || !isHeroPage
                      ? "text-muted-foreground hover:text-foreground hover:bg-accent"
                      : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button & Theme Toggle */}
            <div className="hidden lg:flex items-center gap-2">
              <SearchBar />
              <ThemeToggle />
              <Link to="/get-involved">
                <Button variant={isScrolled || !isHeroPage ? "hero" : "hero-outline"} size="default">
                  Join TSA
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2 rounded-lg transition-colors",
                isScrolled || !isHeroPage
                  ? "text-foreground hover:bg-accent"
                  : "text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          isMobileMenuOpen ? "visible" : "invisible"
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-foreground/20 backdrop-blur-sm transition-opacity",
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={cn(
            "absolute top-0 right-0 w-full max-w-sm h-full bg-card shadow-2xl transition-transform duration-300",
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex flex-col h-full pt-20 pb-8 px-6">
            {/* Mobile Contact Info */}
            <div className="mb-6 pb-6 border-b border-border">
              <a 
                href="mailto:fhstsa@friscoisd.org" 
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground mb-3"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">fhstsa@friscoisd.org</span>
              </a>
              <a 
                href="https://instagram.com/tsa_eliteclub" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground"
              >
                <Instagram className="w-4 h-4" />
                <span className="text-sm">@tsa_eliteclub</span>
              </a>
            </div>

            <nav className="flex-1 space-y-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all animate-fade-in-up",
                    location.pathname === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-accent"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {link.label}
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-border space-y-4">
              <div className="flex items-center justify-between px-4">
                <span className="text-sm font-medium text-foreground">Theme</span>
                <ThemeToggle />
              </div>
              <Link to="/get-involved" className="block">
                <Button variant="hero" size="lg" className="w-full">
                  Join TSA
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}