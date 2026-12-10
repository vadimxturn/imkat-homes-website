import { Montserrat } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadModals from '@/components/LeadModals';
import { SITE_URL } from '@/lib/content';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'IMKAT Homes',
  icons: { icon: 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/01060205/imkat-logo.png' },
};

export const viewport = { themeColor: '#0F0F0F' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body className={montserrat.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <LeadModals />
      </body>
    </html>
  );
}
