import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Biology of Ion Channels Lab',
  description: 'Research on K2P channels, pain, migraine, and photopharmacology in Nice.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
