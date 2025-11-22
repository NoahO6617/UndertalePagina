import { ReactNode } from 'react';
import Footer from './Footer';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export default function Layout({ children, title = 'Undertale Blog' }: LayoutProps) {
  return (
    <>
      <div className="layout">
        <Header />
        <main className="main-content">{children}</main>
        <Footer />
      </div>

      <style jsx>{`
        .layout {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .main-content {
          flex: 1;
        }
      `}</style>
    </>
  );
}