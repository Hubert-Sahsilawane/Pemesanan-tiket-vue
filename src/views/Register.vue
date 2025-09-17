<template>
  <div class="flex items-center justify-center h-screen bg-gray-100">
    <div class="bg-white p-8 rounded-2xl shadow-md w-96">
      <h2 class="text-2xl font-bold mb-6 text-center">Register</h2>

      <form @submit.prevent="handleRegister">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Nama</label>
          <input v-model="name" type="text" placeholder="Masukkan nama"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300" />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Email</label>
          <input v-model="email" type="email" placeholder="Masukkan email"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300" />
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 mb-2">Password</label>
          <input v-model="password" type="password" placeholder="Masukkan password"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300" />
        </div>

        <button type="submit"
          class="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
          Register
        </button>
      </form>

      <p class="text-sm mt-4 text-center">
        Sudah punya akun? <a href="/login" class="text-blue-500">Login</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const name = ref("");
const email = ref("");
const password = ref("");

async function handleRegister() {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/register`,
      {
        name: name.value,
        email: email.value,
        password: password.value,
      }
    );

    console.log("Register berhasil:", response.data);

    alert("Registrasi berhasil! Silakan login.");
    window.location.href = "/login";
  } catch (error) {
    console.error("Register gagal:", error.response?.data || error.message);
    alert("Registrasi gagal! Coba lagi.");
  }
}
</script>
