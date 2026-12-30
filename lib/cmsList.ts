import { getBlogPosts, getEventPosts } from '@/lib/utils/contentful'
import type { PostType } from '@/interfaces'
/** Keep the public website usable if the existing CMS delivery service is temporarily unavailable. */
export async function safeContentList(kind: 'blog' | 'events'): Promise<PostType[]> {
  try {
    const data = kind === 'blog' ? await getBlogPosts() : await getEventPosts()
    return data as unknown as PostType[]
  } catch {
    console.warn('Could not load the public CMS archive:', kind)
    return []
  }
}
