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

// 필터 버튼에 보일 태그: general 분류 전부 + 글을 크게 나누는 dev 태그.
// React·Nuxt 같은 dev 분류 세부 태그는 버튼으로 두지 않고 글 하단 이름표로만 보인다(대부분 글 1개라 필터로 쓸모가 적다).
const EXTRA_FILTER_TAGS = ['dev']

function isFilterTag(tag: string, category: string): boolean {
  return category === 'general' || EXTRA_FILTER_TAGS.includes(tag)
}

// 글 목록에 달린 필터 태그를 세어 많은 순(같으면 이름순)으로.
export function countTags(posts: PostListItem[]): TagCount[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const { tag, category } of post.tags) {
      if (isFilterTag(tag, category))
        counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}
