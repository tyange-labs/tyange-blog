import type { PostListItem } from '~~/shared/types/post-list-item.types'
import type { CMSResponse } from '~~/shared/types/response.types'
import { hasHiddenTag } from '~~/shared/constants/hidden-tags'

export interface TagCount {
  tag: string
  count: number
}

// 브라우저와 빌드(prerender) 모두 CMS API를 직접 부른다. 서버(BFF)가 없는 정적 배포라서다.
export function useCmsApi() {
  const baseURL = useRuntimeConfig().public.tyangeCmsApiBase

  async function fetchPosts(): Promise<PostListItem[]> {
    const res = await $fetch<CMSResponse<{ posts: PostListItem[] }>>('/posts', { baseURL })
    return (res.data?.posts ?? []).filter(post => !hasHiddenTag(post))
  }

  // 없는 글·숨김 태그 글·초안은 null.
  async function fetchPost(id: string): Promise<PostListItem | null> {
    try {
      const post = await $fetch<PostListItem>(`/post/${encodeURIComponent(id)}`, { baseURL })
      return hasHiddenTag(post) || post.status === 'draft' ? null : post
    }
    catch (error) {
      const status = (error as { statusCode?: number }).statusCode
      if (status === 404)
        return null
      throw error
    }
  }

  return { fetchPosts, fetchPost }
}

// 글 목록에 달린 general 태그를 세어 많은 순(같으면 이름순)으로.
export function countTags(posts: PostListItem[]): TagCount[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const { tag, category } of post.tags) {
      if (category === 'general')
        counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}
