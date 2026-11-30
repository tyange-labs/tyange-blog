<script setup lang="ts">
import { codeToHtml, createHighlighter } from 'shiki'

const props = defineProps<{
  code?: string
  language?: string
  filename?: string
  highlights?: number[]
}>()

const highlighted = await codeToHtml(
  props.code || '',
  { lang: props.language ?? 'text', theme: 'github-light' },
)
</script>

<template>
  <pre v-if="code" class="prose-pre" v-html="highlighted" />
</template>

<style scoped>
.prose-pre {
  background-color: var(--color-code);
  border-radius: 4px;
  padding: 1rem 1.25rem;
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.7;
}
.prose-pre :deep(code),
.prose-pre :deep(pre) {
  background-color: transparent !important;
  padding: 0 !important;
  font-family: 'Monaspace Argon', monospace !important;
}
.prose-pre :deep(code::before),
.prose-pre :deep(code::after) {
  content: '' !important;
}
</style>
