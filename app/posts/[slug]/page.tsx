import { getPostData, getAllPostSlugs } from '../../lib/posts';
import { PostData } from '../../types/post';
import { notFound } from 'next/navigation';
import styles from './post.module.css';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PostPage({ params }: PageProps) {
  // Esperar a que params se resuelva
  const { slug } = await params;
  
  // Validar que slug existe
  if (!slug) {
    notFound();
  }

  const postData = await getPostData(slug);

  // Si el post no tiene título o es el post por defecto, mostrar 404
  if (postData.title === 'Post no encontrado' || !postData.title) {
    notFound();
  }

  return (
    <article className={styles.postPage}>
      <div className={styles.container}>
        <header className={styles.postHeader}>
          <h1 className={styles.postTitle}>{postData.title}</h1>
          <div className={styles.postMeta}>
            <time className={styles.postDate}>
              {new Date(postData.date).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
          </div>
          {postData.excerpt && (
            <p className={styles.postExcerpt}>{postData.excerpt}</p>
          )}
        </header>

        <div 
          className={styles.postContent}
          dangerouslySetInnerHTML={{ __html: postData.contentHtml }} 
        />
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  try {
    const posts = getAllPostSlugs();
    
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps) {
  try {
    const { slug } = await params;
    
    if (!slug) {
      return {
        title: 'Post no encontrado',
        description: 'El post solicitado no existe.',
      };
    }

    const postData = await getPostData(slug);
    
    return {
      title: postData.title,
      description: postData.excerpt,
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Error',
      description: 'Error al cargar el post',
    };
  }
}