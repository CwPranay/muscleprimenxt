import { PLANS } from '@/app/content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export default function Plans() {
  return (
    <section id="plans" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl sm:text-5xl tracking-wider text-primary">
            Membership Plans
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Choose the plan that fits your journey. All plans include full access and support.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PLANS.map(plan => (
            <Card
              key={plan.name}
              className={cn(
                'flex flex-col transition-transform hover:-translate-y-2',
                plan.bestValue && 'border-primary shadow-lg shadow-primary/20 scale-105'
              )}
            >
              {plan.bestValue && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-bold text-primary-foreground">
                  BEST VALUE
                </div>
              )}
              <CardHeader className="text-center pt-10">
                <CardTitle className="font-headline text-3xl tracking-wider">{plan.name}</CardTitle>
                <CardDescription className="text-4xl font-bold text-primary">{plan.price}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3 text-muted-foreground">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={cn('w-full', !plan.bestValue && "variant-outline")} variant={plan.bestValue ? 'default' : 'outline'}>
                  Get Membership
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
