"use client";

import { useState, useEffect } from "react";
import { NavigationBar } from "@/components/navigation-bar";
import { SearchModal } from "@/components/search-modal";
import { FilterRail } from "@/components/filter-rail";
import { HeroSection } from "@/components/hero-section";
import { PropertyGrid } from "@/components/property-grid";
import { MapToggle } from "@/components/map-toggle";
import { mockProperties, Property } from "@/lib/mock-data";

export default function Page() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredProperties, setFilteredProperties] =
    useState<Property[]>(mockProperties);
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>(
    [],
  );
  const [loadCount, setLoadCount] = useState(12);

  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredProperties(mockProperties);
    } else {
      const filtered = mockProperties.filter(
        (property) => property.category === activeFilter,
      );
      setFilteredProperties(filtered);
    }
    setLoadCount(12);
  }, [activeFilter]);

  useEffect(() => {
    setDisplayedProperties(filteredProperties.slice(0, loadCount));
  }, [filteredProperties, loadCount]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 500
      ) {
        if (loadCount < filteredProperties.length) {
          setLoadCount((prev) => prev + 6);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadCount, filteredProperties.length]);

  const handleSearch = (location: string, guests: number) => {
    // In a real app, this would filter based on search criteria
    console.log("Search:", { location, guests });
  };

  const handleFilterChange = (categoryId: string) => {
    setActiveFilter(categoryId);
  };

  const handleMapToggle = () => {
    // In a real app, this would switch to map view
    console.log("Toggle map view");
  };

  return (
    <div className="min-h-screen noise-texture">
      <NavigationBar onSearchClick={() => setIsSearchOpen(true)} />
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSearch={handleSearch}
      />
      <div className="pt-[73px]">
        <HeroSection />
        <FilterRail onFilterChange={handleFilterChange} />
        <PropertyGrid properties={displayedProperties} />
      </div>
      <MapToggle onToggle={handleMapToggle} />
    </div>
  );
}
