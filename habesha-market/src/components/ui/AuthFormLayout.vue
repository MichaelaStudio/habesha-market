<template>
  <div class="auth">
    <h1>{{ title }}</h1>
    <slot />
    <button @click="$emit('submit')">{{ submitLabel }}</button>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  submitLabel: {
    type: String,
    required: true
  }
});

defineEmits(["submit"]);
</script>

<style scoped>
.auth {
  max-width: 400px;
  margin: 60px auto;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

h1 {
  text-align: center;
  margin-bottom: 8px;
}

button {
  padding: 12px;
  border: none;
  border-radius: 999px;
  background: black;
  color: white;
  font-weight: 700;
  cursor: pointer;
}
</style>
