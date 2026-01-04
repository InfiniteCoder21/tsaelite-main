import { Link } from 'react-router-dom';
import { Instagram, Youtube, Mail, MapPin, ExternalLink, Phone } from 'lucide-react';

const footerLinks = {
  explore: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Team', href: '/team' },
    { label: 'Competitions', href: '/competitions' },
    { label: 'Events', href: '/events' },
    { label: 'Resources', href: '/resources' },
  ],
  connect: [
    { label: 'Get Involved', href: '/get-involved' },
    { label: 'Contact', href: '/contact' },
  ],
  external: [
    { label: 'National TSA', href: 'https://tsaweb.org', external: true },
    { label: 'Texas TSA', href: 'https://texastsa.org', external: true },
  ],
};

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/tsa_eliteclub', label: 'Instagram' },
  { icon: Mail, href: 'mailto:fhstsa@friscoisd.org', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow">
                <span className="font-display font-bold text-primary-foreground text-xl">F</span>
              </div>
              <div>
                <span className="font-display font-bold text-xl text-secondary-foreground">FHS</span>
                <span className="font-display text-xl text-secondary-foreground/70 ml-1">TSA</span>
              </div>
            </Link>
            <p className="text-secondary-foreground/70 mb-6 leading-relaxed">
              Frisco High School TSA empowers future tech leaders through competitive events, 
              leadership development, and hands-on STEM experiences.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-display font-semibold text-lg mt-8 mb-6">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.external.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-secondary-foreground/70">
                  Frisco High School<br />
                  6401 Parkwood Blvd<br />
                  Frisco, TX 75034
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:fhstsa@friscoisd.org"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  fhstsa@friscoisd.org
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-secondary-foreground/70">
                  (469) 633-5800
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="https://instagram.com/tsa_eliteclub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  @tsa_eliteclub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-secondary-foreground/60">
              © {new Date().getFullYear()} Frisco High School TSA. All rights reserved.
            </p>
            <p className="text-sm text-secondary-foreground/60">
              Part of the{' '}
              <a
                href="https://tsaweb.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                Technology Student Association
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}