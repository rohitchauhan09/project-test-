import './globals.css';
import type { Metadata } from 'next';
import { Inter, Montserrat_Alternates, Cormorant_Garamond, Poppins } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat_Alternates({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bhramanam – The Way of Adventures | Uttarakhand Travel',
  description: 'Explore the majestic mountains, sacred pilgrimages, and thrilling adventures of Uttarakhand with Bhramanam. Premium travel experiences in the Land of Gods.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${montserrat.variable} ${cormorant.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
