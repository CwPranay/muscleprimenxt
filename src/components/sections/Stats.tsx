import { STATS_CARDS } from '@/app/content';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function Stats() {
  return (
    <section id="stats" className="py-12 sm:py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {STATS_CARDS.map(stat => (
            <Card key={stat.label} className="bg-transparent border-none shadow-none text-center">
              <CardHeader className="p-0">
                <stat.icon className="h-10 w-10 sm:h-12 sm:w-12 text-primary mx-auto mb-2" />
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-2xl sm:text-4xl font-bold">{stat.value}</p>
                <p className="text-sm sm:text-base text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
