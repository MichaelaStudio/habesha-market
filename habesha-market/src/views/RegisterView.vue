<template>
  <AuthFormLayout title="Register" submitLabel="Register" @submit="onSubmit">
    <input v-model="name" placeholder="Name" />
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
  </AuthFormLayout>
</template>

<script setup>
import { ref } from "vue";
import AuthFormLayout from "../components/ui/AuthFormLayout.vue";

const name = ref("");
const email = ref("");
const password = ref("");

const onSubmit = () => {
  // handle registration
};
</script>
