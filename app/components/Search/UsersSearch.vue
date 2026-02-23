<template>
    <p class="my-3 justify-self-center">Users found - {{ users.length }}</p>
    <ul :class="{ 'scrollBarV': users.length > 5 }">

        <li v-for="user in users" :key="user.id" class="flex justify-start items-center my-2">
            <UAvatar :src="user.post?.image || ''" size="xl" class="mr-4" />
            <NuxtLink :to="`/users/${user.id}`" class="hover:text-primary-500"> {{ user.name }} </NuxtLink>
        </li>

    </ul>
</template>

<script setup lang="ts">
defineProps({
    users: Object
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