import type { Metadata } from 'next';
import { ReactNode } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Undertale Blog',
    template: '%s | Undertale Blog'
  },
  description: 'Blog sobre el juego Undertale - Descubre los secretos del Subsuelo',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>
        <div className="layout">
          <Header />
          <main className="main-content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}