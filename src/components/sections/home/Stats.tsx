'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Home, Users, Award } from 'lucide-react';

const DEFAULT_STATS = {
  title: 'Proven Track Record',
  subtitle: 'Excellence in Real Estate Since 2010',
  description:
    'Our commitment to exceptional service has made us the trusted choice for property buyers and sellers across the region.',
  statistics: [
    {
      id: '1',
      icon: 'Home',
      value: '2,500+',
      label: 'Properties Sold',
      description: 'Successfully closed transactions',
    },
    {
      id: '2',
      icon: 'Users',
      value: '98%',
      label: 'Client Satisfaction',
      description: 'Happy customers rate',
    },
    {
      id: '3',
      icon: 'TrendingUp',
      value: '$2.8B',
      label: 'Total Sales Volume',
      description: 'In property transactions',
    },
    {
      id: '4',
      icon: 'Award',
      value: '15+',
      label: 'Industry Awards',
      description: 'Recognition for excellence',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

  const getIcon = (iconName: string) => {
    const iconProps = { className: 'h-8 w-8 text-primary' };
    switch (iconName) {
      case 'Home':
        return <Home {...iconProps} />;
      case 'Users':
        return <Users {...iconProps} />;
      case 'TrendingUp':
        return <TrendingUp {...iconProps} />;
      case 'Award':
        return <Award {...iconProps} />;
      default:
        return <Home {...iconProps} />;
    }
  };

  return (
    <section id="stats" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {config.statistics.map((stat, idx) => (
            <Card
              key={stat.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{getIcon(stat.icon)}</div>

                <div className="mb-2">
                  <span
                    className="text-3xl sm:text-4xl font-bold text-primary"
                    data-editable={`statistics[${idx}].value`}
                  >
                    {stat.value}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  <span data-editable={`statistics[${idx}].label`}>{stat.label}</span>
                </h3>

                <p className="text-sm text-muted-foreground">
                  <span data-editable={`statistics[${idx}].description`}>{stat.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 lg:mt-16 text-center">
          <div className="bg-muted text-muted-foreground rounded-lg p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground mb-1">13+</div>
                <div className="text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground mb-1">50+</div>
                <div className="text-sm">Expert Agents</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground mb-1">24/7</div>
                <div className="text-sm">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
