<template>
    <div>
        <h2>Usuarios SQL Factory</h2>
        <!-- <img src="/assets/img/gelo.png" width="300" height="230" alt=""> -->

        <div v-if="pending" class="animate-pulse text-blue-500">Carregando .....</div>
        <div v-else-if="error">❌ Erro: {{ error.message }}</div>

        <div v-else-if="users">
            <div class="grid grid-cols-4 gap-4">
                <div class="col-span-2 flex items-start">
                    ✅ {{ users.data?.total }} produtos
                    <UBadge color="primary" variant="solid" class="ms-3">{{ status }}</UBadge>
                    <UInput v-model="globalFilter" class="max-w-sm ms-7" placeholder="Filter..." />
                </div>
                <div class="col-span-1 justify-self-end">
                    <UButton color="neutral" @click="modalSe = true">Procurar</UButton>
                </div>
                <div class="col-span-1 justify-self-end">
                    <UButton color="secondary" to="/users/cadastro">Adicionar</UButton>
                </div>

                <div class="col-span-4">
                    <div class="my-4">
                        <UTable ref="table" v-model:global-filter="globalFilter" v-model:sorting="sorting"
                            :data="users?.data?.data ?? []" :columns="columns" sticky class="over-y-auto h-90" />
                    </div>
                </div>
                <div class="flex justify-center mx-auto mt-6 col-span-4">
                    <UPagination v-model:page="page" :total="users.data?.total" :items-per-page="users.per_page" />
                </div>

            </div>
        </div>

        <p v-else>📭 Nenhum dado</p>

        <!-- Model Open -->
        <UModal v-model:open="modalSe">
            <!-- <UButton label="Open" color="neutral" variant="subtle" /> -->

            <template #content>
                <div class="p-3">
                    <p class="justify-self-center">Buscar Usuario</p>
                    <UInput v-model="query" class="w-full" icon="i-lucide-search" size="xl" placeholder="digite..."
                        :loading="isLoading" @keyup.enter="searchData" />
                </div>

                <div v-if="results.users.length">
                    <UsersSearch :users="results.users" />
                </div>
                <div v-if="results.posts.length">
                    <PostsSearch :posts="results.posts" />
                </div>
            </template>
        </UModal>

    </div>
</template>

<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn, DropdownMenuItem } from '@nuxt/ui'
import { UDropdownMenu, UButton } from '#components'
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'
import type { Column } from '@tanstack/vue-table'

const backend = useRuntimeConfig()
const modalSe = ref(false)
const globalFilter = ref('')

const sorting = ref([
    {
        id: 'id',
        desc: false
    }
])

useHead({
    title: 'Users',
    meta: [
        {
            name: 'description',
            content: 'Users page'
        }
    ],
})

type User = {
    id: number
    name: string
    email: string
    created_at: string
}

const Dropdown = UDropdownMenu as any

function getHeader(column: Column<User>, label: string) {
    const isSorted = column.getIsSorted()

    return h(
        Dropdown,
        {
            content: { align: 'start' },
            'aria-label': 'Actions dropdown',
            items: [
                {
                    label: 'Asc',
                    type: 'checkbox',
                    icon: 'i-lucide-arrow-up-narrow-wide',
                    checked: isSorted === 'asc',
                    onSelect: () => {
                        if (isSorted === 'asc') {
                            column.clearSorting()
                        } else {
                            column.toggleSorting(false)
                        }
                    }
                },
                {
                    label: 'Desc',
                    icon: 'i-lucide-arrow-down-wide-narrow',
                    type: 'checkbox',
                    checked: isSorted === 'desc',
                    onSelect: () => {
                        if (isSorted === 'desc') {
                            column.clearSorting()
                        } else {
                            column.toggleSorting(true)
                        }
                    }
                }
            ]
        },
        () =>
            h(UButton, {
                color: 'neutral',
                variant: 'ghost',
                label,
                icon: isSorted
                    ? isSorted === 'asc'
                        ? 'i-lucide-arrow-up-narrow-wide'
                        : 'i-lucide-arrow-down-wide-narrow'
                    : 'i-lucide-arrow-up-down',
                class: '-mx-2.5 data-[state=open]:bg-elevated',
                'aria-label': `Sort by ${isSorted === 'asc' ? 'descending' : 'ascending'}`
            })
    )
}

const columns: TableColumn<User>[] = [
    { accessorKey: 'id', header: ({ column }) => getHeader(column, 'ID') },
    { accessorKey: 'name', header: ({ column }) => getHeader(column, 'Nome de Usuário') },
    { accessorKey: 'email', header: ({ column }) => getHeader(column, 'E-mail') },
    { accessorKey: 'created_at', header: ({ column }) => getHeader(column, 'Criado em') },
    {
        id: 'actions',
        header: 'Ações',
        cell: ({ row }: { row: any }) => {
            const id = row.getValue('id')

            const items: DropdownMenuItem[][] = [
                [
                    {
                        label: 'Visualizar',
                        icon: 'i-lucide-eye',
                        to: `/users/${id}`
                    },
                    {
                        label: 'Editar',
                        icon: 'i-lucide-pencil',
                        to: `/users/edit-${id}`
                    }
                ],
                [
                    {
                        label: 'Excluir',
                        icon: 'i-lucide-trash',
                        color: 'error' as const,
                        onSelect: () => {
                            console.log("Tentando deletar ID:", id)
                            swalDeletar(id)
                        }
                    }
                ]
            ]

            return h(
                Dropdown,
                {
                    items: items,
                    content: { align: 'end' }
                },
                {
                    default: () => h(UButton, {
                        icon: 'i-lucide-ellipsis-vertical',
                        color: 'neutral' as const,
                        variant: 'ghost' as const
                    })
                }
            )
        }
    }
]

const auth = useAuth()
const toast = useToast()
const page = ref(1)
const csrf = useAuth()

const { data: users, pending, error, status, refresh } = await useLazyFetch<any>(
    () => `${backend.public.apiBase}/users?page=${page.value}`,
    {
        key: 'users',
        watch: [page],
        credentials: 'include',
        immediate: true
    })

watch(users, (newVal: any) => {
    if (newVal) {
        toast.add({
            title: 'Successo',
            description: newVal.message,
            color: 'success'
        })

        console.log("Dados brutos do Laravel:", newVal)
    }
}, { immediate: false })

watch(error, (newErr: any) => {
    if (newErr) {
        toast.add({
            title: 'Erro',
            description: newErr.data?.message,
            color: 'error'
        })

        console.error("Erro retornado do Laravel:", newErr.data)
    }
}, { immediate: false })




// Swal deletar
async function swalDeletar(id: number | string) {

    const result = await Swal.fire({
        title: "Apagar",
        text: "Deseja apagar o registro?",
        icon: "warning",
        theme: "dark",
        showCancelButton: true,
        confirmButtonText: "Sim, excluir!",
        cancelButtonText: "Cancelar"
    });

    // 2. Se o usuário clicou em "Sim"
    if (result.isConfirmed) {
        try {

            await csrf.generateToken()
            const token = useCookie('XSRF-TOKEN')

            const response = await $fetch<{ message: string }>(`${backend.public.apiBase}/users/delete/${id}`, {
                method: 'DELETE',
                credentials: 'include',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': token.value
                }
            });
            
            await Swal.fire({
                title: "Sucesso!",
                text: response.message,
                icon: "success"
            });

            await refresh();

        } catch (error) {
            // Se o servidor retornar erro (ex: 500 ou 404), cai aqui
            console.error("Erro ao excluir:", error);
            Swal.fire("Erro!", "Não foi possível excluir o usuário no servidor.", "error");
        }
    }
}

const query = ref('')
const isLoading = ref(false)
const results = reactive({
    users: [],
    posts: []
})

watch(query, (value) => {
    if (!value.length) {
        results.users = []
        results.posts = []
    }
})

async function searchData() {
    isLoading.value = true
    try {
        console.log(query.value)
        const data = await $fetch('/users/buscar', {
            baseURL: backend.public.apiBase,
            method: 'GET',
            query: {
                'sear': query.value
            },
            credentials: 'include'
        })

        results.users = data.users
        results.posts = data.posts

    } catch (error) {
        console.log(error)
    } finally {
        setTimeout(() => {
            isLoading.value = false
        }, 2000)
    }
}
</script>

<style scoped>
:deep(th) {
    color: #f3f3f7 !important;

    font-weight: 700;
    /* background-color: #fbfcfd !important;  */
}
</style>