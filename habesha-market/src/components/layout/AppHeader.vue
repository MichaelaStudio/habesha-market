<template>
  <header class="header">
    <div class="top container">
      <div class="brand-row">
        <router-link to="/" class="brand">
          <img :src="logoUrl" alt="Habesha Store logo" class="logo-image" />
        </router-link>

        <form class="search-bar" @submit.prevent="onSearch" role="search">
          <div class="search-input apple-search">
            <span class="search-icon">🔍</span>
            <input v-model="searchQuery" placeholder="🔍 Search products..." aria-label="Search Habesha Store" />
          </div>
        </form>

        <div class="user-actions">
          <button class="cart-button" @click="$emit('toggleCart')" aria-label="Open cart">
            <span class="icon">🛒</span>
            <span v-if="count > 0" class="badge">{{ count }}</span>
          </button>
          <button class="locale-button" type="button">🇪🇹 Ethiopian</button>
        </div>
      </div>

      <div class="nav-row">
        <div class="nav-links center-nav">
          <router-link :to="{ path: '/', hash: '#home' }">Home</router-link>
          <router-link :to="{ path: '/', hash: '#products' }">Shop</router-link>
          <router-link :to="{ path: '/', query: { category: 'fashion' }, hash: '#products' }">Fashion</router-link>
          <router-link :to="{ path: '/', query: { category: 'electronics' }, hash: '#products' }">Electronics</router-link>
          <router-link :to="{ path: '/', query: { category: 'ethiopian' }, hash: '#products' }">Ethiopian</router-link>
          <router-link :to="{ path: '/', query: { category: 'deals' }, hash: '#products' }">Deals</router-link>
          <router-link :to="{ path: '/', hash: '#contact' }">Contact</router-link>
        </div>
      </div>

      <div class="promo-row">
        <div class="promo-copy-block">
          <strong>Habesha Store promo</strong>
          <p>Big deals on top products!</p>
        </div>
        <img :src="promoUrl" alt="Habesha Store promo" class="promo-image" />
      </div>
    </div>

  </header>
</template>

<script setup>
import { ref, computed } from "vue";
import { useCartStore } from "../../stores/cart";
import { useRouter, useRoute } from "vue-router";
import logo from "@/assets/images/logo.png";
import promoImage from "@/assets/images/promo.png";

defineEmits(["toggleCart"]);

const cart = useCartStore();
const count = computed(() => cart.items.length);

const router = useRouter();
const route = useRoute();
const searchQuery = ref("");
const mobileOpen = ref(false);
const logoUrl = logo;
const promoUrl = promoImage;

const onSearch = (e) => {
  e.preventDefault();
  const q = searchQuery.value && searchQuery.value.trim();
  if (route.path !== '/') {
    router.push({ path: "/", query: q ? { q } : {}, hash: '#products' });
  } else {
    router.push({ query: q ? { ...route.query, q } : { ...route.query, q: undefined } });
  }
  searchQuery.value = "";
  mobileOpen.value = false;
};
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: rgba(255, 250, 244, 0.98);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(156, 109, 71, 0.18);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
}

.top {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 20px 0;
}

.brand-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  color: inherit;
}

.logo-image {
  height: 60px;
  width: auto;
}

.brand-copy h1 {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.02em;
  color: #1f1f1f;
}

.brand-copy p {
  margin: 4px 0 0;
  color: #6b5a44;
  font-size: 14px;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.auth-link,
.cart-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: none;
  color: #2d1f14;
  font-weight: 700;
  font-size: 15px;
  text-decoration: none;
  cursor: pointer;
}

.cart-button {
  position: relative;
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(181, 83, 9, 0.08);
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 560px;
}

.search-input {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  border-radius: 999px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  padding: 12px 16px;
  min-width: 0;
  border: 1px solid rgba(156, 163, 175, 0.24);
}

.search-input input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 15px;
  color: #1f2937;
}

.search-input span.search-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: #6b7280;
}

.apple-search {
  min-width: 0;
}

.locale-button {
  border: 1px solid rgba(156, 163, 175, 0.35);
  background: white;
  color: #1f2937;
  padding: 10px 14px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-links.center-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  flex: 1;
  font-weight: 700;
  color: #4d2c12;
}

.nav-links.center-nav a {
  color: inherit;
  text-decoration: none;
  padding: 8px 6px;
}

.nav-links.center-nav a:hover {
  color: #a64f05;
}

.promo-row {
  display: grid;
  grid-template-columns: 160px auto;
  align-items: center;
  gap: 18px;
  padding: 14px 20px;
  border-radius: 18px;
  background: #fff6e9;
  box-shadow: 0 12px 24px rgba(242, 207, 176, 0.24);
}

.promo-row {
  display: grid;
  grid-template-columns: 160px auto;
  align-items: center;
  gap: 18px;
  padding: 14px 20px;
  border-radius: 18px;
  background: #fff6e9;
  box-shadow: 0 12px 24px rgba(242, 207, 176, 0.24);
}

.promo-image {
  width: 100%;
  height: 100%;
  min-height: 90px;
  object-fit: cover;
  border-radius: 18px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.08);
}

.promo-copy-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.promo-copy-block strong {
  font-size: 16px;
  color: #3d220f;
}

.promo-copy-block p {
  margin: 0;
  color: #8f642f;
  font-size: 15px;
}

.subnav {
  background: #fff7ed;
  border-top: 1px solid rgba(182, 115, 43, 0.12);
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  padding: 12px 0;
  font-weight: 700;
  color: #4d2c12;
}

.nav-links a {
  text-decoration: none;
  color: inherit;
  padding: 8px 6px;
}

.nav-links a:hover {
  color: #a64f05;
}

.auth-link:hover,
.cart-button:hover,
.search-button:hover {
  opacity: 0.92;
}

.badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #d63a31;
  color: white;
  font-size: 11px;
  padding: 3px 7px;
  border-radius: 999px;
}

@media (max-width: 900px) {
  .brand-row,
  .promo-row,
  .user-actions,
  .nav-row {
    flex-direction: column;
    align-items: stretch;
  }

  .search-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-input {
    min-width: 0;
    width: 100%;
  }

  .icon-button,
  .cart-button,
  .locale-button {
    width: 100%;
  }

  .cart-button {
    justify-content: center;
  }

  .promo-row {
    text-align: center;
  }
}
</style>