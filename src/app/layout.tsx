import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GG Solar | Ingeniería Solar 3D, Almacenamiento y Cotizador México',
  description:
    'Explora sistemas fotovoltaicos en 3D (Interconectado CFE, Microinversores, Híbrido con Baterías, Off-Grid, Solo Respaldo y Cero Exportación) y calcula tu ahorro CFE en México.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
