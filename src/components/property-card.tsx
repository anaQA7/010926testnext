'use client';

import { useState } from 'react';
import { Heart, Star, Wifi, Car, Users, Coffee } from 'lucide-react';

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

interface PropertyCardProps {
  property: Property;
  index: number;
}

export function PropertyCard({ property, index }: PropertyCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  let previewTimeout: NodeJS.Timeout;

  const handleMouseEnter = () => {
    previewTimeout = setTimeout(() => {
      setShowPreview(true);
    }, 800);
  };

  const handleMouseLeave = () => {
    clearTimeout(previewTimeout);
    setShowPreview(false);
  };

  return (
    <div
      className="group cursor-pointer opacity-0 animate-slide-up relative"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'forwards' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-1">
        <div className="relative overflow-hidden" style={{ height: `${property.imageHeight}px` }}>
          <img
            src={property.image}
            alt={property.name}
            className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-[1.02] ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse" />
          )}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all duration-200 group/heart z-10"
          >
            <Heart
              className={`w-4 h-4 transition-all duration-200 ${
                isWishlisted
                  ? 'fill-[#E85A4F] text-[#E85A4F] scale-110'
                  : 'text-[#2C2C2C] group-hover/heart:scale-110'
              }`}
            />
          </button>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-[15px] font-semibold text-[#2C2C2C] line-clamp-1">
              {property.name}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0 ml-2">
              <Star className="w-4 h-4 fill-[#2C2C2C] text-[#2C2C2C]" />
              <span className="text-[13px] font-medium text-[#2C2C2C]">
                {property.rating}
              </span>
            </div>
          </div>

          <p className="text-[13px] text-[#6B6B6B] mb-3 line-clamp-1">
            {property.location}
          </p>

          <div className="flex items-baseline gap-1">
            <span className="text-[15px] font-bold text-[#2C2C2C]">
              ${property.pricePerNight}
            </span>
            <span className="text-[13px] text-[#6B6B6B]">night</span>
          </div>
        </div>
      </div>

      {/* Quick Preview Panel */}
      {showPreview && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-xl shadow-xl p-4 z-50 animate-fade-in">
          <h4 className="font-semibold text-[#2C2C2C] mb-3 text-sm">Key Amenities</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-[#6B6B6B]" />
              <span className="text-[13px] text-[#6B6B6B]">WiFi</span>
            </div>
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-[#6B6B6B]" />
              <span className="text-[13px] text-[#6B6B6B]">Parking</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#6B6B6B]" />
              <span className="text-[13px] text-[#6B6B6B]">4 Guests</span>
            </div>
            <div className="flex items-center gap-2">
              <Coffee className="w-4 h-4 text-[#6B6B6B]" />
              <span className="text-[13px] text-[#6B6B6B]">Kitchen</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-[13px] text-[#6B6B6B]">
              <span className="text-[#2C2C2C] font-medium">Available:</span> Next 3 months
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
