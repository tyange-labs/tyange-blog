<script setup lang="ts">
import type { TagCount } from '~/composables/useCmsApi'

defineProps<{ selectedTag: string | null, tags: TagCount[] }>()
const emits = defineEmits<{ (e: 'handleChangeSelectedTags', tag?: string): void }>()
</script>

<template>
  <nav v-if="tags.length > 0" aria-label="태그 필터" class="flex flex-wrap justify-center gap-x-[18px] gap-y-2 text-[13px]">
    <button
      type="button"
      class="cursor-pointer"
      :class="selectedTag === null ? 'font-medium text-accent' : 'text-muted hover:text-ink'"
      :aria-pressed="selectedTag === null"
      @click="emits('handleChangeSelectedTags')"
    >
      전체
    </button>
    <button
      v-for="tag in tags"
      :key="tag.tag"
      type="button"
      class="cursor-pointer"
      :class="selectedTag === tag.tag ? 'font-medium text-accent' : 'text-muted hover:text-ink'"
      :aria-pressed="selectedTag === tag.tag"
      :title="`${tag.tag} ${tag.count}개`"
      @click="emits('handleChangeSelectedTags', tag.tag)"
    >
      {{ tag.tag }}
    </button>
  </nav>
</template>
