'use client';

import { useState, useRef, useEffect, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
  /** The visible heading / question text. */
  title: string;
  /** Body content rendered when expanded. */
  children: ReactNode;
  /** Whether the item starts open. */
  defaultOpen?: boolean;
}

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>(
    defaultOpen ? 'none' : '0px',
  );

  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px');
    }
  }, [isOpen]);

  // Recalculate on window resize so wrapping text doesn't get cut off.
  useEffect(() => {
    if (!isOpen) return;
    const handleResize = () => {
      if (contentRef.current) {
        setMaxHeight(`${contentRef.current.scrollHeight}px`);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-md">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-gray-900 transition-colors duration-200 cursor-pointer ${
          isOpen ? 'bg-maroon/5 text-maroon' : 'bg-white hover:bg-gray-50'
        }`}
        aria-expanded={isOpen}
      >
        <span className="text-base sm:text-lg">{title}</span>
        <ChevronDown
          className={`w-5 h-5 flex-shrink-0 text-maroon transition-transform duration-300 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>

      <div
        ref={contentRef}
        style={{ maxHeight }}
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
      >
        <div className="px-5 py-4 text-gray-600 leading-relaxed bg-white border-t border-gray-100">
          {children}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

interface AccordionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Wrapper that spaces accordion items vertically.
 * Does **not** enforce single-open mode -- each item manages its own state.
 */
export default function Accordion({ children, className = '' }: AccordionProps) {
  return <div className={`flex flex-col gap-3 ${className}`}>{children}</div>;
}
