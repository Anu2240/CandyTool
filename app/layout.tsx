import './globals.css';
import Footer from '@/components/layout/Footer';
import RootProviders from '@/components/layout/RootProviders';
import { Suspense } from 'react';
import { Inter } from 'next/font/google'; 
import StreamNavbar from '@/components/layout/StreamNavbar';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        {/* Ab sirf RootProviders use karen */}
        <RootProviders>
          <StreamNavbar  />
          <main>
            <Suspense fallback={<div>Loading...</div>}>
              {children}
            </Suspense>
          </main>
          <Footer />
        </RootProviders>
      </body>
    </html>
  );
}