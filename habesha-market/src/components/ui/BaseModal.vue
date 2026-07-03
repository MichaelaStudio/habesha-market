<template>
  <div v-if="open" class="overlay" @click.self="$emit('close')">

    <div class="modal">
      <slot />
    </div>

  </div>
</template>

<script setup>
defineProps({
  open: Boolean
});

defineEmits(["close"]);
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal {
  background: white;
  padding: 20px;
  border-radius: 12px;
  min-width: 300px;
}
</style>