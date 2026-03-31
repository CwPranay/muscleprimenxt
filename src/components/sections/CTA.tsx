import { CTA_CONTENT, CONTACT_INFO, WHATSAPP_INFO } from '@/app/content';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Phone, MapPin, BotMessageSquare } from 'lucide-react';

export default function CTA() {
  return (
    <section 
      id="cta" 
      className="py-20 sm:py-28 relative"
      style={{
        backgroundImage: 'repeating-linear-gradient(-45deg, hsl(var(--background)), hsl(var(--background)) 20px, hsla(var(--primary), 0.05) 20px, hsla(var(--primary), 0.05) 40px)'
      }}
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-4xl sm:text-6xl tracking-wider text-primary mb-8">
          {CTA_CONTENT.title}
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="shadow-primary/50 transition-shadow hover:shadow-lg hover:shadow-primary/50">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Phone className="mr-2" />
              Call Now
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-green-500/10 border-green-500/50 hover:bg-green-500/20 text-green-400 hover:text-green-300">
            <a href={`https://wa.me/${WHATSAPP_INFO.number.replace(/\D/g, '')}?text=${encodeURIComponent(WHATSAPP_INFO.message)}`} target="_blank" rel="noopener noreferrer">
              <BotMessageSquare className="mr-2" />
              WhatsApp Now
            </a>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`} target="_blank" rel="noopener noreferrer">
              <MapPin className="mr-2" />
              Visit Gym
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
