import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth/auth-context';
import { TooltipProvider } from '@/components/ui/tooltip';

export const metadata: Metadata = {
  metadataBase: new URL('https://mineguard-sih26025.vercel.app'),
  title: 'SIH26025 — MineGuard Monitoring & Public Evidence Hub',
  description:
    'AI-enabled low-cost real-time mine subsidence monitoring, multi-sensor fusion, early warning platform, and transparent technical evidence hub for Indian coal mines (DGMS Reference Prototype).',
  manifest: '/manifest.json',
};

import { PwaRegister } from '@/components/pwa/pwa-register';
import { PerspectiveProvider } from '@/lib/auth/perspective-context';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col bg-[#F4F6F5] text-[#1D2933] font-sans">
        <AuthProvider>
          <PerspectiveProvider>
            <TooltipProvider>
              <PwaRegister />
              {children}
            </TooltipProvider>
          </PerspectiveProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
