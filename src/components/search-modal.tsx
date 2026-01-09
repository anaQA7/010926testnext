'use client';

import { useState } from 'react';
import { X, Search, MapPin, Calendar, Users, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (location: string, guests: number) => void;
}

export function SearchModal({ isOpen, onClose, onSearch }: SearchModalProps) {
  const [location, setLocation] = useState('');
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  if (!isOpen) return null;

  const handleSearch = () => {
    onSearch(location, adults + children);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 bg-black/40 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden animate-slide-up">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#2C2C2C]">Search properties</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Location */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#2C2C2C]">
              <MapPin className="w-4 h-4" />
              Where
            </label>
            <input
              type="text"
              placeholder="Search destinations"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E85A4F] text-[15px]"
            />
          </div>

          {/* Dates */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#2C2C2C]">
              <Calendar className="w-4 h-4" />
              When
            </label>
            <div className="flex justify-center">
              <CalendarComponent
                mode="range"
                selected={dateRange}
                onSelect={(range: any) => setDateRange(range || { from: undefined, to: undefined })}
                numberOfMonths={2}
                className="rounded-xl border border-gray-200 p-4"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#2C2C2C]">
              <Users className="w-4 h-4" />
              Guests
            </label>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-[#2C2C2C]">Adults</p>
                  <p className="text-sm text-[#6B6B6B]">Ages 13+</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#E85A4F] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    disabled={adults <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium">{adults}</span>
                  <button
                    onClick={() => setAdults(adults + 1)}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#E85A4F] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-[#2C2C2C]">Children</p>
                  <p className="text-sm text-[#6B6B6B]">Ages 2-12</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#E85A4F] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    disabled={children <= 0}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium">{children}</span>
                  <button
                    onClick={() => setChildren(children + 1)}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#E85A4F] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-[#2C2C2C] font-medium hover:underline"
          >
            Clear all
          </button>
          <Button
            onClick={handleSearch}
            className="bg-[#E85A4F] hover:bg-[#d14d42] text-white px-8 py-6 rounded-xl font-semibold text-[15px] transition-all duration-200 active:scale-[0.98]"
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}
