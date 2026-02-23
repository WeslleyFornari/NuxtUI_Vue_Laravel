<template>
    <div>
        <UAvatar :src="photo" size="3xl" />
    </div>
</template>

<script setup lang="ts">


defineProps({
    photo: String
})

</script>

<style scoped></style>