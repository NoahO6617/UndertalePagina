'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">UNDERTALE BLOG</Link>
        </div>
        <nav className={styles.nav}>
          <Link 
            href="/" 
            className={pathname === '/' ? styles.active : ''}
          >
            Inicio
          </Link>
          <Link 
            href="/sobre-nosotros" 
            className={pathname === '/sobre-nosotros' ? styles.active : ''}
          >
            Sobre Nosotros
          </Link>
          <Link 
            href="/posts" 
            className={pathname === '/posts' ? styles.active : ''}
          >
            Todos los Posts
          </Link>
        </nav>
      </div>
    </header>
  );
}