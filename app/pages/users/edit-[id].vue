<template>
    <div class="flex justify-center p-6">
        <div class="w-full max-w-md space-y-6">
            <h1 class="text-2xl font-bold">Editar Usuário</h1>

            <div v-if="pending">Carregando...</div>

             <!-- ✅ NOVO: Mostra erro se houver -->
            <div v-else-if="error" class="text-red-500">
                Erro ao carregar: {{ error.message }}
            </div>

            <form v-else @submit.prevent="updateSubmit" class="space-y-4">
                <UInput v-model="formData.name" label="Nome" class="w-full" required />
                <UInput v-model="formData.email" label="E-mail" type="email" class="w-full" required />

                <div class="flex gap-2">
                    <UButton type="submit" :loading="isSubmitting">
                        Salvar
                    </UButton>
                    <UButton color="neutral" to="/users">
                        Cancelar
                    </UButton>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
// // ✅ ADICIONE ESTA LINHA NO TOPO
// definePageMeta({
//     middleware: 'auth'
// })
// if (process.client && !auth.isLoggedIn) {
//     navigateTo('/login')
// }

const backend = useRuntimeConfig()
const route = useRoute()
const toast = useToast()

const isSubmitting = ref(false)
const csrf = useAuth()

// Busca dados do usuário para editar
const { data: user, pending, error } = await useFetch(
    `${backend.public.apiBase}/users/${route.params.id}/edit`,
    {
        key: `user-edit-${route.params.id}`,
        credentials: 'include',
        lazy: true
    }
)

const formData = ref({
    name: '',
    email: ''
})

watch(user, (newUser) => {
    if (newUser) {
        formData.value = {
            name: newUser.name,
            email: newUser.email
        }
    }
}, { immediate: true })


//Função de UPDATE
const updateSubmit = async () => {
    isSubmitting.value = true
    try {

        await csrf.generateToken()
        const token = useCookie('XSRF-TOKEN')

        const response = await $fetch(`${backend.public.apiBase}/users/${route.params.id}`, {
            method: 'PUT',
            body: formData.value,
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-XSRF-TOKEN': token.value
            }
        })
      
        toast.add({
            title: 'Sucesso',
            description: response.message,
            color: 'primary',
            duration:' 1000'
        })

        setTimeout(() => {
            navigateTo('/users')
        }, 3000);
    } catch (error) {

        toast.add({
            title: 'Erro',
            description: error.data?.message || 'Erro ao atualizar',
            color: 'error'
        })
    } finally {
        isSubmitting.value = false
    }
}
</script>