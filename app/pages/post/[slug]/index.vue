<script setup lang="ts">
import type { PostListItem } from '~~/shared/types/post-list-item.types'

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { fetchPost } = useCmsApi()
const { data: post } = await useLiveData<PostListItem | null>(`post:${slug.value}`, () => fetchPost(slug.value))

// '2026-11-27' → '2026년 11월 27일'
const publishedLabel = computed(() => {
  const value = post.value?.published_at ?? ''
  const [year, month, day] = value.split('-').map(Number)
  return year && month && day ? `${year}년 ${month}월 ${day}일` : value
})

useSeoMeta({
  title: () => post.value ? `${post.value.title} | tyange-blog` : 'tyange-blog',
  ogTitle: () => post.value?.title,
  description: () => post.value?.description,
  ogDescription: () => post.value?.description,
  ogImage: '',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div>
    <article v-if="post" class="flex flex-col gap-10">
      <header class="flex flex-col items-center gap-3.5 text-center">
        <time class="text-xs text-muted" :datetime="post.published_at">{{ publishedLabel }}</time>
        <h1 class="text-4xl leading-snug font-bold text-ink">
          {{ post.title }}
        </h1>
        <p v-if="post.description" class="text-base leading-relaxed text-muted">
          {{ post.description }}
        </p>
      </header>

      <MDC :value="post.content" tag="section" class="prose prose-paper" />

      <footer class="flex flex-col items-center gap-6 border-t border-rule pt-10">
        <ul v-if="post.tags.length > 0" class="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] text-muted">
          <li v-for="tag in post.tags" :key="tag.tag">
            {{ tag.tag }}
          </li>
        </ul>
        <NuxtLink to="/" class="text-[13px] text-muted hover:text-accent">
          ← 목록으로
        </NuxtLink>
      </footer>
    </article>

    <div v-else class="text-center text-muted">
      <p>게시글을 찾을 수 없습니다.</p>
      <NuxtLink to="/" class="mt-6 inline-block text-[13px] hover:text-accent">
        ← 목록으로
      </NuxtLink>
    </div>
  </div>
</template>
