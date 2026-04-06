'use client';

import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  "https://wa.me/12153133224?text=Hi%20Eran,%20I'm%20interested%20in%20learning%20more%20about%20your%20valuation%20services.";

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat with us on WhatsApp"
      className="fixed z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300"
      style={{ bottom: '90px', right: '20px' }}
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
