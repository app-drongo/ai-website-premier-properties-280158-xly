'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Premier Properties',
  tagline: 'Your Dream Home Awaits - Exceptional Properties, Exceptional Service',
  description:
    'Leading real estate agency specializing in luxury residential and commercial properties. We connect dreams with reality.',

  // Contact Information
  address: '123 Luxury Lane, Downtown District, NY 10001',
  phone: '+1 (555) 123-4567',
  email: 'info@premierproperties.com',

  // Quick Links
  quickLinks: [
    { label: 'Properties', href: '/properties' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ],

  // Services
  services: [
    { label: 'Residential Sales', href: '/services/residential' },
    { label: 'Commercial Leasing', href: '/services/commercial' },
    { label: 'Property Management', href: '/services/management' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],

  // Social Media
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/premierproperties', icon: 'facebook' },
    { platform: 'Instagram', href: 'https://instagram.com/premierproperties', icon: 'instagram' },
    {
      platform: 'LinkedIn',
      href: 'https://linkedin.com/company/premierproperties',
      icon: 'linkedin',
    },
  ],

  // Footer Bottom
  copyright: '© 2024 Premier Properties. All rights reserved.',
  license: 'Licensed Real Estate Broker',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-sm text-muted-foreground font-medium mb-3">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 pt-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground" data-editable="address">
                  {config.address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground" data-editable="phone">
                  {config.phone}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground" data-editable="email">
                  {config.email}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <nav className="space-y-2">
              {config.quickLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 justify-start text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`quickLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Our Services</h4>
            <nav className="space-y-2">
              {config.services.map((service, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 justify-start text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => handleNavigation(service.href)}
                  data-editable-href={`services[${idx}].href`}
                  data-href={service.href}
                >
                  <span data-editable={`services[${idx}].label`}>{service.label}</span>
                </Button>
              ))}
            </nav>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
            <span className="hidden sm:inline">•</span>
            <span data-editable="license">{config.license}</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <Button
                key={idx}
                variant="ghost"
                size="sm"
                className="h-9 w-9 p-0 text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
                onClick={() => handleNavigation(social.href)}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
                aria-label={social.platform}
              >
                {getSocialIcon(social.icon)}
              </Button>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-4 text-sm">
            {config.legalLinks.map((legal, idx) => (
              <Button
                key={idx}
                variant="ghost"
                className="h-auto p-0 text-muted-foreground hover:text-primary transition-colors text-sm"
                onClick={() => handleNavigation(legal.href)}
                data-editable-href={`legalLinks[${idx}].href`}
                data-href={legal.href}
              >
                <span data-editable={`legalLinks[${idx}].label`}>{legal.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
