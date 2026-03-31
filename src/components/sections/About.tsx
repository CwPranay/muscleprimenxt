import { ABOUT_CONTENT } from '@/app/content';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function About() {
  const image = PlaceHolderImages.find(p => p.id === 'about-interior');
  if (!image) return null;

  return (
    <section id="about" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={image.imageHint}
            />
          </div>
          <div className="space-y-6">
            <h2 className="font-headline text-4xl sm:text-5xl tracking-wider text-primary">
              {ABOUT_CONTENT.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {ABOUT_CONTENT.paragraph1}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {ABOUT_CONTENT.paragraph2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
