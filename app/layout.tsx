// app/layout.tsx
import { Mona_Sans } from 'next/font/google';
import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import Provider from './provider';

const mona = Mona_Sans({ subsets: ['latin'], variable: '--font-sans' });

export const metadata = {
  title: 'DETECTIFY',
  description: 'A platform for detecting ai-detected images.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" className={mona.variable}>
        <body>
          <Provider>{children}</Provider>
        </body>
      </html>
    </ClerkProvider>
  );
}
