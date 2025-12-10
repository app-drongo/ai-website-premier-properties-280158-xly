'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Bed, Bath, Square, Heart, Eye } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROPERTY_LISTINGS = {
  title: 'All Properties',
  subtitle: 'Discover your perfect home from our curated collection',
  properties: [
    {
      id: '1',
      title: 'Modern Downtown Penthouse',
      location: 'Manhattan, New York',
      price: '$2,850,000',
      bedrooms: 3,
      bathrooms: 2,
      area: '2,400 sq ft',
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      imageAlt: 'Modern penthouse interior',
      status: 'For Sale',
      featured: true,
    },
    {
      id: '2',
      title: 'Luxury Waterfront Villa',
      location: 'Miami Beach, Florida',
      price: '$4,200,000',
      bedrooms: 5,
      bathrooms: 4,
      area: '4,800 sq ft',
      imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      imageAlt: 'Waterfront villa exterior',
      status: 'For Sale',
      featured: false,
    },
    {
      id: '3',
      title: 'Contemporary Family Home',
      location: 'Beverly Hills, California',
      price: '$3,750,000',
      bedrooms: 4,
      bathrooms: 3,
      area: '3,200 sq ft',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      imageAlt: 'Contemporary home facade',
      status: 'For Sale',
      featured: false,
    },
  ],
  loadMoreText: 'Load More Properties',
  viewDetailsText: 'View Details',
} as const;

type PropertyListingsProps = Partial<typeof DEFAULT_PROPERTY_LISTINGS>;

export default function Propertylistings(props: PropertyListingsProps) {
  const config = { ...DEFAULT_PROPERTY_LISTINGS, ...props };
  const navigate = useSmartNavigation();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(3);

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev =>
      prev.includes(propertyId) ? prev.filter(id => id !== propertyId) : [...prev, propertyId]
    );
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  const visibleProperties = config.properties.slice(0, visibleCount);
  const hasMore = visibleCount < config.properties.length;

  return (
    <section id="property-listings" className="bg-background text-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {visibleProperties.map((property, idx) => (
            <Card
              key={property.id}
              className="group overflow-hidden bg-card text-card-foreground hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={property.imageUrl}
                  alt={property.imageAlt}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-editable-src={`properties[${idx}].imageUrl`}
                />

                {/* Status Badge */}
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  <span data-editable={`properties[${idx}].status`}>{property.status}</span>
                </Badge>

                {/* Featured Badge */}
                {property.featured && (
                  <Badge className="absolute top-4 right-16 bg-accent text-accent-foreground">
                    Featured
                  </Badge>
                )}

                {/* Favorite Button */}
                <Button
                  size="sm"
                  variant="secondary"
                  className="absolute top-4 right-4 h-8 w-8 p-0 bg-background/80 hover:bg-background"
                  onClick={() => toggleFavorite(property.id)}
                >
                  <Heart
                    className={`h-4 w-4 ${favorites.includes(property.id) ? 'fill-destructive text-destructive' : ''}`}
                  />
                </Button>
              </div>

              <CardContent className="p-6">
                {/* Price */}
                <div className="text-2xl font-bold text-primary mb-2">
                  <span data-editable={`properties[${idx}].price`}>{property.price}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  <span data-editable={`properties[${idx}].title`}>{property.title}</span>
                </h3>

                {/* Location */}
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span data-editable={`properties[${idx}].location`}>{property.location}</span>
                </div>

                {/* Property Details */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <Bed className="h-4 w-4 mr-1" />
                    <span data-editable={`properties[${idx}].bedrooms`}>{property.bedrooms}</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="h-4 w-4 mr-1" />
                    <span data-editable={`properties[${idx}].bathrooms`}>{property.bathrooms}</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="h-4 w-4 mr-1" />
                    <span data-editable={`properties[${idx}].area`}>{property.area}</span>
                  </div>
                </div>

                {/* View Details Button */}
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => navigate(`/property/${property.id}`)}
                  data-editable-href={`properties[${idx}].detailsHref`}
                  data-href={`/property/${property.id}`}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  <span data-editable="viewDetailsText">{config.viewDetailsText}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              onClick={loadMore}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80"
            >
              <span data-editable="loadMoreText">{config.loadMoreText}</span>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
