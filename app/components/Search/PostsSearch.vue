<template>
    <p class="my-3 justify-self-center">Post found - {{ posts.length }}</p>
    <ul :class="{ 'scrollBarV': posts.length > 5 }">
        <li v-for="post in posts" :key="post.id" class="flex justify-start items-center my-2">
            <NuxtLink :to="`/posts/${post.id}`" class="hover:text-primary-500"> {{ post.title }} </NuxtLink>
        </li>
    </ul>
</template>

<script setup lang="ts">
defineProps({
    posts: Object
})
</script>

<style scoped>

.scrollBarV {
    max-height: 250px;
    /* altura máxima antes de ativar scroll */
    overflow-y: auto;
    /* scroll vertical */
    overflow-x: hidden;
    padding-right: 6px;
    /* espaço para scrollbar */
}
</style>