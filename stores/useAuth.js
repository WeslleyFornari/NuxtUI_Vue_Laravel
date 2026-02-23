import { defineStore } from 'pinia'

export const useAuth = defineStore('auth', () => {
  // --- ESTADO (State) ---
  const user = ref(null)
  const isLoggedIn = computed(() => user.value !== null)
  const toast = useToast()

// gerador do Token CSRF
  async function generateToken() {
    
   await $fetch('/sanctum/csrf-cookie', {
        baseURL: 'http://localhost:8000',
        credentials: 'include',
      })
  }

  // Função de Login
  async function login(email, password) {
    try {
   
      await generateToken()
      const token = useCookie('XSRF-TOKEN')

      const response = await $fetch('/api/login', {
        baseURL: 'http://localhost:8000',
        method: 'POST',
        body: { email, password },
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-XSRF-TOKEN': token.value
        },
        credentials: 'include'
      })

      user.value = response.user
      navigateTo('/')
      
    } catch (error) {
      toast.add({
        title: 'Erro no login',
        description: 'Usuário ou senha inválidos',
        icon: 'i-heroicons-exclamation-circle',
        color: 'error'
      })
    }
  }

  // Função de Logout
  async function logout() {
    console.log('Função logout dentro da store foi chamada!')
    try {
      const token = useCookie('XSRF-TOKEN')
      
      await $fetch('/api/logout', {
        baseURL: 'http://localhost:8000',
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-XSRF-TOKEN': token.value
        },
        credentials: 'include'
      })
    } catch (error) {
      console.error('Erro ao deslogar no servidor:', error)
    } finally {
      // Limpa o estado local mesmo se a rede falhar
      user.value = null
      navigateTo('/login')
    }
  }

  // --- EXPOSIÇÃO (O que os componentes enxergam) ---
  // O return DEVE ser a última coisa dentro do defineStore
  return {
    user,
    isLoggedIn,
    login,
    logout,
    generateToken
  }
})