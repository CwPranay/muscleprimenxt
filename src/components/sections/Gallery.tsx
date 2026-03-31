import { GALLERY_IMAGES } from '@/app/content';
import Image from 'next/image';

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl sm:text-5xl tracking-wider text-center mb-12 text-primary">
          Gym Gallery
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <div key={image.id} className="relative aspect-video rounded-lg overflow-hidden group shadow-lg">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 33vw"
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
