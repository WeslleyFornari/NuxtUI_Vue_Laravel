<template>
  <div>
    <h2 class="">index</h2>
    <img src="/assets/img/gelo.png" alt="" class="my-4">
    <ButtonsDanger @click="cancelarAcao">Cancelar</ButtonsDanger>
  </div>
</template>

<script setup lang="ts">
  useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Home'
const description = 'Pagina Principal'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image'
})
const cancelarAcao = () => {
  console.log('Ação cancelada!');
}
</script>

<style scoped>
</style>
