<template>
    <div>
        <h2>Edit User {{ route.params.id }}</h2>
    </div>
</template>

<script setup>

    const route = useRoute();
    console.log(route.params.id);
    console.log(route.query);
</script>

<style lang="scss" scoped></style>