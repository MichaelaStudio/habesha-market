<template>
  <AuthFormLayout title="Login" submitLabel="Login" @submit="onSubmit">
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
  </AuthFormLayout>
</template>

<script setup>
import { ref } from "vue";
import AuthFormLayout from "../components/ui/AuthFormLayout.vue";

const email = ref("");
const password = ref("");

const onSubmit = () => {
  // handle login
};
</script>
