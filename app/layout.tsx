import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cart-context';
import { Navigation } from '@/components/navigation';
import { SiteFooter } from '@/components/site-footer';
import { CartSheet } from '@/components/cart-sheet';
import { Toaster } from '@/components/ui/toaster';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'], // Use any of these
  variable: '--font-playfair',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: 'Meishaa - Indian Luxury Jewelry',
  description: 'Indian luxury jewelry crafted with heritage and excellence in Kolkata',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable} antialiased`}>
        <CartProvider>
          <Navigation />
          <CartSheet />
          {children}
          <SiteFooter />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}