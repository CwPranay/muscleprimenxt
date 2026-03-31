import { CONTACT_INFO, GYM_NAME, NAV_LINKS, SOCIAL_LINKS } from '@/app/content';
import { Dumbbell } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer" className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="#home" className="flex items-center gap-2">
              <Dumbbell className="h-8 w-8 text-primary" />
              <span className="text-xl font-headline tracking-wider">{GYM_NAME}</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              The premium gym in Ulhasnagar for achieving your fitness goals.
            </p>
          </div>
          <div>
            <h3 className="font-headline text-lg tracking-wide mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg tracking-wide mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <span>🕒</span>
                <span>{CONTACT_INFO.openHours}</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg tracking-wide mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map(social => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 py-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {GYM_NAME}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
