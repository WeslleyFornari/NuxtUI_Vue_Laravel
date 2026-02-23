<template>
    <div class="flex justify-center items-center py-10">
        <UCard class="w-full max-w-md bg-gray-800/50 border-gray-800 backdrop-blur-sm" :ui="{
            ring: 'ring-1 ring-gray-800',
            divide: 'divide-y divide-gray-800'
        }">
            <UForm :schema="schema" :state="state" @submit="onSubmit">
                <div class="max-w-md space-y-4">
                    <h2>Cadastro de user</h2>

                    <UFormField label="Name" name="name" class="">
                        <UInput v-model="state.name" placeholder="digite seu nome ..." class="w-full" />
                        <template v-if="errors.name">
                            <p class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
                        </template>
                    </UFormField>

                    <UFormField label="Email" name="email">
                        <UInput v-model="state.email" placeholder="digite seu email ..." class="w-full" />
                        <template v-if="errors.email">
                            <p class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
                        </template>
                    </UFormField>

                    <UFormField label="Password" name="password">
                        <UInput v-model="state.password" placeholder="Password" :type="show ? 'text' : 'password'"
                            :ui="{ trailing: 'pe-1' }" class="w-full">
                            <template #trailing>
                                <UButton color="neutral" variant="link" size="sm"
                                    :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                                    :aria-label="show ? 'Hide password' : 'Show password'" :aria-pressed="show"
                                    aria-controls="password" @click="show = !show" />
                            </template>
                        </UInput>
                        <template v-if="errors.password">
                            <p class="text-red-500 text-sm mt-1">{{ errors.password }}</p>
                        </template>
                    </UFormField>

                    <UButton :loading="loading" type="submit">
                        <template v-if="loading">Wait...</template>
                        <template v-else>Cadastrar</template>
                    </UButton>
                </div>
            </UForm>
        </UCard>
    </div>
</template>

<script setup lang="ts">

import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = v.object({
    // email: v.pipe(v.string(), v.email('email inválido')),
    // password: v.pipe(v.string(), v.minLength(8, 'Must be at least 8 characters')),
    // name: v.pipe(v.string(), v.minLength(4, 'campo nome obrigatorio'))
})

type Schema = v.InferOutput<typeof schema>

//mostrar password
const show = ref(false)
const loading = ref(false);
const state = reactive({
    email: '',
    password: '',
    name: ''
})



const toast = useToast()
const store = 'http://localhost:8000/api/signup'
const csrf = useAuth()

const errors = ref<Record<string, string>>({})

async function onSubmit(event: FormSubmitEvent<Schema>) {

    //Limpa os erros anteriores
    errors.value = {}

    try {
        loading.value = true;
        await csrf.generateToken()
        const token = useCookie('XSRF-TOKEN')

        const response = await $fetch<{ message: string }>(store, {
            method: 'POST',
            body: state, 
            // event.data,
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': token.value
            }
        })

        loading.value = false;

        toast.add({
            title: 'Sucesso',
            description: response.message,
            color: 'secondary'
        })

        state.name = ''
        state.email = ''

        setTimeout(async () => {
            await navigateTo('/login')
        }, 1000)

    } catch (error: any) {
        loading.value = false;

        console.log('error.data:', error?.data)

    // Errors personalizados
        if (error?.data?.errors) {
            Object.entries(error.data.errors).forEach(([field, messages]) => {
                errors.value[field] = (messages as string[])[0] ?? ''
            })
        }

        toast.add({
            title: 'Error',
            description: 'Erro ao salvar usuário.',
            color: 'error'
        })
    }
    console.log(event.data)
}

</script>

<style lang="css" scoped>
::-ms-reveal {
    display: none;
}
</style>
