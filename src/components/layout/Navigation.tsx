'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Home, Search, Building, Users, Phone, Star } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'Elite Properties',
  brandTagline: 'Your Dream Home Awaits',
  ctaText: 'Get Started',
  ctaHref: '#contact',
  navigationItems: [
    { label: 'Featured Properties', href: '#featured-properties', icon: 'Home' },
    { label: 'All Listings', href: '#property-listings', icon: 'Building' },
    { label: 'Search', href: '#search', icon: 'Search' },
    { label: 'About Us', href: '#about', icon: 'Users' },
    { label: 'Contact', href: '#contact', icon: 'Phone' },
    { label: 'Testimonials', href: '#testimonials', icon: 'Star' },
  ],
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = (iconName: string) => {
    const icons = {
      Home: Home,
      Building: Building,
      Search: Search,
      Users: Users,
      Phone: Phone,
      Star: Star,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Home;
    return <IconComponent className="h-4 w-4" />;
  };

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section
      id="navigation"
      className="bg-background text-foreground border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Building className="h-6 w-6" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl lg:text-2xl font-bold">
                <span data-editable="brandName">{config.brandName}</span>
              </h1>
              <p className="text-sm text-muted-foreground hidden lg:block">
                <span data-editable="brandTagline">{config.brandTagline}</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {config.navigationItems.map((item, idx) => (
              <Button
                key={idx}
                variant="ghost"
                className="text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => handleNavClick(item.href)}
                data-editable-href={`navigationItems[${idx}].href`}
                data-href={item.href}
              >
                {getIcon(item.icon)}
                <span className="ml-2" data-editable={`navigationItems[${idx}].label`}>
                  {item.label}
                </span>
              </Button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              onClick={() => handleNavClick(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card text-card-foreground w-80">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                      <Building className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold">
                        <span data-editable="brandName">{config.brandName}</span>
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        <span data-editable="brandTagline">{config.brandTagline}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <nav className="space-y-2">
                  {config.navigationItems.map((item, idx) => (
                    <Button
                      key={idx}
                      variant="ghost"
                      className="w-full justify-start text-left hover:bg-accent hover:text-accent-foreground"
                      onClick={() => handleNavClick(item.href)}
                      data-editable-href={`navigationItems[${idx}].href`}
                      data-href={item.href}
                    >
                      {getIcon(item.icon)}
                      <span className="ml-3" data-editable={`navigationItems[${idx}].label`}>
                        {item.label}
                      </span>
                    </Button>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t border-border">
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => handleNavClick(config.ctaHref)}
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  );
}
