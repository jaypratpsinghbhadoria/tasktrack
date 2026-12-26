import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TaskTrack',
  description: 'Issue tracking and project management system',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
