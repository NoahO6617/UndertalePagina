import styles from './about.module.css';

export default function SobreNosotros() {
  return (
    <div className={styles.container}>
      <article className={styles.aboutPage}>
        <header className={styles.pageHeader}>
          <h1>Sobre Nosotros</h1>
          <p>Conoce más sobre nuestra pasión por Undertale</p>
        </header>

        <div className={styles.aboutContent}>
          <section className={styles.aboutSection}>
            <h2>Nuestra Misión</h2>
            <p>
              Somos un grupo de fans dedicados a compartir nuestra pasión por Undertale, 
              el innovador juego de rol desarrollado por Toby Fox. Nuestro objetivo es 
              crear una comunidad donde los jugadores puedan aprender, compartir experiencias 
              y celebrar este juego único que ha marcado un antes y un después en los RPG.
            </p>
          </section>

          <section className={styles.aboutSection}>
            <h2>¿Por qué Undertale?</h2>
            <p>
              Undertale no es solo un juego; es una experiencia que desafía las convenciones 
              de los RPG tradicionales. Con su sistema de combate único, personajes memorables 
              y narrativa profunda, ha dejado una huella imborrable en la industria de los videojuegos.
            </p>
            <p>
              Valoramos especialmente cómo el juego hace que cada decisión importe, creando 
              una experiencia personalizada para cada jugador.
            </p>
          </section>

          <section className={styles.aboutSection}>
            <h2>Nuestros Valores</h2>
            <div className={styles.valuesGrid}>
              <div className={styles.valueCard}>
                <h3>Pasión</h3>
                <p>Amamos Undertale y queremos compartir esa pasión con la comunidad.</p>
              </div>
              <div className={styles.valueCard}>
                <h3>Comunidad</h3>
                <p>Creemos en construir espacios inclusivos para todos los fans.</p>
              </div>
              <div className={styles.valueCard}>
                <h3>Creatividad</h3>
                <p>Valoramos la innovación y originalidad que representa el juego.</p>
              </div>
              <div className={styles.valueCard}>
                <h3>Respeto</h3>
                <p>Respetamos todas las formas de jugar y disfrutar Undertale.</p>
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}

export const metadata = {
  title: 'Sobre Nosotros',
  description: 'Conoce más sobre nuestra pasión por Undertale y nuestra misión',
};