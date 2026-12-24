import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts';
import type { Metadata } from 'next';
import { profile } from '@/app/lib/data';

export const metadata: Metadata = {
  title: `${profile.name} - CV`,
  description: 'CV en ligne éco-conçu avec Next.js.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body
        className={`${inter.className} bg-black text-neutral-100 antialiased print:bg-white print:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
