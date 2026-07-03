<template>
  <button :class="['btn', variant]" :disabled="disabled">
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: "primary"
  },
  disabled: Boolean
});
</script>

<style scoped>
.btn {
  padding: 10px 16px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  transition: 0.2s;
}

.primary {
  background: black;
  color: white;
}

.secondary {
  background: #eee;
  color: black;
}

.btn:hover {
  transform: scale(1.03);
}
</style>