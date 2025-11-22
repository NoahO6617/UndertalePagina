'use client';

import Link from 'next/link';
import { Post } from '../types/post';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className={styles.postCard}>
      <Link href={`/posts/${post.id}`} className={styles.postLink}>
        <div className={styles.postContent}>
          <h2 className={styles.postTitle}>{post.title}</h2>
          <p className={styles.postExcerpt}>{post.excerpt}</p>
          <div className={styles.postMeta}>
            <time className={styles.postDate}>
              {new Date(post.date).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span className={styles.readMore}>Leer más →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}