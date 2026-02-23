<template>
    <div class="flex justify-center items-center">
        {{ user.name }} - {{ user.email }} - {{ formatDateTime(user.created_at) }}
    </div>
</template>

<script setup>

const { data: users } = useNuxtData('users') //Dados em Cache

const route = useRoute();
const { data: user } = useLazyFetch(`http://localhost:8000/api/users/${route.params.id}`, {
  key: `user-${route.params.id}`,

  default () {
    return null
    // return users.value.find(user => user.id === route.params.id)
  },
})

    console.log(route.params);
   console.log(route.query);
</script>

<style lang="css" scoped>

</style>