import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Uptime | Service Health Dashboard',
  description: 'Fast, on-demand uptime status monitoring for mphathisi.com services',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased text-slate-100 min-h-screen relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
