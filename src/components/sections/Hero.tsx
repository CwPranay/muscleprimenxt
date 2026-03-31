import { HERO_CONTENT, RATING, REVIEWS_COUNT, CONTACT_INFO } from '@/app/content';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Phone, Star } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const image = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center text-center text-white">
      {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          className="object-cover"
          priority
          sizes="100vw"
          data-ai-hint={image.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="relative z-10 px-4 flex flex-col items-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1 text-sm text-primary">
          <Star className="h-4 w-4 fill-current" />
          <span>{RATING} Rated | {REVIEWS_COUNT}+ Members Trust Us</span>
        </div>
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-wider uppercase mb-4 text-shadow-lg">
          {HERO_CONTENT.headline}
        </h1>
        <p className="font-body text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
          {HERO_CONTENT.subheading}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="shadow-primary/50 transition-shadow hover:shadow-lg hover:shadow-primary/50">
            <a href="#plans">
              Join Now
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-transparent border-primary/50 text-primary hover:bg-primary/10 hover:text-primary">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
