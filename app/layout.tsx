import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DORA SRE Portal',
  description: 'Track and improve your DORA metrics — Deployment Frequency, Lead Time, Change Failure Rate, and MTTR.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
