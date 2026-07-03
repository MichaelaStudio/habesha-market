<template>
  <span class="badge">
    <slot />
  </span>
</template>

<style scoped>
.badge {
  background: red;
  color: white;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 999px;
}
</style>