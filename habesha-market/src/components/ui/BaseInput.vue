<template>
  <input
    class="input"
    :placeholder="placeholder"
    v-model="model"
  />
</template>

<script setup>
const model = defineModel();

defineProps({
  placeholder: String
});
</script>

<style scoped>
.input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 10px;
  outline: none;
}
</style>