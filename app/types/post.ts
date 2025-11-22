export interface Post {
    id: string;
    title: string;
    date: string;
    excerpt: string;
    coverImage?: string;
  }
  
  export interface PostData extends Post {
    contentHtml: string;
    slug: string;
  }
  
  export interface HomeProps {
    allPostsData: Post[];
  }
  
  export interface PostsProps {
    allPostsData: Post[];
  }
  
  export interface PostProps {
    postData: PostData;
  }