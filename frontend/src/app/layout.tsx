import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './styles.css';
import { Providers } from './providers';
import { Navbar } from '../components/layout/navbar';
import { Footer } from '../components/layout/footer';

export const metadata: Metadata = {
  title: 'Hospital Service Compare',
  description: 'Compare hospital service prices and book appointments.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  const app = (
    <Providers>
      <Navbar />
      {children}
      <Footer />
    </Providers>
  );

  return (
    <html lang="en">
      <body>
        {clerkKey ? <ClerkProvider publishableKey={clerkKey}>{app}</ClerkProvider> : app}
      </body>
    </html>
  );
}
