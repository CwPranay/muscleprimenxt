import { TRANSFORMATION_CONTENT } from '@/app/content';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Transformation() {
  const beforeImage = PlaceHolderImages.find(p => p.id === 'transformation-before');
  const afterImage = PlaceHolderImages.find(p => p.id === 'transformation-after');

  if (!beforeImage || !afterImage) return null;

  return (
    <section id="transformation" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl sm:text-5xl tracking-wider text-center mb-12 text-primary">
          {TRANSFORMATION_CONTENT.title}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <Card className="overflow-hidden">
            <div className="relative aspect-[3/4]">
              <Image
                src={beforeImage.imageUrl}
                alt={beforeImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
                data-ai-hint={beforeImage.imageHint}
              />
            </div>
            <CardContent className="p-4 text-center">
              <p className="font-headline text-2xl tracking-wider">Before</p>
            </CardContent>
          </Card>
          
          <div className="text-center space-y-4 px-8 lg:rotate-0 rotate-90">
            <div className="flex justify-center items-center gap-4">
              <p className="font-bold text-3xl">{TRANSFORMATION_CONTENT.story.before}</p>
              <ArrowRight className="h-10 w-10 text-primary" />
              <p className="font-bold text-3xl text-primary">{TRANSFORMATION_CONTENT.story.after}</p>
            </div>
            <p className="text-muted-foreground italic text-lg">
              {TRANSFORMATION_CONTENT.story.quote}
            </p>
            <p className="font-bold">- {TRANSFORMATION_CONTENT.story.name}</p>
          </div>

          <Card className="overflow-hidden">
            <div className="relative aspect-[3/4]">
              <Image
                src={afterImage.imageUrl}
                alt={afterImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
                data-ai-hint={afterImage.imageHint}
              />
            </div>
            <CardContent className="p-4 text-center">
              <p className="font-headline text-2xl tracking-wider text-primary">After</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
