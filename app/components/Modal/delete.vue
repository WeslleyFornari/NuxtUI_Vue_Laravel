<template>
  <UModal>
    <UCard>
      <template #header>
        <div class="flex items-center gap-2 text-error">
          <UIcon name="i-lucide-trash" />
          <span class="font-bold">Confirmar Exclusão</span>
        </div>
      </template>

      <p>Tem certeza que deseja excluir este usuário? Esta ação é irreversível.</p>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton color="neutral" variant="ghost" label="Cancelar" @click="$emit('close')" />
          <UButton color="error" label="Excluir" @click="$emit('confirm')" />
        </div>
      </template>
    </UCard>
  </UModal>
</template>

<script setup>
defineEmits(['close', 'confirm'])
</script>