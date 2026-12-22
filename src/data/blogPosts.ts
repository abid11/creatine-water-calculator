import type { BlogPost } from './blogTypes';
import { POSTS_PART_1 } from './postsPart1';
import { POSTS_PART_2 } from './postsPart2';

export const BLOG_POSTS: BlogPost[] = [...POSTS_PART_1, ...POSTS_PART_2];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
