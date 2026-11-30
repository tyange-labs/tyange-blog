<script setup lang="ts">
import type { PostListItem } from '~~/shared/types/post-list-item.types'

const props = defineProps<{ item: PostListItem }>()

// '2026-11-27' → '2026년 11월 27일'
const publishedLabel = computed(() => {
  const [year, month, day] = props.item.published_at.split('-').map(Number)
  return year && month && day ? `${year}년 ${month}월 ${day}일` : props.item.published_at
})

const tagLabel = computed(() => props.item.tags.map(t => t.tag).join(', '))
</script>

<template>
  <NuxtLink :to="`/post/${item.post_id}`" class="group flex flex-col gap-2">
    <p class="text-xs text-muted">
      <time :datetime="item.published_at">{{ publishedLabel }}</time>
      <span v-if="tagLabel"> · {{ tagLabel }}</span>
    </p>
    <h2 class="text-2xl leading-snug font-bold text-ink group-hover:text-accent">
      {{ item.title || '제목 없음' }}
    </h2>
    <p v-if="item.description" class="text-[15px] leading-relaxed text-muted">
      {{ item.description }}
    </p>
  </NuxtLink>
</template>
