"use client";

import React, { createContext, useContext, useState } from 'react';
import { cn } from '@/app/lib/utils';

interface AccordionContextType {
  openItems: Set<string>;
  toggleItem: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextType | undefined>(undefined);

export const Accordion = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className={cn("space-y-2", className)}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

export const AccordionItem = ({ 
  id, 
  children, 
  className 
}: { 
  id: string; 
  children: React.ReactNode; 
  className?: string;
}) => {
  return (
    <div className={cn("border border-gray-200 rounded-lg overflow-hidden", className)}>
      {children}
    </div>
  );
};

export const AccordionHeader = ({ 
  itemId, 
  children, 
  className 
}: { 
  itemId: string; 
  children: React.ReactNode; 
  className?: string;
}) => {
  const context = useContext(AccordionContext);
  if (!context) throw new Error('AccordionHeader must be used within Accordion');

  const { openItems, toggleItem } = context;
  const isOpen = openItems.has(itemId);

  return (
    <button
      className={cn(
        "w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors focus:outline-none",
        className
      )}
      onClick={() => toggleItem(itemId)}
    >
      <div className="flex items-center justify-between">
        {children}
        <svg
          className={cn(
            "w-5 h-5 transition-transform duration-200",
            isOpen && "transform rotate-180"
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </button>
  );
};

export const AccordionContent = ({ 
  itemId, 
  children, 
  className 
}: { 
  itemId: string; 
  children: React.ReactNode; 
  className?: string;
}) => {
  const context = useContext(AccordionContext);
  if (!context) throw new Error('AccordionContent must be used within Accordion');

  const { openItems } = context;
  const isOpen = openItems.has(itemId);

  return (
    <div
      className={cn(
        "overflow-hidden transition-all duration-200",
        isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
      )}
    >
      <div className={cn("px-4 pb-4", className)}>
        {children}
      </div>
    </div>
  );
};
