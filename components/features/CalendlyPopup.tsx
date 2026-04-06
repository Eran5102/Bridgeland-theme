'use client';

import { useEffect } from 'react';

const CALENDLY_URL = 'https://calendly.com/bridgeland-advisors';

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void;
    };
  }
}

/**
 * Opens the Calendly popup widget.
 * Falls back to a new-tab link if the widget script has not loaded.
 */
export function openCalendly() {
  try {
    if (window.Calendly?.initPopupWidget) {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    } else {
      window.open(CALENDLY_URL, '_blank');
    }
  } catch {
    window.open(CALENDLY_URL, '_blank');
  }
}

/**
 * Loads the Calendly external widget CSS + JS once on mount.
 * Render this component once in a layout (it produces no visible UI).
 */
export default function CalendlyPopup() {
  useEffect(() => {
    /* ---- CSS ---- */
    if (!document.querySelector('link[href*="calendly.com"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(link);
    }

    /* ---- JS ---- */
    if (!document.querySelector('script[src*="calendly.com"]')) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return null;
}
