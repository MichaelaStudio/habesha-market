import { defineStore } from "pinia";
import { authService } from "../services/auth.service";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: authService.getToken()
  }),

  actions: {
    async login(data) {
      const res = await authService.login(data);
      this.user = res.user;
      this.token = res.token;
      authService.setToken(res.token);
    },

    async register(data) {
      const res = await authService.register(data);
      this.user = res.user;
      this.token = res.token;
      authService.setToken(res.token);
    },

    logout() {
      this.user = null;
      this.token = null;
      authService.logout();
    }
  }
});