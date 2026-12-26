import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KoraWorld — Live Football Scores, Fixtures & Results',
  description: 'Follow live football scores, fixtures, results, league tables and match statistics from around the world.',
  metadataBase: new URL('https://koraworld.example'),
  openGraph: { title: 'KoraWorld', description: 'Every Match. Every Score. Every Moment.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
