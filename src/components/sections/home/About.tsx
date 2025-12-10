'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Users, Home, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_ABOUT = {
  title: 'About Premier Properties',
  description:
    'For over 15 years, Premier Properties has been the trusted name in real estate, connecting families with their dream homes and helping property owners achieve their selling goals. Our team of experienced agents combines local market expertise with personalized service to deliver exceptional results.',
  subtitle: 'Your Trusted Real Estate Partner',
  teamImageUrl:
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1200&auto=format&fit=crop',
  teamImageAlt: 'Premier Properties professional team',
  features: [
    {
      icon: 'Award',
      title: '15+ Years Experience',
      description:
        'Proven track record of successful transactions and satisfied clients across the region.',
    },
    {
      icon: 'Users',
      title: 'Expert Team',
      description:
        'Licensed professionals with deep local market knowledge and personalized service approach.',
    },
    {
      icon: 'Home',
      title: 'Full-Service Agency',
      description:
        'From first-time buyers to luxury estates, we handle every aspect of your real estate journey.',
    },
  ],
  missionTitle: 'Our Mission',
  missionText:
    "To provide exceptional real estate services that exceed expectations, building lasting relationships through integrity, expertise, and unwavering commitment to our clients' success.",
  valuesTitle: 'Our Values',
  values: ['Integrity & Transparency', 'Client-First Approach', 'Market Expertise'],
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };

  const getIcon = (iconName: string) => {
    const icons = {
      Award: Award,
      Users: Users,
      Home: Home,
      TrendingUp: TrendingUp,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Award;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-2">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed text-muted-foreground">
              <span data-editable="description">{config.description}</span>
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center mb-20">
          {/* Team Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={config.teamImageUrl}
                alt={config.teamImageAlt}
                data-editable-src="teamImageUrl"
                width={600}
                height={400}
                className="w-full h-[400px] object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>

          {/* Features */}
          <div className="space-y-8">
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 p-3 bg-primary/10 rounded-xl">
                      {getIcon(feature.icon)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">
                        <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        <span data-editable={`features[${idx}].description`}>
                          {feature.description}
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid gap-12 md:grid-cols-2">
          {/* Mission */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <TrendingUp className="h-6 w-6 mr-3" />
                <h3 className="text-2xl font-bold">
                  <span data-editable="missionTitle">{config.missionTitle}</span>
                </h3>
              </div>
              <p className="text-primary-foreground/90 leading-relaxed">
                <span data-editable="missionText">{config.missionText}</span>
              </p>
            </CardContent>
          </Card>

          {/* Values */}
          <Card className="bg-secondary text-secondary-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">
                <span data-editable="valuesTitle">{config.valuesTitle}</span>
              </h3>
              <div className="space-y-3">
                {config.values.map((value, idx) => (
                  <div key={idx} className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0" />
                    <Badge variant="outline" className="text-sm font-medium">
                      <span data-editable={`values[${idx}]`}>{value}</span>
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
