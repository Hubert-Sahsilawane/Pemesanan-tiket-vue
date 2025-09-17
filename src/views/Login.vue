<template>
  <div class="flex items-center justify-center h-screen bg-gray-100">
    <div class="bg-white p-8 rounded-2xl shadow-md w-96">
      <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>

      <form @submit.prevent="handleLogin">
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
          class="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
          Login
        </button>
      </form>

      <p class="text-sm mt-4 text-center">
        Belum punya akun? <a href="/register" class="text-blue-500">Daftar</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const email = ref("");
const password = ref("");

async function handleLogin() {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/login`,
      {
        email: email.value,
        password: password.value,
      }
    );

    console.log("Response dari API:", response.data);

    // cek semua kemungkinan struktur token
    const token =
      response.data.access_token ||
      response.data.token ||
      response.data.data?.token;

    if (!token) {
      alert("Token tidak ditemukan di respons API!");
      return;
    }

    localStorage.setItem("token", token);
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    window.location.href = "/dashboard";
  } catch (error) {
    console.error("Login gagal:", error.response?.data || error.message);
    alert("Login gagal! Cek email/password.");
  }
}
</script>
