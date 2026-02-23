<template>
  <div class="flex justify-center items-center py-10">
    <UCard class="w-full max-w-md bg-gray-800/50 border-gray-800 backdrop-blur-sm" :ui="{
      ring: 'ring-1 ring-gray-800',
      divide: 'divide-y divide-gray-800'
    }">
      <template #header>
        <div class="text-center">
          <h2 class="text-2xl font-bold text-white tracking-tight">Login</h2>
          <p class="text-gray-400 text-sm mt-1">Acesse sua conta para continuar</p>
        </div>
      </template>

      <div class="space-y-5">
        <UFormField label="Email">
          <UInput v-model="form.email" icon="i-lucide-mail" placeholder="exemplo@dominio.com" variant="outline"
            size="md" class="w-full" />
        </UFormField>


        <UFormField label="Password" class="my-3 py-4">
          <UInput icon="i-lucide-lock" v-model="form.password" type="password" placeholder="••••••••" variant="outline"
            size="md" class="pt-2 w-full" />
        </UFormField>

        <UButton @click.prevent="auth()" block color="primary" variant="solid" icon="i-lucide-check" size="lg"
          class="font-semibold transition-transform active:scale-95 mt-5">
          Acessar
        </UButton>
      </div>

      <template #footer>
        <div class="flex justify-between items-center text-xs">
          <ULink to="#" class="text-gray-400 hover:text-primary transition-colors">
            Esqueci minha senha
          </ULink>
          <span class="text-gray-600">|</span>
          <NuxtLink to="/signup" class="text-gray-400 hover:text-primary transition-colors">
            Criar conta
          </NuxtLink>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup>
// stores/useAuth.js
import { useAuth } from '~~/stores/useAuth'

const form = ref({
  email: 'weslleyfornari@gmail.com',
  password: ''
})

const authStore = useAuth();

async function auth(){
  await authStore.login(form.value.email, form.value.password)
}

useHead({
  title: 'Login',
  meta: [
    { name: 'description', content: 'Página de login segura' }
  ],
})
</script>

<style scoped>
/* Estilos específicos se necessário, mas o Nuxt UI cobre quase tudo */
</style>