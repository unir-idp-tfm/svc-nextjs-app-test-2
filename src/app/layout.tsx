import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'nextjs-app-test-2',
  description: "next js app test 2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
