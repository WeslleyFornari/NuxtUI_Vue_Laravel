<template>
    <div class="flex justify-center items-center mt-10">

        <div v-if="user">
          <p>PAGINA DE VISUALIZAÇÃO</p>

            {{ user.name }} - {{ user.email }} - {{ formatDateTime(user.created_at) }}
        </div>
        
        <div v-else>
            Usuário não encontrado
        </div>
    </div>
</template>

<script setup>

const { data: users } = useNuxtData('users')

const route = useRoute();
const backend = useRuntimeConfig()

const { data: user } = useLazyFetch(`${backend.public.apiBase}/users/${route.params.id}/show`,
 {
  key: `user-show-${route.params.id}`,
  credentials: 'include',

})

   console.log('Parametros', route.params);
   console.log(route.query);
</script>

<style lang="css" scoped>

</style>