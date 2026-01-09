'use client';

import { Map } from 'lucide-react';

interface MapToggleProps {
  onToggle: () => void;
}

export function MapToggle({ onToggle }: MapToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-[#2C2C2C] hover:bg-black text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 font-medium text-[15px] active:scale-95"
    >
      <Map className="w-5 h-5" />
      Show map
    </button>
  );
}
