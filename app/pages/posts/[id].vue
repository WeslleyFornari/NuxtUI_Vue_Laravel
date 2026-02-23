<template>
    <div>
        {{ post.slug }}
    </div>
</template>

<script setup>

const { data: posts } = useNuxtData('posts') //Dados em Cache

const route = useRoute();
const { data: user } = useLazyFetch(`http://localhost:8000/api/posts/${route.params.id}`, {
  key: `post-${route.params.id}`,

  default () {
    return null
    // return posts.value.find(post => post.id === route.params.id)
  },
})

    console.log(route.params);
   console.log(route.query);
</script>

<style lang="scss" scoped>

</style>