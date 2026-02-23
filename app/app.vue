<script setup>

const toaster = {
  duration: 1500,
  position: 'top-right'
}



</script>

<template>
  <UApp :toaster="toaster">
    <!-- <NuxtLoadingIndicator color="red" height="3" throttle="0" duration="40000" /> -->
    <NuxtLayout name="admin">
      <div class="">
        <NuxtPage />

      </div>
    </NuxtLayout>
  </UApp>
</template>
