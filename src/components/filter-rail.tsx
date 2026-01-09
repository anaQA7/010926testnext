'use client';

import { useState } from 'react';

const categories = [
  { id: 'all', label: 'All', icon: '🏠' },
  { id: 'beachfront', label: 'Beachfront', icon: '🏖️' },
  { id: 'cabins', label: 'Cabins', icon: '🏕️' },
  { id: 'trending', label: 'Trending', icon: '🔥' },
  { id: 'lakefront', label: 'Lakefront', icon: '🏞️' },
  { id: 'amazing-views', label: 'Amazing views', icon: '🌄' },
  { id: 'countryside', label: 'Countryside', icon: '🌾' },
  { id: 'design', label: 'Design', icon: '🎨' },
  { id: 'caves', label: 'Caves', icon: '🕳️' },
  { id: 'castles', label: 'Castles', icon: '🏰' },
  { id: 'islands', label: 'Islands', icon: '🏝️' },
  { id: 'treehouses', label: 'Treehouses', icon: '🌳' },
];

interface FilterRailProps {
  onFilterChange: (categoryId: string) => void;
}

export function FilterRail({ onFilterChange }: FilterRailProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const handleFilterClick = (categoryId: string) => {
    setActiveFilter(categoryId);
    onFilterChange(categoryId);
  };

  return (
    <div className="sticky top-[73px] z-40 bg-[#FAF8F5] border-b border-gray-200 py-4">
      <div className="max-w-[1800px] mx-auto px-8">
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => handleFilterClick(category.id)}
              className={`flex flex-col items-center gap-2 min-w-[80px] group transition-all duration-200 opacity-0 animate-slide-in-left`}
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
            >
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                  activeFilter === category.id
                    ? 'bg-[#E85A4F] text-white shadow-lg'
                    : 'hover:bg-white hover:shadow-md'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span className="text-[13px] font-medium whitespace-nowrap">
                  {category.label}
                </span>
              </div>
              {activeFilter === category.id && (
                <div className="w-1 h-1 rounded-full bg-[#E85A4F] animate-fade-in" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
