"use client";

import { WHATSAPP_INFO } from "@/app/content";
import { Button } from "@/components/ui/button";
import { BotMessageSquare } from "lucide-react";

interface FloatingWhatsAppProps {
  phoneNumber: string;
}

export function FloatingWhatsApp({ phoneNumber }: FloatingWhatsAppProps) {
  const openWhatsApp = () => {
    const url = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(WHATSAPP_INFO.message)}`;
    window.open(url, '_blank');
  };

  return (
    <Button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-green-500 hover:bg-green-600 shadow-lg transition-transform hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <BotMessageSquare className="h-8 w-8 text-white" />
    </Button>
  );
}
