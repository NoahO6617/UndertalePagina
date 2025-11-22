'use client';

import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>Undertale Blog</h3>
            <p>Explorando el mundo de Undertale, un juego que cambió los RPG para siempre.</p>
          </div>
          <div className={styles.footerSection}>
            <h3>Enlaces Rápidos</h3>
            <a href="/">Inicio</a>
            <a href="/sobre-nosotros">Sobre Nosotros</a>
            <a href="/posts">Todos los Posts</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 Undertale Blog - Desarrollado con Next.js y MDX</p>
        </div>
      </div>
    </footer>
  );
}