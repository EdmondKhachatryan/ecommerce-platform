import './globals.css';
import type { Metadata } from 'next';
import ClientLayout from '@/components/client-layout';

export const metadata: Metadata = {
  title: 'E-Commerce Platform',
  description: 'Frontend assignment project',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}