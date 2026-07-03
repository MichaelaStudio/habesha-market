<template>
  <header class="navbar">
    <div class="logo">HabeshaMarket</div>

    <nav class="links">
      <router-link to="/">Home</router-link>
      <router-link to="/products">Shop</router-link>
      <router-link to="/wishlist">Wishlist</router-link>
      <router-link to="/cart">Cart</router-link>
    </nav>

    <div class="actions">
      <router-link to="/login" class="btn">Login</router-link>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 14px 24px;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid #eee;
}

.logo {
  font-size: 18px;
  font-weight: bold;
  color: black;
}

.links {
  display: flex;
  gap: 18px;
}

.links a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: 0.2s;
}

.links a:hover {
  color: black;
  transform: scale(1.05);
}

.actions .btn {
  padding: 6px 14px;
  background: black;
  color: white;
  border-radius: 20px;
  text-decoration: none;
  transition: 0.2s;
}

.actions .btn:hover {
  transform: scale(1.05);
}
</style>