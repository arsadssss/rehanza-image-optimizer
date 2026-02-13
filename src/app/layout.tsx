import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { PWALoader } from '@/components/pwa-loader';

export const metadata: Metadata = {
  title: 'Rehanza Image Optimizer',
  description: 'Optimize your Rehanza images to reduce shipping costs. 100% offline PWA.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#0B1120',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body className="font-body antialiased bg-gradient-to-b from-[#0B1120] to-[#111827] text-foreground">
        {children}
        <Toaster />
        <PWALoader />
      </body>
    </html>
  );
}
