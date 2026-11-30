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
    <FilterWithTags :selected-tag="selectedTag" @handle-change-selected-tags="handleChangeSelectedTags" />
    <PostCard v-for="item in postList" :key="item.post_id" :item="item" />
  </div>
</template>
