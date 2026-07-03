import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import ProductsView from "../views/ProductsView.vue";
import ProductDetailsView from "../views/ProductDetailsView.vue";
import CartView from "../views/CartView.vue";
import CheckoutView from "../views/CheckoutView.vue";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import WishlistView from "../views/WishlistView.vue";
import ContactView from "../views/ContactView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const routes = [
  { path: "/", component: HomeView },
  { path: "/products", component: ProductsView },
  { path: "/products/:id", component: ProductDetailsView },
  { path: "/cart", component: CartView },
  { path: "/checkout", component: CheckoutView },
  { path: "/login", component: LoginView },
  { path: "/register", component: RegisterView },
  { path: "/wishlist", component: WishlistView },
  { path: "/contact", component: ContactView },
  { path: "/:pathMatch(.*)*", component: NotFoundView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    }
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  }
});

export default router;