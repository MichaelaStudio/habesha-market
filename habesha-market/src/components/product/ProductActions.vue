<template>
  <div class="actions">

    <button @click="addToCart">
      Add to Cart
    </button>

    <button class="wish">
      ❤️
    </button>

  </div>
</template>

<script setup>
import { useCartStore } from "../../stores/cart";

const props = defineProps({
  product: Object
});

const cart = useCartStore();

const addToCart = () => {
  cart.addToCart({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.image
  });
};
</script>

<style scoped>
.actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

button {
  flex: 1;
  padding: 10px;
  border-radius: 999px;
  border: none;
  background: black;
  color: white;
  cursor: pointer;
}

.wish {
  flex: 0;
  width: 40px;
  background: white;
  border: 1px solid #ddd;
}
</style>