import PostCard from './components/PostCard';
import { getSortedPostsData } from './lib/posts';
import { Post } from './types/post';
import styles from './home.module.css';

export default async function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Bienvenido al Subsuelo</h1>
            <p className={styles.heroSubtitle}>
              Descubre los secretos, personajes y misterios de Undertale a través de nuestro blog especializado.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.latestPosts}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Últimos Posts</h2>
          <div className={styles.postsGrid}>
            {allPostsData.map((post: Post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}