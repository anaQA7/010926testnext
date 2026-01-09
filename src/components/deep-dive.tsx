"use client";

import { ReactNode } from "react";

interface DeepDiveProps {
  children: ReactNode;
  className?: string;
}

export function DeepDive({ children, className = "" }: DeepDiveProps) {
  return (
    <div className={`deep-dive-container ${className}`}>
      {children}
    </div>
  );
}
