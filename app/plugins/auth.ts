// plugins/auth.ts
export default defineNuxtPlugin(async (nuxtApp) => {

  const auth = useAuth()
  const token = useCookie('XSRF-TOKEN')

  // Se a store estiver vazia (como acontece no F5)
  if (!auth.isLoggedIn) {
    try {
      // Tenta buscar o usuário atual no Laravel
      const user = await $fetch('http://localhost:8000/api/user', {
        headers: {
          'Accept': 'application/json',
          'Content-type': 'application/json',
          'X-XSRF-TOKEN': token.value 
        },
        credentials: 'include'
      })

      auth.user = user
    } catch (error) {
      // Se der erro (não logado), garante que o user continue null
      auth.user = null
    }
  }

  // ✅ ADICIONE: Retorna promise resolvida para o Nuxt esperar
    return {
        provide: {
            auth: auth
        }
    }
})
