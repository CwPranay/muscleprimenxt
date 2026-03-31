import { PROGRAMS } from '@/app/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Programs() {
  return (
    <section id="programs" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl sm:text-5xl tracking-wider text-primary">
            Our Programs
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            We offer a variety of programs to help you reach your specific fitness goals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROGRAMS.map(program => (
            <Card key={program.title} className="text-center bg-card hover:bg-card/80 transition-colors group">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full h-20 w-20 flex items-center justify-center mb-4 border-2 border-primary/20 group-hover:border-primary/50 transition-all duration-300">
                  <program.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl tracking-wider">{program.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{program.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
