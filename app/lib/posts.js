import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

// RUTA ACTUALIZADA: ahora los posts están en app/page/
const postsDirectory = path.join(process.cwd(), 'app/page')

/**
 * @typedef {Object} Post
 * @property {string} id
 * @property {string} title
 * @property {string} date
 * @property {string} excerpt
 * @property {string} [coverImage]
 */

/**
 * @typedef {Object} PostData
 * @property {string} id
 * @property {string} slug
 * @property {string} title
 * @property {string} date
 * @property {string} excerpt
 * @property {string} contentHtml
 * @property {string} [coverImage]
 */

/**
 * @returns {Post[]}
 */
export function getSortedPostsData() {
  try {
    const fileNames = fs.readdirSync(postsDirectory)
    
    const allPostsData = fileNames
      .filter(fileName => fileName.endsWith('.md'))
      .map((fileName) => {
        const id = fileName.replace(/\.md$/, '')
        const fullPath = path.join(postsDirectory, fileName)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const matterResult = matter(fileContents)

        return {
          id,
          title: matterResult.data.title || '',
          date: matterResult.data.date || '',
          excerpt: matterResult.data.excerpt || '',
          coverImage: matterResult.data.coverImage || '',
        }
      })
    
    return allPostsData.sort((a, b) => {
      if (a.date < b.date) {
        return 1
      } else {
        return -1
      }
    })
  } catch (error) {
    console.error('Error loading posts:', error)
    return []
  }
}

/**
 * @returns {Array<{slug: string}>}
 */
export function getAllPostSlugs() {
  try {
    const fileNames = fs.readdirSync(postsDirectory)

    return fileNames
      .filter(fileName => fileName.endsWith('.md'))
      .map((fileName) => {
        return {
          slug: fileName.replace(/\.md$/, ''),
        }
      })
  } catch (error) {
    console.error('Error generating slugs:', error)
    return []
  }
}

/**
 * @param {string} slug
 * @returns {Promise<PostData>}
 */
export async function getPostData(slug) {
  try {
    // Validar que slug no sea undefined o vacío
    if (!slug || typeof slug !== 'string') {
      throw new Error(`Invalid slug: ${slug}`)
    }

    const fullPath = path.join(postsDirectory, `${slug}.md`)
    
    // Verificar que el archivo existe
    if (!fs.existsSync(fullPath)) {
      throw new Error(`File not found: ${fullPath}`)
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const matterResult = matter(fileContents)

    const processedContent = await remark()
      .use(html)
      .process(matterResult.content)
    const contentHtml = processedContent.toString()

    return {
      id: slug,
      slug,
      title: matterResult.data.title || 'Sin título',
      date: matterResult.data.date || new Date().toISOString().split('T')[0],
      excerpt: matterResult.data.excerpt || '',
      contentHtml,
      coverImage: matterResult.data.coverImage || '',
    }
  } catch (error) {
    console.error(`Error loading post data for slug "${slug}":`, error)
    // Retornar datos por defecto en caso de error
    return {
      id: slug || 'unknown',
      slug: slug || 'unknown',
      title: 'Post no encontrado',
      date: new Date().toISOString().split('T')[0],
      excerpt: 'El post solicitado no pudo ser cargado.',
      contentHtml: '<p>El post solicitado no existe o no pudo ser cargado.</p>',
      coverImage: '',
    }
  }
}