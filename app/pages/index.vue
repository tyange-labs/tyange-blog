<script setup lang="ts">
import type { PostListItem } from '~~/shared/types/post-list-item.types'
import FilterWithTags from '~/components/filter-with-tags.vue'
import PostCard from '~/components/post-card.vue'

const selectedTag = ref<string | null>(null)

const { fetchPosts } = useCmsApi()
const { data } = await useLiveData('posts', fetchPosts)

const postList = computed<PostListItem[]>(() => {
  const posts = data.value ?? []
  if (!selectedTag.value) return posts
  return posts.filter(p => p.tags.some(t => t.tag === selectedTag.value))
})

// 태그 버튼과 개수는 블로그에 보이는 글에서 센다. CMS /tags는 숨김 태그 글·초안까지 세서 목록과 어긋난다.
const tagCounts = computed(() => countTags(data.value ?? []))

function handleChangeSelectedTags(tag?: string) {
  if (!tag) {
    selectedTag.value = null
    return
  }

  selectedTag.value = tag
}
</script>

<template>
  <div class="mb-12 flex w-full flex-col gap-5">
    <FilterWithTags :selected-tag="selectedTag" :tags="tagCounts" @handle-change-selected-tags="handleChangeSelectedTags" />
    <PostCard v-for="item in postList" :key="item.post_id" :item="item" />
  </div>
</template>
