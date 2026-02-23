<template>
  <div class="flex flex-col min-h-screen">

  

    <header class="w-full sticky top-0 bg-gray-800">
      <div class="container mx-auto">
        <Header />
      </div>
    </header>

    <main class="grow container mx-auto px-4 m-3">
      <slot />
    </main>

    <footer class="w-full">
      <div class="">
        <Footer />
      </div>
    </footer>
 
  </div>
</template>

<script setup>
import Footer from '~/components/Footer.vue';
import Header from '~/components/Header.vue';

// const runtime = useRuntimeConfig()
// console.log(runtime);

</script>
