<template>
  <div class="checkout container">
    <h1>Checkout</h1>

    <section class="summary">
      <h2>Order Summary</h2>
      <div class="row">
        <span>Subtotal</span>
        <span>{{ total }} ETB</span>
      </div>
      <div class="row">
        <span>Shipping</span>
        <span>Free</span>
      </div>
      <div class="row total">
        <strong>Total</strong>
        <strong>{{ total }} ETB</strong>
      </div>
    </section>

    <section class="address-form">
      <h2>Shipping Address</h2>
      <form @submit.prevent="placeOrder">
        <div class="field-group">
          <label for="fullName">Full name</label>
          <input id="fullName" v-model="fullName" type="text" placeholder="Enter your full name" />
        </div>

        <div class="field-group">
          <label for="streetAddress">Street address</label>
          <input id="streetAddress" v-model="streetAddress" type="text" placeholder="123 Example St" />
        </div>

        <div class="grid">
          <div class="field-group">
            <label for="city">City</label>
            <input id="city" v-model="city" type="text" placeholder="Addis Ababa" />
          </div>

          <div class="field-group">
            <label for="region">Region</label>
            <input id="region" v-model="region" type="text" placeholder="Oromia" />
          </div>
        </div>

        <div class="grid">
          <div class="field-group">
            <label for="postalCode">Postal code</label>
            <input id="postalCode" v-model="postalCode" type="text" placeholder="1000" />
          </div>

          <div class="field-group">
            <label for="country">Country</label>
            <input id="country" v-model="country" type="text" placeholder="Ethiopia" />
          </div>
        </div>

        <div class="field-group">
          <label for="phone">Phone</label>
          <input id="phone" v-model="phone" type="tel" placeholder="0912 345 678" />
        </div>

        <button class="btn" type="submit">Save Address & Place Order</button>
      </form>

      <div v-if="savedMessage" class="message success">
        <img :src="promoImage" alt="Checkout saved address promo" class="message-image" />
        <div class="message-copy">
          <strong>Address Saved</strong>
          <p>{{ savedMessage }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useCartStore } from "../stores/cart";
import promoImage from "@/assets/images/promo.png";

const cart = useCartStore();
const fullName = ref("");
const streetAddress = ref("");
const city = ref("");
const region = ref("");
const postalCode = ref("");
const country = ref("");
const phone = ref("");
const savedMessage = ref("");

const total = computed(() => cart.totalPrice);

const SHIPPING_KEY = "habeshaShippingAddress";

const loadAddress = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(SHIPPING_KEY));
    if (saved) {
      fullName.value = saved.fullName || "";
      streetAddress.value = saved.streetAddress || "";
      city.value = saved.city || "";
      region.value = saved.region || "";
      postalCode.value = saved.postalCode || "";
      country.value = saved.country || "";
      phone.value = saved.phone || "";
    }
  } catch (error) {
    console.warn("Failed to load saved shipping address", error);
  }
};

const placeOrder = () => {
  const address = {
    fullName: fullName.value,
    streetAddress: streetAddress.value,
    city: city.value,
    region: region.value,
    postalCode: postalCode.value,
    country: country.value,
    phone: phone.value,
  };

  localStorage.setItem(SHIPPING_KEY, JSON.stringify(address));
  savedMessage.value = "Address saved. Your order is ready to be placed.";
};

onMounted(loadAddress);
</script>

<style scoped>
.checkout {
  display: grid;
  gap: 32px;
  padding: 24px 0;
}

.summary,
.address-form {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  padding: 24px;
}

.summary h2,
.address-form h2 {
  margin: 0 0 18px;
  font-size: 18px;
}

.row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 14px;
}

.total {
  margin-top: 12px;
  font-size: 18px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

label {
  font-size: 14px;
  color: #4f4332;
}

input {
  padding: 14px 16px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: #faf5ee;
  font-size: 15px;
}

.btn {
  width: 100%;
  padding: 14px 0;
  margin-top: 8px;
  border: none;
  border-radius: 999px;
  background: var(--color-primary);
  color: white;
  font-weight: 700;
  cursor: pointer;
}

.message {
  margin-top: 14px;
  color: #1f5323;
  font-weight: 600;
}
</style>