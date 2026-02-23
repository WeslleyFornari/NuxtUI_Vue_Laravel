<template>
    <div>
        <h2>Produtos</h2>
        <!-- <img src="/assets/img/gelo.png" width="300" height="230" alt=""> -->

        <p v-if="pending"></p>

        <p v-else-if="error">❌ Erro: {{ error.message }}</p>

        <div v-else-if="products">✅ {{ products.length }} produtos
            <UBadge color="primary" variant="solid" class="mb-4">
                {{ status }}
            </UBadge>
            <ul>
                <li v-for="product in products" :key="product.id" class="flex items-center mb-5 gap-3">
                    <img :src="product.image" height="30" width="50"> {{ product.id }} {{ product.title }} - ${{
                        product.price }}
                </li>
            </ul>
        </div>

        <p v-else>📭 Nenhum dado</p>
    </div>
</template>

<script setup>

useHead({
    title: 'Users',
    meta: [
        {
            name: 'description',
            content: 'Users page'
        }
    ],
})

const url = 'https://fakestoreapi.com/products'

const { data: products, pending, error, status, refresh, execute } = await useFetch(url, {
    // lazy:true,
    // pick:['id', 'title', 'price', 'image']
    transform: (products) => {
        return products.map(product =>
        ({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image
        }))
    },

})

console.log(products)
console.log(status)
</script>

<style lang="scss" scoped></style>