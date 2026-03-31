import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { cn } from '@/lib/utils';
import { CONTACT_INFO } from './content';

export const metadata: Metadata = {
  title: 'Muscle Prime NXT | Premium Gym in Ulhasnagar',
  description:
    'Transform your body at Muscle Prime NXT, the highest-rated gym in Ulhasnagar. We offer strength training, fat loss programs, cardio, and certified personal trainers. Join now!',
  keywords: ['Gym in Ulhasnagar', 'Muscle Prime NXT', 'Fitness Ulhasnagar', 'Weight Loss', 'Strength Training'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased bg-background text-foreground')}>
        {children}
        <Toaster />
        <FloatingWhatsApp phoneNumber={CONTACT_INFO.phone} />
      </body>
    </html>
  );
}
