import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tandra Debarati | Portfolio',
  description: 'A modern portfolio website with animated sections and project highlights.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
