'use client';

import { GYM_NAME, NAV_LINKS, CONTACT_INFO } from '@/app/content';
import { Button } from '@/components/ui/button';
import { Dumbbell, Menu, Phone } from 'lucide-react';
import Link from 'next/link';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-sm border-b' : 'bg-transparent'}`}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="#home" className="flex items-center gap-2">
          <Dumbbell className="h-8 w-8 text-primary" />
          <span className="text-2xl font-headline tracking-wider">{GYM_NAME}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </Button>
          <Button asChild size="sm" className="shadow-primary/50 transition-shadow hover:shadow-lg hover:shadow-primary/50">
            <a href="#plans">Join Now</a>
          </Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="font-headline text-2xl tracking-wider text-primary">{GYM_NAME}</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                {NAV_LINKS.map(link => (
                  <a key={link.href} href={link.href} onClick={closeMobileMenu} className="text-lg font-medium hover:text-primary transition-colors">
                    {link.label}
                  </a>
                ))}
                <Button asChild className="mt-4" onClick={closeMobileMenu}>
                  <a href="#plans">Join Now</a>
                </Button>
                <Button asChild variant="outline" onClick={closeMobileMenu}>
                  <a href={`tel:${CONTACT_INFO.phone}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
