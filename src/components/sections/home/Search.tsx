'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Home, DollarSign, Bed, Bath, Square, Filter } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_SEARCH = {
  title: 'Find Your Ideal Property',
  subtitle: 'Discover exceptional homes with our advanced search filters',
  searchPlaceholder: 'Enter location, neighborhood, or property ID',
  searchButtonText: 'Search Properties',
  priceRanges: ['Any Price', '$100K - $300K', '$300K - $500K', '$500K - $1M', '$1M+'],
  propertyTypes: ['Any Type', 'Single Family', 'Condo', 'Townhouse', 'Multi-Family'],
  bedrooms: ['Any Beds', '1+ Beds', '2+ Beds', '3+ Beds', '4+ Beds'],
  bathrooms: ['Any Baths', '1+ Baths', '2+ Baths', '3+ Baths', '4+ Baths'],
  quickFilters: ['New Listings', 'Price Reduced', 'Open House'],
} as const;

type SearchProps = Partial<typeof DEFAULT_SEARCH>;

export default function Search(props: SearchProps) {
  const config = { ...DEFAULT_SEARCH, ...props };
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedBeds, setSelectedBeds] = useState('');
  const [selectedBaths, setSelectedBaths] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleQuickFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const handleSearch = () => {
    // Search functionality would be implemented here
    console.log('Searching with:', {
      query: searchQuery,
      price: selectedPrice,
      type: selectedType,
      beds: selectedBeds,
      baths: selectedBaths,
      filters: activeFilters,
    });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedPrice('');
    setSelectedType('');
    setSelectedBeds('');
    setSelectedBaths('');
    setActiveFilters([]);
  };

  return (
    <section id="search" className="bg-background text-foreground py-16">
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

        {/* Main Search Card */}
        <Card className="bg-card text-card-foreground shadow-xl border-border">
          <CardContent className="p-6 sm:p-8">
            {/* Primary Search Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder={config.searchPlaceholder}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-base bg-background border-input"
                  data-editable="searchPlaceholder"
                />
              </div>
              <Button
                onClick={handleSearch}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold"
              >
                <span data-editable="searchButtonText">{config.searchButtonText}</span>
              </Button>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {config.quickFilters.map((filter, idx) => (
                <Badge
                  key={idx}
                  variant={activeFilters.includes(filter) ? 'default' : 'secondary'}
                  className={`cursor-pointer transition-colors ${
                    activeFilters.includes(filter)
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  onClick={() => handleQuickFilter(filter)}
                >
                  <span data-editable={`quickFilters[${idx}]`}>{filter}</span>
                </Badge>
              ))}
            </div>

            {/* Advanced Filters Toggle */}
            <div className="flex justify-between items-center mb-4">
              <Button
                variant="ghost"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Filter className="h-4 w-4 mr-2" />
                {showAdvanced ? 'Hide' : 'Show'} Advanced Filters
              </Button>
              {(selectedPrice ||
                selectedType ||
                selectedBeds ||
                selectedBaths ||
                activeFilters.length > 0) && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Clear All
                </Button>
              )}
            </div>

            {/* Advanced Filters */}
            {showAdvanced && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg border border-border">
                {/* Price Range */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center">
                    <DollarSign className="h-4 w-4 mr-1" />
                    Price Range
                  </label>
                  <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {config.priceRanges.map((range, idx) => (
                        <SelectItem key={idx} value={range}>
                          <span data-editable={`priceRanges[${idx}]`}>{range}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Property Type */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center">
                    <Home className="h-4 w-4 mr-1" />
                    Property Type
                  </label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {config.propertyTypes.map((type, idx) => (
                        <SelectItem key={idx} value={type}>
                          <span data-editable={`propertyTypes[${idx}]`}>{type}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Bedrooms */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center">
                    <Bed className="h-4 w-4 mr-1" />
                    Bedrooms
                  </label>
                  <Select value={selectedBeds} onValueChange={setSelectedBeds}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {config.bedrooms.map((bed, idx) => (
                        <SelectItem key={idx} value={bed}>
                          <span data-editable={`bedrooms[${idx}]`}>{bed}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Bathrooms */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center">
                    <Bath className="h-4 w-4 mr-1" />
                    Bathrooms
                  </label>
                  <Select value={selectedBaths} onValueChange={setSelectedBaths}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {config.bathrooms.map((bath, idx) => (
                        <SelectItem key={idx} value={bath}>
                          <span data-editable={`bathrooms[${idx}]`}>{bath}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
