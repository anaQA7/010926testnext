"use client";

import { useState, useEffect } from "react";
import { Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationBarProps {
  onSearchClick: () => void;
}

export function NavigationBar({ onSearchClick }: NavigationBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-[8px] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#E85A4F] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <h1 className="text-2xl font-bold text-[#2C2C2C]">Stayscape</h1>
        </div>

        <button
          onClick={onSearchClick}
          className="hidden md:flex items-center gap-4 bg-white border border-gray-200 rounded-full px-6 py-3 shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          <span className="text-sm font-medium text-[#2C2C2C]">Anywhere</span>
          <div className="w-px h-6 bg-gray-200" />
          <span className="text-sm font-medium text-[#2C2C2C]">Any week</span>
          <div className="w-px h-6 bg-gray-200" />
          <span className="text-sm text-[#6B6B6B]">Add guests</span>
          <div className="w-8 h-8 bg-[#E85A4F] rounded-full flex items-center justify-center">
            <Search className="w-4 h-4 text-white" />
          </div>
        </button>

        <div className="flex items-center gap-4">
          <Button
            variant={"destructive"}
            size="sm"
            className="hidden md:flex text-[#2C2C2C] font-medium"
          >
            Become a host
          </Button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Menu className="w-5 h-5 text-[#2C2C2C]" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <User className="w-5 h-5 text-[#2C2C2C]" />
          </button>
        </div>
      </div>
    </nav>
  );
}
