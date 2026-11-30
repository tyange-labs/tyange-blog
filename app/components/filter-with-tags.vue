<script setup lang="ts">
import type { TagCount } from '~/composables/useCmsApi'

const props = defineProps<{ selectedTag: string | null, tags: TagCount[] }>()
const emits = defineEmits<{ (e: 'handleChangeSelectedTags', tag?: string): void }>()

const formRef = ref<HTMLFormElement | null>(null)

watch(() => props.selectedTag, (val) => {
  if (val === null) {
    formRef.value?.reset()
  }
})
</script>

<template>
  <form ref="formRef" class="filter">
    <div v-if="tags.length > 0">
      <input class="btn btn-xs btn-circle btn-soft btn-secondary" type="reset" value="×" @click="emits('handleChangeSelectedTags')">
      <input
        v-for="tag in tags"
        :key="tag.tag"
        :value="tag.tag"
        class="btn btn-sm btn-soft btn-secondary rounded-3xl"
        type="radio"
        name="tag"
        :aria-label="`${tag.tag} ${tag.count}`"
        @click="emits('handleChangeSelectedTags', tag.tag)"
      >
    </div>
  </form>
</template>
