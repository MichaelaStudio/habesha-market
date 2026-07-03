<template>
  <div class="item">
    <img :src="item.image" />

    <div class="info">
      <h4>{{ item.name }}</h4>
      <p>{{ item.price }} ETB</p>
    </div>

    <div class="actions">
      <button @click="remove">🗑</button>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from "../../stores/cart";

const props = defineProps({
  item: Object
});

const cart = useCartStore();

const remove = () => {
  cart.removeFromCart(props.item.id);
};
</script>

<style scoped>
.item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid var(--color-border);
}

img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 10px;
}

.info {
  flex: 1;
}

.actions button {
  background: transparent;
  font-size: 18px;
}
</style>