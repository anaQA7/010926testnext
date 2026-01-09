'use client';

import { PropertyCard } from './property-card';

interface Property {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  image: string;
  imageHeight: number;
}

interface PropertyGridProps {
  properties: Property[];
}

export function PropertyGrid({ properties }: PropertyGridProps) {
  return (
    <div className="max-w-[1800px] mx-auto px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} />
        ))}
      </div>

      {properties.length === 0 && (
        <div className="text-center py-20">
          <p className="text-[#6B6B6B] text-lg">No properties found</p>
          <p className="text-[#6B6B6B] text-sm mt-2">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
