<template>
   <header class="flex items-center justify-between mt-2">

      <ClientOnly>
         <UNavigationMenu :items="items" />
      </ClientOnly>
      <ClientOnly>
         <template v-if="auth.isLoggedIn">
            <div class="flex items-center gap-4">
               <ULink :to="`/users/dados_pessoais-${auth.user?.id}`" class="text-sm font-medium text-white"> {{ auth.user?.name }} </ULink>
               <Avatar :photo="auth.user?.avatar ? auth.user.avatar : defaultAvatar" />
            </div>
         </template>

         <template v-else>
            <Avatar :photo="defaultAvatar" />
         </template>
      </ClientOnly>
   </header>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import defaultAvatar from '@/assets/img/Avatar.png'

const auth = useAuth()

const items = computed<NavigationMenuItem[]>(() => {
   // Itens fixos que sempre aparecem
   const menuBase = [
      { label: 'Home', icon: 'i-lucide-house', to: '/' },
      { label: 'Usuarios', icon: 'i-heroicons-users', to: '/users' },
      { label: 'Produtos', icon: 'i-lucide-shopping-basket', to: '/products' },
   ]

   // Se estiver logado, adicionamos o item de Logout
   if (auth.isLoggedIn) {
      return [
         ...menuBase,
         {
            label: 'Logout',
            icon: 'i-heroicons-arrow-right-on-rectangle',
            onSelect: () => {
               console.log('Logout clicked');
               auth.logout();
            }
         }
      ]
   }

   // Se não estiver logado, adicionamos o item de Login
   return [
      ...menuBase,
      { label: 'Login', icon: 'i-heroicons-arrow-left-end-on-rectangle', to: '/login' }
   ]
})
</script>

<style lang="scss" scoped></style>