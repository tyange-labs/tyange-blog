<script setup lang="ts">
import { githubUrl } from '~~/shared/constants/my-info'

const { copy, copied } = useClipboard()

async function handleCopyRssUrl() {
  const rssUrl = new URL('/rss.xml', window.location.origin).toString()

  await copy(rssUrl)
}
</script>

<template>
  <header class="flex flex-col items-center gap-3.5 pt-14 pb-12 text-center">
    <NuxtLink to="/" class="text-[26px] font-bold tracking-wide text-ink">
      tyange
    </NuxtLink>
    <nav class="flex gap-5 text-[13px] text-muted">
      <a
        href="/rss.xml"
        class="hover:text-accent"
        :aria-label="copied ? 'RSS 피드 URL 복사됨' : 'RSS 피드 URL 복사'"
        @click.prevent="handleCopyRssUrl"
      >
        {{ copied ? 'Copied' : 'RSS' }}
      </a>
      <a
        :href="githubUrl"
        class="hover:text-accent"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub 프로필"
      >
        GitHub
      </a>
    </nav>
    <div class="mt-1.5 h-px w-8 bg-rule" aria-hidden="true" />
  </header>
</template>
