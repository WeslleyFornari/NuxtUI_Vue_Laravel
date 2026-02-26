<template>
    <UCard class="w-full max-w-2xl mx-auto mt-10 bg-gray-800/50 border-gray-800 backdrop-blur-sm" :ui="{
        ring: 'ring-1 ring-gray-800',
        divide: 'divide-y divide-gray-800'
    }">
        <UForm :state="formData" :schema="schema" @submit="updateSubmit">
            <div class="grid grid-cols-2 gap-6 items-start">

                <div
                    class="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden">

                    <!-- Cropper Image -->
                    <client-only>
                        <div v-if="formData.avatar" class="w-full h-full flex flex-col items-center">
                            <div
                                class="w-full h-48 flex items-center justify-center overflow-hidden bg-black/5 rounded-md">
                                <Cropper :src="formData.avatar" :stencil-component="CircleStencil" :check-cross-origin="true"
                                    class="w-full h-full object-contain" @change="onCropChange" />
                            </div>
                            <UButton label="Trocar Foto" variant="link" color="primary" class="mt-2"
                                @click="triggerFileInput" />
                        </div>

                        <div v-else class="flex flex-col items-center gap-2">
                            <UButton icon="i-lucide-camera" color="neutral" variant="subtle" @click="triggerFileInput">
                                Adicionar Foto
                            </UButton>
                            <p class="text-xs text-gray-500 text-center">Nenhuma imagem carregada</p>
                        </div>
                    </client-only>

                    <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFileUpload" />
                </div>

                <div class="grid grid-rows-4 gap-4">

                    <UFormField label="Name" name="name" :error="errors.name">
                        <UInput v-model="formData.name" placeholder="digite seu nome ..." class="w-full" />
                    </UFormField>

                    <UFormField label="Email" name="email" :error="errors.email">
                        <UInput v-model="formData.email" placeholder="digite seu email ..." class="w-full" />
                    </UFormField>

                    <UFormField label="Password" name="password" :error="errors.password">
                        <UInput v-model="formData.password" placeholder="Password" :type="show ? 'text' : 'password'"
                            class="w-full">
                            <template #trailing>
                                <UButton color="neutral" variant="link" size="sm"
                                    :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'" @click="show = !show" />
                            </template>
                        </UInput>
                    </UFormField>

                    <div class="flex items-end justify-end gap-3">
                        <UButton color="neutral" to="/">
                            Cancelar
                        </UButton>
                        <UButton :loading="isSubmitting" type="submit" class="px-8" color="warning">
                            <template v-if="loading">Wait...</template>
                            <template v-else>Atualizar</template>
                        </UButton>
                    </div>

                </div>
            </div>
        </UForm>
    </UCard>
</template>

<script setup lang="ts">

import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'
import { Cropper, CircleStencil } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'

const schema = v.object({
    // email: v.pipe(v.string(), v.email('email inválido')),
    // password: v.pipe(v.string(), v.minLength(8, 'Must be at least 8 characters')),
    // name: v.pipe(v.string(), v.minLength(4, 'campo nome obrigatorio'))
})

type Schema = v.InferOutput<typeof schema>

//mostrar password
const show = ref(false)
const loading = ref(false);

const formData = ref({
    email: '',
    password: '',
    name: '',
    avatar: ''
})

const isSubmitting = ref(false)
const backend = useRuntimeConfig()
const route = useRoute()
const toast = useToast()
const csrf = useAuth()
const auth = useAuth()

const errors = ref<Record<string, string>>({})


// Busca dados do usuário para editar
const { data: user, pending, error } = await useFetch(
    `${backend.public.apiBase}/users/${route.params.id}/edit`,
    {
        key: `user-edit-${route.params.id}`,
        credentials: 'include',
        lazy: true
    }
)

watch(user, (newUser) => {
    if (newUser) {
        formData.value = {
            name: newUser.name,
            email: newUser.email,
            password: newUser.password,
            avatar: newUser.avatar
        }
    }
}, { immediate: true })


//Função de UPDATE
const updateSubmit = async () => {

    isSubmitting.value = true
    try {

        await csrf.generateToken()
        const token = useCookie('XSRF-TOKEN')

        // Serialize FormData
        const data = new FormData()
        data.append('name', formData.value.name)
        data.append('email', formData.value.email)

        if (formData.value.password) {
            data.append('password', formData.value.password)
        }

        if (croppedCanvas.value) {
            const blob: Blob = await new Promise((resolve) => {
                croppedCanvas.value!.toBlob((b) => resolve(b!), 'image/jpeg', 0.9)
            })
            const dynamicName = `${formData.value.name.replace(/\s+/g, '_').toLowerCase()}.jpg`
            data.append('avatar', blob, dynamicName)
        }

        data.append('_method', 'PUT')
        console.log("Conteúdo do FormData:", Object.fromEntries(data.entries()));

        const response = await $fetch(`${backend.public.apiBase}/users/${route.params.id}`, {
            method: 'POST',
            body: data,
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': token.value
            }
        })

        auth.user = response.data

        console.log(formData.value);
        toast.add({
            title: 'Sucesso',
            description: response.message,
            color: 'primary',
            duration: ' 1000'
        })

        setTimeout(() => {
            navigateTo('/')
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

// Cropper Image
const fileInput = ref<HTMLInputElement | null>(null)
const croppedCanvas = ref<HTMLCanvasElement | null>(null)

// 2. FUNÇÃO PARA ABRIR O SELECIONADOR:
const triggerFileInput = () => {
    fileInput.value?.click()
}

// 3. FUNÇÃO PARA CARREGAR A NOVA FOTO:
const handleFileUpload = (event: Event) => {
    const target = event.target as HTMLInputElement
    const file = target.files?.[0]
    if (file) {
        // Isso cria uma URL temporária para o navegador mostrar a imagem que acabou de ser escolhida
        formData.value.avatar = URL.createObjectURL(file)
    }
}

const onCropChange = ({ canvas }: any) => {
    croppedCanvas.value = canvas
}

</script>

<style scoped></style>