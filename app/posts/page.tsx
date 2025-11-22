import PostCard from '../components/PostCard';
import { getSortedPostsData } from '../lib/posts';
import { Post } from '../types/post';
import styles from './posts.module.css';

export default async function Posts() {
  const allPostsData = getSortedPostsData();

  return (
    <div className={styles.container}>
      <header className={styles.pageHeader}>
        <h1>Todos los Posts</h1>
        <p>Explora todos nuestros artículos sobre Undertale</p>
      </header>
      
      <div className={styles.postsGrid}>
        {allPostsData.map((post: Post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Todos los Posts',
  description: 'Explora todos nuestros artículos sobre Undertale',
};