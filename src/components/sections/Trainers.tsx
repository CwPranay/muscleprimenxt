import { TRAINERS } from '@/app/content';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Trainers() {
  return (
    <section id="trainers" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl sm:text-5xl tracking-wider text-primary">
            Meet Our Trainers
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Our certified and experienced trainers are here to guide you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS.map(trainer => (
            <Card key={trainer.name} className="overflow-hidden text-center">
              <div className="bg-muted h-64 flex items-center justify-center">
                <p className="text-muted-foreground text-sm">Image Coming Soon</p>
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl tracking-wider">{trainer.name}</CardTitle>
                <CardDescription className="text-primary">{trainer.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{trainer.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
