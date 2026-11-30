<script setup lang="ts">
import Footer from '~/components/ui/footer.vue'
import Header from '~/components/ui/header.vue'
</script>

<template>
  <div class="mx-auto flex min-h-screen w-full max-w-[600px] flex-col px-6">
    <Header />
    <slot />
    <Footer />
  </div>
</template>
