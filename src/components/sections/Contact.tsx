import { CONTACT_INFO } from '@/app/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-headline text-4xl sm:text-5xl tracking-wider text-primary mb-6">
              Find Us
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <div className="flex items-start gap-4">
                <MapPin className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
                <a href={gmapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  {CONTACT_INFO.address}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="h-8 w-8 text-primary flex-shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="h-8 w-8 text-primary flex-shrink-0" />
                <span>{CONTACT_INFO.openHours}</span>
              </div>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden h-96 md:h-full w-full min-h-[300px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15069.282698629802!2d73.1354978871582!3d19.224851300000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be79440ec89d45f%3A0x843108f290f794c7!2sMuscle%20Prime%20NXT%20Gym%20Pawai%20Chowk!5e0!3m2!1sen!2sin!4v1774932846479!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Gym Location"
              className='grayscale invert hue-rotate-[50deg] contrast-125'
            ></iframe>
            <div className='absolute inset-0 bg-background/30 pointer-events-none'></div>
          </div>
        </div>
      </div>
    </section>
  );
}
