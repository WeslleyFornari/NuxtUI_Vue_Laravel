<template>
    <div>
        <h2>Cadastro de user</h2>

        <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
            <div class="grid grid-cols-2">
                <div>
                    <UFormField label="Name" name="name" class="w-full">
                        <UInput v-model="state.name" placeholder="digite seu nome ..." class="w-5/6" />
                    </UFormField>
                </div>
                <div>
                    <UFormField label="Email" name="email">
                        <UInput v-model="state.email" placeholder="digite seu email ..." class="w-5/6" />
                    </UFormField>
                </div>
                <div class="mt-5">
                    <UButton type="submit">
                        Salvar
                    </UButton>
                </div>

            </div>
        </UForm>
    </div>
</template>

<script setup lang="ts">

import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = v.object({
    email: v.pipe(v.string(), v.email('email inválido')),
    // password: v.pipe(v.string(), v.minLength(8, 'Must be at least 8 characters')),
    name: v.pipe(v.string(), v.minLength(4, 'campo nome obrigatorio'))
})

type Schema = v.InferOutput<typeof schema>

const state = reactive({
    email: '',
    password: '',
    name: ''
})

const toast = useToast()
const store = 'http://localhost:8000/api/users/store'
const csrf = useAuth()
// Token Csrf Sanctum
// async function generateToken() {
//     await $fetch('/sanctum/csrf-cookie', {
//         baseURL: 'http://localhost:8000',
//         credentials: 'include',
//     })
// }

async function onSubmit(event: FormSubmitEvent<Schema>) {

    try {

        await csrf.generateToken()
        const token = useCookie('XSRF-TOKEN')

        const response = await $fetch<{ message: string }>(store, {
            method: 'POST',
            body: event.data,
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': token.value
            }
        })

        toast.add({
            title: 'Sucesso',
            description: response.message,
            color: 'secondary'
        })

        state.name = ''
        state.email = ''

        setTimeout(async () => {
            await navigateTo('/')
        }, 1000)

    } catch (error) {
        toast.add({
            title: 'Error',
            description: 'Erro ao salvar usuário.',
            color: 'error'
        })
    }
    console.log(event.data)
}

</script>

<style lang="scss" scoped></style>
